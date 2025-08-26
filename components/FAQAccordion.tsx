"use client";
import { useState } from "react";

export default function FAQAccordion({items}:{items:{q:string, a:string}[]}){
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="divide-y divide-stone bg-white rounded-xl shadow-card">
      {items.map((it, idx)=>(
        <details key={idx} open={open===idx} onClick={()=>setOpen(open===idx?null:idx)} className="p-4">
          <summary className="cursor-pointer font-medium">{it.q}</summary>
          <p className="mt-2 text-sm opacity-90">{it.a}</p>
        </details>
      ))}
    </div>
  )
}
