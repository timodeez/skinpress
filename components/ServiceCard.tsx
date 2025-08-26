import Link from "next/link";

export default function ServiceCard({title, summary, duration, fromPrice, href}:{title:string, summary:string, duration:string, fromPrice:string, href:string}){
  return (
    <div className="bg-white rounded-xl p-5 shadow-card">
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-sm opacity-80 mt-1">{summary}</p>
      <div className="flex items-center gap-3 text-sm mt-3 opacity-80">
        <span>{duration}</span>
        <span>•</span>
        <span>From {fromPrice}</span>
      </div>
      <Link href={href} className="inline-block mt-4 px-4 py-2 rounded-xl bg-ink text-white">Book</Link>
    </div>
  )
}
