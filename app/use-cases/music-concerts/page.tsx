import type { Metadata } from "next"
import { PageHeader } from "@/components/ui/page-header"
import { PageTransition } from "@/components/ui/page-transition"
import Image from "next/image"
import { CTA } from "@/components/sections/cta"
import { Music, CheckCircle2 } from "lucide-react"

export const metadata: Metadata = {
  title: "Music Concerts - NFC Ticketing & Payments | TapNex",
  description:
    "Streamline entry and accelerate bar service with TapNex NFC: anti-counterfeit ticketing, 1-second tap payments, and sponsor activations.",
  alternates: { canonical: "https://tapnex.tech/use-cases/music-concerts" },
}

export default function MusicConcertsPage() {
  return (
    <PageTransition>
      <main className="min-h-screen">
        <PageHeader
          title="Music Concerts"
          description="NFC-powered entry, cashless bars, and real-time analytics—so fans spend less time in lines and more time with the music."
        />
        <section className="section-neutral pattern-grid py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6 p-6 rounded-2xl bg-white/70 backdrop-blur border shadow-sm">
              <h2 className="text-2xl font-semibold text-slate-900 flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-rose-600 text-white">
                  <Music className="h-5 w-5" />
                </span>
                Streamline Entry, Elevate the Experience
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Eliminate bottlenecks with NFC entry passes, track crowd patterns, and automate vendor settlements for a
                lower-ops, higher-vibe concert.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">For Organizers</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-rose-600" />
                      <span>Anti-counterfeit NFC ticketing and access control</span>
                    </li>
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-rose-600" />
                      <span>Real-time entry tracking and capacity management</span>
                    </li>
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-rose-600" />
                      <span>Automated vendor settlements and sponsor branding</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">For Vendors</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-rose-600" />
                      <span>1-second tap payments during peak periods</span>
                    </li>
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-rose-600" />
                      <span>Inventory-aware real-time sales tracking</span>
                    </li>
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-rose-600" />
                      <span>Cash-risk elimination in high-energy environments</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">For Attendees</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-rose-600" />
                    <span>Dual-purpose wristbands for entry and payments</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-rose-600" />
                    <span>Faster bars and merch checkout</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-rose-600" />
                    <span>Premium collectible wristbands</span>
                  </li>
                </ul>
              </div>
              <div className="pt-2 p-4 rounded-xl border bg-slate-50/70">
                <h4 className="font-semibold text-slate-900 mb-2">Why TapNex</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-rose-600" />
                    <span>Reduce gate congestion by up to 60%</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-rose-600" />
                    <span>Faster service, happier fans</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-rose-600" />
                    <span>Robust anti-counterfeit ticketing</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl ring-1 ring-slate-200">
              <Image
                src="/concert-crowd-and-stage-with-nfc-wristbands.jpg"
                alt="Concert access and payments"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>
        <CTA />
      </main>
    </PageTransition>
  )
}
