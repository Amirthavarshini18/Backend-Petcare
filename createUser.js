const mongoose = require("mongoose");
const User = require("./Models/UserModel");
require("dotenv").config({ path: "./config.env" });

async function createTestUser() {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("✅ Connected to MongoDB");

    const testUser = await User.create({
      name: "Test User",
      email: "test@petcare.com",
      password: "password123",
      passwordConfirm: "password123",
      role: "user"
    });

    console.log("✅ Test user created:", testUser.email);
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

createTestUser();