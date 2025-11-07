import React, { useState } from "react";
import axios from "axios";
import { API_BASE } from "../api";

function CheckoutForm({ setCartUpdated }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCheckout = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
   
      const cartRes = await axios.get(`${API_BASE}/cart`);
      const cartItems = cartRes.data;

      if (!Array.isArray(cartItems) || cartItems.length === 0) {
        alert("Your cart is empty!");
        setLoading(false);
        return;
      }

    
      const payload = {
        cartItems: cartItems.map((item) => ({
          productId: {
            name: item.productId?.name,
            price: item.productId?.price,
          },
          qty: item.qty,
        })),
        name,
        email,
      };

      const res = await axios.post(`${API_BASE}/checkout`, payload);

      setReceipt(res.data);

     
      alert("✅ Checkout successful!");

      if (setCartUpdated) setCartUpdated((prev) => !prev);

    
      setName("");
      setEmail("");
    } catch (err) {
      console.error("Checkout error:", err.response?.data || err.message);
      alert("Checkout failed");
    }

    setLoading(false);
  };

  return (
    <div className="my-8">
      <h2 className="text-2xl font-bold mb-4 text-zinc-900">Checkout</h2>
      <form onSubmit={handleCheckout} className="flex flex-col max-w-sm gap-3">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border px-3 py-2 rounded"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border px-3 py-2 rounded"
          required
        />
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          disabled={loading}
        >
          {loading ? "Processing..." : "Checkout"}
        </button>
      </form>

      {receipt && (
        <div className="border border-green-400 rounded-lg p-6 mt-4 bg-green-50 shadow-md">
          <h3 className="text-2xl font-bold mb-3 text-green-700">Receipt</h3>
          <p><span className="font-semibold">Name:</span> {receipt.name}</p>
          <p><span className="font-semibold">Email:</span> {receipt.email}</p>
          <p className="mt-2 font-semibold text-green-700">
            Total: ${receipt.total.toFixed(2)}
          </p>
          <p className="text-sm text-gray-600 mt-1">
            Time: {new Date(receipt.timestamp).toLocaleString()}
          </p>

          <h4 className="font-semibold mt-4 mb-2">Items:</h4>
          <ul className="list-disc list-inside">
            {receipt.items.map((item, idx) => (
              <li key={idx}>
                {item.productId?.name || "Unknown"} — Qty: {item.qty}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default CheckoutForm;
