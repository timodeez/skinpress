export default function Location(){
  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-semibold">Location — Anaheim</h1>
      <p className="opacity-80">1234 Example St, Anaheim, CA • Open Daily 10–7</p>
      <div className="bg-white rounded-xl p-6 shadow-card">
        <h2 className="font-medium">Parking & Tips</h2>
        <p className="text-sm opacity-90 mt-1">Free lot behind the building. Enter on Maple Ave.</p>
        <div className="mt-4">
          <iframe title="Map" className="w-full h-72 rounded-xl" loading="lazy"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-118.3,33.7,-117.5,34.1&layer=mapnik">
          </iframe>
        </div>
      </div>
    </div>
  )
}
