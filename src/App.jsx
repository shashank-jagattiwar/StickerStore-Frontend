import React from "react";
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import { BACKEND } from "./services/api";
import { CartProvider } from "./context/CartContext"; // ✅ ADD THIS

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`${BACKEND}/api/v1/products`)
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <CartProvider>   {/* ✅ THIS FIXES YOUR ERROR */}
      <Navbar />

      <div style={styles.grid}>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </CartProvider>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "20px",
    padding: "20px",
  },
};

export default App;