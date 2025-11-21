"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { CheckCircle } from "lucide-react"

const services = [
  {
    id: 1,
    title: "NFC Cashless Payment System",
    image: "/images/tapnex-payment-device-v3.jpeg",
    features: [
      {
        title: "Lightning-Fast Payments",
        description:
          "With just a tap - using cards, bands, or stickers - guests pay instantly. Perfect for eliminating long queues and cash handling.",
      },
      {
        title: "Easy Top-Up",
        description: "Recharge at kiosks with UPI or cash, making the system accessible to all.",
      },
      {
        title: "Live Analytics",
        description: "Real-time transaction data for organizers and vendors, enabling informed, on-the-fly decisions.",
      },
      {
        title: "Robust Security",
        description: "Every transaction is encrypted, and the system functions even offline for maximum reliability.",
      },
      {
        title: "Brand it Your Way",
        description: "Choose white-labeled, sponsor-branded, or TapNex designs for cards and bands.",
      },
    ],
    pricing:
      "Custom quotations based on event size, card/band type, and branding style. Bundling available with ticketing and access control for added savings.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    title: "Digital Ticketing",
    image: "/images/tapnex-digital-ticketing-v2.jpeg",
    features: [
      {
        title: "Custom Branded Portals",
        description: "Sell tickets on your own subdomain (e.g., yourfest.tapnex.tech) for a professional touch.",
      },
      {
        title: "Effortless Sales",
        description: "Guests buy digital tickets (QR or NFC) in seconds.",
      },
      {
        title: "Flexible Ticketing Options",
        description: "General, VIP, Table bookings, and more, plus tiered pricing if you need it.",
      },
      {
        title: "Enhanced Ticketing",
        description:
          "QR tickets are included, with NFC or premium packaged tickets available to further elevate the guest experience.",
      },
    ],
    pricing:
      'Transparent Fees: 5–7% of ticket revenue, with bespoke packaging available through our “Custom User Experience" add-ons.',
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: 3,
    title: "Access Control Solutions",
    image: "/images/tapnex-access-control-v2.jpeg",
    features: [
      {
        title: "Smooth & Secure Entry",
        description: "Gate and zone-level management via QR/NFC scanning, tailored for each ticket type.",
      },
      {
        title: "Real-Time Guest Flow Updates",
        description: "Know exactly who's checked in, what zones are filling up, and optimize crowd movement live.",
      },
    ],
    pricing:
      "Clear Pricing: ₹1,000 per QR scanning volunteer, with specialized pricing for standalone NFC access. Discounted access control as part of a bundle.",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    id: 4,
    title: "Stall & Outlet Management",
    image: "/images/tapnex-stall-management-v3.jpeg",
    features: [
      {
        title: "Unified Vendor Dashboard",
        description: "Organized menus, stall locations, and vendor management from one screen.",
      },
      {
        title: "Smart Anti-Fraud Tools",
        description: "Systems in place to prevent duplicate menu listings and manage vendors transparently.",
      },
      {
        title: "Marketplace Support",
        description: "TapNex's curated vendor lists available on request for seamless vendor onboarding.",
      },
    ],
    pricing: "Tailored to the scale of your event. Frequently included as part of larger solutions.",
    gradient: "from-orange-500 to-red-500",
  },
  {
    id: 5,
    title: "Volunteer Onboarding & Management",
    image: "/images/tapnex-support-training.jpeg",
    features: [
      {
        title: "Streamlined Team Management",
        description:
          "TapNex connects you with trained volunteers for scanning, top-ups, stalls, and more, all organized via our app.",
      },
      {
        title: "Flexible Role Assignment",
        description: "Easily assign roles and shifts, track attendance, and communicate swiftly.",
      },
    ],
    pricing: "Simple, Transparent Fees: 10% commission on volunteer payout, handled directly by organisers.",
    gradient: "from-indigo-500 to-purple-500",
  },
  {
    id: 6,
    title: "Branding & Sponsor Integration",
    image: "/images/tapnex-system-integration.jpeg",
    features: [
      {
        title: "Amplify Your Brand",
        description:
          "Cards, bands, booths, bottles, and all merchandise can be customized with your branding, or that of your sponsors.",
      },
      {
        title: "Smarter Sponsorships",
        description: "Integrate sponsor-led offers and giveaways directly into your event flow.",
      },
      {
        title: "Co-Branded Platforms",
        description: "Build recognition with joint event portals, customized event kits, and NFC experiences.",
      },
    ],
    pricing: "Mutually agreed upon, with significant savings possible through bundled packages.",
    gradient: "from-teal-500 to-cyan-500",
  },
  {
    id: 7,
    title: "Custom Attendee Experiences",
    image: "/images/tapnex-analytics-dashboard.jpeg",
    features: [
      {
        title: "Wow Every Guest",
        description:
          "Personalized welcome kits, envelopes, letters, PVC/NFC cards, postcards, badges, designed for maximum impact and FOMO.",
      },
      {
        title: "Attention to Detail",
        description: "Tailor every piece for your theme, sponsors, or festival moments.",
      },
      {
        title: "Seamless Delivery",
        description: "Combine with ticketing or branding for a truly holistic attendee journey.",
      },
    ],
    pricing:
      "Completely flexible based on your specific design, volume, and imagination, typically combined with other service lines.",
    gradient: "from-rose-500 to-pink-500",
  },
  {
    id: 8,
    title: "Influencer Promotion Network",
    image: "/social-media-influencer-creating-content-with-bran.jpg",
    features: [
      {
        title: "Authentic Content Creation",
        description:
          "Connect with our network of volunteer influencers who create genuine social media content, reviews, and brand engagement for your campaigns.",
      },
      {
        title: "Cost-Effective Brand Promotion",
        description:
          "Perfect for newly opened restaurants, pubs, and businesses looking for minimal cost brand promotion with maximum reach.",
      },
      {
        title: "Comprehensive Campaign Management",
        description:
          "From content briefs to delivery tracking, we handle the entire influencer campaign process for seamless brand promotion.",
      },
      {
        title: "Flexible Collaboration Models",
        description:
          "Choose from barter collaborations, paid campaigns, or mixed models based on your budget and campaign goals.",
      },
    ],
    pricing:
      "Tailored packages starting from barter collaborations to full paid campaigns, perfect for businesses of all sizes.",
    gradient: "from-violet-500 to-purple-500",
  },
]

