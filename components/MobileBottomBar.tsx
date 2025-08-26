"use client";
import Link from "next/link";

export default function MobileBottomBar(){
  return (
    <nav className="fixed md:hidden bottom-0 inset-x-0 bg-white border-t border-stone z-40">
      <div className="grid grid-cols-5 text-sm">
        <Link className="py-3 text-center" href="/book">Book</Link>
        <Link className="py-3 text-center" href="/treatments">Services</Link>
        <Link className="py-3 text-center" href="/head-spa">Head Spa</Link>
        <Link className="py-3 text-center" href="/location">Location</Link>
        <Link className="py-3 text-center" href="/account">Account</Link>
      </div>
    </nav>
  )
}
