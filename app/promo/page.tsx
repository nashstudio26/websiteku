"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Calendar, Percent, Copy, Check } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

const promos = [
  {
    id: "1",
    title: "Happy Hour 50% OFF",
    description: "Diskon 50% untuk semua minuman kopi setiap hari pukul 14:00 - 17:00. Berlaku untuk semua jenis kopi, mulai dari espresso hingga specialty coffee.",
    discount: 50,
    code: "HAPPYHOUR50",
    validFrom: "2024-01-01",
    validUntil: "2024-03-31",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=400&fit=crop",
    terms: [
      "Berlaku setiap hari pukul 14:00 - 17:00",
      "Maksimal diskon Rp 50.000 per transaksi",
      "Tidak dapat digabung dengan promo lain",
      "Berlaku untuk pembelian di tempat dan take away",
    ],
  },
  {
    id: "2",
    title: "Weekend Brunch Deal",
    description: "Beli 2 minuman + 1 dessert, dapat diskon 30% total. Nikmati akhir pekan yang menyenangkan bersama orang tersayang.",
    discount: 30,
    code: "BRUNCH30",
    validFrom: "2024-01-01",
    validUntil: "2024-06-30",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&h=400&fit=crop",
    terms: [
      "Berlaku setiap Sabtu dan Minggu",
      "Minimum pembelian 2 minuman + 1 dessert",
      "Maksimal diskon Rp 75.000 per transaksi",
      "Berlaku untuk dine in saja",
    ],
  },
  {
    id: "3",
    title: "New Member Welcome",
    description: "Diskon 25% untuk pembelian pertama member baru. Daftar sekarang dan nikmati kopi premium dengan harga spesial.",
    discount: 25,
    code: "WELCOME25",
    validFrom: "2024-01-01",
    validUntil: "2024-12-31",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=400&fit=crop",
    terms: [
      "Hanya untuk member baru",
      "Berlaku untuk pembelian pertama saja",
      "Tidak ada minimum pembelian",
      "Berlaku untuk semua jenis produk",
    ],
  },
  {
    id: "4",
    title: "Student Discount",
    description: "Diskon 20% khusus untuk pelajar dan mahasiswa dengan menunjukkan kartu pelajar atau kartu mahasiswa yang masih berlaku.",
    discount: 20,
    code: "STUDENT20",
    validFrom: "2024-01-01",
    validUntil: "2024-12-31",
    image: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&h=400&fit=crop",
    terms: [
      "Wajib menunjukkan kartu pelajar/mahasiswa",
      "Berlaku setiap hari",
      "Maksimal diskon Rp 30.000 per transaksi",
      "Tidak dapat digabung dengan promo lain",
    ],
  },
]

export default function PromoPage() {
  const { toast } = useToast()
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(code)
    toast({
      title: "Kode disalin!",
      description: `Kode promo ${code} telah disalin ke clipboard.`,
    })
    setTimeout(() => setCopiedCode(null), 2000)
  }

  return (
    <main className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Promo Spesial</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Nikmati berbagai promo menarik dari Kopi Senja. Jangan lewatkan kesempatan untuk 
            menikmati kopi premium dengan harga spesial!
          </p>
        </motion.div>

        {/* Promo Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {promos.map((promo, index) => (
            <motion.div
              key={promo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden h-full">
                <div className="relative aspect-[2/1]">
                  <Image
                    src={promo.image}
                    alt={promo.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary text-primary-foreground text-lg px-3 py-1">
                      {promo.discount}% OFF
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-2xl font-bold mb-1">{promo.title}</h3>
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <p className="text-muted-foreground">{promo.description}</p>
                  
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span className="text-muted-foreground">
                        {new Date(promo.validFrom).toLocaleDateString("id-ID")} - {new Date(promo.validUntil).toLocaleDateString("id-ID")}
                      </span>
                    </div>
                  </div>

                  <div className="bg-secondary/50 rounded-lg p-4">
                    <p className="text-sm text-muted-foreground mb-2">Kode Promo:</p>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 text-lg font-mono font-bold bg-background px-4 py-2 rounded-lg text-center">
                        {promo.code}
                      </code>
                      <Button
                        size="icon"
                        variant="outline"
                        onClick={() => copyCode(promo.code)}
                      >
                        {copiedCode === promo.code ? (
                          <Check className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium mb-2">Syarat & Ketentuan:</p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {promo.terms.map((term, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                          {term}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  )
}
