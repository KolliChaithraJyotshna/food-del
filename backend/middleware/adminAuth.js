import crypto from "node:crypto";

const adminAuth = (req, res, next) => {
  const expected = process.env.ADMIN_TOKEN;
  const supplied = req.headers["x-admin-token"];
  if (!expected) return res.status(503).json({ success: false, message: "Admin access is not configured on the server." });
  if (typeof supplied !== "string") return res.status(401).json({ success: false, message: "Admin authentication required." });
  const expectedBuffer = Buffer.from(expected);
  const suppliedBuffer = Buffer.from(supplied);
  if (expectedBuffer.length !== suppliedBuffer.length || !crypto.timingSafeEqual(expectedBuffer, suppliedBuffer)) {
    return res.status(401).json({ success: false, message: "Invalid admin token." });
  }
  next();
};
export default adminAuth;
