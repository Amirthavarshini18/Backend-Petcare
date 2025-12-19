const express = require("express");
const router = express.Router();
const productController = require("../Controllers/productController");

router.get("/all", productController.getProducts);
router.post("/add", productController.addProduct);
router.get("/records/all", productController.getAllRecords);
router.get("/:category", productController.getAllProducts);
router.post("/buy/:id", productController.buyProduct);

module.exports = router;