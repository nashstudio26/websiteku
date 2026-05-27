"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Search, Filter, Eye, CheckCircle, Clock, Coffee } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

const orders = [
  {
    id: "ORD-001",
    customer: "Budi Santoso",
    phone: "081234567890",
    type: "Dine In",
    table: "Meja 5",
    items: [
      { name: "Kopi Susu Gula Aren", qty: 2, price: 28000 },
      { name: "Croissant", qty: 1, price: 25000 },
    ],
    total: 81000,
    status: "completed",
    time: "10:30",
    date: "27 Jan 2024",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    id: "ORD-002",
    customer: "Sari Dewi",
    phone: "081234567891",
    type: "Take Away",
    table: "-",
    items: [
      { name: "Es Kopi Latte", qty: 1, price: 32000 },
      { name: "Matcha Latte", qty: 1, price: 35000 },
    ],
    total: 67000,
    status: "brewing",
    time: "10:45",
    date: "27 Jan 2024",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    id: "ORD-003",
    customer: "Ahmad Yani",
    phone: "081234567892",
    type: "Delivery",
    table: "Jl. Sudirman No. 123",
    items: [
      { name: "Cappuccino", qty: 2, price: 30000 },
      { name: "Tiramisu", qty: 2, price: 35000 },
      { name: "Croissant", qty: 2, price: 25000 },
    ],
    total: 180000,
    status: "processing",
    time: "11:00",
    date: "27 Jan 2024",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
  },
  {
    id: "ORD-004",
    customer: "Lisa Permata",
    phone: "081234567893",
    type: "Dine In",
    table: "Meja 2",
    items: [
      { name: "Americano", qty: 1, price: 25000 },
    ],
    total: 25000,
    status: "completed",
    time: "09:15",
    date: "27 Jan 2024",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
  {
    id: "ORD-005",
    customer: "Rendi Pratama",
    phone: "081234567894",
    type: "Take Away",
    table: "-",
    items: [
      { name: "Kopi Susu Gula Aren", qty: 3, price: 28000 },
      { name: "Chocolate Cake", qty: 1, price: 32000 },
    ],
    total: 116000,
    status: "brewing",
    time: "11:15",
    date: "27 Jan 2024",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  },
]

const statusConfig = {
  processing: { 
    label: "Diproses", 
    color: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
    icon: Clock,
  },
  brewing: { 
    label: "Diseduh", 
    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    icon: Coffee,
  },
  completed: { 
    label: "Selesai", 
    color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    icon: CheckCircle,
  },
}

export default function AdminOrders() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState<typeof orders[0] | null>(null)

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    // In real app, this would update the database
    console.log(`Updating order ${orderId} to ${newStatus}`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Pesanan</h1>
        <p className="text-muted-foreground">
          Kelola pesanan masuk dari pelanggan
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Cari pesanan atau nama pelanggan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Filter Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                <SelectItem value="processing">Diproses</SelectItem>
                <SelectItem value="brewing">Diseduh</SelectItem>
                <SelectItem value="completed">Selesai</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Pesanan ({filteredOrders.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">ID Pesanan</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Pelanggan</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Tipe</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Total</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Waktu</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order, index) => {
                  const StatusIcon = statusConfig[order.status as keyof typeof statusConfig].icon
                  return (
                    <motion.tr
                      key={order.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b hover:bg-secondary/50 transition-colors"
                    >
                      <td className="py-3 px-4 font-medium">{order.id}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={order.avatar} alt={order.customer} />
                            <AvatarFallback>{order.customer[0]}</AvatarFallback>
                          </Avatar>
                          <span className="truncate max-w-[120px]">{order.customer}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{order.type}</td>
                      <td className="py-3 px-4 font-medium">
                        Rp {order.total.toLocaleString("id-ID")}
                      </td>
                      <td className="py-3 px-4">
                        <Badge 
                          variant="secondary" 
                          className={cn(
                            "gap-1",
                            statusConfig[order.status as keyof typeof statusConfig].color
                          )}
                        >
                          <StatusIcon className="w-3 h-3" />
                          {statusConfig[order.status as keyof typeof statusConfig].label}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{order.time}</td>
                      <td className="py-3 px-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedOrder(order)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </td>
                    </motion.tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Order Detail Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Detail Pesanan {selectedOrder?.id}</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={selectedOrder.avatar} alt={selectedOrder.customer} />
                  <AvatarFallback>{selectedOrder.customer[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{selectedOrder.customer}</p>
                  <p className="text-sm text-muted-foreground">{selectedOrder.phone}</p>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Tipe Pesanan</p>
                  <p className="font-medium">{selectedOrder.type}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Lokasi</p>
                  <p className="font-medium">{selectedOrder.table}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Waktu</p>
                  <p className="font-medium">{selectedOrder.time}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Tanggal</p>
                  <p className="font-medium">{selectedOrder.date}</p>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <p className="font-medium">Item Pesanan</p>
                {selectedOrder.items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span>{item.qty}x {item.name}</span>
                    <span>Rp {(item.qty * item.price).toLocaleString("id-ID")}</span>
                  </div>
                ))}
                <Separator />
                <div className="flex justify-between font-medium">
                  <span>Total</span>
                  <span>Rp {selectedOrder.total.toLocaleString("id-ID")}</span>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <p className="font-medium text-sm">Update Status</p>
                <div className="flex gap-2">
                  {Object.entries(statusConfig).map(([key, config]) => (
                    <Button
                      key={key}
                      variant={selectedOrder.status === key ? "default" : "outline"}
                      size="sm"
                      className="flex-1"
                      onClick={() => updateOrderStatus(selectedOrder.id, key)}
                    >
                      {config.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
