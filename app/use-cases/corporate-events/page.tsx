import type { Metadata } from "next"
import { PageHeader } from "@/components/ui/page-header"
import { PageTransition } from "@/components/ui/page-transition"
import Image from "next/image"
import { CTA } from "@/components/sections/cta"
import { Building, CheckCircle2 } from "lucide-react"

export const metadata: Metadata = {
  title: "Corporate Events - Professional NFC Solutions | TapNex",
  description:
    "Elevate corporate events with TapNex: executive-level control, expense cards, analytics, and branded NFC for a premium cashless experience.",
  alternates: { canonical: "https://tapnex.tech/use-cases/corporate-events" },
}

export default function CorporateEventsPage() {
  return (
    <PageTransition>
      <main className="min-h-screen">
        <PageHeader
          title="Corporate Events"
          description="Professional-grade NFC solutions for secure, branded, and data-driven corporate gatherings."
        />
        <section className="section-neutral pattern-grid py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6 p-6 rounded-2xl bg-white/70 backdrop-blur border shadow-sm">
              <h2 className="text-2xl font-semibold text-slate-900 flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white">
                  <Building className="h-5 w-5" />
                </span>
                Executive-Level Control
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Integrate cashless payments across catering, beverages, and merchandise with dual-purpose NFC cards and
                comprehensive real-time reporting.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">For Organizers</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                      <span>Pre-loaded expense cards and budgeting controls</span>
                    </li>
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                      <span>Real-time analytics and engagement tracking</span>
                    </li>
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                      <span>Automated settlements with transparent reporting</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">For Vendors</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                      <span>Efficient processing and accountability</span>
                    </li>
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                      <span>Detailed transaction reports and reduced overhead</span>
                    </li>
                    <li className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                      <span>Professional-grade security and compliance</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">For Attendees</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                    <span>Cashless, hosted experience without personal payments</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                    <span>Elegant branded NFC cards and quick venue access</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                    <span>Seamless registration and networking focus</span>
                  </li>
                </ul>
              </div>
              <div className="pt-2 p-4 rounded-xl border bg-slate-50/70">
                <h4 className="font-semibold text-slate-900 mb-2">Why TapNex</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                    <span>Enterprise-grade reporting and analytics</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                    <span>Brand-aligned white-label options</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                    <span>Security, privacy, and compliance by design</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl ring-1 ring-slate-200">
              <Image
                src="/corporate-event-networking-with-nfc-cards.jpg"
                alt="Corporate event with NFC"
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
