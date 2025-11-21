"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Zap, Crown } from "lucide-react"

const packages = [
  {
    name: "Bundled Packages",
    description: "Combine multiple services at discounted rates",
    icon: Zap,
    features: [
      "NFC payments + Ticketing",
      "Access control integration",
      "Branding options",
      "Volume discounts",
      "Integrated dashboards",
    ],
    highlight: "Most Popular",
    color: "bg-blue-50 border-blue-200",
  },
  {
    name: "All-Services Package",
    description: "Complete tech stack tailored to your event",
    icon: Crown,
    features: [
      "All 7 services included",
      "Custom event subdomain",
      "Dedicated support team",
      "Real-time analytics",
      "End-to-end management",
    ],
    highlight: "Premium",
    color: "bg-purple-50 border-purple-200",
  },
  {
    name: "Student Event Enablement",
    description: "Ultra-accessible tech for college events",
    icon: Star,
    features: [
      "Freshers' party packages",
      "Festival tech support",
      "Team support included",
      "Minimal cost structure",
      "Student-friendly pricing",
    ],
    highlight: "Student Special",
    color: "bg-green-50 border-green-200",
  },
]

export function ServicePackages() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose TapNex?</h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Flexible packages designed to meet every event's unique needs and budget
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {packages.map((pkg, index) => {
          const IconComponent = pkg.icon
          return (
            <Card key={index} className={`relative h-full ${pkg.color} hover:shadow-lg transition-shadow`}>
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 rounded-full bg-white/50 w-fit">
                  <IconComponent className="h-8 w-8 text-gray-700" />
                </div>
                <Badge variant="secondary" className="w-fit mx-auto mb-2">
                  {pkg.highlight}
                </Badge>
                <CardTitle className="text-xl">{pkg.name}</CardTitle>
                <CardDescription className="text-gray-600">{pkg.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full" variant="default">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="mt-16 text-center">
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-8 border border-purple-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Let's Build Something Unforgettable</h3>
          <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
            TapNex delivers end-to-end event tech for every type of event. Whether you're planning a college fest, expo,
            or concert, we help you go smart, cashless, and chaos-free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
              Get Started Today
            </Button>
            <Button size="lg" variant="outline">
              Schedule Demo
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
