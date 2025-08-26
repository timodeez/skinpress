import BookingEmbed from "@/components/BookingEmbed"

export default function Book(){
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Book Now</h1>
      <BookingEmbed />
      <p className="text-sm opacity-70">Promo codes: FIRST50 / FIRST100</p>
    </div>
  )
}
