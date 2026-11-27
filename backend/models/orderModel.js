import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  items: { type: Array, required: true },
  amount: { type: Number, required: true, min: 0 },
  address: { type: Object, required: true },
  status: { type: String, default: "Food Processing" },
  payment: { type: Boolean, default: false },
  stripeSessionId: { type: String, default: null },
  date: { type: Date, default: Date.now },
});

const orderModel = mongoose.models.order || mongoose.model("order", orderSchema);
export default orderModel;
