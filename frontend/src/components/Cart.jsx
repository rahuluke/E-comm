import React from "react";
import axios from "axios";
import { API_BASE } from "../api";

function Cart({ cart, setCartUpdated }) {

  const removeItem = async (id) => {
    try {
      await axios.delete(`${API_BASE}/cart/${id}`);
      setCartUpdated(prev => !prev);
    } catch (err) {
      console.error(err);
    }
  };

  const total = cart.reduce(
    (sum, item) => sum + (item.productId?.price || 0) * item.qty,
    0
  );

  if (!cart) return null;

  return (
    <div className="my-10 bg-gray-100 p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-sky-500">🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-400 text-center">Your cart is empty.</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div
              key={item._id}
              className="flex justify-between items-center border-b py-3"
            >
              <div>
                <p className="font-semibold">{item.productId?.name || "Unnamed Product"}</p>
                <p className="text-gray-500">${item.productId?.price?.toFixed(2)} × {item.qty}</p>
              </div>
              <button
                onClick={() => removeItem(item._id)}
                className="text-red-500 hover:text-red-700 font-semibold"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="mt-6 flex justify-between items-center font-bold text-xl">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
