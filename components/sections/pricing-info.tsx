"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Phone, Mail, Globe, Calculator } from "lucide-react"

const contactInfo = [
  {
    icon: Globe,
    label: "Website",
    value: "www.tapnex.tech",
    link: "https://www.tapnex.tech",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 88230 04349",
    link: "tel:+918823004349",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@tapnex.tech",
    link: "mailto:info@tapnex.tech",
  },
]

const pricingHighlights = [
  {
    service: "NFC Payment System",
    pricing: "Custom pricing based on event size, card type, and branding",
    note: "Can be bundled with other services",
  },
  {
    service: "Event Ticketing",
    pricing: "5% – 7% of total ticket sales",
    note: "QR tickets at no extra charge",
  },
  {
    service: "Access Control",
    pricing: "₹1,000 per scanning volunteer (QR)",
    note: "Discounted in bundles",
  },
  {
    service: "Volunteer Management",
    pricing: "10% commission on total volunteer payout",
    note: "Paid by organizer",
  },
]

export function PricingInfo() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Transparent Pricing & Contact</h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Get in touch for custom quotes and detailed pricing information
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-12">
        {/* Pricing Highlights */}
        <Card className="h-fit">
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <Calculator className="h-5 w-5 text-purple-600" />
              <CardTitle className="text-xl">Pricing Overview</CardTitle>
            </div>
            <CardDescription>Transparent pricing structure for our core services</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pricingHighlights.map((item, index) => (
                <div key={index} className="border-l-4 border-purple-200 pl-4 py-2">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-gray-900">{item.service}</h4>
                    <Badge variant="outline" className="text-xs">
                      Core Service
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{item.pricing}</p>
                  <p className="text-xs text-gray-500 italic">{item.note}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
              <p className="text-sm text-purple-800">
                <strong>Note:</strong> Custom services like branding, stall management, and user experience are priced
                based on scope and requirements. Bundle discounts available.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-xl">Get In Touch</CardTitle>
            <CardDescription>Ready to transform your event? Contact us for a custom quote</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 mb-6">
              {contactInfo.map((contact, index) => {
                const IconComponent = contact.icon
                return (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                  >
                    <div className="p-2 rounded-full bg-purple-100">
                      <IconComponent className="h-4 w-4 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{contact.label}</p>
                      <a
                        href={contact.link}
                        className="text-sm text-purple-600 hover:text-purple-800 transition-colors"
                      >
                        {contact.value}
                      </a>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="space-y-3">
              <Button className="w-full bg-purple-600 hover:bg-purple-700">Request Custom Quote</Button>
              <Button variant="outline" className="w-full bg-transparent">
                Schedule Consultation
              </Button>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800 text-center">
                <strong>TapNex</strong> - Your Complete Event-Tech Partner
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
