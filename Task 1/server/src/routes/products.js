import { Router } from "express";
import { randomUUID } from "node:crypto";
import mongoose from "mongoose";
import Product from "../models/Product.js";
import Category from "../models/Category.js";
import requireStaff from "../middleware/requireStaff.js";

const router = Router();
const slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `product-${randomUUID()}`;
const validateProduct = async (body) => {
  const name = String(body.name || "").trim();
  const price = Number(body.price);
  if (name.length < 2 || name.length > 100) return { error: "Product name must be 2–100 characters." };
  if (body.price === "" || body.price === null) return { error: "Price is required." };
  if (!Number.isFinite(price) || price < 0) return { error: "Price must be a non-negative number." };
  if (body.available !== undefined && typeof body.available !== "boolean") return { error: "Product availability must be true or false." };
  if (!mongoose.isValidObjectId(body.category) || !(await Category.exists({ _id: body.category }))) return { error: "Select a valid category." };
  return { values: {
    name,
    slug: slugify(name),
    description: String(body.description || "").trim(),
    price,
    category: body.category,
    imageUrl: String(body.imageUrl || "").trim(),
    imagePublicId: String(body.imagePublicId || "").trim(),
    available: body.available === undefined ? true : body.available,
  } };
};

router.get("/public", async (_req, res, next) => {
  try {
    const products = await Product.find({ available: true }).populate("category", "name slug").sort({ createdAt: -1 }).lean();
    res.json({ products });
  } catch (error) { next(error); }
});
router.use(requireStaff);
router.get("/", async (_req, res, next) => {
  try {
    res.json({ products: await Product.find().populate("category", "name slug").sort({ createdAt: -1 }).lean() });
  } catch (error) { next(error); }
});
router.post("/", async (req, res, next) => {
  try {
    const result = await validateProduct(req.body);
    if (result.error) return res.status(400).json({ message: result.error });
    const product = await Product.create(result.values);
    res.status(201).json({ product: await product.populate("category", "name slug") });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "A product with this name already exists." });
    next(error);
  }
});
router.patch("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: "Product not found." });
    const existing = await Product.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: "Product not found." });
    const result = await validateProduct({ ...existing.toObject(), ...req.body });
    if (result.error) return res.status(400).json({ message: result.error });
    const product = await Product.findByIdAndUpdate(req.params.id, result.values, { returnDocument: "after", runValidators: true }).populate("category", "name slug");
    res.json({ product });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "A product with this name already exists." });
    next(error);
  }
});
router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: "Product not found." });
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found." });
    res.status(204).end();
  } catch (error) { next(error); }
});

export default router;
