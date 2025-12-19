const Pet = require("../Models/PetModel");

exports.getAllPets = async (req, res) => {
  try {
    const { type } = req.params;
    const pets = await Pet.find({ type });

    res.json({
      success: true,
      message: `Found ${pets.length} ${type} pets`,
      count: pets.length,
      pets
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch pets. Please try again."
    });
  }
};

exports.registerPet = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({
        success: false,
        message: "Pet not found"
      });
    }

    if (pet.status === "registered") {
      return res.status(400).json({
        success: false,
        message: "This pet is already registered"
      });
    }

    Object.assign(pet, req.body, { status: "registered" });
    await pet.save();

    res.json({
      success: true,
      message: `${pet.name} has been registered successfully!`,
      pet
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: "Registration failed. Please check your information."
    });
  }
};

exports.addPet = async (req, res) => {
  try {
    const newPet = await Pet.create(req.body);

    res.status(201).json({
      success: true,
      message: `${newPet.name} has been added to our pet family!`,
      pet: newPet
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: "Failed to add pet. Please check all required fields."
    });
  }
};

exports.getAllRecords = async (req, res) => {
  try {
    const pets = await Pet.find().sort({ createdAt: -1 });
    
    res.json({
      success: true,
      message: `Retrieved ${pets.length} pets from our database`,
      total: pets.length,
      pets
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Unable to retrieve pet records. Please try again."
    });
  }
};

exports.updatePet = async (req, res) => {
  try {
    const pet = await Pet.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!pet) {
      return res.status(404).json({
        success: false,
        message: "Pet not found"
      });
    }

    res.json({
      success: true,
      message: `${pet.name}'s information has been updated!`,
      pet
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: "Update failed. Please check your information."
    });
  }
};

exports.deletePet = async (req, res) => {
  try {
    const pet = await Pet.findByIdAndDelete(req.params.id);

    if (!pet) {
      return res.status(404).json({
        success: false,
        message: "Pet not found"
      });
    }

    res.json({
      success: true,
      message: `${pet.name} has been removed from our records`
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: "Unable to delete pet. Please try again."
    });
  }
};