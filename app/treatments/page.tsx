import Link from "next/link"
import content from "@/content/services.json"

export default function Treatments(){
  const groups = ["injectables","skin","laser","wellness"] as const
  const byCat = Object.fromEntries(groups.map(g => [g, content.services.filter(s => s.category === g)]))

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-semibold">Treatments</h1>
        <p className="opacity-80 mt-1">Browse by category or goal. Transparent pricing and downtime.</p>
      </header>

      {groups.map((g) => (
        <section key={g} id={g}>
          <h2 className="text-xl font-semibold mb-3 capitalize">{g}</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {byCat[g].map(s => (
              <Link key={s.slug} href={`/treatments/${s.slug}`} className="bg-white rounded-xl p-5 shadow-card block">
                <h3 className="font-medium">{s.title}</h3>
                <p className="text-sm opacity-80 mt-1">{s.summary}</p>
                <div className="text-sm opacity-70 mt-2">Duration: {s.duration} • From {s.fromPrice}</div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
