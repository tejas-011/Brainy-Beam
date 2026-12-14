import mongoose from "mongoose";

const staffSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true, select: false },
  name: { type: String, required: true, trim: true, maxlength: 80 },
  role: { type: String, enum: ["admin", "staff"], default: "staff" },
}, { timestamps: true });

export default mongoose.model("Staff", staffSchema);
