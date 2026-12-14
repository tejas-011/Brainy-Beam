import { Router } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Staff from "../models/Staff.js";
import requireStaff from "../middleware/requireStaff.js";

const router = Router();
router.use((_req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

router.post("/login", async (req, res, next) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    if (!email || !password) return res.status(400).json({ message: "Email and password are required." });
    const staff = await Staff.findOne({ email }).select("+passwordHash");
    if (!staff || !(await bcrypt.compare(password, staff.passwordHash))) {
      return res.status(401).json({ message: "Email or password is incorrect." });
    }
    const token = jwt.sign({ sub: staff.id, role: staff.role }, process.env.JWT_SECRET, {
      algorithm: "HS256",
      expiresIn: process.env.JWT_EXPIRES_IN || "8h",
    });
    return res.json({ token, staff: { id: staff.id, email: staff.email, name: staff.name, role: staff.role } });
  } catch (error) {
    return next(error);
  }
});

router.get("/me", requireStaff, (req, res) => res.json({ staff: req.staff }));

export default router;
