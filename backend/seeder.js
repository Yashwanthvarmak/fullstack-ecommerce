const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");

dotenv.config();

const User = require("./models/User");
const Product = require("./models/Product");

const users = [
  {
    name: "Admin User",
    email: "admin@shopzone.com",
    password: "admin123",
    role: "admin",
  },
  {
    name: "John Doe",
    email: "john@example.com",
    password: "john123",
    role: "user",
  },
];

const products = [
  {
    name: "Wireless Bluetooth Headphones",
    description: "Premium noise-cancelling wireless headphones with 30-hour battery life and superior sound quality.",
    price: 79.99,
    originalPrice: 129.99,
    category: "Electronics",
    brand: "SoundPro",
    stock: 50,
    isFeatured: true,
    rating: 4.5,
    numReviews: 120,
    images: [{ url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", alt: "Headphones" }],
  },
  {
    name: "Smart Watch Pro",
    description: "Feature-packed smartwatch with health tracking, GPS, and 7-day battery life.",
    price: 199.99,
    originalPrice: 299.99,
    category: "Electronics",
    brand: "TechWear",
    stock: 30,
    isFeatured: true,
    rating: 4.3,
    numReviews: 85,
    images: [{ url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", alt: "Smart Watch" }],
  },
  {
    name: "Men's Classic T-Shirt",
    description: "100% organic cotton premium quality t-shirt available in multiple colors.",
    price: 24.99,
    originalPrice: 34.99,
    category: "Clothing",
    brand: "StyleCo",
    stock: 200,
    isFeatured: true,
    rating: 4.1,
    numReviews: 250,
    images: [{ url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400", alt: "T-Shirt" }],
  },
  {
    name: "JavaScript: The Good Parts",
    description: "A must-read book for every JavaScript developer. Covers core language features.",
    price: 18.99,
    originalPrice: 24.99,
    category: "Books",
    brand: "O'Reilly",
    stock: 100,
    isFeatured: false,
    rating: 4.7,
    numReviews: 300,
    images: [{ url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400", alt: "Book" }],
  },
  {
    name: "Yoga Mat Premium",
    description: "Non-slip eco-friendly yoga mat with alignment lines. Extra thick for joint support.",
    price: 39.99,
    originalPrice: 59.99,
    category: "Sports",
    brand: "FitLife",
    stock: 75,
    isFeatured: true,
    rating: 4.6,
    numReviews: 95,
    images: [{ url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400", alt: "Yoga Mat" }],
  },
  {
    name: "Coffee Maker Deluxe",
    description: "12-cup programmable coffee maker with built-in grinder and thermal carafe.",
    price: 89.99,
    originalPrice: 119.99,
    category: "Home",
    brand: "BrewMaster",
    stock: 40,
    isFeatured: true,
    rating: 4.4,
    numReviews: 180,
    images: [{ url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400", alt: "Coffee Maker" }],
  },
  {
    name: "Skincare Gift Set",
    description: "Luxury 5-piece skincare routine set with cleanser, toner, serum, moisturizer, and SPF.",
    price: 59.99,
    originalPrice: 89.99,
    category: "Beauty",
    brand: "GlowUp",
    stock: 60,
    isFeatured: true,
    rating: 4.2,
    numReviews: 70,
    images: [{ url: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400", alt: "Skincare" }],
  },
  {
    name: "LEGO Classic Creative Bricks",
    description: "900-piece colorful LEGO set for creative building. Suitable for ages 4+.",
    price: 44.99,
    originalPrice: 54.99,
    category: "Toys",
    brand: "LEGO",
    stock: 80,
    isFeatured: false,
    rating: 4.8,
    numReviews: 420,
    images: [{ url: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400", alt: "LEGO" }],
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    await User.deleteMany();
    await Product.deleteMany();
    console.log("Existing data cleared");

    const salt = await bcrypt.genSalt(10);
    const createdUsers = await User.create(users);
    console.log(`${createdUsers.length} users seeded`);

    await Product.create(products);
    console.log(`${products.length} products seeded`);

    console.log("\n--- Seed Complete ---");
    console.log("Admin login: admin@shopzone.com / admin123");
    console.log("User login:  john@example.com / john123");

    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
}

seedDatabase();
