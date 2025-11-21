import type { Metadata } from "next"
import { PageHeader } from "@/components/ui/page-header"
import { PageTransition } from "@/components/ui/page-transition"
import Image from "next/image"
import { CTA } from "@/components/sections/cta"
import { Utensils, CheckCircle2 } from "lucide-react"

export const metadata: Metadata = {
  title: "Food Festivals - Cashless NFC Payments | TapNex",
  description:
    "Eliminate queues and payment bottlenecks at food festivals with TapNex NFC: 1-second tap payments, vendor analytics, and automated settlements.",
  alternates: { canonical: "https://tapnex.tech/use-cases/food-festivals" },
}

export default function FoodFestivalsPage() {
  return (
    <PageTransition>
      <main className="min-h-screen">
        <PageHeader
          title="Food Festivals"
          description="Lightning-fast, secure cashless payments that keep the focus on food and fun—backed by data-rich vendor insights."
        />
        <section className="section-neutral pattern-grid py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6 p-6 rounded-2xl bg-white/70 backdrop-blur border shadow-sm">
              <h2 className="text-2xl font-semibold text-slate-900 flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 text-white">
                  <Utensils className="h-5 w-5" />
                </span>
                Eliminate Queues, Maximize Enjoyment
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Centralize vendor management, get live sales analytics, and process 3x more customers per hour with
                1-second tap payments—no QR failures, no cash mishandling.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">For Organizers</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-teal-600" />
                      <span>Unified dashboard across all food stalls</span>
                    </li>
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-teal-600" />
                      <span>Automated settlements with zero disputes</span>
                    </li>
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-teal-600" />
                      <span>Real-time crowd flow and vendor capacity</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">For Vendors</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-teal-600" />
                      <span>1-second taps, fewer staff needed at peak</span>
                    </li>
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-teal-600" />
                      <span>Inventory and top-item performance insights</span>
                    </li>
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-teal-600" />
                      <span>Instant post-event settlement and reports</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">For Visitors</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-teal-600" />
                    <span>Simple top-ups, frictionless payments</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-teal-600" />
                    <span>Shorter queues to sample more vendors</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-teal-600" />
                    <span>Collectible event-branded wristbands</span>
                  </li>
                </ul>
              </div>
              <div className="pt-2 p-4 rounded-xl border bg-slate-50/70">
                <h4 className="font-semibold text-slate-900 mb-2">Why TapNex</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-teal-600" />
                    <span>Reduce wait times by up to 70%</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-teal-600" />
                    <span>Increase vendor revenue via faster service</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-teal-600" />
                    <span>Actionable insights for continuous improvement</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl ring-1 ring-slate-200">
              <Image
                src="/food-festival-crowd-serving-with-nfc-payments.jpg"
                alt="Food festival with NFC payments"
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
