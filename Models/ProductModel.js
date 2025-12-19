const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    productId: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["Food", "Treats", "Accessories", "Supplements"],
      required: true,
    },
    status: {
      type: String,
      enum: ["available", "sold"],
      default: "available",
    },
    basePrice: {
      type: Number,
      default: 0,
    },
    image: {
      type: String,
      default: "",
    },
    variants: {
      type: String,
      default: "",
    },
    sizes: {
      type: String,
      default: "",
    },
    buyerName: {
      type: String,
      default: "",
    },
    purchaseDate: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);