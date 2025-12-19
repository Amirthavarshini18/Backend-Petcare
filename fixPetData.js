const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Pet = require("./Models/PetModel");
const sampleData = require("./samplePetData.json");

dotenv.config({ path: "./config.env" });

async function fixPetData() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.DB_URL);
    console.log("✅ Connected to MongoDB");

    // Clear existing pet data
    await Pet.deleteMany({});
    console.log("🗑️ Cleared existing pet data");

    // Insert corrected sample data
    const insertedPets = await Pet.insertMany(sampleData);
    console.log(`✅ Inserted ${insertedPets.length} pets successfully`);

    // Display inserted pets
    console.log("📋 Inserted pets:");
    insertedPets.forEach(pet => {
      console.log(`- ${pet.name} (${pet.type}) - ID: ${pet.petId}`);
    });

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

fixPetData();