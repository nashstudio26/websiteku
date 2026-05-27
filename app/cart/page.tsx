"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Minus, Plus, Trash2, ShoppingBag, ArrowRight, 
  ArrowLeft, Coffee, X 
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { useCartStore } from "@/lib/store"
import { formatPrice, cn } from "@/lib/utils"

export default function CartPage() {
  const { items, updateQuantity, removeItem, getSubtotal, getTax, getTotal } = useCartStore()
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({})

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center px-4"
        >
          <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 
            className="text-2xl font-bold mb-2"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Keranjang Kosong
          </h2>
          <p className="text-muted-foreground mb-6 max-w-sm">
            Belum ada item di keranjang Anda. Yuk, mulai pesan kopi favorit!
          </p>
          <Link href="/menu">
            <Button size="lg">
              <Coffee className="w-5 h-5 mr-2" />
              Lihat Menu
            </Button>
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-32 md:pb-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link href="/menu">
            <Button variant="ghost" className="pl-0 mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Lanjut Belanja
            </Button>
          </Link>
          <h1 
            className="text-3xl md:text-4xl font-bold"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Keranjang Anda
          </h1>
          <p className="text-muted-foreground mt-2">
            {items.reduce((sum, item) => sum + item.quantity, 0)} item di keranjang
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, height: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Card className="overflow-hidden">
                      <div className="flex gap-4 p-4">
                        {/* Image */}
                        <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-lg overflow-hidden shrink-0 bg-muted">
                          {!imageErrors[item.id] ? (
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              className="object-cover"
                              onError={() => setImageErrors(prev => ({ ...prev, [item.id]: true }))}
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Coffee className="w-8 h-8 text-muted-foreground" />
                            </div>
                          )}
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <Link href={`/menu/${item.id}`}>
                                <h3 className="font-semibold hover:text-primary transition-colors truncate">
                                  {item.name}
                                </h3>
                              </Link>
                              <p className="text-sm text-muted-foreground mt-1">
                                {formatPrice(item.price)} / item
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="shrink-0 text-muted-foreground hover:text-destructive"
                              onClick={() => removeItem(item.id)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>

                          {/* Notes */}
                          {item.notes && (
                            <p className="text-xs text-muted-foreground mt-2 bg-muted px-2 py-1 rounded">
                              Catatan: {item.notes}
                            </p>
                          )}

                          {/* Quantity and Price */}
                          <div className="flex items-center justify-between mt-4">
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              >
                                <Minus className="w-3 h-3" />
                              </Button>
                              <span className="w-8 text-center font-medium">
                                {item.quantity}
                              </span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="w-3 h-3" />
                              </Button>
                            </div>
                            <span className="font-bold text-lg">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:sticky lg:top-24"
            >
              <Card>
                <CardHeader>
                  <CardTitle>Ringkasan Pesanan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Promo Code */}
                  <div className="flex gap-2">
                    <Input placeholder="Kode promo" />
                    <Button variant="outline">Terapkan</Button>
                  </div>

                  <Separator />

                  {/* Summary */}
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>{formatPrice(getSubtotal())}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Pajak (11%)</span>
                      <span>{formatPrice(getTax())}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span className="text-primary">{formatPrice(getTotal())}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link href="/checkout" className="w-full">
                    <Button size="lg" className="w-full">
                      Checkout
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>

              {/* Info */}
              <div className="mt-4 p-4 bg-secondary/50 rounded-xl">
                <p className="text-sm text-muted-foreground">
                  Dengan melanjutkan ke checkout, Anda menyetujui{" "}
                  <Link href="/terms" className="text-primary hover:underline">
                    Syarat & Ketentuan
                  </Link>{" "}
                  yang berlaku.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
