const Pet = require("../Models/PetModel");

/* GET pets by type */
exports.getAllPets = async (req, res) => {
  try {
    const { type } = req.params;

    const pets = await Pet.find({ type });

    res.status(200).json({
      status: "Successful",
      length: pets.length,
      data: pets,
    });
  } catch (err) {
    res.status(500).json({
      status: "Fail",
      message: err.message,
    });
  }
};

/* REGISTER PET */
exports.registerPet = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet || pet.status === "registered") {
      return res.status(400).json({
        status: "Fail",
        message: "Pet not available",
      });
    }

    Object.assign(pet, req.body, { status: "registered" });
    await pet.save();

    res.status(200).json({
      status: "Success",
      message: "Pet registered successfully",
      data: pet,
    });
  } catch (err) {
    res.status(400).json({
      status: "Fail",
      message: err.message,
    });
  }
};

/* ADD NEW PET */
exports.addPet = async (req, res) => {
  try {
    const newPet = await Pet.create(req.body);

    res.status(201).json({
      status: "Success",
      message: "Pet added successfully",
      data: newPet,
    });
  } catch (err) {
    res.status(400).json({
      status: "Fail",
      message: err.message,
    });
  }
};

/* GET ALL RECORDS (ALL PETS) */
exports.getAllRecords = async (req, res) => {
  try {
    const records = await Pet.find().sort({
      createdAt: -1,
    });

    console.log(`📊 Found ${records.length} pets in database`);
    
    res.status(200).json({
      status: "Success",
      total: records.length,
      records,
    });
  } catch (err) {
    console.error('❌ Error in getAllRecords:', err);
    res.status(500).json({
      status: "Fail",
      message: err.message,
    });
  }
};

/* UPDATE PET */
exports.updatePet = async (req, res) => {
  try {
    const pet = await Pet.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!pet) {
      return res.status(404).json({
        status: "Fail",
        message: "Pet not found"
      });
    }

    res.status(200).json({
      status: "Success",
      message: "Pet updated successfully",
      data: pet
    });
  } catch (err) {
    res.status(400).json({
      status: "Fail",
      message: err.message
    });
  }
};

/* DELETE PET */
exports.deletePet = async (req, res) => {
  try {
    const pet = await Pet.findByIdAndDelete(req.params.id);

    if (!pet) {
      return res.status(404).json({
        status: "Fail",
        message: "Pet not found"
      });
    }

    res.status(200).json({
      status: "Success",
      message: "Pet deleted successfully"
    });
  } catch (err) {
    res.status(400).json({
      status: "Fail",
      message: err.message
    });
  }
};