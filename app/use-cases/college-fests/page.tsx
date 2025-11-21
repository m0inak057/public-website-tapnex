import type { Metadata } from "next"
import { PageHeader } from "@/components/ui/page-header"
import { PageTransition } from "@/components/ui/page-transition"
import Image from "next/image"
import { CTA } from "@/components/sections/cta"
import { GraduationCap, CheckCircle2 } from "lucide-react"

export const metadata: Metadata = {
  title: "College Fests - Cashless NFC Payments | TapNex",
  description:
    "Transform college festivals with TapNex: instant NFC payments, live analytics, vendor management, and branded wristbands for a seamless student experience.",
  alternates: { canonical: "https://tapnex.tech/use-cases/college-fests" },
}

export default function CollegeFestsPage() {
  return (
    <PageTransition>
      <main className="min-h-screen">
        <PageHeader
          title="College Fests"
          description="End-to-end cashless payment infrastructure with real-time analytics, faster queues, and branded NFC experiences."
        />
        <section className="section-neutral pattern-grid py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6 p-6 rounded-2xl bg-white/70 backdrop-blur border shadow-sm">
              <h2 className="text-2xl font-semibold text-slate-900 flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
                  <GraduationCap className="h-5 w-5" />
                </span>
                Transform Your College Festival
              </h2>
              <p className="text-slate-700 leading-relaxed">
                TapNex turns traditional college fests into data-driven, seamless experiences with NFC-powered payments,
                ticketing, and vendor settlements—all visible in real time.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">For Organizers</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-blue-600" />
                      <span>NFC wristbands/cards with instant tap payments</span>
                    </li>
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-blue-600" />
                      <span>Live dashboard for sales, redemptions, and footfall</span>
                    </li>
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-blue-600" />
                      <span>Multi-vendor management and automated settlements</span>
                    </li>
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-blue-600" />
                      <span>Advanced security to eliminate cash risks</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">For Vendors</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-blue-600" />
                      <span>3x faster transactions with digital order tracking</span>
                    </li>
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-blue-600" />
                      <span>Instant settlements with transparent fees</span>
                    </li>
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-blue-600" />
                      <span>Product performance and inventory insights</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">For Students</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-blue-600" />
                    <span>Tap-and-pay convenience with collectible wristbands</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-blue-600" />
                    <span>No cash or phone required at crowded counters</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-blue-600" />
                    <span>Faster checkout—more time for events and concerts</span>
                  </li>
                </ul>
              </div>
              <div className="pt-2 p-4 rounded-xl border bg-slate-50/70">
                <h4 className="font-semibold text-slate-900 mb-2">Why TapNex</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-blue-600" />
                    <span>5x faster processing, 100% transaction visibility</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-blue-600" />
                    <span>Eliminates cash disputes and operational chaos</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-blue-600" />
                    <span>Scales to any event size</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl ring-1 ring-slate-200">
              <Image
                src="/college-fest-crowd-with-nfc-wristbands.jpg"
                alt="College fest with NFC wristbands"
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
