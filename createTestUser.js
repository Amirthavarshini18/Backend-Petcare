const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./Models/UserModel");

dotenv.config({ path: "./config.env" });

const createTestUser = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("Connected to MongoDB");

    // Create a test user
    const testUser = await User.create({
      name: "test user",
      email: "test@test.com",
      password: "123456",
      passwordConfirm: "123456",
      role: "user"
    });

    console.log("Test user created:", testUser.email);
    process.exit();
  } catch (error) {
    console.error("Error creating test user:", error.message);
    process.exit(1);
  }
};

createTestUser();