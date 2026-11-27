import foodModel from "../models/foodModel.js";

const addFood = async (req, res) => {
  try {
    const { name, description, price, category } = req.body;
    const numericPrice = Number(price);
    if (!req.file || !name?.trim() || !description?.trim() || !category?.trim() || !Number.isFinite(numericPrice) || numericPrice <= 0) {
      return res.status(400).json({ success: false, message: "Provide a food image, name, description, category, and positive price." });
    }
    const food = await foodModel.create({ name: name.trim(), description: description.trim(), price: numericPrice, category: category.trim(), image: req.file.filename });
    res.status(201).json({ success: true, message: "Food added.", data: food });
  } catch (error) {
    console.error("Unable to add food:", error);
    res.status(500).json({ success: false, message: "Unable to add food." });
  }
};

const listFood = async (_req, res) => {
  try {
    const foods = await foodModel.find({}).sort({ name: 1 });
    res.json({ success: true, data: foods });
  } catch (error) {
    console.error("Unable to list food:", error);
    res.status(500).json({ success: false, message: "Unable to load food." });
  }
};

const removeFood = async (req, res) => {
  try {
    const food = await foodModel.findByIdAndDelete(req.body.id);
    if (!food) return res.status(404).json({ success: false, message: "Food item not found." });
    res.json({ success: true, message: "Food removed." });
  } catch (error) {
    console.error("Unable to remove food:", error);
    res.status(400).json({ success: false, message: "Unable to remove food." });
  }
};
export { addFood, listFood, removeFood };
