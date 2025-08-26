export default function StepsTimeline({steps}:{steps:string[]}){
  return (
    <div className="grid md:grid-cols-5 gap-3">
      {steps.map((s, i)=>(
        <div key={i} className="bg-white rounded-xl p-4 text-center shadow-card">
          <div className="text-xs opacity-60 mb-1">Step {i+1}</div>
          <div className="font-medium">{s}</div>
        </div>
      ))}
    </div>
  )
}
