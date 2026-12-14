import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  description: { type: String, trim: true, maxlength: 2000, default: "" },
  price: { type: Number, required: true, min: 0 },
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
  imageUrl: { type: String, trim: true, default: "" },
  imagePublicId: { type: String, trim: true, default: "" },
  available: { type: Boolean, default: true, index: true },
}, { timestamps: true });
productSchema.index({ category: 1, available: 1 });
productSchema.index({ name: "text", description: "text" });

export default mongoose.model("Product", productSchema);
