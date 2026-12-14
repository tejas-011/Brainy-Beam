import jwt from "jsonwebtoken";
import Staff from "../models/Staff.js";

export default async function requireStaff(req, res, next) {
  const [scheme, token] = (req.get("authorization") || "").split(" ");
  if (scheme !== "Bearer" || !token) return res.status(401).json({ message: "Sign in to continue." });
  try {
    const claims = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
    const staff = await Staff.findById(claims.sub).select("_id email name role");
    if (!staff) return res.status(401).json({ message: "Staff account no longer exists." });
    req.staff = staff;
    return next();
  } catch (error) {
    if (error.name === "TokenExpiredError" || error.name === "JsonWebTokenError") {
      return res.status(401).json({ message: "Your session has expired. Please sign in again." });
    }
    return next(error);
  }
}
