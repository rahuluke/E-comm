import React, { useState, useEffect } from "react";
import ProductList from "./components/ProductList.jsx";
import Cart from "./components/Cart.jsx";
import CheckoutForm from "./components/CheckoutForm.jsx";
import axios from "axios";
import { API_BASE } from "./api";

function App() {
  const [cart, setCart] = useState([]);
  const [cartUpdated, setCartUpdated] = useState(false);

  // Fetch cart whenever cartUpdated changes
  useEffect(() => {
    axios
      .get(`${API_BASE}/cart`)
      .then((res) => setCart(res.data))
      .catch((err) => console.error(err));
  }, [cartUpdated]);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-4xl font-bold mb-6 text-center">Vibe Commerce </h1>

      <ProductList setCartUpdated={setCartUpdated} />

      <Cart cart={cart} setCartUpdated={setCartUpdated} />

      <CheckoutForm cart={cart} />
    </div>
  );
}

export default App;
