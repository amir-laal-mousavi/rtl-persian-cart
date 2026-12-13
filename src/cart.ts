import { create } from "zustand"

export interface CartItem {
  id: string
  name: string
  image?: string
  price: number
  quantity: number
  maxStock?: number
  weight?: string
  packaging?: string
}

interface CartState {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],

  addItem: (item) => {
    const items = get().items
    const existing = items.find((i) => i.id === item.id)
    if (existing) {
      set({
        items: items.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
        ),
      })
    } else {
      set({ items: [...items, { ...item, quantity: item.quantity || 1 }] })
    }
  },

  removeItem: (id) => {
    set({ items: get().items.filter((i) => i.id !== id) })
  },

  updateQuantity: (id, quantity) => {
    if (quantity <= 0) {
      set({ items: get().items.filter((i) => i.id !== id) })
      return
    }
    set({
      items: get().items.map((i) => (i.id === id ? { ...i, quantity } : i)),
    })
  },

  clearCart: () => {
    set({ items: [] })
  },

  getTotalItems: () => {
    return get().items.reduce((sum, i) => sum + i.quantity, 0)
  },

  getTotalPrice: () => {
    return get().items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  },
}))
