"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { CheckCircle2, Home, FileText, Coffee } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Suspense } from "react"

function OrderSuccessContent() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get("id")

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-24 h-24 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle2 className="w-12 h-12 text-success" />
          </motion.div>

          <h1 
            className="text-3xl font-bold mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Pesanan Berhasil!
          </h1>

          <p className="text-muted-foreground mb-8">
            Terima kasih telah memesan di Kopi Senja. Pesanan Anda sedang diproses 
            dan akan segera disiapkan.
          </p>

          {orderId && (
            <Card className="mb-8">
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-2">Order ID</p>
                <p className="text-xl font-bold font-mono">{orderId}</p>
              </CardContent>
            </Card>
          )}

          <div className="space-y-3">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50 text-left">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Coffee className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-sm">Estimasi Waktu</p>
                <p className="text-xs text-muted-foreground">
                  Pesanan Anda akan siap dalam 10-15 menit
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Link href="/" className="flex-1">
              <Button variant="outline" className="w-full">
                <Home className="w-4 h-4 mr-2" />
                Kembali ke Home
              </Button>
            </Link>
            <Link href="/profile/orders" className="flex-1">
              <Button className="w-full">
                <FileText className="w-4 h-4 mr-2" />
                Lihat Pesanan
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="animate-pulse text-center">
          <div className="w-24 h-24 rounded-full bg-muted mx-auto mb-6" />
          <div className="h-8 w-48 bg-muted rounded mx-auto mb-4" />
          <div className="h-4 w-64 bg-muted rounded mx-auto" />
        </div>
      </div>
    }>
      <OrderSuccessContent />
    </Suspense>
  )
}
