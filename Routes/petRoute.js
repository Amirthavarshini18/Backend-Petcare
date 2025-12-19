const express = require("express");
const router = express.Router();
const petController = require("../Controllers/petController");

console.log('🔧 Pet routes loaded');
console.log('🔧 Pet controller functions:', Object.keys(petController));

router.get("/records/all", petController.getAllRecords);
router.post("/add", petController.addPet);
router.put("/update/:id", petController.updatePet);
router.delete("/delete/:id", petController.deletePet);
router.get("/:type", petController.getAllPets);
router.post("/register/:id", petController.registerPet);

console.log('🔧 Pet routes registered:', [
  'GET /records/all',
  'POST /add', 
  'GET /:type',
  'POST /register/:id'
]);

module.exports = router;