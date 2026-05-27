import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: 'coffee' | 'non-coffee' | 'dessert' | 'snack'
  rating: number
  isPopular?: boolean
  isNew?: boolean
}

export interface CartItem extends MenuItem {
  quantity: number
  notes?: string
}

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  avatar?: string
  isAdmin?: boolean
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  subtotal: number
  tax: number
  total: number
  status: 'processing' | 'brewing' | 'completed' | 'cancelled'
  orderType: 'dine-in' | 'take-away' | 'delivery'
  tableNumber?: string
  address?: string
  notes?: string
  customerName: string
  customerPhone: string
  createdAt: Date
}

interface CartStore {
  items: CartItem[]
  addItem: (item: MenuItem) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  updateNotes: (id: string, notes: string) => void
  clearCart: () => void
  getSubtotal: () => number
  getTax: () => number
  getTotal: () => number
}

interface UserStore {
  user: User | null
  isAuthenticated: boolean
  wishlist: string[]
  orders: Order[]
  login: (user: User) => void
  logout: () => void
  toggleWishlist: (itemId: string) => void
  addOrder: (order: Order) => void
  updateProfile: (updates: Partial<User>) => void
}

interface AdminStore {
  orders: Order[]
  menu: MenuItem[]
  promos: Promo[]
  addMenuItem: (item: MenuItem) => void
  updateMenuItem: (id: string, item: Partial<MenuItem>) => void
  deleteMenuItem: (id: string) => void
  updateOrderStatus: (orderId: string, status: Order['status']) => void
  addPromo: (promo: Promo) => void
  updatePromo: (id: string, promo: Partial<Promo>) => void
  deletePromo: (id: string) => void
}

export interface Promo {
  id: string
  title: string
  description: string
  image: string
  discount: number
  validUntil: Date
  isActive: boolean
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const items = get().items
        const existingItem = items.find((i) => i.id === item.id)
        if (existingItem) {
          set({
            items: items.map((i) =>
              i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
          })
        } else {
          set({ items: [...items, { ...item, quantity: 1 }] })
        }
      },
      removeItem: (id) => {
        set({ items: get().items.filter((i) => i.id !== id) })
      },
      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id)
        } else {
          set({
            items: get().items.map((i) =>
              i.id === id ? { ...i, quantity } : i
            ),
          })
        }
      },
      updateNotes: (id, notes) => {
        set({
          items: get().items.map((i) =>
            i.id === id ? { ...i, notes } : i
          ),
        })
      },
      clearCart: () => set({ items: [] }),
      getSubtotal: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      getTax: () => get().getSubtotal() * 0.11,
      getTotal: () => get().getSubtotal() + get().getTax(),
    }),
    { name: 'kopi-senja-cart' }
  )
)

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      wishlist: [],
      orders: [],
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
      toggleWishlist: (itemId) => {
        const wishlist = get().wishlist
        if (wishlist.includes(itemId)) {
          set({ wishlist: wishlist.filter((id) => id !== itemId) })
        } else {
          set({ wishlist: [...wishlist, itemId] })
        }
      },
      addOrder: (order) => set({ orders: [...get().orders, order] }),
      updateProfile: (updates) => {
        const user = get().user
        if (user) {
          set({ user: { ...user, ...updates } })
        }
      },
    }),
    { name: 'kopi-senja-user' }
  )
)

