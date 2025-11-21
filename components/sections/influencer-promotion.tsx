"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, MessageCircle, Star, TrendingUp, ExternalLink } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function InfluencerPromotion() {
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

  const WhatsAppIcon = () => (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488" />
    </svg>
  )

  return (
    <section ref={sectionRef} className="py-24 section-accent pattern-dots">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Section */}
          <div className={`space-y-8 scroll-reveal ${isVisible ? "revealed" : ""}`}>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                <span className="relative">
                  TapNex Influencer Network
                  <div className="absolute -bottom-2 left-0 w-32 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
                </span>
              </h2>
              <p className="text-xl text-slate-700 leading-relaxed mb-8">
                Join our volunteer influencer program and help brands connect with their audience through authentic
                content creation. Get rewarded with payments, free products, and exclusive experiences while building
                your portfolio.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="card-professional border-0 shadow-lg bg-white/95 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-indigo-100 rounded-lg">
                      <Users className="h-6 w-6 text-indigo-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">Content Creation</h3>
                  </div>
                  <p className="text-slate-600">
                    Create authentic social media content, reviews, and engage with brands for exciting campaigns.
                  </p>
                </CardContent>
              </Card>

              <Card className="card-professional border-0 shadow-lg bg-white/95 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Star className="h-6 w-6 text-purple-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">Get Rewarded</h3>
                  </div>
                  <p className="text-slate-600">
                    Earn payments, free products, experiences, and build your portfolio with every campaign.
                  </p>
                </CardContent>
              </Card>

              <Card className="card-professional border-0 shadow-lg bg-white/95 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <TrendingUp className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">Grow Your Reach</h3>
                  </div>
                  <p className="text-slate-600">
                    Build your social media presence and get future paid collaboration opportunities.
                  </p>
                </CardContent>
              </Card>

              <Card className="card-professional border-0 shadow-lg bg-white/95 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <MessageCircle className="h-6 w-6 text-orange-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">Community Support</h3>
                  </div>
                  <p className="text-slate-600">
                    Join our WhatsApp community for campaign updates, support, and networking.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Link href="https://chat.whatsapp.com/H71oaIN4T2ZKUAP4dFcnLZ" target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  <span className="ml-2">Join WhatsApp Group</span>
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="outline"
                className="border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 px-8 py-3 rounded-xl transition-all duration-300 bg-transparent"
                asChild
              >
                <a href="mailto:info@tapnex.tech">Learn More</a>
              </Button>
            </div>
          </div>

          {/* Image Section */}
          <div className={`scroll-reveal ${isVisible ? "revealed" : ""}`} style={{ transitionDelay: "300ms" }}>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300" />
              <div className="relative bg-white rounded-2xl p-2 shadow-2xl">
                <Image
                  src="/influencer-creating-content-with-smartphone-and-so.jpg"
                  alt="TapNex Influencer Network"
                  width={600}
                  height={400}
                  className="w-full h-80 object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
