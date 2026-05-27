"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ShoppingBag } from "lucide-react"
import { useCartStore } from "@/lib/store"
import { formatPrice, cn } from "@/lib/utils"

export function FloatingCartButton() {
  const items = useCartStore((state) => state.items)
  const getTotal = useCartStore((state) => state.getTotal)
  
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  if (itemCount === 0) return null

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:w-auto z-40"
    >
      <Link href="/cart">
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={cn(
            "flex items-center justify-between gap-4 px-5 py-4 rounded-2xl shadow-2xl",
            "bg-primary text-primary-foreground",
            "md:px-6"
          )}
        >
          <div className="flex items-center gap-3">
            <div className="relative">
              <ShoppingBag className="w-6 h-6" />
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center justify-center">
                {itemCount}
              </span>
            </div>
            <div className="hidden md:block">
              <p className="text-sm opacity-90">{itemCount} item</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="font-bold text-lg">
              {formatPrice(getTotal())}
            </span>
            <span className="hidden md:inline text-sm bg-primary-foreground/20 px-3 py-1 rounded-lg">
              Lihat Keranjang
            </span>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}
