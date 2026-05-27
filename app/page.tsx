"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Star, Coffee, Clock, Award, Users, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MenuCard } from "@/components/menu-card"
import { PromoCarousel } from "@/components/promo-carousel"
import { useAdminStore } from "@/lib/store"

const features = [
  {
    icon: Coffee,
    title: "Biji Premium",
    description: "100% Arabika pilihan dari petani lokal Indonesia",
  },
  {
    icon: Award,
    title: "Roasting Harian",
    description: "Freshly roasted setiap hari untuk cita rasa terbaik",
  },
  {
    icon: Clock,
    title: "Layanan Cepat",
    description: "Pesanan siap dalam 5-10 menit untuk pengalaman terbaik",
  },
  {
    icon: Users,
    title: "Barista Profesional",
    description: "Tim barista berpengalaman siap melayani Anda",
  },
]

const testimonials = [
  {
    name: "Rina Kusuma",
    role: "Food Blogger",
    avatar: "/images/avatar-1.jpg",
    content: "Kopi Senja selalu jadi tempat favorit saya untuk me-time. Kopi susu gula arennya juara banget!",
    rating: 5,
  },
  {
    name: "Budi Santoso",
    role: "Software Engineer",
    avatar: "/images/avatar-2.jpg",
    content: "Tempatnya cozy, WiFi kencang, dan kopinya premium. Perfect untuk WFC!",
    rating: 5,
  },
  {
    name: "Maya Putri",
    role: "Content Creator",
    avatar: "/images/avatar-3.jpg",
    content: "Aesthetic banget buat foto-foto, dan yang paling penting kopinya enak beneran.",
    rating: 5,
  },
]

export default function HomePage() {
  const menu = useAdminStore((state) => state.menu)
  const bestSellers = menu.filter((item) => item.isPopular).slice(0, 4)
  const [heroImageError, setHeroImageError] = useState(false)

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-16 md:pt-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          {!heroImageError ? (
            <Image
              src="/images/hero-coffee.jpg"
              alt="Kopi Senja Atmosphere"
              fill
              className="object-cover"
              priority
              onError={() => setHeroImageError(true)}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary/30 via-accent/20 to-background" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
                Selamat Datang di Kopi Senja
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Nikmati Kopi Terbaik di Setiap{" "}
              <span className="text-primary">Momen</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed"
            >
              Dari biji kopi pilihan hingga secangkir sempurna. Kami menghadirkan 
              pengalaman kopi premium untuk menemani setiap momen berharga Anda.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/menu">
                <Button size="lg" className="text-base">
                  Pesan Sekarang
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="text-base">
                  Tentang Kami
                </Button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex gap-8 mt-12 pt-8 border-t border-border"
            >
              <div>
                <p className="text-3xl font-bold text-primary">15K+</p>
                <p className="text-sm text-muted-foreground">Pelanggan Puas</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">4.9</p>
                <p className="text-sm text-muted-foreground">Rating</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">50+</p>
                <p className="text-sm text-muted-foreground">Menu Pilihan</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Promo Section */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h2 
              className="text-2xl md:text-3xl font-bold mb-2"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Promo Spesial
            </h2>
            <p className="text-muted-foreground">
              Jangan lewatkan penawaran menarik dari kami
            </p>
          </motion.div>
          <PromoCarousel />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 
              className="text-2xl md:text-3xl font-bold mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Mengapa Memilih Kopi Senja?
            </h2>
            <p className="text-muted-foreground">
              Komitmen kami untuk menghadirkan pengalaman kopi terbaik
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center p-6 h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-8"
          >
            <div>
              <h2 
                className="text-2xl md:text-3xl font-bold mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Menu Best Seller
              </h2>
              <p className="text-muted-foreground">
                Favorit pelanggan yang wajib dicoba
              </p>
            </div>
            <Link href="/menu">
              <Button variant="ghost" className="hidden md:flex">
                Lihat Semua Menu
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((item, index) => (
              <MenuCard key={item.id} item={item} index={index} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link href="/menu">
              <Button variant="outline">
                Lihat Semua Menu
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 
              className="text-2xl md:text-3xl font-bold mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Apa Kata Mereka?
            </h2>
            <p className="text-muted-foreground">
              Cerita dari pelanggan setia Kopi Senja
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 h-full">
                  <CardContent className="p-0">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      &quot;{testimonial.content}&quot;
                    </p>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {testimonial.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-sm">{testimonial.name}</p>
                        <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 
              className="text-2xl md:text-3xl font-bold mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Siap Menikmati Kopi Terbaik?
            </h2>
            <p className="text-primary-foreground/80 mb-8">
              Pesan sekarang dan nikmati kopi premium kami. Tersedia untuk 
              Dine In, Take Away, atau Delivery.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/menu">
                <Button size="lg" variant="secondary" className="text-base">
                  Mulai Pesan
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-base border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  Hubungi Kami
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
