import { useCart } from "../context/CartContext";
import React from "react";
export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <header style={S.header}>
      <div style={S.inner}>
        <h2 style={S.logo}>StickerStore</h2>

        <div style={S.right}>
          <button style={S.cartBtn}>
            Cart ({totalItems})
          </button>
        </div>
      </div>
    </header>
  );
}

const S = {
  header: {
    position: "sticky",
    top: 0,
    background: "#ffffff",
    borderBottom: "1px solid #e5e7eb",
    zIndex: 100,
  },
  inner: {
    maxWidth: 1300,
    margin: "0 auto",
    padding: "16px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    fontSize: 22,
    fontWeight: 700,
    color: "#0f172a",
  },
  cartBtn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: 8,
    cursor: "pointer",
  },
};