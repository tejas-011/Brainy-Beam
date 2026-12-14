import "dotenv/config";
import mongoose from "mongoose";
import Category from "../models/Category.js";
import Product from "../models/Product.js";

const menu = [
  {
    name: "The Sunday Croissant",
    slug: "the-sunday-croissant",
    description: "Flaky, buttery, very French.",
    price: 4.5,
    category: {
      name: "Pastries",
      slug: "pastries",
      description: "Buttery, flaky favourites from the oven.",
    },
    imageUrl: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=75",
  },
  {
    name: "Brown Butter Cookie",
    slug: "brown-butter-cookie",
    description: "Chewy middle, crisp edges.",
    price: 3.75,
    category: {
      name: "Cookies",
      slug: "cookies",
      description: "Small-batch cookies, baked with the good stuff.",
    },
    imageUrl: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=75",
  },
  {
    name: "Little Celebration Cake",
    slug: "little-celebration-cake",
    description: "Made for your big moment.",
    price: 38,
    category: {
      name: "Celebration Cakes",
      slug: "celebration-cakes",
      description: "Little cakes for life's lovely moments.",
    },
    imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=75",
  },
];

if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is required.");

try {
  await mongoose.connect(process.env.MONGODB_URI);
  for (const item of menu) {
    const category = await Category.findOneAndUpdate(
      { slug: item.category.slug },
      { $setOnInsert: { ...item.category, active: true } },
      { upsert: true, returnDocument: "after", runValidators: true },
    );
    await Product.findOneAndUpdate(
      { slug: item.slug },
      {
        $setOnInsert: {
          name: item.name,
          slug: item.slug,
          description: item.description,
          price: item.price,
          category: category._id,
          imageUrl: item.imageUrl,
          imagePublicId: "",
          available: true,
        },
      },
      { upsert: true, returnDocument: "after", runValidators: true },
    );
    console.log(`Ensured default menu item: ${item.name}`);
  }
} finally {
  await mongoose.disconnect();
}
