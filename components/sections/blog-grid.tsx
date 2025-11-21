"use client"

import { useState, useRef, useEffect } from "react"
import { Calendar, Clock, ArrowRight, Search, Filter } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"

export const blogs = [
  {
    id: 1,
    title: "Volunteer Systems: Streamlining Team Coordination at Events",
    excerpt:
      "Volunteers are the unsung heroes of any event. Discover how a volunteer management system brings structure, clarity, and real-time coordination to your entire team.",
    image: "/volunteer-nfc-payment.png",
    author: "Neelabh Baishya",
    date: "2025-07-04",
    readTime: "6 min read",
    category: "Management",
    slug: "volunteer-systems-streamlining-team-coordination",
  },
  {
    id: 2,
    title: "Ticketing Systems: The Digital Backbone of Modern Events",
    excerpt:
      "In any event, the ticketing process is the first point of contact between organizer and attendee. Learn how smart ticketing systems manage registration, entry, and insights.",
    image: "/event-dashboard-analytics.png",
    author: "Neelabh Baishya",
    date: "2025-08-05",
    readTime: "5 min read",
    category: "Technology",
    slug: "ticketing-systems-digital-backbone-modern-events",
  },
  {
    id: 3,
    title: "NFC Payments: Contactless Transactions Made Simple",
    excerpt:
      "Learn how NFC technology enables fast, secure, and contactless payments, transforming the event industry and beyond.",
    image: "/TapNex-payment-device.jpg",
    author: "Neelabh Baishya",
    date: "2025-07-12",
    readTime: "5 min read",
    category: "Technology",
    slug: "nfc-payments-contactless-transactions",
  },
  {
    id: 4,
    title: "Entry Management: Organizing Crowd Flow with Smart Access",
    excerpt:
      "Discover how smart entry management systems using QR codes, NFC, and facial recognition streamline crowd flow and enhance event security.",
    image: "/TapNex-event-entry.jpg",
    author: "Neelabh Baishya",
    date: "2025-07-08",
    readTime: "6 min read",
    category: "Event Management",
    slug: "entry-management-smart-access",
  },
  {
    id: 5,
    title: "The Psychology of a Tap: Why Contactless Payments Feel Faster — and Safer",
    excerpt:
      "Explore the psychological reasons why contactless payments feel faster, safer, and more satisfying for users.",
    image: "/images/blog/psychology-of-tap.jpeg",
    author: "Neelabh Baishya",
    date: "2025-07-16",
    readTime: "7 min read",
    category: "Technology",
    slug: "psychology-of-a-tap",
  },
  {
    id: 6,
    title: "Sponsor Branding: Elevating Visibility at Events",
    excerpt: "Discover how strategic sponsor branding can elevate visibility and engagement at your events.",
    image: "/images/blog/sponsor-branding-prabhav-jain.jpeg",
    author: "Neelabh Baishya",
    date: "2025-07-20",
    readTime: "6 min read",
    category: "Event Management",
    slug: "sponsor-branding-elevating-visibility",
  },
  {
    id: 7,
    title: "What India's Youth Actually Want from a Payments App?",
    excerpt:
      "Discover what India's Gen Z and millennials really want from digital payment apps - beyond cashback and flashy designs.",
    image: "/images/blog/india-youth-payments.jpg",
    author: "Neelabh Baishya",
    date: "2025-07-24",
    readTime: "8 min read",
    category: "Technology",
    slug: "india-youth-payments-app-preferences",
  },
  {
    id: 8,
    title: "Payment Anxiety Is Real. Here's How UI Design Can Kill It",
    excerpt:
      "Explore how smart UI design can eliminate payment anxiety and make digital transactions feel simple, reliable, and enjoyable for users.",
    image: "/images/blog/payment-anxiety-ui.jpg",
    author: "Neelabh Baishya",
    date: "2025-07-28",
    readTime: "6 min read",
    category: "Design",
    slug: "payment-anxiety-ui-design",
  },
  {
    id: 9,
    title: "NFC vs UPI: Who Wins the Next 5 Years?",
    excerpt:
      "Explore the battle between NFC and UPI technologies to see which contactless payment method will dominate India's digital economy in the next five years.",
    image: "/images/blog/nfc-vs-upi.jpg",
    author: "Neelabh Baishya",
    date: "2025-08-01",
    readTime: "7 min read",
    category: "Technology",
    slug: "nfc-vs-upi-next-five-years",
  },
  {
    id: 10,
    title: "How Your College Can Go Cashless in One Semester?",
    excerpt:
      "Learn how colleges can transition to completely cashless operations in just one semester with smart planning and digital payment integration.",
    image: "/images/blog/college-cashless.jpg",
    author: "Neelabh Baishya",
    date: "2025-08-09",
    readTime: "7 min read",
    category: "Education",
    slug: "college-cashless-one-semester",
  },
  {
    id: 12,
    title: "The Hidden Cost of Cash: Why Cashless Isn’t Just Cool, It’s Smarter",
    excerpt:
      "Cash looks simple—but it hides costs: slow transactions, errors, leakage, theft, and delayed settlements. Here’s why going cashless boosts revenue and guest experience.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/The%20Hidden%20Cost%20of%20Cash-%20Why%20Cashless%20Isn%E2%80%99t%20Just%20Cool%2C%20It%E2%80%99s%20Smarter-jbgJ88zdmx2HZ5ofvk5qnbbHHJ7NG2.jpg",
    author: "Neelabh Baishya",
    date: "2025-08-13",
    readTime: "7 min read",
    category: "Management",
    slug: "hidden-cost-of-cash-cashless-smarter",
  },
  {
    id: 13,
    title: "The Hidden Data Organizers Don’t Realize They Already Have",
    excerpt:
      "Ticket sales patterns, entry times, purchase trends, loyalty, and zone traffic—your event already generates useful data. Here’s how to use it.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/The%20Hidden%20Data%20Organizers%20Don%E2%80%99t%20Realize%20They%20Already%20Have-mUWu01fyCqKPQfnVmLq4THCLbHF7zQ.jpg",
    author: "Neelabh Baishya",
    date: "2025-08-17",
    readTime: "6 min read",
    category: "Management",
    slug: "hidden-data-organizers-dont-realize",
  },
  {
    id: 14,
    title: "What Actually Happens When You Tap? The Tech Behind NFC Payments",
    excerpt:
      "From wake-up signal to edge authorization and cloud syncing—here’s the behind-the-scenes of a TapNex NFC transaction.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/What%20Actually%20Happens%20When%20You%20Tap-jv7rGTLCT3ZOfVAbtVcgo17S1UWwft.jpg",
    author: "Neelabh Baishya",
    date: "2025-08-21",
    readTime: "6 min read",
    category: "Technology",
    slug: "what-actually-happens-when-you-tap",
  },
  {
    id: 15,
    title: "What Guests Expect from a “Modern” Event in 2025",
    excerpt:
      "Frictionless entry, cashless payments, real-time updates, personalization, sustainability, connectivity, and security—this is the new baseline.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/What%20Guests%20Expect%20from%20a%20%E2%80%9CModern%E2%80%9D%20Event%20in%202025-gD61xr5sLjNxEoJdPCqimCHN6XA1m4.jpg",
    author: "Neelabh Baishya",
    date: "2025-08-25",
    readTime: "5 min read",
    category: "Event Management",
    slug: "modern-event-guest-expectations-2025",
  },
  {
    id: 16,
    title: "How Event Analytics Can Make or Break Your Fest",
    excerpt:
      "Go beyond 'vibes': use transactions/sec, top-sellers, zone traffic, peak hours, and vendor performance to make real-time decisions.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/How%20Event%20Analytics%20Can%20Make%20or%20Break%20Your%20Fest-Pwdljy6R1OcB53SyNCchX6OjJFWRZk.jpg",
    author: "Neelabh Baishya",
    date: "2025-08-29",
    readTime: "6 min read",
    category: "Technology",
    slug: "event-analytics-make-or-break-fest",
  },
  {
    id: 17,
    title: "Why Sponsor Activation Needs to Be More Interactive",
    excerpt:
      "Static logos get ignored. Interactive, measurable sponsor activations drive engagement, social reach, and on‑site conversions.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Why%20Sponsor%20Activation%20Needs%20to%20Be%20More%20Interactive-Vx3PZnf9dJ9mu4DFqCjRq4lBmlE533.jpg",
    author: "Neelabh Baishya",
    date: "2025-09-02",
    readTime: "6 min read",
    category: "Event Management",
    slug: "sponsor-activation-more-interactive",
  },
] as const

