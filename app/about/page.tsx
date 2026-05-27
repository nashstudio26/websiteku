"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Coffee, Users, Award, Heart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const stats = [
  { icon: Coffee, value: "50K+", label: "Cangkir Kopi Tersaji" },
  { icon: Users, value: "10K+", label: "Pelanggan Setia" },
  { icon: Award, value: "15+", label: "Penghargaan" },
  { icon: Heart, value: "100%", label: "Kepuasan Pelanggan" },
]

const team = [
  {
    name: "Andi Prasetyo",
    role: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
    bio: "Pecinta kopi sejak 2010, berpengalaman di industri F&B selama 15 tahun.",
  },
  {
    name: "Sari Dewi",
    role: "Head Barista",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop",
    bio: "Certified Q Grader dengan passion untuk edukasi kopi.",
  },
  {
    name: "Budi Santoso",
    role: "Operations Manager",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop",
    bio: "Expert dalam supply chain dan quality control.",
  },
]

const values = [
  {
    title: "Kualitas Premium",
    description: "Kami hanya menggunakan biji kopi terbaik dari petani lokal Indonesia.",
  },
  {
    title: "Keberlanjutan",
    description: "Komitmen kami untuk mendukung pertanian kopi yang berkelanjutan.",
  },
  {
    title: "Komunitas",
    description: "Membangun komunitas pecinta kopi yang saling mendukung.",
  },
  {
    title: "Inovasi",
    description: "Terus berinovasi dalam menciptakan pengalaman kopi yang unik.",
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-20 pb-12">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1920&h=1080&fit=crop"
          alt="About Kopi Senja"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center text-white px-4"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Tentang Kami</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Perjalanan kami dalam menghadirkan kopi terbaik untuk setiap momen berharga Anda
          </p>
        </motion.div>
      </section>

      <div className="container mx-auto px-4">
        {/* Story Section */}
        <section className="py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Cerita Kami</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Kopi Senja lahir dari kecintaan mendalam terhadap kopi Indonesia. Bermula dari 
                  sebuah kedai kecil di Jakarta pada tahun 2018, kami bermimpi untuk menghadirkan 
                  pengalaman kopi premium yang dapat dinikmati oleh semua orang.
                </p>
                <p>
                  Nama &quot;Senja&quot; terinspirasi dari momen ketenangan saat matahari terbenam, 
                  waktu yang sempurna untuk menikmati secangkir kopi berkualitas. Kami percaya 
                  bahwa setiap cangkir kopi adalah sebuah seni yang patut dihargai.
                </p>
                <p>
                  Kini, dengan lebih dari 10 cabang di seluruh Indonesia, kami terus berkomitmen 
                  untuk menghadirkan kopi terbaik dari petani lokal, dengan proses roasting yang 
                  sempurna dan penyajian yang penuh dedikasi.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-2xl overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&h=800&fit=crop"
                alt="Our Story"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 md:py-24 border-y">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <p className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Values */}
        <section className="py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nilai-Nilai Kami</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Empat pilar utama yang menjadi fondasi dalam setiap hal yang kami lakukan
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full text-center p-6 hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-primary">{index + 1}</span>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="py-16 md:py-24 border-t">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Tim Kami</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Bertemu dengan orang-orang di balik Kopi Senja
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden group">
                  <div className="relative aspect-square">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  <CardContent className="p-6 text-center">
                    <h3 className="font-semibold text-lg">{member.name}</h3>
                    <p className="text-primary text-sm mb-2">{member.role}</p>
                    <p className="text-sm text-muted-foreground">{member.bio}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
