import content from "@/content/services.json"
import FAQAccordion from "@/components/FAQAccordion"
import Link from "next/link"

type Props = { params: { slug: string } }

export function generateStaticParams(){
  return content.services.map(s => ({ slug: s.slug }))
}

export default function ServiceDetail({ params }: Props){
  const s = content.services.find(x => x.slug === params.slug)
  if (!s) return <div>Not found</div>
  return (
    <article className="space-y-6">
      <header>
        <h1 className="text-3xl font-semibold">{s.title}</h1>
        <p className="opacity-80 mt-1">{s.summary}</p>
        <div className="text-sm opacity-70 mt-2">Duration: {s.duration} • From {s.fromPrice}</div>
      </header>
      <section className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 bg-white rounded-xl p-6 shadow-card">
          <h2 className="font-medium mb-2">What it does</h2>
          <ul className="list-disc ml-5 space-y-1">{s.benefits.map((b,i)=>(<li key={i}>{b}</li>))}</ul>
          <h2 className="font-medium mt-6 mb-2">Who it’s for / Contraindications</h2>
          <ul className="list-disc ml-5 space-y-1">{s.risks.map((b,i)=>(<li key={i}>{b}</li>))}</ul>
          <h2 className="font-medium mt-6 mb-2">Prep</h2>
          <ul className="list-disc ml-5 space-y-1">{s.prep.map((b,i)=>(<li key={i}>{b}</li>))}</ul>
          <h2 className="font-medium mt-6 mb-2">Aftercare</h2>
          <ul className="list-disc ml-5 space-y-1">{s.aftercare.map((b,i)=>(<li key={i}>{b}</li>))}</ul>
        </div>
        <aside className="space-y-4">
          <div className="bg-white rounded-xl p-6 shadow-card">
            <div className="text-sm opacity-70">Price from</div>
            <div className="text-2xl">{s.fromPrice}</div>
            <Link href={`/book?service=${s.slug}`} className="mt-4 inline-block px-4 py-2 rounded-xl bg-ink text-white">Book Now</Link>
          </div>
          <FAQAccordion items={s.faq} />
        </aside>
      </section>
    </article>
  )
}
