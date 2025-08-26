import FAQAccordion from "@/components/FAQAccordion"

const items = [
  { q: "Do you offer financing?", a: "Yes — we accept CareCredit and Cherry. See our Financing section for details."},
  { q: "Is there downtime for Botox?", a: "Minimal to none; tiny injection marks may be visible for a short time. Avoid strenuous activity for 24 hours."},
  { q: "What is Japanese Head Spa?", a: "A ritual sequence focused on scalp health: analyze, cleanse, massage, treat, and finish with tonic or LED add-ons."},
]

export default function FAQs(){
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">FAQs & Policies</h1>
      <FAQAccordion items={items} />
      <section id="financing" className="bg-white rounded-xl p-6 shadow-card">
        <h2 className="font-medium text-lg">Financing</h2>
        <p className="text-sm opacity-90 mt-1">Flexible plans available via CareCredit and Cherry. Ask our team for assistance.</p>
      </section>
    </div>
  )
}
