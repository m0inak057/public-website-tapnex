import Image from "next/image"
import { PageHeader } from "@/components/ui/page-header"

export default function Page() {
  return (
    <main>
      <PageHeader title="Real-time Dashboards" description="Live insights for operations and sponsors." />
      <section className="section-neutral pattern-grid py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/images/features/real-time-dashboards.jpg"
              alt="Event analytics dashboard"
              width={1200}
              height={800}
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="prose max-w-none">
            <h3>Decide While It’s Live</h3>
            <ul>
              <li>Transactions per second, top sellers, and zone traffic</li>
              <li>Trigger promos to fix dips instantly</li>
              <li>Share clean reports with sponsors and vendors</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}
