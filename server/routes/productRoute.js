const express = require("express");
const { createProduct, getAllProducts, getProductById, deleteProduct, updateProduct } = require("../controllers/productController");

const router = express.Router();

router.post('/create-product', createProduct);
router.get("/get-all-products", getAllProducts);
router.get("/get-product/:id", getProductById);
router.delete("/delete-product/:id", deleteProduct);
router.put("/update-product/:id", updateProduct)

module.exports = router;
