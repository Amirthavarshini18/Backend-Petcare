const Product = require("../Models/ProductModel");

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({ status: "available" });

    res.json({
      success: true,
      message: `Found ${products.length} available products`,
      count: products.length,
      products
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch products. Please try again."
    });
  }
};

exports.addProduct = async (req, res) => {
  try {
    const newProduct = await Product.create(req.body);

    res.status(201).json({
      success: true,
      message: `${newProduct.name} has been added to our store!`,
      product: newProduct
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: "Failed to add product. Please check all required fields."
    });
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    const { category } = req.params;
    const products = await Product.find({ category });

    res.json({
      success: true,
      message: `Found ${products.length} products in ${category} category`,
      count: products.length,
      products
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch products. Please try again."
    });
  }
};

exports.buyProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    if (product.status === "sold") {
      return res.status(400).json({
        success: false,
        message: "Sorry, this product is already sold"
      });
    }

    Object.assign(product, req.body, { status: "sold" });
    await product.save();

    res.json({
      success: true,
      message: `Congratulations! You've successfully purchased ${product.name}`,
      product
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: "Purchase failed. Please try again."
    });
  }
};

exports.getAllRecords = async (req, res) => {
  try {
    const records = await Product.find({ status: "sold" }).sort({
      purchaseDate: -1,
    });

    res.json({
      success: true,
      message: `Retrieved ${records.length} sold products`,
      total: records.length,
      records
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Unable to retrieve sales records. Please try again."
    });
  }
};