const categories = ["All", "Technology", "Management", "Event Management", "Design", "Education"]

export default function BlogGrid() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")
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

  const filteredBlogs = blogs.filter((blog) => {
    const matchesCategory = selectedCategory === "All" || blog.category === selectedCategory
    const matchesSearch =
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const sortedBlogs = [...filteredBlogs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <section ref={sectionRef} className="py-24 section-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            <span className="relative">
              Latest Insights
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
            </span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Stay updated with the latest trends, case studies, and insights from the event technology world
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-6 mb-12">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
            <Input
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12 border-2 border-slate-200 focus:border-indigo-500 rounded-xl"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-6 py-2 transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                    : "border-slate-300 hover:border-indigo-500 hover:text-indigo-600"
                }`}
              >
                <Filter className="h-4 w-4 mr-2" />
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedBlogs.map((blog, index) => (
            <Card
              key={blog.id}
              className={`group card-professional border-0 shadow-xl overflow-hidden bg-white/95 backdrop-blur-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 scroll-reveal ${
                isVisible ? "revealed" : ""
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <CardContent className="p-0">
                <div className="relative h-48 overflow-hidden">
                  {blog.image?.startsWith("http") ? (
                    <img
                      src={blog.image || "/placeholder.svg"}
                      alt={blog.title}
                      className="object-cover w-full h-full"
                      loading="lazy"
                    />
                  ) : (
                    <Image
                      src={blog.image || "/placeholder.svg"}
                      alt={blog.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-indigo-600 hover:bg-indigo-700 text-white">{blog.category}</Badge>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-slate-600 mb-4">
                    <span className="font-medium">{blog.author}</span>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(blog.date).toLocaleDateString()}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{blog.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors line-clamp-2">
                    {blog.title}
                  </h3>

                  <p className="text-slate-600 leading-relaxed mb-6 line-clamp-3">{blog.excerpt}</p>

                  <Link
                    href={`/blog/${blog.slug}`}
                    className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium transition-colors group-hover:gap-3"
                  >
                    Read More
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {sortedBlogs.length === 0 && (
          <div className="text-center py-16">
            <div className="text-slate-400 mb-4">
              <Search className="h-16 w-16 mx-auto mb-4" />
            </div>
            <h3 className="text-2xl font-semibold text-slate-600 mb-2">No articles found</h3>
            <p className="text-slate-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      <style jsx>{`
        .scroll-reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s ease-out;
        }
        
        .scroll-reveal.revealed {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  )
}
