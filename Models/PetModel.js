const mongoose = require("mongoose");

const petSchema = new mongoose.Schema(
  {
    petId: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ["Dog", "Cat", "Horse", "Bird"],
      required: true,
    },
    status: {
      type: String,
      enum: ["available", "registered"],
      default: "available",
    },
    breed: {
      type: String,
      default: "",
    },
    age: {
      type: String,
      default: "",
    },
    ownerName: {
      type: String,
      default: "",
    },
    lastFed: {
      type: String,
      default: "",
    },
    nextFeeding: {
      type: String,
      default: "",
    },
    image: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Pet", petSchema);
