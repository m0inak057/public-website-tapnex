"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Users,
  TrendingUp,
  CheckCircle,
  FileText,
  UserCheck,
  Package,
  Camera,
  ThumbsUp,
  BarChart3,
  Star,
  Heart,
  Zap,
  Shield,
} from "lucide-react"
import { useState, useEffect } from "react"

const GOOGLE_MAPS_API_KEY = "AIzaSyADnbxowEoSTAk07eIpmAfexPQtXdJ3l2Q"

declare global {
  interface Window {
    google: any
    initMap: () => void
  }
}

export default function PromotionsPage() {
  const [activeFeature, setActiveFeature] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 4)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    // Check if Google Maps script is already loaded
    const existingScript = document.querySelector(`script[src*="maps.googleapis.com"]`)
    if (existingScript) {
      // If script exists and Google Maps is loaded, initialize map
      if (window.google && window.google.maps) {
        initializeMap()
      }
      return
    }

    const script = document.createElement("script")
    script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places&callback=initMap`
    script.async = true
    script.defer = true

    // Define the callback function globally
    window.initMap = initializeMap

    document.head.appendChild(script)

    return () => {
      // Only remove if we added it
      if (document.head.contains(script)) {
        document.head.removeChild(script)
      }
      delete window.initMap
    }
  }, [])

  const initializeMap = () => {
    const mapElement = document.getElementById("creator-map")
    if (!mapElement || !window.google) return

    const bengaluru = { lat: 12.9716, lng: 77.5946 }

    const map = new window.google.maps.Map(mapElement, {
      zoom: 11,
      center: bengaluru,
      styles: [
        {
          featureType: "poi.school",
          elementType: "labels",
          stylers: [{ visibility: "on" }],
        },
      ],
    })

    // Simple map without markers
  }

  const features = [
    { name: "Product Reviews", type: "Video UGC", icon: "📱", color: "from-blue-500/20 to-blue-600/20" },
    { name: "Unboxing Content", type: "Authentic UGC", icon: "📦", color: "from-green-500/20 to-green-600/20" },
    { name: "Lifestyle Integration", type: "Social Proof", icon: "✨", color: "from-purple-500/20 to-purple-600/20" },
    { name: "Campus Reviews", type: "Peer Trust", icon: "🎓", color: "from-orange-500/20 to-orange-600/20" },
  ]

  const handleRedirect = (url: string) => {
    window.open(url, "_blank")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section with Interactive Elements */}
      <section className="pt-28 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-transparent to-purple-600/5"></div>

        {/* Floating Animation Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-400/20 rounded-full animate-bounce"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-purple-400/20 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-indigo-400/20 rounded-full animate-ping"></div>

        <div className="container mx-auto text-center relative z-10">
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <Badge className="mb-8 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 border-blue-300 font-semibold text-lg px-6 py-2 hover:scale-105 transition-transform">
              🚀 Scale Your Brand with Authentic Users-Generated Content
            </Badge>

            <h1 className="text-5xl md:text-7xl font-bold text-slate-800 mb-8 text-balance leading-tight">
              <span className="text-blue-600 animate-pulse inline-block">300+</span> Next-Gen Creators in{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Bengaluru
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-4xl mx-auto text-pretty leading-relaxed">
              Transform your marketing with authentic User-Generated Content from verified Next-Gen creators. Higher
              trust, better engagement, reusable content - starting at just{" "}
              <span className="text-blue-600 font-bold">₹3,000</span>.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white hover:scale-110 transition-all duration-300 text-lg px-8 py-4 shadow-xl"
                onClick={() => (window.location.href = "/contact")}
              >
                Start UGC Campaign
                <ArrowRight className="ml-3 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white hover:scale-110 transition-all duration-300 text-lg px-8 py-4 bg-transparent"
                onClick={() => handleRedirect("https://chat.whatsapp.com/H71oaIN4T2ZKUAP4dFcnLZ")}
              >
                Join Creator Squad
                <Users className="ml-3 h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Interactive Feature Showcase */}
          <div className="mt-20 relative">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className={`relative overflow-hidden rounded-2xl p-6 cursor-pointer transition-all duration-500 transform ${
                    activeFeature === i
                      ? "scale-110 shadow-2xl bg-gradient-to-br from-blue-500/30 to-purple-500/30"
                      : "hover:scale-105 bg-white/80 backdrop-blur-sm shadow-lg"
                  }`}
                  onMouseEnter={() => setActiveFeature(i)}
                >
                  <div className="text-center">
                    <div className="text-3xl mb-3 animate-bounce">{feature.icon}</div>
                    <p className="text-sm font-bold text-slate-800">{feature.name}</p>
                    <p className="text-xs text-slate-600 mt-1">{feature.type}</p>
                  </div>

                  {/* Animated border */}
                  <div
                    className={`absolute inset-0 rounded-2xl border-2 transition-all duration-500 ${
                      activeFeature === i ? "border-blue-500 animate-pulse" : "border-transparent"
                    }`}
                  ></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* UGC Info Section with light theme and cards */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">What is User-Generated Content (UGC)?</h2>
          <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-4xl mx-auto">
            UGC is authentic content created by real users—not paid influencers. Our Next-Gen creators produce genuine
            reviews, unboxing videos, lifestyle content, and social proof that young audiences trust 5x more than
            traditional ads.
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                stat: "79%",
                label: "Higher Trust",
                description: "Consumers trust UGC more than brand content",
                icon: Shield,
              },
              {
                stat: "29%",
                label: "Better Conversions",
                description: "UGC drives higher conversion rates",
                icon: TrendingUp,
              },
              {
                stat: "3x",
                label: "More Engagement",
                description: "Students have higher engagement in peer circles",
                icon: Heart,
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-slate-200"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-indigo-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-8 w-8 text-blue-600" />
                </div>
                <div className="text-4xl font-bold text-blue-600 mb-2">{item.stat}</div>
                <div className="text-xl font-semibold text-slate-800 mb-2">{item.label}</div>
                <p className="text-slate-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Timeline */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">How TapNex UGC Works</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our streamlined process ensures you get authentic UGC content and usage rights for your marketing
            </p>
          </div>

          <div className="relative max-w-6xl mx-auto">
            {[
              {
                step: "01",
                title: "Share Your UGC Brief",
                description: "Tell us your UGC needs (product reviews, lifestyle content, unboxing videos, etc.)",
                icon: FileText,
              },
              {
                step: "02",
                title: "We Match You with Creators",
                description: "We select relevant Micro Creators by location, demographic, and content style",
                icon: UserCheck,
              },
              {
                step: "03",
                title: "Product Seeding & Brief",
                description: "Creators receive your product and detailed content creation guidelines",
                icon: Package,
              },
              {
                step: "04",
                title: "Authentic UGC Creation",
                description: "Creators create genuine UGC (reels, stories, reviews) based on real experiences",
                icon: Camera,
              },
              {
                step: "05",
                title: "Content Review & Approval",
                description: "Optional: Review content before it goes live to ensure brand alignment",
                icon: ThumbsUp,
              },
              {
                step: "06",
                title: "UGC Live + Usage Rights",
                description: "Content is published + you receive usage rights for your marketing channels",
                icon: BarChart3,
              },
            ].map((step, index) => (
              <div
                key={index}
                className={`flex items-center mb-8 ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? "lg:pr-8" : "lg:pl-8"} text-left`}>
                  <div className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-300 border border-slate-200">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                        <span className="text-blue-600 font-bold">{step.step}</span>
                      </div>
                      <step.icon className="h-6 w-6 text-blue-600" />
                      <h3 className="text-lg font-semibold text-slate-800">{step.title}</h3>
                    </div>
                    <p className="text-sm text-slate-600 mt-1">{step.description}</p>
                  </div>
                </div>

                <div className="lg:hidden w-6"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Updated Google Maps section with exact coordinates and proper markers */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">Our Creator Network</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              300+ verified creators across Bengaluru
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {/* Google Maps Container with exact coordinates */}
            <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-3xl p-8 relative overflow-hidden min-h-[500px] border-2 border-blue-200 shadow-2xl">
              <div
                id="creator-map"
                style={{ width: "100%", height: "500px", borderRadius: "1rem" }}
                className="rounded-2xl shadow-lg"
              ></div>
            </div>

            {/* Map Statistics */}
            <div className="grid grid-cols-2 gap-6 mt-8 max-w-md mx-auto">
              {[
                { label: "Total Creators", value: "300+", icon: "👥" },
                { label: "Success Rate", value: "94%", icon: "⭐" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-4 text-center shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="text-2xl mb-2">{stat.icon}</div>
                  <div className="text-2xl font-bold text-slate-800">{stat.value}</div>
                  <div className="text-sm text-slate-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Pricing Cards */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-100 to-blue-100">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Flexible Campaign Models for Every Goal
            </h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto">
              TapNex believes every campaign is unique. We design custom plans based on your objectives.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "Barter Campaigns",
                description:
                  "Ideal for generating high volume UGC at low cost. Creators receive your product in exchange for content.",
                icon: Package,
                price: "Starting ₹3,000",
                features: ["Product seeding", "Multiple creators", "Authentic reviews", "Usage rights included"],
                popular: false,
                gradient: "from-green-400 to-blue-500",
              },
              {
                title: "Paid Campaigns",
                description:
                  "Best for campaigns with specific requirements or targeting creators with larger followings.",
                icon: Star,
                price: "Custom Pricing",
                features: ["Premium creators", "Specific guidelines", "Higher reach", "Priority support"],
                popular: true,
                gradient: "from-blue-500 to-purple-600",
              },
              {
                title: "Hybrid Campaigns",
                description: "Combination of product and payment to maximize both reach and content volume.",
                icon: Zap,
                price: "Best Value",
                features: ["Product + payment", "Maximum volume", "Diverse content", "Optimal ROI"],
                popular: false,
                gradient: "from-purple-500 to-pink-500",
              },
            ].map((model, index) => (
              <div
                key={index}
                className={`relative overflow-hidden rounded-3xl transition-all duration-500 hover:scale-105 group cursor-pointer ${
                  model.popular ? "transform scale-105" : ""
                }`}
              >
                {/* Animated Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${model.gradient} opacity-90`}></div>
                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>

                {/* Content */}
                <div className="relative z-10 p-8 text-white">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <model.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{model.title}</h3>
                    <div className="text-3xl font-bold mb-3">{model.price}</div>
                    <p className="text-white/90">{model.description}</p>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {model.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Fixed Most Popular badge hover styling and kept it at bottom */}
                  {model.popular && (
                    <div className="flex justify-center">
                      <Badge className="bg-yellow-400 hover:bg-yellow-400 text-yellow-900 hover:text-yellow-900 font-bold px-4 py-2 text-sm shadow-lg border-2 border-yellow-300 hover:border-yellow-300">
                        ⭐ Most Popular
                      </Badge>
                    </div>
                  )}
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Restaurant Success Stories Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Trusted by Local Restaurants
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We're currently partnered with 2 restaurants in Bengaluru, providing authentic UGC content that drives real results for their marketing campaigns.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-green-100 to-blue-200 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🍽️</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Pride Heritage Hotel</h3>
                  <p className="text-slate-600">Cuisine & Ambiance Content</p>
                </div>
              </div>
              <p className="text-slate-600 mb-4">
                Lifestyle and food photography content featuring menu highlights and restaurant atmosphere through student perspectives.
              </p>
              <div className="flex items-center gap-2 text-blue-600">
                <CheckCircle className="h-5 w-5" />
                <span className="font-semibold">Active UGC Campaign</span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-100 to-pink-200 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🥘</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Haridas Restaurant</h3>
                  <p className="text-slate-600">Food & Dining Experience</p>
                </div>
              </div>
              <p className="text-slate-600 mb-4">
                Authentic food reviews and dining experience content from verified student creators, showcasing real customer experiences.
              </p>
              <div className="flex items-center gap-2 text-blue-600">
                <CheckCircle className="h-5 w-5" />
                <span className="font-semibold">Active UGC Campaign</span>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <div className="bg-white rounded-xl p-6 shadow-lg max-w-2xl mx-auto border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Join Our Growing Network</h3>
              <p className="text-slate-600 mb-4">
                Be part of the restaurants already benefiting from authentic student-generated content that resonates with young audiences.
              </p>
              <div className="flex items-center justify-center gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Currently Active
                </span>
                <span className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  300+ Creators Available
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Marketing with Authentic UGC?
            </h2>
            <p className="text-xl mb-12 leading-relaxed opacity-90">
              Get authentic User-Generated Content from 300+ verified Next-Gen creators in Bengaluru. Higher trust,
              better engagement, reusable content - all starting at just ₹2,000.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-gray-100 hover:scale-110 transition-all duration-300 text-lg px-8 py-4 shadow-xl"
                onClick={() => (window.location.href = "/contact")}
              >
                Start Your UGC Campaign
                <ArrowRight className="ml-3 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 hover:scale-110 transition-all duration-300 text-lg px-8 py-4 bg-transparent"
                onClick={() => handleRedirect("https://chat.whatsapp.com/H71oaIN4T2ZKUAP4dFcnLZ")}
              >
                Join as Creator
                <Users className="ml-3 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
