const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./Models/ProductModel");

dotenv.config({ path: "./config.env" });

const sampleProducts = [
  {
    productId: "PROD001",
    name: "Premium Dog Food",
    category: "Food",
    basePrice: 2499,
    image: "/Images/Images/dog.png",
    variants: "Chicken,Beef,Fish",
    sizes: "Small,Large"
  },
  {
    productId: "PROD002", 
    name: "Cat Treats",
    category: "Treats",
    basePrice: 1699,
    image: "/Images/Images/cat.png",
    variants: "Salmon,Tuna,Chicken",
    sizes: "100g,250g"
  },
  {
    productId: "PROD003",
    name: "Pet Collar",
    category: "Accessories", 
    basePrice: 3299,
    image: "/Images/Images/beagle.png",
    variants: "Red,Blue,Black",
    sizes: "Small,Medium,Large"
  },
  {
    productId: "PROD004",
    name: "Pet Vitamins",
    category: "Supplements",
    basePrice: 4199,
    image: "/Images/Images/horse.png", 
    variants: "Vitamin,Protein,Mineral",
    sizes: "1kg,5kg"
  },
  {
    productId: "PROD005",
    name: "Pet Shampoo",
    category: "Accessories",
    basePrice: 899,
    image: "/Images/Images/cat.png",
    variants: "Herbal,Medicated,Regular",
    sizes: "250ml,500ml"
  },
  {
    productId: "PROD006",
    name: "Bird Seeds",
    category: "Food", 
    basePrice: 599,
    image: "/Images/Images/horse.png",
    variants: "Mixed,Sunflower,Millet",
    sizes: "500g,1kg"
  }
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("✅ Connected to MongoDB");

    await Product.deleteMany({});
    console.log("🗑️ Cleared existing products");

    const insertedProducts = await Product.insertMany(sampleProducts);
    console.log(`✅ Inserted ${insertedProducts.length} products successfully`);

    console.log("📋 Inserted products:");
    insertedProducts.forEach(product => {
      console.log(`- ${product.name} (${product.category}) - ₹${product.basePrice}`);
    });

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

seedProducts();