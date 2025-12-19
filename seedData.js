const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Pet = require("./Models/PetModel");
const Product = require("./Models/ProductModel");

dotenv.config({ path: "./config.env" });

// Sample pet data
const samplePets = [
  {
    petId: "PET001",
    name: "Buddy",
    type: "Dog",
    breed: "Golden Retriever",
    age: "3",
    status: "available",
    lastFed: "2024-01-15T08:00",
    nextFeeding: "2024-01-15T18:00"
  },
  {
    petId: "PET002", 
    name: "Whiskers",
    type: "Cat",
    breed: "Persian",
    age: "2",
    status: "available",
    lastFed: "2024-01-15T07:30",
    nextFeeding: "2024-01-15T19:30"
  }
];

// Sample product data
const sampleProducts = [
  {
    productId: "PROD001",
    name: "Premium Dog Food",
    category: "Food",
    basePrice: 2499,
    status: "available",
    variants: "Chicken,Beef,Fish",
    sizes: "Small,Large"
  },
  {
    productId: "PROD002",
    name: "Cat Treats", 
    category: "Treats",
    basePrice: 1699,
    status: "available",
    variants: "Salmon,Tuna,Chicken",
    sizes: "100g,250g"
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("Connected to MongoDB");

    // Clear existing data
    await Pet.deleteMany({});
    await Product.deleteMany({});

    // Insert sample data
    await Pet.insertMany(samplePets);
    await Product.insertMany(sampleProducts);

    console.log("Sample data inserted successfully!");
    process.exit();
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();