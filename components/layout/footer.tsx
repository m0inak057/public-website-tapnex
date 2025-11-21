import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react"

const footerLinks = {
  solutions: [
    { name: "NFC Payments", href: "/solutions" },
    { name: "Entry Management", href: "/solutions" },
    { name: "Volunteer System", href: "/solutions" },
    { name: "Analytics", href: "/solutions" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Features", href: "/features" },
    { name: "Solutions", href: "/solutions" },
    { name: "Promotions", href: "/promotions" }, // Added Promotions link under company section
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Policy", href: "/cookies" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-black text-white relative overflow-hidden">
      {/* Professional background pattern */}
      <div className="absolute inset-0 pattern-grid opacity-10"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <Image src="/tapnex-logo-purple.png" alt="TapNex Logo" width={60} height={60} className="pulse-elegant" />
              <h3 className="text-2xl font-bold gradient-text-elegant">TapNex</h3>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              <span className="text-white font-semibold">Tap into Simplicity</span> with TapNex - The future of event
              technology. Making every event{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text font-semibold">
                cashless, seamless, and data-driven
              </span>
              .
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.linkedin.com/company/tapnexfc/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/tapnex.fc/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-all duration-200 hover:scale-110 transform"
                aria-label="Instagram"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C8.396 0 7.989.013 7.041.048 6.094.082 5.52.204 5.02.43c-.537.233-.99.542-1.44.992-.45.45-.76.903-.992 1.44-.226.5-.348 1.074-.382 2.021C2.175 6.99 2.162 7.397 2.162 11.017s.013 4.027.048 4.975c.034.947.156 1.521.382 2.021.233.537.542.99.992 1.44.45.45.903.76 1.44.992.5.226 1.074.348 2.021.382.948.035 1.355.048 4.975.048s4.027-.013 4.975-.048c.947-.034 1.521-.156 2.021-.382.537-.233.99-.542 1.44-.992.45-.45.76-.903.992-1.44.226-.5.348-1.074.382-2.021.035-.948.048-1.355.048-4.975s-.013-4.027-.048-4.975c-.034-.947-.156-1.521-.382-2.021-.233-.537-.542-.99-.992-1.44-.45-.45-.903-.76-1.44-.992-.5-.226-1.074-.348-2.021-.382C16.044.013 15.637 0 12.017 0zM12.017 2.162c3.584 0 4.01.014 5.425.048.31.014.478.064.59.107.148.058.254.127.365.238.111.111.18.217.238.365.043.112.093.28.107.59.034 1.415.048 1.841.048 5.425s-.014 4.01-.048 5.425c-.014.31-.064.478-.107.59-.058.148-.127.254-.238.365-.111.111-.217.18-.365.238-.112.043-.28.093-.59.107-1.415.034-1.841.048-5.425.048s-4.01-.014-5.425-.048c-.31-.014-.478-.064-.59-.107-.148-.058-.254-.127-.365-.238-.111-.111-.18-.217-.238-.365-.043-.112-.093-.28-.107-.59-.034-1.415-.048-1.841-.048-5.425s.014-4.01.048-5.425c.014-.31.064-.478.107-.59.058-.148.127-.254.238-.365.111-.111.217-.18.365-.238.112-.043.28-.093.59-.107 1.415-.034 1.841-.048 5.425-.048zm0 3.676c-3.74 0-6.779 3.039-6.779 6.779s3.039 6.779 6.779 6.779 6.779-3.039 6.779-6.779-3.039-6.779-6.779-6.779zm0 11.186c-2.43 0-4.407-1.977-4.407-4.407s1.977-4.407 4.407-4.407 4.407 1.977 4.407 4.407-1.977 4.407-4.407 4.407zm8.632-11.504c0-.874-.71-1.584-1.584-1.584s-1.584.71-1.584 1.584.71 1.584 1.584 1.584 1.584-.71 1.584-1.584z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-semibold mb-6 text-lg text-slate-300">Solutions</h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 hover:underline flex items-center gap-1 group"
                  >
                    {link.name}
                    <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-6 text-lg text-slate-300">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 hover:underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-6 text-lg text-slate-300">Contact</h4>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 mt-0.5 text-slate-400" />
                <div>
                  <a href="mailto:info@tapnex.tech" className="hover:text-white transition-colors">
                    info@tapnex.tech
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 mt-0.5 text-slate-400" />
                <div>
                  <div className="font-semibold text-white">+91 88230 04349</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 text-slate-400" />
                <div className="text-sm">
                  <div className="mb-2">
                    <strong className="text-white">Registered:</strong>
                    <br />
                    770/2 Ankur Colony, Makroniya
                    <br />
                    Sagar (M.P) 470004
                  </div>
                  <div>
                    <strong className="text-white">Operations:</strong>
                    <br />
                    Harohalli, Bengaluru
                    <br />
                    Karnataka 562112
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <Image src="/nextgen-logo.png" alt="NextGen FC Logo" width={32} height={32} className="mr-4" />
              <p className="text-gray-300 text-sm">
                © 2025 <span className="text-white font-semibold">NexGen FC</span>. All rights reserved.
              </p>
            </div>
            <div className="flex space-x-6 text-sm">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-white transition-colors hover:underline"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
