import express from "express";
import CartItem from "../models/CartItem.js";

const router = express.Router();

// POST /api/checkout
router.post("/", async (req, res) => {
  const { cartItems, name, email } = req.body;

  if (!cartItems || cartItems.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  try {
    const total = cartItems.reduce(
      (sum, item) => sum + (item.productId?.price || 0) * item.qty,
      0
    );

    const receipt = {
      total,
      items: cartItems,
      name,
      email,
      timestamp: new Date(),
    };
    await CartItem.deleteMany({});

    res.json(receipt);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Checkout failed" });
  }
});

export default router;
