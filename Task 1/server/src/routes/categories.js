import { Router } from "express";
import { randomUUID } from "node:crypto";
import mongoose from "mongoose";
import Category from "../models/Category.js";
import Product from "../models/Product.js";
import requireStaff from "../middleware/requireStaff.js";

const router = Router();
const slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `category-${randomUUID()}`;
const isDuplicate = (error) => error.code === 11000;

router.use(requireStaff);
router.get("/", async (_req, res, next) => {
  try {
    res.json({ categories: await Category.find().sort({ name: 1 }).lean() });
  } catch (error) { next(error); }
});
router.post("/", async (req, res, next) => {
  try {
    const name = String(req.body.name || "").trim();
    if (name.length < 2 || name.length > 60) return res.status(400).json({ message: "Category name must be 2–60 characters." });
    const category = await Category.create({ name, slug: slugify(name), description: String(req.body.description || "").trim() });
    res.status(201).json({ category });
  } catch (error) {
    if (isDuplicate(error)) return res.status(409).json({ message: "A category with this name already exists." });
    next(error);
  }
});
router.patch("/:id", async (req, res, next) => {
  try {
    const updates = {};
    if (req.body.name !== undefined) {
      const name = String(req.body.name).trim();
      if (name.length < 2 || name.length > 60) return res.status(400).json({ message: "Category name must be 2–60 characters." });
      updates.name = name;
      updates.slug = slugify(name);
    }
    if (req.body.description !== undefined) updates.description = String(req.body.description).trim();
    if (req.body.active !== undefined) {
      if (typeof req.body.active !== "boolean") return res.status(400).json({ message: "Category active status must be true or false." });
      updates.active = req.body.active;
    }
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: "Category not found." });
    const category = await Category.findByIdAndUpdate(req.params.id, updates, { returnDocument: "after", runValidators: true });
    if (!category) return res.status(404).json({ message: "Category not found." });
    res.json({ category });
  } catch (error) {
    if (isDuplicate(error)) return res.status(409).json({ message: "A category with this name already exists." });
    next(error);
  }
});
router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: "Category not found." });
    if (await Product.exists({ category: req.params.id })) return res.status(409).json({ message: "Move or delete this category’s products before deleting it." });
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found." });
    res.status(204).end();
  } catch (error) { next(error); }
});

export default router;
