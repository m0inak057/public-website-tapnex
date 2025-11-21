import Image from "next/image"
import { PageHeader } from "@/components/ui/page-header"

export default function Page() {
  return (
    <main>
      <PageHeader title="Perfect for College Fests" description="Cashless access, faster queues, happier students." />
      <section className="section-neutral pattern-grid py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/images/features/college-fests.jpg"
              alt="College fest with NFC wristbands"
              width={1200}
              height={800}
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="prose max-w-none">
            <h3>Built For Campus Scale</h3>
            <ul>
              <li>Instant tap-to-pay for food, merch, and activities</li>
              <li>Offline-ready readers for patchy Wi‑Fi zones</li>
              <li>Role-based access for crew, VIP, and press</li>
            </ul>
            <h4>Why It Works</h4>
            <p>
              Shorter queues and real-time dashboards increase throughput and spend while keeping operations simple.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
