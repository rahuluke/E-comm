import express from "express";
import CartItem from "../models/CartItem.js";
import Product from "../models/Product.js";

const router = express.Router();

// GET /api/cart - return array of cart items
router.get("/", async (req, res) => {
  try {
    const cart = await CartItem.find().populate("productId");
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// POST /api/cart - add item to cart
router.post("/", async (req, res) => {
  try {
    const { productId, qty } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }


    const newItem = new CartItem({ productId, qty });
    await newItem.save();


    const populatedItem = await newItem.populate("productId");

    res.status(201).json(populatedItem);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/cart/:id - remove item
router.delete("/:id", async (req, res) => {
  try {
    await CartItem.findByIdAndDelete(req.params.id);
    res.json({ message: "Cart item deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

export default router;

