// const express =require ('express');
const { product } = require('../Model/productModel');
// const router=express.Router();

const getProducts=async (req, res) => {
  try {
    const products = await product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createProduct=async (req, res) => {
  try {
    const product = new product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const editProduct=async (req, res) => {
  try {
    const product = await product.findByIdAndUpdate(req.params._id, req.body, { new: true });
    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteProduct=async (req, res) => {
  try {
    await product.findByIdAndDelete(req.params._id);
    res.json({ message: 'product deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports={
    getProducts,
    createProduct,
    editProduct,
    deleteProduct
}