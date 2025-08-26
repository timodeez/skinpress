"use client";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const nav = [
  { label: "Treatments", href: "/treatments", items: [
    { label: "Injectables (Botox, Filler)", href: "/treatments#injectables" },
    { label: "Skin (Facials, Peels, Microneedling)", href: "/treatments#skin" },
    { label: "Laser (Hair Removal/Resurfacing)", href: "/treatments#laser" },
    { label: "Wellness (IV, B12)", href: "/treatments#wellness" },
  ]},
  { label: "Head Spa", href: "/head-spa", items: [
    { label: "Overview", href: "/head-spa" },
    { label: "Rituals", href: "/head-spa#rituals" },
    { label: "Add-ons", href: "/head-spa#addons" },
    { label: "FAQs", href: "/faqs#headspa" },
  ]},
  { label: "Membership", href: "/membership" },
  { label: "Location", href: "/location" },
  { label: "Providers", href: "/providers" },
  { label: "Before & After", href: "/before-after" },
  { label: "FAQs", href: "/faqs" },
  { label: "Gift Cards/Shop", href: "/gift-cards" },
]

export default function Header(){
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-chalk/80 backdrop-blur border-b border-stone">
      <div className="container h-16 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-wide">Medi • Head Spa</Link>
        <nav className="hidden md:flex items-center gap-6">
          {nav.map((n) => (
            <div key={n.label} className="relative group">
              <Link href={n.href} className="hover:opacity-80">{n.label}</Link>
              {n.items && (
                <div className="absolute left-0 mt-3 hidden group-hover:block bg-white shadow-card p-4 rounded-xl min-w-[280px]">
                  <ul className="text-sm">
                    {n.items.map((it) => (
                      <li key={it.href} className="py-1"><Link href={it.href} className="hover:underline">{it.label}</Link></li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
          <Link href="/book" className="ml-2 inline-flex items-center px-4 py-2 rounded-xl bg-ink text-white hover:opacity-90">Book Now</Link>
        </nav>
        <button className="md:hidden" aria-label="Menu" onClick={()=>setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-stone">
          <div className="container py-4 grid gap-3">
            {nav.map((n)=>(
              <Link key={n.label} href={n.href} className="py-2 block">{n.label}</Link>
            ))}
            <Link href="/book" className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-ink text-white">Book Now</Link>
          </div>
        </div>
      )}
    </header>
  )
}
