import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Staff from "../models/Staff.js";

const email = String(process.env.ADMIN_EMAIL || "").trim().toLowerCase();
const password = String(process.env.ADMIN_PASSWORD || "");
if (!email || password.length < 12) {
  throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD (at least 12 characters) before seeding.");
}
if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is required.");

try {
  await mongoose.connect(process.env.MONGODB_URI);
  if (await Staff.exists({ email })) throw new Error(`Staff account ${email} already exists; refusing to overwrite it.`);
  const passwordHash = await bcrypt.hash(password, 12);
  await Staff.create({ email, passwordHash, name: email.split("@")[0], role: "admin" });
  console.log(`Created staff admin ${email}.`);
} finally {
  await mongoose.disconnect();
}
