const express = require("express");
const router = express.Router();
const productController = require("../Controllers/productController");
const { protect } = require("../middleware/auth");

router.get("/all", protect, productController.getProducts);
router.post("/add", protect, productController.addProduct);
router.get("/records/all", protect, productController.getAllRecords);
router.get("/:category", protect, productController.getAllProducts);
router.post("/buy/:id", protect, productController.buyProduct);

module.exports = router;