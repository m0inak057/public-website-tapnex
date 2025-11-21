"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Ticket, Shield, Store, Users, Palette, Sparkles } from "lucide-react"

const services = [
  {
    id: 1,
    title: "NFC-Based Cashless Payment System",
    description: "Tap-and-pay with NFC cards, bands, or stickers. Real-time dashboards and secure transactions.",
    icon: CreditCard,
    features: [
      "Tap-and-pay with NFC cards/bands/stickers",
      "Recharge counters (Cash & UPI)",
      "Real-time dashboards",
      "Secure, encrypted transactions",
      "Offline-capable",
      "White-labeled or sponsor-branded options",
    ],
    pricing: "Custom pricing based on event size and branding",
    color: "bg-blue-50 border-blue-200 text-blue-900",
  },
  {
    id: 2,
    title: "Event Ticketing",
    description: "Complete ticketing solution with custom subdomains and tiered ticket options.",
    icon: Ticket,
    features: [
      "Custom event subdomain",
      "Digital ticket sales (QR & NFC)",
      "Tiered ticketing (GA, VIP, Tables)",
      "QR Tickets (no extra charge)",
      "NFC Tickets (additional charge)",
      "PVC/NFC Tickets with packaging",
    ],
    pricing: "5% – 7% of total ticket sales",
    color: "bg-green-50 border-green-200 text-green-900",
  },
  {
    id: 3,
    title: "Access Control",
    description: "Gate-level scanning and zone-wise access management for seamless entry control.",
    icon: Shield,
    features: [
      "Gate-level QR/NFC ticket scanning",
      "Zone-wise access based on ticket types",
      "Real-time check-in management",
      "Flow management",
      "Trained scanning volunteers",
    ],
    pricing: "₹1,000 per scanning volunteer (QR)",
    color: "bg-purple-50 border-purple-200 text-purple-900",
  },
  {
    id: 4,
    title: "Stall & Outlet Management",
    description: "Comprehensive dashboard to manage stalls, locations, and menus with vendor support.",
    icon: Store,
    features: [
      "Stall management dashboard",
      "Location and menu management",
      "Duplicate item prevention",
      "TapNex vendor list available",
      "Integration with payment system",
    ],
    pricing: "Custom based on number of stalls",
    color: "bg-orange-50 border-orange-200 text-orange-900",
  },
  {
    id: 5,
    title: "Volunteer Management",
    description: "Access to trained volunteers with role assignment and mobile-based management.",
    icon: Users,
    features: [
      "Trained volunteers for various roles",
      "Role assignment and tracking",
      "Mobile-based access",
      "Shift management",
      "Scanning, top-ups, stall support",
    ],
    pricing: "10% commission on total volunteer payout",
    color: "bg-teal-50 border-teal-200 text-teal-900",
  },
  {
    id: 6,
    title: "Branding & Sponsorship Integrations",
    description: "Complete branding solutions with sponsor integrations across all touchpoints.",
    icon: Palette,
    features: [
      "Branding on cards, bands, booths",
      "Sponsor-driven offers and giveaways",
      "Co-branded portals and packaging",
      "NFC kit branding",
      "Merchandise branding",
    ],
    pricing: "Mutually agreed based on scope",
    color: "bg-pink-50 border-pink-200 text-pink-900",
  },
  {
    id: 7,
    title: "Custom User Experience",
    description: "Personalized ticket kits and experiences designed to build hype and long-term recall.",
    icon: Sparkles,
    features: [
      "Personalized ticket kits",
      "Custom envelopes and packaging",
      "Welcome letters and postcards",
      "PVC/NFC cards and badges",
      "FOMO-building experiences",
    ],
    pricing: "Fully customizable based on design and quantity",
    color: "bg-indigo-50 border-indigo-200 text-indigo-900",
  },
]

export function ServicesGrid() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Complete Event Technology Solutions</h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          From cashless payments to custom experiences, we provide everything you need for successful events
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => {
          const IconComponent = service.icon
          return (
            <Card key={service.id} className={`h-full ${service.color} hover:shadow-lg transition-shadow`}>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-white/50">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    Service {service.id}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{service.title}</CardTitle>
                <CardDescription className="text-sm opacity-80">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm mb-2">What's Included:</h4>
                    <ul className="text-sm space-y-1">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-xs mt-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-2 border-t border-white/20">
                    <h4 className="font-semibold text-sm mb-1">Pricing:</h4>
                    <p className="text-sm opacity-90">{service.pricing}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
