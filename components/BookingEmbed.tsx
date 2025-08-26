'use client'
import { useEffect, useMemo } from 'react'

export default function BookingEmbed(){
  const calUser = process.env.NEXT_PUBLIC_CAL_USERNAME
  const acuityUrl = process.env.NEXT_PUBLIC_ACUITY_EMBED_URL

  const src = useMemo(()=>{
    if (acuityUrl) return acuityUrl
    if (calUser) return `https://cal.com/${calUser}?hide_event_type_details=true`
    return ""
  }, [acuityUrl, calUser])

  useEffect(()=>{
    // No-op: could hydrate scripts here if needed
  }, [])

  if (!src){
    return (
      <div className="bg-white rounded-xl p-6 shadow-card text-center">
        <p className="text-sm">Set <code>NEXT_PUBLIC_CAL_USERNAME</code> or <code>NEXT_PUBLIC_ACUITY_EMBED_URL</code> in <code>.env.local</code> to load your scheduler.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-card overflow-hidden">
      <iframe src={src} className="w-full h-[80vh]" title="Booking" />
    </div>
  )
}
