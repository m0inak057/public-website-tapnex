"use client"
import Image from "next/image"
import Link from "next/link"
import { Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function UpcomingEvents() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-purple-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Completed Events</h2>
          <p className="text-xl text-slate-600">Check out our successful past events!</p>
        </div>

        <div className="flex justify-center">
          {/* WildCard Event Card - Now showing as completed */}
          <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 max-w-md">
            <Image
              src="/images/wildcard-event.jpeg"
              alt="WildCard - The Beginning Event"
              width={600}
              height={400}
              className="w-full h-48 object-contain"
            />
            <CardHeader>
              <CardTitle className="text-2xl font-bold">WildCard - The Beginning</CardTitle>
              <CardDescription className="text-slate-600">Successfully Completed Event!</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700">
                A successful welcome party that marked the beginning of many college adventures! This event was
                meticulously crafted by Phase 1 Entertainment and was a huge success.
              </p>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full bg-transparent">
                    Learn More
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px] p-6">
                  <DialogHeader>
                    <DialogTitle className="text-3xl font-bold text-slate-900">WildCard - The Beginning</DialogTitle>
                    <DialogDescription className="text-slate-600">Successfully Completed Event!</DialogDescription>
                  </DialogHeader>
                  <div className="py-4 space-y-4 max-h-[70vh] overflow-y-auto">
                    <Image
                      src="/images/wildcard-event.jpeg"
                      alt="WildCard - The Beginning Event"
                      width={600}
                      height={400}
                      className="w-full h-auto rounded-lg object-cover"
                    />
                    <p className="text-slate-700 leading-relaxed">
                      WildCard - The Beginning was a successful welcome party that helped students kickstart their
                      college adventure! Held on August 23rd, this event served as the official entry into the vibrant
                      world of college life, where new connections were forged and memories were made.
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      The event took place at Lux pub and kitchen, Bengaluru, Karnataka 560093, India. Lux pub &
                      Kitchen's vibrant atmosphere provided the perfect setting for an unforgettable freshers' bash.
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      The evening featured electrifying entertainment with pulsating beats from top DJs, an energetic
                      atmosphere, and surprises around every corner. Students were able to break the ice, find their
                      tribe, dance the night away, meet new friends, and soak in the excitement of beginning a new
                      chapter.
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      This event successfully helped students make their first college memories truly legendary and
                      marked the beginning of many more exciting events to come!
                    </p>
                  </div>
                  <div className="flex flex-col items-center gap-4 pt-4">
                    <Link
                      href="https://www.instagram.com/tapnex.fc/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:text-indigo-700 flex items-center gap-2 font-medium"
                    >
                      <Instagram className="h-5 w-5" />
                      Follow us on Instagram
                    </Link>
                    <Button asChild className="w-full">
                      <Link href="https://tickets.tapnex.tech" target="_blank" rel="noopener noreferrer">
                        Visit Our Ticketing Website
                      </Link>
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
