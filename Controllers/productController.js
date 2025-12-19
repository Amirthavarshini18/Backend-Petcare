const Product = require("../Models/ProductModel");

/* GET ALL PRODUCTS */
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({ status: "available" });

    res.status(200).json({
      status: "Success",
      length: products.length,
      data: products,
    });
  } catch (err) {
    res.status(500).json({
      status: "Fail",
      message: err.message,
    });
  }
};

/* ADD NEW PRODUCT */
exports.addProduct = async (req, res) => {
  try {
    const newProduct = await Product.create(req.body);

    res.status(201).json({
      status: "Success",
      message: "Product added successfully",
      data: newProduct,
    });
  } catch (err) {
    res.status(400).json({
      status: "Fail",
      message: err.message,
    });
  }
};

/* GET products by category */
exports.getAllProducts = async (req, res) => {
  try {
    const { category } = req.params;

    const products = await Product.find({ category });

    res.status(200).json({
      status: "Successful",
      length: products.length,
      data: products,
    });
  } catch (err) {
    res.status(500).json({
      status: "Fail",
      message: err.message,
    });
  }
};

/* BUY PRODUCT */
exports.buyProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product || product.status === "sold") {
      return res.status(400).json({
        status: "Fail",
        message: "Product not available",
      });
    }

    Object.assign(product, req.body, { status: "sold" });
    await product.save();

    res.status(200).json({
      status: "Success",
      message: "Product purchased successfully",
      data: product,
    });
  } catch (err) {
    res.status(400).json({
      status: "Fail",
      message: err.message,
    });
  }
};

/* GET ALL RECORDS (SOLD) */
exports.getAllRecords = async (req, res) => {
  const records = await Product.find({ status: "sold" }).sort({
    purchaseDate: -1,
  });

  res.status(200).json({
    status: "Success",
    total: records.length,
    records,
  });
};