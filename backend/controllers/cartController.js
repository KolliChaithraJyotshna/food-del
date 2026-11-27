import userModel from "../models/userModel.js";

const addToCart = async (req, res) => {
  try {
    const { itemId } = req.body;
    if (!itemId) return res.status(400).json({ success: false, message: "Food item is required." });
    const user = await userModel.findById(req.body.userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found." });
    const cartData = { ...(user.cartData || {}) };
    cartData[itemId] = Math.min((Number(cartData[itemId]) || 0) + 1, 50);
    user.cartData = cartData;
    await user.save();
    res.json({ success: true, message: "Added to cart.", cartData });
  } catch (error) {
    console.error("Unable to update cart:", error);
    res.status(500).json({ success: false, message: "Unable to update cart." });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const { itemId } = req.body;
    const user = await userModel.findById(req.body.userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found." });
    const cartData = { ...(user.cartData || {}) };
    cartData[itemId] = Math.max((Number(cartData[itemId]) || 0) - 1, 0);
    if (!cartData[itemId]) delete cartData[itemId];
    user.cartData = cartData;
    await user.save();
    res.json({ success: true, message: "Removed from cart.", cartData });
  } catch (error) {
    console.error("Unable to update cart:", error);
    res.status(500).json({ success: false, message: "Unable to update cart." });
  }
};

const getCart = async (req, res) => {
  try {
    const user = await userModel.findById(req.body.userId).select("cartData");
    if (!user) return res.status(404).json({ success: false, message: "User not found." });
    res.json({ success: true, cartData: user.cartData || {} });
  } catch (error) {
    console.error("Unable to load cart:", error);
    res.status(500).json({ success: false, message: "Unable to load cart." });
  }
};
export { addToCart, removeFromCart, getCart };
