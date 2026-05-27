"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { 
  ArrowLeft, CreditCard, MapPin, User, Phone, 
  StickyNote, CheckCircle2, Store, Package, Truck,
  Loader2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { useCartStore, useUserStore, useAdminStore, type Order } from "@/lib/store"
import { formatPrice, cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

const orderTypes = [
  { value: "dine-in", label: "Dine In", icon: Store, description: "Makan di tempat" },
  { value: "take-away", label: "Take Away", icon: Package, description: "Dibawa pulang" },
  { value: "delivery", label: "Delivery", icon: Truck, description: "Diantar ke alamat" },
]

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getSubtotal, getTax, getTotal, clearCart } = useCartStore()
  const { user, addOrder } = useUserStore()
  const adminStore = useAdminStore()
  const { toast } = useToast()

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderType, setOrderType] = useState<"dine-in" | "take-away" | "delivery">("dine-in")
  const [formData, setFormData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    tableNumber: "",
    address: "",
    notes: "",
  })

  if (items.length === 0) {
    router.push("/cart")
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.phone) {
      toast({
        title: "Lengkapi data",
        description: "Nama dan nomor telepon wajib diisi",
        variant: "destructive",
      })
      return
    }

    if (orderType === "dine-in" && !formData.tableNumber) {
      toast({
        title: "Lengkapi data",
        description: "Nomor meja wajib diisi untuk Dine In",
        variant: "destructive",
      })
      return
    }

    if (orderType === "delivery" && !formData.address) {
      toast({
        title: "Lengkapi data",
        description: "Alamat wajib diisi untuk Delivery",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      userId: user?.id || "guest",
      items: [...items],
      subtotal: getSubtotal(),
      tax: getTax(),
      total: getTotal(),
      status: "processing",
      orderType,
      tableNumber: formData.tableNumber,
      address: formData.address,
      notes: formData.notes,
      customerName: formData.name,
      customerPhone: formData.phone,
      createdAt: new Date(),
    }

    // Add to user orders and admin orders
    addOrder(newOrder)
    adminStore.orders = [...adminStore.orders, newOrder]
    
    clearCart()

    toast({
      title: "Pesanan berhasil!",
      description: `Order ID: ${newOrder.id}`,
      variant: "success",
    })

    router.push(`/order-success?id=${newOrder.id}`)
  }

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link href="/cart">
            <Button variant="ghost" className="pl-0 mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali ke Keranjang
            </Button>
          </Link>
          <h1 
            className="text-3xl md:text-4xl font-bold"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Checkout
          </h1>
        </motion.div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order Type */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="w-5 h-5" />
                      Tipe Pesanan
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <RadioGroup
                      value={orderType}
                      onValueChange={(v) => setOrderType(v as typeof orderType)}
                      className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                    >
                      {orderTypes.map((type) => (
                        <Label
                          key={type.value}
                          htmlFor={type.value}
                          className={cn(
                            "flex flex-col items-center gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all",
                            orderType === type.value
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          )}
                        >
                          <RadioGroupItem
                            value={type.value}
                            id={type.value}
                            className="sr-only"
                          />
                          <type.icon className={cn(
                            "w-6 h-6",
                            orderType === type.value ? "text-primary" : "text-muted-foreground"
                          )} />
                          <span className="font-medium">{type.label}</span>
                          <span className="text-xs text-muted-foreground">{type.description}</span>
                        </Label>
                      ))}
                    </RadioGroup>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Customer Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-5 h-5" />
                      Informasi Pemesan
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nama Lengkap *</Label>
                        <Input
                          id="name"
                          placeholder="Masukkan nama"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Nomor Telepon *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="08xxxxxxxxxx"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    {orderType === "dine-in" && (
                      <div className="space-y-2">
                        <Label htmlFor="table">Nomor Meja *</Label>
                        <Input
                          id="table"
                          placeholder="Contoh: 12"
                          value={formData.tableNumber}
                          onChange={(e) => setFormData({ ...formData, tableNumber: e.target.value })}
                          required
                        />
                      </div>
                    )}

                    {orderType === "delivery" && (
                      <div className="space-y-2">
                        <Label htmlFor="address">Alamat Lengkap *</Label>
                        <Textarea
                          id="address"
                          placeholder="Masukkan alamat lengkap untuk pengiriman"
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          required
                        />
                      </div>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="notes">Catatan Pesanan (Opsional)</Label>
                      <Textarea
                        id="notes"
                        placeholder="Tambahkan catatan untuk pesanan Anda"
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Payment Method */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="w-5 h-5" />
                      Metode Pembayaran
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="p-4 border-2 border-primary rounded-xl bg-primary/5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <CreditCard className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">Bayar di Kasir</p>
                          <p className="text-sm text-muted-foreground">
                            Pembayaran dilakukan setelah pesanan selesai
                          </p>
                        </div>
                        <CheckCircle2 className="w-5 h-5 text-primary ml-auto" />
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">
                      * Metode pembayaran lainnya akan segera tersedia
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="lg:sticky lg:top-24"
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Ringkasan Pesanan</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Items */}
                    <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                      {items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            {item.name} x{item.quantity}
                          </span>
                          <span>{formatPrice(item.price * item.quantity)}</span>
                        </div>
                      ))}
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
                      {orderType === "delivery" && (
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Ongkir</span>
                          <span className="text-success">Gratis</span>
                        </div>
                      )}
                      <Separator />
                      <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span className="text-primary">{formatPrice(getTotal())}</span>
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Memproses...
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-5 h-5 mr-2" />
                          Konfirmasi Pesanan
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
