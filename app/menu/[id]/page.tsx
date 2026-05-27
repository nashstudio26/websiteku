"use client"

import { useState, use } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { 
  ArrowLeft, Star, Heart, Minus, Plus, ShoppingBag, 
  Check, Coffee 
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { MenuCard } from "@/components/menu-card"
import { useCartStore, useUserStore, useAdminStore } from "@/lib/store"
import { formatPrice, cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

export default function MenuDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const menu = useAdminStore((state) => state.menu)
  const item = menu.find((m) => m.id === id)
  const relatedItems = menu.filter((m) => m.category === item?.category && m.id !== id).slice(0, 4)
  
  const [quantity, setQuantity] = useState(1)
  const [notes, setNotes] = useState("")
  const [imageError, setImageError] = useState(false)
  
  const addItem = useCartStore((state) => state.addItem)
  const { isAuthenticated, wishlist, toggleWishlist } = useUserStore()
  const { toast } = useToast()

  if (!item) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <Coffee className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h2 className="text-xl font-semibold mb-2">Menu Tidak Ditemukan</h2>
          <p className="text-muted-foreground mb-4">Maaf, menu yang Anda cari tidak tersedia</p>
          <Link href="/menu">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali ke Menu
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const isWishlisted = wishlist.includes(item.id)

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(item)
    }
    if (notes) {
      // Notes will be handled in a full implementation
    }
    toast({
      title: "Ditambahkan ke keranjang",
      description: `${quantity}x ${item.name} berhasil ditambahkan`,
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
  }

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-24">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-6"
        >
          <Link href="/menu">
            <Button variant="ghost" className="pl-0">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali ke Menu
            </Button>
          </Link>
        </motion.div>

        {/* Product Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted">
              {!imageError ? (
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  priority
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
                  <ShoppingBag className="w-24 h-24 text-muted-foreground" />
                </div>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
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

              {/* Wishlist */}
              <Button
                variant="secondary"
                size="icon"
                className={cn(
                  "absolute top-4 right-4 h-10 w-10",
                  isWishlisted && "bg-red-50 hover:bg-red-100 dark:bg-red-950 dark:hover:bg-red-900"
                )}
                onClick={handleToggleWishlist}
              >
                <Heart
                  className={cn(
                    "w-5 h-5",
                    isWishlisted && "fill-red-500 text-red-500"
                  )}
                />
              </Button>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="capitalize">
                {item.category === "non-coffee" ? "Non-Coffee" : item.category}
              </Badge>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-warning text-warning" />
                <span className="font-medium">{item.rating}</span>
              </div>
            </div>

            <h1 
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {item.name}
            </h1>

            <p className="text-muted-foreground leading-relaxed mb-6">
              {item.description}
            </p>

            <div className="text-3xl font-bold text-primary mb-8">
              {formatPrice(item.price)}
            </div>

            <Separator className="my-6" />

            {/* Quantity */}
            <div className="mb-6">
              <Label className="mb-3 block">Jumlah</Label>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="text-xl font-semibold w-12 text-center">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Notes */}
            <div className="mb-8">
              <Label htmlFor="notes" className="mb-3 block">
                Catatan (Opsional)
              </Label>
              <Textarea
                id="notes"
                placeholder="Contoh: Less sugar, extra shot, dll."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="resize-none"
              />
            </div>

            {/* Add to Cart */}
            <Card className="p-4 bg-secondary/50">
              <div className="flex items-center justify-between mb-4">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-2xl font-bold">
                  {formatPrice(item.price * quantity)}
                </span>
              </div>
              <Button 
                size="lg" 
                className="w-full text-base"
                onClick={handleAddToCart}
              >
                <ShoppingBag className="w-5 h-5 mr-2" />
                Tambah ke Keranjang
              </Button>
            </Card>

            {/* Features */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                "Biji kopi premium",
                "Freshly made",
                "Tanpa pengawet",
                "Bisa custom",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center">
                    <Check className="w-3 h-3 text-success" />
                  </div>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related Items */}
        {relatedItems.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-16 md:mt-24"
          >
            <h2 
              className="text-2xl font-bold mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Menu Lainnya
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedItems.map((relatedItem, index) => (
                <MenuCard key={relatedItem.id} item={relatedItem} index={index} />
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  )
}
