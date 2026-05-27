"use client"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Plus, Pencil, Trash2, Calendar, Percent } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const promos = [
  {
    id: "1",
    title: "Happy Hour 50% OFF",
    description: "Diskon 50% untuk semua minuman kopi setiap hari pukul 14:00 - 17:00",
    discount: 50,
    code: "HAPPYHOUR50",
    validFrom: "2024-01-01",
    validUntil: "2024-03-31",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=400&fit=crop",
    isActive: true,
  },
  {
    id: "2",
    title: "Weekend Brunch Deal",
    description: "Beli 2 minuman + 1 dessert, dapat diskon 30% total",
    discount: 30,
    code: "BRUNCH30",
    validFrom: "2024-01-01",
    validUntil: "2024-06-30",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&h=400&fit=crop",
    isActive: true,
  },
  {
    id: "3",
    title: "New Member Welcome",
    description: "Diskon 25% untuk pembelian pertama member baru",
    discount: 25,
    code: "WELCOME25",
    validFrom: "2024-01-01",
    validUntil: "2024-12-31",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=400&fit=crop",
    isActive: true,
  },
]

export default function AdminPromo() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingPromo, setEditingPromo] = useState<typeof promos[0] | null>(null)

  const handleSave = () => {
    setIsAddDialogOpen(false)
    setEditingPromo(null)
  }

  const handleDelete = (id: string) => {
    console.log("Deleting promo:", id)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Promo</h1>
          <p className="text-muted-foreground">
            Kelola promo dan diskon
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Tambah Promo
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Tambah Promo Baru</DialogTitle>
            </DialogHeader>
            <PromoForm onSave={handleSave} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Promo Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {promos.map((promo, index) => (
          <motion.div
            key={promo.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="overflow-hidden">
              <div className="relative aspect-[2/1]">
                <Image
                  src={promo.image}
                  alt={promo.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4">
                  <Badge className={promo.isActive ? "bg-emerald-500" : "bg-red-500"}>
                    {promo.isActive ? "Aktif" : "Tidak Aktif"}
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-xl font-bold mb-1">{promo.title}</h3>
                  <p className="text-sm text-white/80 line-clamp-2">{promo.description}</p>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex flex-wrap gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Percent className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">{promo.discount}% OFF</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      {new Date(promo.validFrom).toLocaleDateString("id-ID")} - {new Date(promo.validUntil).toLocaleDateString("id-ID")}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="bg-secondary px-3 py-1.5 rounded-lg">
                    <code className="text-sm font-mono font-bold">{promo.code}</code>
                  </div>
                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => setEditingPromo(promo)}
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>Edit Promo</DialogTitle>
                        </DialogHeader>
                        <PromoForm promo={editingPromo || promo} onSave={handleSave} />
                      </DialogContent>
                    </Dialog>
                    <Button
                      size="icon"
                      variant="destructive"
                      onClick={() => handleDelete(promo.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function PromoForm({ 
  promo, 
  onSave 
}: { 
  promo?: typeof promos[0] | null
  onSave: () => void 
}) {
  const [formData, setFormData] = useState({
    title: promo?.title || "",
    description: promo?.description || "",
    discount: promo?.discount || 0,
    code: promo?.code || "",
    validFrom: promo?.validFrom || "",
    validUntil: promo?.validUntil || "",
    image: promo?.image || "",
  })

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Judul Promo</Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="Contoh: Happy Hour 50% OFF"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Deskripsi</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Deskripsi promo"
          rows={3}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="discount">Diskon (%)</Label>
          <Input
            id="discount"
            type="number"
            value={formData.discount}
            onChange={(e) => setFormData({ ...formData, discount: parseInt(e.target.value) || 0 })}
            placeholder="50"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="code">Kode Promo</Label>
          <Input
            id="code"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
            placeholder="HAPPYHOUR50"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="validFrom">Berlaku Dari</Label>
          <Input
            id="validFrom"
            type="date"
            value={formData.validFrom}
            onChange={(e) => setFormData({ ...formData, validFrom: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="validUntil">Berlaku Sampai</Label>
          <Input
            id="validUntil"
            type="date"
            value={formData.validUntil}
            onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="image">URL Gambar</Label>
        <Input
          id="image"
          value={formData.image}
          onChange={(e) => setFormData({ ...formData, image: e.target.value })}
          placeholder="https://..."
        />
      </div>

      <Button className="w-full" onClick={onSave}>
        Simpan Promo
      </Button>
    </div>
  )
}
