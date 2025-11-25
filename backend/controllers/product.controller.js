import mongoose from "mongoose";
import Product from "../models/product.model.js";

export const getProdcuts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const createProduct = async (req, res) => {
  const product = req.body; // user will send this data from frontend

  if (!product || !product.name || !product.price) {
    return res.status(400).send({ message: "Please provide all fields" });
  }

  const newProduct = new Product(product);

  try {
    await newProduct.save();
    res
      .status(201)
      .send({ message: "Product created successfully", data: newProduct });
  } catch (error) {
    console.error("Error saving product:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const updateProduct = async (req, res) => {
  const productId = req.params.id;
  const updatedData = req.body;

  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      updatedData,
      { new: true }
    );

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res
        .status(404)
        .json({ success: false, message: "Invalid product ID" });
    }

    res.status(200).send({
      success: true,
      message: "Product updated successfully",
      data: updatedProduct,
    });
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const deleteProduct = async (req, res) => {
  const productId = req.params.id;

  console.log(productId);

  try {
    const deletedProduct = await Product.findByIdAndDelete(productId);

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res
        .status(404)
        .json({ success: false, message: "Invalid product ID" });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      data: deletedProduct,
    });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