// Initial menu data
const initialMenu: MenuItem[] = [
  {
    id: '1',
    name: 'Espresso Signature',
    description: 'Espresso khas Kopi Senja dengan biji pilihan dari dataran tinggi Gayo',
    price: 28000,
    image: '/images/espresso.jpg',
    category: 'coffee',
    rating: 4.9,
    isPopular: true,
  },
  {
    id: '2',
    name: 'Caramel Macchiato',
    description: 'Espresso dengan susu segar dan sirup karamel premium',
    price: 38000,
    image: '/images/caramel-macchiato.jpg',
    category: 'coffee',
    rating: 4.8,
    isPopular: true,
  },
  {
    id: '3',
    name: 'Kopi Susu Gula Aren',
    description: 'Perpaduan sempurna kopi robusta dan gula aren asli',
    price: 25000,
    image: '/images/kopi-susu.jpg',
    category: 'coffee',
    rating: 4.9,
    isPopular: true,
  },
  {
    id: '4',
    name: 'Cold Brew Original',
    description: 'Kopi dingin yang diseduh selama 18 jam untuk rasa yang smooth',
    price: 35000,
    image: '/images/cold-brew.jpg',
    category: 'coffee',
    rating: 4.7,
  },
  {
    id: '5',
    name: 'Cappuccino Classic',
    description: 'Espresso dengan foam susu yang lembut dan creamy',
    price: 32000,
    image: '/images/cappuccino.jpg',
    category: 'coffee',
    rating: 4.8,
  },
  {
    id: '6',
    name: 'Matcha Latte',
    description: 'Matcha premium Uji dengan susu oat yang creamy',
    price: 35000,
    image: '/images/matcha.jpg',
    category: 'non-coffee',
    rating: 4.7,
    isNew: true,
  },
  {
    id: '7',
    name: 'Chocolate Velvet',
    description: 'Cokelat Belgia premium dengan susu segar',
    price: 32000,
    image: '/images/chocolate.jpg',
    category: 'non-coffee',
    rating: 4.6,
  },
  {
    id: '8',
    name: 'Thai Tea Premium',
    description: 'Teh Thailand autentik dengan rempah pilihan',
    price: 28000,
    image: '/images/thai-tea.jpg',
    category: 'non-coffee',
    rating: 4.5,
  },
  {
    id: '9',
    name: 'Fresh Lemon Tea',
    description: 'Teh segar dengan perasan lemon asli',
    price: 22000,
    image: '/images/lemon-tea.jpg',
    category: 'non-coffee',
    rating: 4.4,
  },
  {
    id: '10',
    name: 'Tiramisu Cake',
    description: 'Kue tiramisu dengan espresso dan mascarpone',
    price: 45000,
    image: '/images/tiramisu.jpg',
    category: 'dessert',
    rating: 4.9,
    isPopular: true,
  },
  {
    id: '11',
    name: 'Burnt Cheesecake',
    description: 'Cheesecake panggang dengan tekstur creamy',
    price: 48000,
    image: '/images/cheesecake.jpg',
    category: 'dessert',
    rating: 4.8,
    isNew: true,
  },
  {
    id: '12',
    name: 'Croissant Butter',
    description: 'Croissant renyah dengan butter premium',
    price: 25000,
    image: '/images/croissant.jpg',
    category: 'dessert',
    rating: 4.6,
  },
  {
    id: '13',
    name: 'Truffle Fries',
    description: 'Kentang goreng dengan minyak truffle dan parmesan',
    price: 38000,
    image: '/images/fries.jpg',
    category: 'snack',
    rating: 4.7,
    isPopular: true,
  },
  {
    id: '14',
    name: 'Chicken Wings',
    description: 'Sayap ayam crispy dengan saus pilihan',
    price: 42000,
    image: '/images/wings.jpg',
    category: 'snack',
    rating: 4.6,
  },
  {
    id: '15',
    name: 'Nachos Supreme',
    description: 'Nachos dengan keju leleh, salsa, dan guacamole',
    price: 45000,
    image: '/images/nachos.jpg',
    category: 'snack',
    rating: 4.5,
  },
  {
    id: '16',
    name: 'Affogato',
    description: 'Gelato vanilla dengan shot espresso panas',
    price: 35000,
    image: '/images/affogato.jpg',
    category: 'dessert',
    rating: 4.8,
  },
]

const initialPromos: Promo[] = [
  {
    id: '1',
    title: 'Happy Hour Special',
    description: 'Diskon 30% untuk semua minuman kopi setiap hari kerja pukul 14:00-17:00',
    image: '/images/promo-happy-hour.jpg',
    discount: 30,
    validUntil: new Date('2026-12-31'),
    isActive: true,
  },
  {
    id: '2',
    title: 'Weekend Brunch',
    description: 'Beli 2 kopi + dessert, gratis 1 kopi pilihan di akhir pekan',
    image: '/images/promo-brunch.jpg',
    discount: 0,
    validUntil: new Date('2026-12-31'),
    isActive: true,
  },
  {
    id: '3',
    title: 'Member Exclusive',
    description: 'Diskon 15% untuk semua menu bagi member Kopi Senja',
    image: '/images/promo-member.jpg',
    discount: 15,
    validUntil: new Date('2026-12-31'),
    isActive: true,
  },
]

export const useAdminStore = create<AdminStore>()(
  persist(
    (set, get) => ({
      orders: [],
      menu: initialMenu,
      promos: initialPromos,
      addMenuItem: (item) => set({ menu: [...get().menu, item] }),
      updateMenuItem: (id, updates) => {
        set({
          menu: get().menu.map((item) =>
            item.id === id ? { ...item, ...updates } : item
          ),
        })
      },
      deleteMenuItem: (id) => {
        set({ menu: get().menu.filter((item) => item.id !== id) })
      },
      updateOrderStatus: (orderId, status) => {
        set({
          orders: get().orders.map((order) =>
            order.id === orderId ? { ...order, status } : order
          ),
        })
      },
      addPromo: (promo) => set({ promos: [...get().promos, promo] }),
      updatePromo: (id, updates) => {
        set({
          promos: get().promos.map((promo) =>
            promo.id === id ? { ...promo, ...updates } : promo
          ),
        })
      },
      deletePromo: (id) => {
        set({ promos: get().promos.filter((promo) => promo.id !== id) })
      },
    }),
    { name: 'kopi-senja-admin' }
  )
)
