import providers from "@/content/providers.json"
import Link from "next/link"

export default function Providers(){
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Providers</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {providers.providers.map(p => (
          <div key={p.name} className="bg-white rounded-xl p-6 shadow-card">
            <div className="h-36 bg-stone rounded-xl mb-3" />
            <h3 className="font-medium">{p.name}</h3>
            <p className="text-sm opacity-80">{p.credentials}</p>
            <p className="text-sm opacity-70 mt-1">Specialties: {p.specialties.join(", ")}</p>
            <Link href="/book" className="inline-block mt-3 px-4 py-2 rounded-xl bg-ink text-white">Book with {p.name.split(' ')[0]}</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
