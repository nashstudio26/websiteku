"use client"

import { motion } from "framer-motion"
import { 
  TrendingUp, 
  ShoppingBag, 
  DollarSign, 
  Users,
  Coffee,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

const stats = [
  {
    title: "Total Penjualan",
    value: "Rp 12.5M",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
  },
  {
    title: "Total Pesanan",
    value: "1,234",
    change: "+8.2%",
    trend: "up",
    icon: ShoppingBag,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    title: "Pelanggan Baru",
    value: "89",
    change: "-2.4%",
    trend: "down",
    icon: Users,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
  {
    title: "Menu Terjual",
    value: "456",
    change: "+15.3%",
    trend: "up",
    icon: Coffee,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
  },
]

const recentOrders = [
  {
    id: "ORD-001",
    customer: "Budi Santoso",
    items: 3,
    total: "Rp 85.000",
    status: "completed",
    time: "5 menit lalu",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    id: "ORD-002",
    customer: "Sari Dewi",
    items: 2,
    total: "Rp 54.000",
    status: "brewing",
    time: "12 menit lalu",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    id: "ORD-003",
    customer: "Ahmad Yani",
    items: 5,
    total: "Rp 142.000",
    status: "processing",
    time: "18 menit lalu",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
  },
  {
    id: "ORD-004",
    customer: "Lisa Permata",
    items: 1,
    total: "Rp 28.000",
    status: "completed",
    time: "25 menit lalu",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
]

const topProducts = [
  { name: "Kopi Susu Gula Aren", sales: 234, revenue: "Rp 5.6M" },
  { name: "Es Kopi Latte", sales: 189, revenue: "Rp 4.5M" },
  { name: "Cappuccino", sales: 156, revenue: "Rp 3.9M" },
  { name: "Matcha Latte", sales: 134, revenue: "Rp 3.2M" },
  { name: "Croissant", sales: 98, revenue: "Rp 1.9M" },
]

const statusConfig = {
  processing: { label: "Diproses", color: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400" },
  brewing: { label: "Diseduh", color: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
  completed: { label: "Selesai", color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
}

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Selamat datang kembali, Admin!
          </p>
        </div>
        <Button className="gap-2">
          <TrendingUp className="w-4 h-4" />
          Lihat Laporan
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", stat.bgColor)}>
                    <stat.icon className={cn("w-6 h-6", stat.color)} />
                  </div>
                  <div className={cn(
                    "flex items-center gap-1 text-sm font-medium",
                    stat.trend === "up" ? "text-emerald-500" : "text-red-500"
                  )}>
                    {stat.trend === "up" ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4" />
                    )}
                    {stat.change}
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Pesanan Terbaru</CardTitle>
            <Button variant="ghost" size="sm">
              Lihat Semua
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order, index) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <Avatar>
                    <AvatarImage src={order.avatar} alt={order.customer} />
                    <AvatarFallback>{order.customer[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium truncate">{order.customer}</p>
                      <Badge variant="secondary" className={statusConfig[order.status as keyof typeof statusConfig].color}>
                        {statusConfig[order.status as keyof typeof statusConfig].label}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {order.id} • {order.items} item • {order.time}
                    </p>
                  </div>
                  <p className="font-semibold text-sm">{order.total}</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle>Produk Terlaris</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <motion.div
                  key={product.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{product.name}</p>
                    <p className="text-xs text-muted-foreground">{product.sales} terjual</p>
                  </div>
                  <p className="text-sm font-semibold">{product.revenue}</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
