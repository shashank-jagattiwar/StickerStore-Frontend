import { useCart } from "../context/CartContext";
import { useState } from "react";
import React from "react";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        ...S.card,
        transform: hovered ? "translateY(-6px)" : "none",
        boxShadow: hovered
          ? "0 12px 30px rgba(0,0,0,0.12)"
          : "0 4px 14px rgba(0,0,0,0.06)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={S.imgWrap}>
        {product.imageUrl ? (
          <img
            src={`http://localhost:8080${product.imageUrl}`}
            alt={product.name}
            style={S.img}
          />
        ) : (
          <div style={S.placeholder}>
            {product.name?.[0]}
          </div>
        )}
      </div>

      <div style={S.body}>
        <h3 style={S.name}>{product.name}</h3>
        <p style={S.desc}>{product.description}</p>

        <div style={S.footer}>
          <span style={S.price}>₹{product.price}</span>

          <button
            style={S.btn}
            onClick={() => addItem(product)}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

const S = {
  card: {
    background: "#fff",
    borderRadius: 14,
    overflow: "hidden",
    transition: "all 0.25s ease",
    border: "1px solid #e5e7eb",
    cursor: "pointer",
  },
  imgWrap: {
    height: 160,
    background: "#f1f5f9",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  img: {
    maxHeight: "100%",
    maxWidth: "100%",
  },
  placeholder: {
    fontSize: 40,
    color: "#94a3b8",
  },
  body: {
    padding: 16,
  },
  name: {
    fontSize: 16,
    fontWeight: 600,
    marginBottom: 6,
  },
  desc: {
    fontSize: 13,
    color: "#64748b",
    marginBottom: 12,
  },
  footer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontWeight: 700,
  },
  btn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: 8,
    cursor: "pointer",
  },
};