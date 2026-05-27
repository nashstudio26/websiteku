import type { Metadata, Viewport } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Toaster } from "@/components/ui/toaster"
import { FloatingCartButton } from "@/components/floating-cart-button"
import "./globals.css"

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
})

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Kopi Senja - Nikmati Kopi Terbaik di Setiap Momen",
  description: "Kopi Senja menghadirkan pengalaman kopi premium dengan biji pilihan dari petani lokal Indonesia. Pesan sekarang untuk menikmati kopi berkualitas tinggi.",
  keywords: ["kopi", "coffee", "cafe", "jakarta", "indonesia", "premium coffee", "kopi senja"],
  authors: [{ name: "Kopi Senja" }],
  openGraph: {
    title: "Kopi Senja - Nikmati Kopi Terbaik di Setiap Momen",
    description: "Kopi Senja menghadirkan pengalaman kopi premium dengan biji pilihan dari petani lokal Indonesia.",
    type: "website",
    locale: "id_ID",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF7F2" },
    { media: "(prefers-color-scheme: dark)", color: "#1A1512" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${playfair.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <FloatingCartButton />
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
