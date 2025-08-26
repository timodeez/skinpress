import Link from "next/link"
import ServiceCard from "@/components/ServiceCard"
import StepsTimeline from "@/components/StepsTimeline"
import content from "@/content/services.json"

export default function Home(){
  const popular = content.services.slice(0,6)
  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="text-4xl md:text-6xl font-semibold">Medi & Japanese Head Spa in Anaheim</h1>
        <p className="mt-3 text-lg opacity-80">Serene care, clinical results.</p>
        <div className="mt-6 flex gap-3 justify-center">
          <Link href="/book" className="px-5 py-3 rounded-xl bg-ink text-white">Book Now</Link>
          <Link href="/head-spa" className="px-5 py-3 rounded-xl border border-stone">Explore Head Spa</Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Choose your path</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-6 shadow-card">
            <h3 className="font-medium">I know what I want</h3>
            <p className="text-sm opacity-80 mt-1">Browse our most popular treatments and book instantly.</p>
            <Link href="/treatments" className="inline-block mt-4 underline">View treatments</Link>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-card">
            <h3 className="font-medium">Help me choose (free consult)</h3>
            <p className="text-sm opacity-80 mt-1">Unsure? Book a complimentary consult and get a plan.</p>
            <Link href="/book" className="inline-block mt-4 underline">Book a consult</Link>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-card">
            <h3 className="font-medium">Head Spa rituals</h3>
            <p className="text-sm opacity-80 mt-1">Japanese Head Spa experiences for detox, hydration, and growth.</p>
            <Link href="/head-spa" className="inline-block mt-4 underline">Explore rituals</Link>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Popular services</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {popular.map(s => (
            <ServiceCard key={s.slug} title={s.title} summary={s.summary} duration={s.duration} fromPrice={s.fromPrice} href={`/treatments/${s.slug}`} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Head Spa, step by step</h2>
        <StepsTimeline steps={["Analyze", "Cleanse", "Massage", "Treat", "Finish"]} />
      </section>

      <section className="grid md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-card">
          <h3 className="font-medium">Memberships</h3>
          <p className="text-sm opacity-80 mt-1">Simple tiers with rollover credits and member perks.</p>
          <Link href="/membership" className="inline-block mt-4 underline">See memberships</Link>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-card">
          <h3 className="font-medium">Financing</h3>
          <p className="text-sm opacity-80 mt-1">We accept CareCredit and Cherry for flexible payments.</p>
          <Link href="/faqs#financing" className="inline-block mt-4 underline">Learn more</Link>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-card">
          <h3 className="font-medium">Before & After</h3>
          <p className="text-sm opacity-80 mt-1">Real results from real clients.</p>
          <Link href="/before-after" className="inline-block mt-4 underline">View gallery</Link>
        </div>
      </section>
    </div>
  )
}
