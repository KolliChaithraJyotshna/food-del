import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";

const createToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

const registerUser = async (req, res) => {
  const name = req.body.name?.trim();
  const email = req.body.email?.trim().toLowerCase();
  const password = req.body.password;
  if (!name || !validator.isEmail(email || "") || typeof password !== "string" || password.length < 8) {
    return res.status(400).json({ success: false, message: "Enter your name, a valid email, and a password of at least 8 characters." });
  }
  try {
    if (await userModel.findOne({ email })) return res.status(409).json({ success: false, message: "An account with this email already exists." });
    const user = await userModel.create({ name, email, password: await bcrypt.hash(password, 12) });
    res.status(201).json({ success: true, token: createToken(user._id.toString()), user: { name: user.name, email: user.email } });
  } catch (error) {
    console.error("Unable to register:", error);
    res.status(500).json({ success: false, message: "Unable to create account." });
  }
};

const loginUser = async (req, res) => {
  const email = req.body.email?.trim().toLowerCase();
  const password = req.body.password;
  if (!validator.isEmail(email || "") || typeof password !== "string") return res.status(400).json({ success: false, message: "Enter a valid email and password." });
  try {
    const user = await userModel.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ success: false, message: "Invalid email or password." });
    res.json({ success: true, token: createToken(user._id.toString()), user: { name: user.name, email: user.email } });
  } catch (error) {
    console.error("Unable to sign in:", error);
    res.status(500).json({ success: false, message: "Unable to sign in." });
  }
};
export { loginUser, registerUser };
