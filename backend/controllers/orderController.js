import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from "stripe";

const currency = (process.env.CURRENCY || "usd").toLowerCase();
const deliveryCharge = Number(process.env.DELIVERY_CHARGE ?? 2);
const frontendUrl = (process.env.FRONTEND_URL || "http://localhost:5173").replace(/\/$/, "");

const placeOrder = async (req, res) => {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      return res.status(503).json({ success: false, message: "Payments are not configured. Add STRIPE_SECRET_KEY to the backend environment." });
    }

    const { items, amount, address } = req.body;
    if (!Array.isArray(items) || items.length === 0 || !address || !Number.isFinite(Number(amount))) {
      return res.status(400).json({ success: false, message: "A non-empty cart and delivery address are required." });
    }

    const user = await userModel.findById(req.body.userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found." });

    // Always calculate totals from the database; never trust a price sent by the browser.
    const foodModel = (await import("../models/foodModel.js")).default;
    const verifiedItems = [];
    let subtotal = 0;
    for (const requested of items) {
      const food = await foodModel.findById(requested._id || requested.id);
      const quantity = Math.floor(Number(requested.quantity));
      if (!food || !Number.isInteger(quantity) || quantity < 1 || quantity > 50) {
        return res.status(400).json({ success: false, message: "Your cart contains an invalid item or quantity." });
      }
      verifiedItems.push({ _id: food._id, name: food.name, price: food.price, quantity, image: food.image });
      subtotal += food.price * quantity;
    }

    const total = Math.round((subtotal + deliveryCharge) * 100) / 100;
    const order = await orderModel.create({ userId: user._id.toString(), items: verifiedItems, amount: total, address });
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        ...verifiedItems.map((item) => ({
          price_data: { currency, product_data: { name: item.name }, unit_amount: Math.round(item.price * 100) },
          quantity: item.quantity,
        })),
        ...(deliveryCharge > 0 ? [{ price_data: { currency, product_data: { name: "Delivery fee" }, unit_amount: Math.round(deliveryCharge * 100) }, quantity: 1 }] : []),
      ],
      metadata: { orderId: order._id.toString(), userId: user._id.toString() },
      success_url: `${frontendUrl}/verify?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${frontendUrl}/verify?cancelled=true&order_id=${order._id}`,
    });

    order.stripeSessionId = session.id;
    await order.save();
    res.json({ success: true, session_url: session.url });
  } catch (error) {
    console.error("Unable to create checkout session:", error);
    res.status(500).json({ success: false, message: "Unable to start checkout. Please try again." });
  }
};

const verifyOrder = async (req, res) => {
  try {
    const { session_id: sessionId, cancelled, order_id: orderId } = req.body;
    if (cancelled && orderId) {
      await orderModel.findOneAndDelete({ _id: orderId, userId: req.body.userId, status: "Food Processing" });
      return res.json({ success: false, message: "Payment was cancelled." });
    }
    if (!sessionId || !process.env.STRIPE_SECRET_KEY) {
      return res.status(400).json({ success: false, message: "A valid Stripe checkout session is required." });
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const order = await orderModel.findOne({ _id: session.metadata?.orderId, userId: req.body.userId, stripeSessionId: session.id });
    if (!order) return res.status(404).json({ success: false, message: "Order not found." });
    if (session.payment_status !== "paid") {
      await orderModel.findByIdAndDelete(order._id);
      return res.status(402).json({ success: false, message: "Payment has not been completed." });
    }

    order.payment = true;
    order.status = "Food Processing";
    await order.save();
    await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} });
    res.json({ success: true, message: "Payment confirmed. Your order is being prepared." });
  } catch (error) {
    console.error("Unable to verify payment:", error);
    res.status(500).json({ success: false, message: "Unable to verify payment." });
  }
};

const userOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({ userId: req.body.userId, payment: true }).sort({ date: -1 });
    res.json({ success: true, data: orders });
  } catch (error) {
    console.error("Unable to list user orders:", error);
    res.status(500).json({ success: false, message: "Unable to load orders." });
  }
};

const listOrders = async (_req, res) => {
  try {
    const orders = await orderModel.find({ payment: true }).sort({ date: -1 });
    res.json({ success: true, data: orders });
  } catch (error) {
    console.error("Unable to list orders:", error);
    res.status(500).json({ success: false, message: "Unable to load orders." });
  }
};

const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;
    const allowedStatuses = ["Food Processing", "Out for delivery", "Delivered"];
    if (!allowedStatuses.includes(status)) return res.status(400).json({ success: false, message: "Invalid order status." });
    const order = await orderModel.findByIdAndUpdate(orderId, { status }, { new: true });
    if (!order) return res.status(404).json({ success: false, message: "Order not found." });
    res.json({ success: true, message: "Order status updated." });
  } catch (error) {
    console.error("Unable to update order:", error);
    res.status(500).json({ success: false, message: "Unable to update order." });
  }
};

export { placeOrder, verifyOrder, userOrders, listOrders, updateStatus };
