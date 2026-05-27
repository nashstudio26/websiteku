"use client"

import { useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { ArrowLeft, ShoppingBag, Clock, CheckCircle2, Coffee, Loader } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useUserStore } from "@/lib/store"
import { formatPrice, formatDate, cn } from "@/lib/utils"

const statusConfig = {
  processing: { label: "Diproses", icon: Clock, color: "bg-warning text-warning" },
  brewing: { label: "Diseduh", icon: Coffee, color: "bg-accent text-accent" },
  completed: { label: "Selesai", icon: CheckCircle2, color: "bg-success text-success" },
  cancelled: { label: "Dibatalkan", icon: Loader, color: "bg-destructive text-destructive" },
}

export default function OrdersPage() {
  const router = useRouter()
  const { isAuthenticated, orders } = useUserStore()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null
  }

  const sortedOrders = [...orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto"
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
              Riwayat Pesanan
            </h1>
          </div>

          {/* Orders List */}
          {sortedOrders.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="w-8 h-8 text-muted-foreground" />
              </div>
              <h2 className="text-lg font-semibold mb-2">Belum Ada Pesanan</h2>
              <p className="text-muted-foreground mb-4">
                Mulai pesan kopi favorit Anda sekarang!
              </p>
              <Link href="/menu">
                <Button>Lihat Menu</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {sortedOrders.map((order, index) => {
                const status = statusConfig[order.status]
                return (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card>
                      <CardContent className="p-4 md:p-6">
                        {/* Header */}
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <p className="font-mono text-sm text-muted-foreground">
                              {order.id}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {formatDate(new Date(order.createdAt))}
                            </p>
                          </div>
                          <Badge 
                            variant="outline"
                            className={cn("gap-1", status.color.replace("bg-", "border-"))}
                          >
                            <status.icon className="w-3 h-3" />
                            {status.label}
                          </Badge>
                        </div>

                        {/* Items */}
                        <div className="space-y-2 mb-4">
                          {order.items.slice(0, 3).map((item) => (
                            <div key={item.id} className="flex justify-between text-sm">
                              <span className="text-muted-foreground">
                                {item.name} x{item.quantity}
                              </span>
                              <span>{formatPrice(item.price * item.quantity)}</span>
                            </div>
                          ))}
                          {order.items.length > 3 && (
                            <p className="text-xs text-muted-foreground">
                              +{order.items.length - 3} item lainnya
                            </p>
                          )}
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-between pt-4 border-t">
                          <div className="text-sm">
                            <span className="text-muted-foreground">Total: </span>
                            <span className="font-bold text-primary">
                              {formatPrice(order.total)}
                            </span>
                          </div>
                          <Badge variant="secondary" className="capitalize">
                            {order.orderType.replace("-", " ")}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
