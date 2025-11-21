import Image from "next/image"
import { PageHeader } from "@/components/ui/page-header"

export default function Page() {
  return (
    <main>
      <PageHeader title="Instant Transactions" description="0.3s taps that keep lines moving." />
      <section className="section-neutral pattern-grid py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/images/features/instant-transactions.jpg"
              alt="Tap to pay at a stall"
              width={1200}
              height={800}
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="prose max-w-none">
            <h3>Speed = Revenue</h3>
            <ul>
              <li>Tap-and-go with no OTP or PIN for micro-payments</li>
              <li>Edge authorization for offline bursts</li>
              <li>Auto-sync to the cloud when back online</li>
            </ul>
            <p>Serve more guests per minute and eliminate drop-offs caused by slow queues.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
