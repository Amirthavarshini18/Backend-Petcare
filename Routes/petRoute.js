const express = require("express");
const router = express.Router();
const petController = require("../Controllers/petController");
const { protect } = require("../middleware/auth");

console.log('🔧 Pet routes loaded');
console.log('🔧 Pet controller functions:', Object.keys(petController));

router.get("/records/all", petController.getAllRecords);
router.post("/add", protect, petController.addPet);
router.put("/update/:id", protect, petController.updatePet);
router.delete("/delete/:id", protect, petController.deletePet);
router.get("/:type", petController.getAllPets);
router.post("/register/:id", protect, petController.registerPet);

console.log('🔧 Pet routes registered:', [
  'GET /records/all',
  'POST /add', 
  'GET /:type',
  'POST /register/:id'
]);

module.exports = router;