export function ServicesShowcase() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Everything You Need for{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
              Successful Events
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Comprehensive solutions designed to transform your event experience from start to finish
          </p>
        </div>

        <div className="space-y-16">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } gap-12 items-center ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              } transition-all duration-700`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Image Section */}
              <div className="lg:w-1/2">
                <div className="relative group">
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${service.gradient} rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300`}
                  />
                  <div className="relative bg-white rounded-2xl p-2 shadow-2xl">
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      width={600}
                      height={400}
                      className="w-full h-80 object-cover rounded-xl"
                    />
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="lg:w-1/2 space-y-6">
                <div>
                  <Badge className={`bg-gradient-to-r ${service.gradient} text-white mb-4`}>
                    Service #{service.id}
                  </Badge>
                  <h3 className="text-3xl font-bold text-slate-900 mb-4">{service.title}</h3>
                </div>

                <div className="space-y-4">
                  {service.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="border-l-4 border-l-blue-500 shadow-md hover:shadow-lg transition-shadow duration-300 p-4 rounded-md bg-white"
                    >
                      <h4 className="text-lg font-semibold text-slate-800 flex items-center gap-2 mb-1">
                        <CheckCircle className={`w-5 h-5 text-blue-600 shrink-0`} />
                        {feature.title}
                      </h4>
                      <p className="text-slate-600 leading-relaxed text-sm">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
