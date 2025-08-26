import rituals from "@/content/rituals.json"
import RitualCard from "@/components/RitualCard"
import Link from "next/link"

export default function HeadSpa(){
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-semibold">Japanese Head Spa</h1>
        <p className="opacity-80 mt-1">Ritual care for scalp health and visible outcomes.</p>
      </header>
      <section id="rituals" className="grid md:grid-cols-2 gap-4">
        {rituals.rituals.map(r => (
          <RitualCard key={r.slug} name={r.name} duration={r.duration} steps={r.steps} />
        ))}
      </section>
      <section id="addons" className="bg-white rounded-xl p-6 shadow-card">
        <h2 className="font-medium text-lg mb-2">Add-ons</h2>
        <ul className="list-disc ml-5 space-y-1">
          <li>LED scalp light</li>
          <li>Scalp microscope analysis</li>
          <li>Neck/shoulder add-on</li>
          <li>Tonic to-go</li>
        </ul>
      </section>
      <div><Link href="/book" className="px-5 py-3 rounded-xl bg-ink text-white">Book Head Spa</Link></div>
    </div>
  )
}
