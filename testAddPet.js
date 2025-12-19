const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Pet = require("./Models/PetModel");

dotenv.config({ path: "./config.env" });

const testAddPet = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("Connected to MongoDB");

    const testPet = await Pet.create({
      petId: "TEST001",
      name: "Test Pet",
      type: "Dog",
      breed: "Test Breed",
      age: "2",
      ownerName: "Test Owner",
      status: "registered"
    });

    console.log("Test pet created:", testPet);
    process.exit();
  } catch (error) {
    console.error("Error creating test pet:", error);
    process.exit(1);
  }
};

testAddPet();