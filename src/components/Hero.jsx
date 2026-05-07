import React from "react";
export default function Hero({ count }) {
  return (
    <section style={S.wrap}>
      <div style={S.inner}>
        <h1 style={S.title}>
          Discover Premium Stickers
        </h1>

        <p style={S.sub}>
          Minimal, high-quality designs for your everyday style.
        </p>

        <span style={S.count}>
          {count} products available
        </span>
      </div>
    </section>
  );
}

const S = {
  wrap: {
    background: "#0f172a",
    color: "#fff",
    padding: "60px 20px",
    textAlign: "center",
  },
  inner: {
    maxWidth: 800,
    margin: "0 auto",
  },
  title: {
    fontSize: 42,
    fontWeight: 700,
    marginBottom: 10,
  },
  sub: {
    fontSize: 16,
    opacity: 0.8,
    marginBottom: 20,
  },
  count: {
    fontSize: 14,
    opacity: 0.6,
  },
};