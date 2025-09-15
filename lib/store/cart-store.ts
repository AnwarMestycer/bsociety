import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface CartItem {
  id: string
  name: string
  nameAr: string
  price: number
  image: string
  category: string
  quantity: number
}

export interface Branch {
  id: string
  name_en: string
  name_ar: string
  address_en: string
  address_ar: string
  branch_phone: string
}

export type OrderType = "delivery" | "pickup"

interface CartStore {
  items: CartItem[]
  orderType: OrderType
  selectedBranch: Branch | null
  branches: Branch[]
  addItem: (item: Omit<CartItem, "quantity">) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
  setOrderType: (type: OrderType) => void
  setSelectedBranch: (branch: Branch | null) => void
  setBranches: (branches: Branch[]) => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      orderType: "delivery",
      selectedBranch: null,
      branches: [],

      addItem: (item) => {
        const existingItem = get().items.find((i) => i.id === item.id)

        if (existingItem) {
          set((state) => ({
            items: state.items.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)),
          }))
        } else {
          set((state) => ({
            items: [...state.items, { ...item, quantity: 1 }],
          }))
        }
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }))
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id)
          return
        }

        set((state) => ({
          items: state.items.map((item) => (item.id === id ? { ...item, quantity } : item)),
        }))
      },

      clearCart: () => {
        set({
          items: [],
          orderType: "delivery",
          selectedBranch: null,
        })
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },

      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0)
      },

      setOrderType: (type) => {
        set({ orderType: type })
        // Reset branch selection when switching to delivery
        if (type === "delivery") {
          set({ selectedBranch: null })
        }
      },

      setSelectedBranch: (branch) => {
        set({ selectedBranch: branch })
      },

      setBranches: (branches) => {
        set({ branches })
      },
    }),
    {
      name: "bsociety-cart",
      partialize: (state) => ({
        items: state.items,
        orderType: state.orderType,
        selectedBranch: state.selectedBranch,
        // Don't persist branches as they should be fetched fresh
      }),
    },
  ),
)