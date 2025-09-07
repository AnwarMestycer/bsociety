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
  name: string
  nameAr: string
  address: string
  addressAr: string
  phone: string
}

export type OrderType = "delivery" | "pickup"

interface CartStore {
  items: CartItem[]
  orderType: OrderType
  selectedBranch: Branch | null
  addItem: (item: Omit<CartItem, "quantity">) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
  setOrderType: (type: OrderType) => void
  setSelectedBranch: (branch: Branch | null) => void
}

export const branches: Branch[] = [
  {
    id: "mansoura-1",
    name: "Mansoura I",
    nameAr: "المنصورة الأولى",
    address: "In front of Ramada Hotel, Mashaya",
    addressAr: "أمام فندق رمادا، مشايا",
    phone: "0502213822",
  },
  {
    id: "mansoura-2",
    name: "Mansoura II",
    nameAr: "المنصورة الثانية",
    address: "In front of Marshal El Gezera Hotel, Mashaya",
    addressAr: "أمام فندق مارشال الجزيرة، مشايا",
    phone: "0502200896",
  },
  {
    id: "tanta",
    name: "Tanta",
    nameAr: "طنطا",
    address: "Geish street in front of 306",
    addressAr: "شارع الجيش أمام 306",
    phone: "0403576545",
  },
]

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      orderType: "delivery",
      selectedBranch: null,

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
    }),
    {
      name: "bsociety-cart",
    },
  ),
)
