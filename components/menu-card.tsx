"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Star, Heart, Plus, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { useCartStore, useUserStore, type MenuItem } from "@/lib/store"
import { formatPrice, cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

interface MenuCardProps {
  item: MenuItem
  index?: number
}

export function MenuCard({ item, index = 0 }: MenuCardProps) {
  const [imageError, setImageError] = useState(false)
  const addItem = useCartStore((state) => state.addItem)
  const { isAuthenticated, wishlist, toggleWishlist } = useUserStore()
  const { toast } = useToast()

  const isWishlisted = wishlist.includes(item.id)

  const handleAddToCart = () => {
    addItem(item)
    toast({
      title: "Ditambahkan ke keranjang",
      description: `${item.name} berhasil ditambahkan`,
    })
  }

  const handleToggleWishlist = () => {
    if (!isAuthenticated) {
      toast({
        title: "Silakan login",
        description: "Anda perlu login untuk menyimpan wishlist",
        variant: "destructive",
      })
      return
    }
    toggleWishlist(item.id)
    toast({
      title: isWishlisted ? "Dihapus dari wishlist" : "Ditambahkan ke wishlist",
      description: item.name,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
        <Link href={`/menu/${item.id}`}>
          <div className="relative aspect-square overflow-hidden bg-muted">
            {!imageError ? (
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
                <ShoppingBag className="w-12 h-12 text-muted-foreground" />
              </div>
            )}

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {item.isPopular && (
                <Badge className="bg-accent text-accent-foreground">
                  Best Seller
                </Badge>
              )}
              {item.isNew && (
                <Badge variant="secondary">
                  Baru
                </Badge>
              )}
            </div>

            {/* Wishlist Button */}
            <Button
              variant="secondary"
              size="icon"
              className={cn(
                "absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 h-9 w-9",
                isWishlisted && "opacity-100"
              )}
              onClick={(e) => {
                e.preventDefault()
                handleToggleWishlist()
              }}
            >
              <Heart
                className={cn(
                  "w-4 h-4 transition-colors",
                  isWishlisted && "fill-red-500 text-red-500"
                )}
              />
            </Button>

            {/* Quick Add Button */}
            <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
              <Button
                size="sm"
                className="shadow-lg"
                onClick={(e) => {
                  e.preventDefault()
                  handleAddToCart()
                }}
              >
                <Plus className="w-4 h-4 mr-1" />
                Tambah
              </Button>
            </div>
          </div>
        </Link>

        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <Link href={`/menu/${item.id}`}>
                <h3 className="font-semibold text-foreground truncate hover:text-primary transition-colors">
                  {item.name}
                </h3>
              </Link>
              <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                {item.description}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between mt-3">
            <span className="font-bold text-primary text-lg">
              {formatPrice(item.price)}
            </span>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-warning text-warning" />
              <span className="text-sm font-medium">{item.rating}</span>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
