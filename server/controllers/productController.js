const Product = require("../models/productModel");

const createProduct = async (req, res) => {
    try {
        const {
            name,
            description,
            price,
            category,
            material,
            color,
            sizes,
            stock,
            images,
            sku,
            isActive,
        } = req.body;

        if (!name || !description || !price || !category || !sku) {
            return res.status(400).json({
                message: "Please provide all required fields",
            });
        }

        const existingProduct = await Product.findOne({ sku });

        if (existingProduct) {
            return res.status(409).json({
                message: "Product with this SKU already exists",
            });
        }

        const product = await Product.create({
            name,
            description,
            price,
            category,
            material,
            color,
            sizes,
            stock,
            images,
            sku,
            isActive: isActive ?? true,
        });

        return res.status(201).json({
            message: "Product created successfully",
            data: product,
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();

        return res.status(200).json({
            message: "Products fetched successfully",
            totalProducts: products.length,
            data: products,
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
};


module.exports = {
    createProduct,
    getAllProducts
}