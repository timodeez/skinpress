export default function BeforeAfter(){
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Before & After</h1>
      <p className="opacity-80">Add your case studies and filter by treatment here.</p>
      <div className="grid md:grid-cols-3 gap-4">
        {Array.from({length:6}).map((_,i)=>(
          <div key={i} className="bg-white rounded-xl p-6 shadow-card h-48 flex items-center justify-center opacity-60">Image {i+1}</div>
        ))}
      </div>
    </div>
  )
}
