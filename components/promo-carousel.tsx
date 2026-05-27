"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAdminStore, type Promo } from "@/lib/store"
import { cn } from "@/lib/utils"

export function PromoCarousel() {
  const promos = useAdminStore((state) => state.promos.filter((p) => p.isActive))
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ])
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({})

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on("select", onSelect)
    return () => {
      emblaApi.off("select", onSelect)
    }
  }, [emblaApi, onSelect])

  if (promos.length === 0) return null

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
        <div className="flex">
          {promos.map((promo, index) => (
            <div
              key={promo.id}
              className="flex-[0_0_100%] min-w-0"
            >
              <PromoSlide 
                promo={promo} 
                isActive={index === selectedIndex}
                imageError={imageErrors[promo.id]}
                onImageError={() => setImageErrors(prev => ({ ...prev, [promo.id]: true }))}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <Button
        variant="secondary"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full shadow-lg opacity-80 hover:opacity-100"
        onClick={scrollPrev}
      >
        <ChevronLeft className="w-5 h-5" />
      </Button>
      <Button
        variant="secondary"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full shadow-lg opacity-80 hover:opacity-100"
        onClick={scrollNext}
      >
        <ChevronRight className="w-5 h-5" />
      </Button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {promos.map((_, index) => (
          <button
            key={index}
            className={cn(
              "w-2 h-2 rounded-full transition-all",
              index === selectedIndex
                ? "bg-white w-6"
                : "bg-white/50"
            )}
            onClick={() => emblaApi?.scrollTo(index)}
          />
        ))}
      </div>
    </div>
  )
}

function PromoSlide({ 
  promo, 
  isActive,
  imageError,
  onImageError
}: { 
  promo: Promo
  isActive: boolean
  imageError?: boolean
  onImageError: () => void
}) {
  return (
    <div className="relative aspect-[21/9] md:aspect-[21/7] overflow-hidden rounded-2xl">
      {!imageError ? (
        <Image
          src={promo.image}
          alt={promo.title}
          fill
          className="object-cover"
          onError={onImageError}
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-primary to-accent" />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
      
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : -30 }}
        transition={{ duration: 0.5 }}
        className="absolute inset-0 flex flex-col justify-center p-6 md:p-12 lg:p-16"
      >
        {promo.discount > 0 && (
          <Badge className="w-fit mb-3 bg-accent text-accent-foreground">
            Diskon {promo.discount}%
          </Badge>
        )}
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-2 md:mb-4 text-pretty">
          {promo.title}
        </h2>
        <p className="text-white/90 text-sm md:text-lg max-w-lg mb-4 md:mb-6 line-clamp-2">
          {promo.description}
        </p>
        <Link href="/promo">
          <Button size="lg" variant="accent" className="w-fit">
            Lihat Promo
          </Button>
        </Link>
      </motion.div>
    </div>
  )
}
