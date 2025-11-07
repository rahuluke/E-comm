import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE } from "../api";

function ProductList({ setCartUpdated }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantities, setQuantities] = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    axios
      .get(`${API_BASE}/products`)
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to load products");
        setLoading(false);
        console.error(err);
      });
  };

  const handleQtyChange = (id, value) => {
    setQuantities((prev) => ({ ...prev, [id]: value }));
  };

  const addToCart = (productId) => {
    const qty = parseInt(quantities[productId] || 1);
    axios
      .post(`${API_BASE}/cart`, { productId, qty })
      .then(() => {
        setCartUpdated((prev) => !prev);
        setSuccessMsg("Added to cart!");
        setTimeout(() => setSuccessMsg(""), 2000);
      })
      .catch((err) => {
        console.error(err);
        setSuccessMsg("Failed to add to cart");
        setTimeout(() => setSuccessMsg(""), 2000);
      });
  };

  const deleteProduct = async (productId) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`${API_BASE}/products/${productId}`);
      fetchProducts(); // refresh list after deletion
    } catch (err) {
      console.error(err);
      alert("Failed to delete product");
    }
  };

  if (loading)
    return <div className="text-center py-10 text-gray-500">Loading products...</div>;
  if (error)
    return <div className="text-center py-10 text-red-500">{error}</div>;

  return (
    <div className="my-10">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-zinc-600">
          Shop the Latest Vibes ✨
        </h2>
        <p className="text-gray-500 mt-3">
          Discover trendy products with amazing deals!
        </p>
        {successMsg && <p className="mt-2 text-emerald-600">{successMsg}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((p) => (
          <div
            key={p._id}
            className="relative bg-zinc-200 border rounded-xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col"
          >
            {/* ❌ Cross delete icon */}
            <button
              onClick={() => deleteProduct(p._id)}
              className="absolute top-2 right-2 text-red-500 hover:text-white hover:bg-red-500 rounded-full w-7 h-7 flex items-center justify-center text-lg font-bold transition duration-200"
              title="Delete product"
            >
              ✕
            </button>

            <img
              src={
                p.image &&
                p.image.startsWith("http")
                  ? p.image
                  : "https://cdn.pixabay.com/photo/2016/11/29/09/32/abstract-1867364_640.jpg"
              }
              alt={p.name || "Product Image"}
              className="w-full h-48 object-cover rounded-t-xl"
            />

            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  {p.name}
                </h3>
                <p className="text-gray-500 text-sm mb-2 line-clamp-2">
                  {p.description || "A great product for your lifestyle."}
                </p>
                <p className="text-xl font-bold text-sky-500">
                  ${p.price?.toFixed(2)}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <input
                  type="number"
                  min="1"
                  value={quantities[p._id] || 1}
                  onChange={(e) => handleQtyChange(p._id, e.target.value)}
                  className="w-16 border rounded-md px-2 py-1 text-center focus:ring-2 focus:ring-blue-400"
                />
                <button
                  onClick={() => addToCart(p._id)}
                  className="flex-1 bg-sky-500 text-white font-semibold py-2 rounded-lg hover:bg-sky-600 transition-all duration-300"
                >
                  Add to Cart 🛒
                </button>
              </div>
            </div>
          </div>
        ))}
        {products.length === 0 && (
          <div className="col-span-full text-center text-gray-500 py-12">
            No products available yet.
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductList;
