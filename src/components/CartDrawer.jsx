import { useState } from "react";
import { useCart } from "../context/CartContext";
import { BACKEND } from "../services/api";
import React from 'react'

export default function CartDrawer() {
  const {
    items = [],
    isOpen,
    setIsOpen,
    removeItem,
    setQty,
    totalPrice = 0,
    clearCart,
  } = useCart();

  if (!isOpen) return null;

  const handleCheckout = () => {
    alert(
      `🎉 Order placed!\nTotal: $${totalPrice.toFixed(
        2
      )}\n\nThanks for shopping!`
    );
    clearCart();
    setIsOpen(false);
  };

  return (
    <>
      {/* Backdrop */}
      <div style={styles.backdrop} onClick={() => setIsOpen(false)} />

      {/* Drawer */}
      <aside style={styles.drawer}>
        {/* Header */}
        <div style={styles.header}>
          <div>
            <h2 style={styles.title}>🛒 Your Cart</h2>
            <p style={styles.subtitle}>
              {items.length} {items.length === 1 ? "item" : "items"}
            </p>
          </div>

          <button
            style={styles.closeBtn}
            onClick={() => setIsOpen(false)}
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div style={styles.list}>
          {items.length === 0 ? (
            <div style={styles.empty}>
              <span style={{ fontSize: 50 }}>🧺</span>
              <p style={styles.emptyTitle}>Cart is empty</p>
              <p style={styles.emptySub}>Add some stickers first</p>
            </div>
          ) : (
            items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onRemove={removeItem}
                onQty={setQty}
              />
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={styles.footer}>
            <div style={styles.totalRow}>
              <span>Total</span>
              <strong>${totalPrice.toFixed(2)}</strong>
            </div>

            <button style={styles.checkout} onClick={handleCheckout}>
              Checkout →
            </button>

            <button style={styles.clear} onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

/* ===================== ITEM ===================== */

function CartItem({ item, onRemove, onQty }) {
  const [imgError, setImgError] = useState(false);

  const name = item?.name || "Unknown";
  const price = Number(item?.price || 0);
  const qty = item?.qty || 1;
  const image = BACKEND + (item?.imageUrl || "");

  return (
    <div style={itemStyles.row}>
      {/* Image */}
      <div style={itemStyles.imageBox}>
        {imgError ? (
          <span style={itemStyles.fallback}>{name[0]}</span>
        ) : (
          <img
            src={image}
            alt={name}
            onError={() => setImgError(true)}
            style={itemStyles.image}
          />
        )}
      </div>

      {/* Info */}
      <div style={itemStyles.info}>
        <p style={itemStyles.name}>{name}</p>
        <p style={itemStyles.price}>${price.toFixed(2)}</p>

        <div style={itemStyles.qtyRow}>
          <button onClick={() => onQty(item.id, qty - 1)}>-</button>
          <span>{qty}</span>
          <button onClick={() => onQty(item.id, qty + 1)}>+</button>
        </div>
      </div>

      {/* Right */}
      <div style={itemStyles.right}>
        <p>${(price * qty).toFixed(2)}</p>
        <button onClick={() => onRemove(item.id)}>🗑</button>
      </div>
    </div>
  );
}

/* ===================== STYLES ===================== */

const styles = {
  backdrop: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.4)",
    zIndex: 100,
  },

  drawer: {
    position: "fixed",
    right: 0,
    top: 0,
    bottom: 0,
    width: "350px",
    background: "#fff",
    zIndex: 101,
    display: "flex",
    flexDirection: "column",
  },

  header: {
    padding: "16px",
    borderBottom: "1px solid #eee",
    display: "flex",
    justifyContent: "space-between",
  },

  title: {
    margin: 0,
  },

  subtitle: {
    fontSize: 12,
    color: "#666",
  },

  closeBtn: {
    border: "none",
    background: "#eee",
    padding: "6px 10px",
    cursor: "pointer",
  },

  list: {
    flex: 1,
    overflowY: "auto",
    padding: "12px",
  },

  empty: {
    textAlign: "center",
    marginTop: "40px",
  },

  emptyTitle: {
    fontWeight: "bold",
  },

  emptySub: {
    color: "#777",
  },

  footer: {
    padding: "16px",
    borderTop: "1px solid #eee",
  },

  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
  },

  checkout: {
    width: "100%",
    padding: "10px",
    background: "black",
    color: "white",
    border: "none",
    cursor: "pointer",
  },

  clear: {
    width: "100%",
    marginTop: "8px",
    padding: "8px",
    background: "transparent",
    border: "none",
    color: "red",
    cursor: "pointer",
  },
};

const itemStyles = {
  row: {
    display: "flex",
    gap: "10px",
    marginBottom: "10px",
    background: "#f5f5f5",
    padding: "8px",
  },

  imageBox: {
    width: 50,
    height: 50,
    background: "#ddd",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },

  fallback: {
    fontWeight: "bold",
  },

  info: {
    flex: 1,
  },

  name: {
    margin: 0,
    fontWeight: "bold",
  },

  price: {
    fontSize: 12,
    color: "#666",
  },

  qtyRow: {
    display: "flex",
    gap: "6px",
    alignItems: "center",
  },

  right: {
    textAlign: "right",
  },
};