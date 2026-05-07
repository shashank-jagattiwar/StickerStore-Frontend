import { createContext, useContext, useState, useCallback, useMemo } from 'react'
import React from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items,  setItems]  = useState([])
  const [isOpen, setIsOpen] = useState(false)

  /* add or increment */
  const addItem = useCallback((product) => {
    setItems(prev => {
      const hit = prev.find(i => i.id === product.id)
      return hit
        ? prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
        : [...prev, { ...product, qty: 1 }]
    })
  }, [])

  /* remove entirely */
  const removeItem = useCallback((id) => {
    setItems(prev => prev.filter(i => i.id !== id))
  }, [])

  /* set qty — removes if 0 */
  const setQty = useCallback((id, qty) => {
    if (qty <= 0) { setItems(prev => prev.filter(i => i.id !== id)); return }
    setItems(prev => prev.map(i => i.id === id ? { ...i, qty } : i))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const totalItems = useMemo(() => items.reduce((s, i) => s + i.qty, 0), [items])
  const totalPrice = useMemo(
    () => items.reduce((s, i) => s + Number(i.price) * i.qty, 0),
    [items]
  )

  return (
    <CartContext.Provider value={{
      items, addItem, removeItem, setQty, clearCart,
      totalItems, totalPrice, isOpen, setIsOpen,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
