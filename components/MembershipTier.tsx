export default function MembershipTier({name, price, perks}:{name:string, price:string, perks:string[]}){
  return (
    <div className="bg-white rounded-xl p-6 shadow-card">
      <h3 className="font-semibold text-lg">{name}</h3>
      <div className="text-2xl mt-1">{price}<span className="text-base opacity-70">/mo</span></div>
      <ul className="mt-3 text-sm opacity-90 space-y-1 list-disc ml-4">
        {perks.map((p,i)=>(<li key={i}>{p}</li>))}
      </ul>
    </div>
  )
}
