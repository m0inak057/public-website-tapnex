import { Lightbulb, CreditCard, QrCode, BarChart, Users, ShieldCheck, Megaphone } from "lucide-react"
import Image from "next/image"

const solutions = [
  {
    title: "NFC Payments",
    description:
      "<strong>❌ No Long Queues for Food or Merchandise</strong>\n\n<strong>✅ Tap & Go Payments using NFC cards or bands — no waiting for UPI scans or cash change.</strong>",
    icon: CreditCard,
    image:
      "https://images.unsplash.com/photo-1613018274564-bec35a774995?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Digital Ticketing",
    description:
      "<strong>❌ No Confusion with QR Tickets or Manual Check-ins</strong>\n\n<strong>✅ Fast, Contactless Entry with QR/NFC-based tickets — smooth gate access and zone control.</strong>",
    icon: QrCode,
    image:
      "https://plus.unsplash.com/premium_photo-1661331845211-b918748fe3d3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Access Control",
    description:
      "<strong>❌ No Poor Crowd Management</strong>\n\n<strong>✅ Real-Time Monitoring of crowd zones and gate traffic — enjoy safer, better managed events.</strong>",
    icon: ShieldCheck,
    image:
      "https://images.unsplash.com/photo-1667453466805-75bbf36e8707?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Stall Management",
    description:
      "<strong>❌ Unoptimized Vendor Operations & Cash Handling Issues</strong>\n\n<strong>✅ Real-time Sales Tracking, Inventory Management, and frictionless payments for efficient stalls.</strong>",
    icon: Lightbulb,
    image:
      "https://images.unsplash.com/photo-1624546388176-75a4891cf877?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Analytics Dashboard",
    description:
      "<strong>❌ No Losing Track of Spent Money or Lack of Transparency</strong>\n\n<strong>✅ Live Balance & Transaction Tracking and Digitally Tracked Payments & Receipts — every tap is logged, no ambiguity.</strong>",
    icon: BarChart,
    image: "/analytics-dashboard.jpg",
  },
  {
    title: "Volunteer Management",
    description:
      "<strong>❌ No Unorganized Volunteers or Confusion</strong>\n\n<strong>✅ Well-Coordinated Volunteer Teams — trained, tracked, and equipped via the TapNex system.</strong>",
    icon: Users,
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Custom Experience",
    description:
      "<strong>❌ No Boring or Generic Experience</strong>\n\n<strong>✅ Personalized Kits & Branding — from custom-designed cards to FOMO-worthy merchandise.</strong>",
    icon: Lightbulb,
    image:
      "https://images.unsplash.com/photo-1627896181038-a0cf83c86008?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "System Integration",
    description:
      "<strong>❌ Disconnected Systems & Manual Data Entry</strong>\n\n<strong>✅ Seamlessly Integrate with Existing Tools & Platforms for a unified workflow.</strong>",
    icon: Lightbulb,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Support & Training",
    description:
      "<strong>❌ Lack of Support or Training</strong>\n\n<strong>✅ Dedicated Support & Comprehensive Training to ensure your event runs smoothly.</strong>",
    icon: Lightbulb,
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Influencer Promotion",
    description:
      "<strong>❌ High Marketing Costs & Limited Reach</strong>\n\n<strong>✅ Cost-Effective Brand Promotion through authentic influencer content — perfect for new restaurants, pubs, and businesses seeking maximum exposure at minimal cost.</strong>",
    icon: Megaphone,
    image:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Student Opportunities",
    description:
      "<strong>❌ Limited earning opportunities for students</strong>\n\n<strong>✅ Opportunities for students to grow through small gigs, expand their reach, and build meaningful connections while earning</strong>",
    icon: Users,
    image: "/students-working-together-on-laptops-and-phones--c.jpg",
  },
]

export function SolutionsGrid() {
  return (
    <section className="container py-12 md:py-20">
      <div className="grid gap-12">
        {solutions.map((solution, index) => (
          <div
            key={index}
            className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${
              index % 2 !== 0 ? "md:grid-flow-col-dense" : ""
            }`}
          >
            <div
              className={`relative h-64 w-full rounded-lg overflow-hidden shadow-lg ${
                index % 2 !== 0 ? "md:order-last" : ""
              }`}
            >
              <Image
                src={solution.image || "/placeholder.svg"} // Directly using the Unsplash URL
                alt={solution.title}
                layout="fill"
                objectFit="cover"
                className="transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-4">
              <div className="flex items-center justify-end mb-4">
                <solution.icon className="h-8 w-8 text-gray-600 dark:text-gray-400" />
              </div>
              <div
                className="text-base text-gray-700 dark:text-gray-300 whitespace-pre-line"
                dangerouslySetInnerHTML={{ __html: solution.description }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
