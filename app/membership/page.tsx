import MembershipTier from "@/components/MembershipTier"

export default function Membership(){
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-semibold">Memberships</h1>
        <p className="opacity-80 mt-1">Simple tiers with rollover credits and member perks.</p>
      </header>
      <section className="grid md:grid-cols-3 gap-4">
        <MembershipTier name="Maintain" price="$99" perks={[
          "1 monthly Head Spa credit (45m) or $99 service credit",
          "Rollover (2 months)",
          "5% off products"
        ]} />
        <MembershipTier name="Reset" price="$149" perks={[
          "Any 60m ritual monthly",
          "10% off services/products",
          "Priority booking",
          "Quarterly B12 shot"
        ]} />
        <MembershipTier name="Transform" price="$199" perks={[
          "75m ritual or $199 credit",
          "15% off",
          "VIP events",
          "Friend pass (gift 1×/quarter)"
        ]} />
      </section>
      <p className="text-sm opacity-70">Memberships redeemable via your scheduler account. Terms apply.</p>
    </div>
  )
}
