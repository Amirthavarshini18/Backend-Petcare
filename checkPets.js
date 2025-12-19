const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Pet = require("./Models/PetModel");

dotenv.config({ path: "./config.env" });

async function checkPets() {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("✅ Connected to MongoDB");

    const allPets = await Pet.find();
    console.log(`📊 Total pets in database: ${allPets.length}`);
    
    allPets.forEach(pet => {
      console.log(`- ${pet.name} (${pet.type}) - Status: ${pet.status} - ID: ${pet._id}`);
    });

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

checkPets();