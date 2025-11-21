import Image from "next/image"
import { PageHeader } from "@/components/ui/page-header"

export default function Page() {
  return (
    <main>
      <PageHeader title="Vendor Settlements Made Easy" description="Transparent payouts with zero disputes." />
      <section className="section-neutral pattern-grid py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/images/features/vendor-settlements.jpg"
              alt="Vendor settlements dashboard"
              width={1200}
              height={800}
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="prose max-w-none">
            <h3>Automatic. Accurate. Auditable.</h3>
            <ul>
              <li>Per-stall statements and daily summaries</li>
              <li>Dispute-free reconciliation with time-stamped logs</li>
              <li>Exports for accounting and quick settlements</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}
