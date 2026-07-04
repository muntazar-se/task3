import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCart = create(persist(
  (set, get) => ({
    items: [],
    isOpen: false,
    openCart: () => set({ isOpen: true }),
    closeCart: () => set({ isOpen: false }),
    addItem: (product) => {
      const items = get().items
      const existing = items.find(i => i.id === product.id)
      if (existing) {
        set({ items: items.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i) })
      } else {
        set({ items: [...items, { ...product, quantity: 1 }] })
      }
    },
    removeItem: (id) => set({ items: get().items.filter(i => i.id !== id) }),
    updateQuantity: (id, quantity) => {
      if (quantity <= 0) return get().removeItem(id)
      set({ items: get().items.map(i => i.id === id ? { ...i, quantity } : i) })
    },
    clearCart: () => set({ items: [] }),
    totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    totalPrice: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
  }),
  { name: 'cart-storage' }
))
