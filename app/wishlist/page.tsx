"use client"

import { useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { ArrowLeft, Heart, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MenuCard } from "@/components/menu-card"
import { useUserStore, useAdminStore } from "@/lib/store"

export default function WishlistPage() {
  const router = useRouter()
  const { isAuthenticated, wishlist } = useUserStore()
  const menu = useAdminStore((state) => state.menu)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null
  }

  const wishlistItems = menu.filter((item) => wishlist.includes(item.id))

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <div className="mb-8">
            <Link href="/profile">
              <Button variant="ghost" className="pl-0 mb-4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Kembali ke Profil
              </Button>
            </Link>
            <h1 
              className="text-3xl font-bold"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Wishlist Anda
            </h1>
            <p className="text-muted-foreground mt-2">
              {wishlistItems.length} item tersimpan
            </p>
          </div>

          {/* Wishlist Items */}
          {wishlistItems.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-muted-foreground" />
              </div>
              <h2 className="text-lg font-semibold mb-2">Wishlist Kosong</h2>
              <p className="text-muted-foreground mb-4">
                Simpan menu favorit Anda untuk memesan nanti
              </p>
              <Link href="/menu">
                <Button>
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Lihat Menu
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {wishlistItems.map((item, index) => (
                <MenuCard key={item.id} item={item} index={index} />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
