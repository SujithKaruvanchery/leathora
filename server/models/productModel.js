
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Boots",
        "Jackets",
        "Wallets",
        "Bags",
        "Belts",
        "Shoes",
        "Card Holders",
        "Travel Bags",
      ],
    },

    material: {
      type: String,
      enum: [
        "Full Grain Leather",
        "Top Grain Leather",
        "Genuine Leather",
        "Suede Leather",
        "Faux Leather",
      ],
      default: "Genuine Leather",
    },

    color: {
      type: [String],
      default: [],
    },

    sizes: {
      type: [String],
      default: [],
    },

    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },

    images: [
      {
        type: String,
      },
    ],

    sku: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    ratings: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
