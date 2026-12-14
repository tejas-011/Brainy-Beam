import "dotenv/config";
import mongoose from "mongoose";
import Category from "../models/Category.js";
import Product from "../models/Product.js";
import Staff from "../models/Staff.js";

if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is required.");

try {
  await mongoose.connect(process.env.MONGODB_URI);
  await Promise.all([Category.init(), Product.init(), Staff.init()]);
  for (const model of [Staff, Category, Product]) {
    const indexes = await model.collection.indexes();
    console.log(`\n${model.modelName} indexes:`);
    for (const index of indexes) console.log(`  ${JSON.stringify(index.key)}${index.unique ? " (unique)" : ""}`);
  }
} finally {
  await mongoose.disconnect();
}
