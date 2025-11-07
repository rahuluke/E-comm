import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, default: "No description available" },
  image: {
    type: String,
    default: "https://via.placeholder.com/150",
  },
});

const Product = mongoose.model("Product", productSchema);
export default Product;
