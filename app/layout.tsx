import "./globals.css"
import type { Metadata } from "next"
import Header from "@/components/Header"
import MobileBottomBar from "@/components/MobileBottomBar"
import Announcement from "@/components/Announcement"

export const metadata: Metadata = {
  title: "Medi & Head Spa – Serene care, clinical results",
  description: "Boutique Medi & Japanese Head Spa in Anaheim. Book online for Head Spa rituals, Botox, Fillers, Facials, and more."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Announcement />
        <Header />
        <main className="container py-10">
          {children}
        </main>
        <footer className="container py-10 text-sm opacity-80">
          <div className="border-t border-stone pt-6 grid md:grid-cols-3 gap-6">
            <div>© {new Date().getFullYear()} Medi • Head Spa</div>
            <div>Financing available (CareCredit / Cherry)</div>
            <div className="text-right">Made with love.</div>
          </div>
        </footer>
        <MobileBottomBar />
      </body>
    </html>
  )
}
