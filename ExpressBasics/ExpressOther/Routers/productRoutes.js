const express = require('express');
const router = express.Router();
const { product } = require('../Model/productModel');
const { getProducts, createProduct, editProduct, deleteProduct } = require('../Controllers/productController');

// Create product
router.post('/', createProduct);

// Get All products
router.get('/', getProducts);

// Update product
router.put('/:_id', editProduct);

// Delete product
router.delete('/:_id', deleteProduct);

module.exports = router;
