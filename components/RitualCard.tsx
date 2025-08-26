export default function RitualCard({name, duration, steps}:{name:string, duration:string, steps:string[]}){
  return (
    <div className="bg-white rounded-xl p-5 shadow-card">
      <h3 className="font-semibold text-lg">{name} <span className="text-sm opacity-60">({duration})</span></h3>
      <ol className="list-decimal ml-4 mt-2 space-y-1 text-sm opacity-90">
        {steps.map((s, i)=>(<li key={i}>{s}</li>))}
      </ol>
    </div>
  )
}
