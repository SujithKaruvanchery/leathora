const express = require("express");
const { createProduct, getAllProducts, getProductById } = require("../controllers/productController");

const router = express.Router();

router.post('/create-product', createProduct);
router.get("/get-all-products", getAllProducts);
router.get("/get-product/:id", getProductById);

module.exports = router;
