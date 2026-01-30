"use client"

import React, { useState } from "react"
import { Twitter, Instagram, Youtube, Facebook, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const footerLinks = {
  categories: [
    { name: "Smartphones", href: "/phones" },
    { name: "Laptops", href: "/laptops" },
    { name: "Earphones", href: "/earphones" },
    { name: "Smartwatches", href: "/smartwatches" },
    { name: "Accessories", href: "/accessories" },
    { name: "All Reviews", href: "/reviews" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Advertise With Us", href: "/advertise" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Affiliate Disclosure", href: "/affiliate-disclosure" },
  ],
  social: [
    { name: "Twitter", href: "https://twitter.com/techbudget", icon: Twitter },
    { name: "Instagram", href: "https://instagram.com/techbudget", icon: Instagram },
    { name: "YouTube", href: "https://youtube.com/@techbudget", icon: Youtube },
    { name: "Facebook", href: "https://facebook.com/techbudget", icon: Facebook },
  ],
}

interface FooterProps {
  className?: string
}

export function Footer({ className }: FooterProps) {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [openSection, setOpenSection] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubmitted(true)
      setEmail("")
      setTimeout(() => setIsSubmitted(false), 3000)
    }
  }

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section)
  }

  return (
    <footer className={cn("border-t border-[#374151] bg-[#1f2937]", className)}>
      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 md:py-12 lg:py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {/* Column 1: About - Always Visible */}
          <div>
            <h3 className="text-xl font-bold text-white md:text-2xl">TechBudget</h3>
            <p className="mt-2 text-sm text-[#9ca3af]">Smart gadget reviews</p>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#9ca3af] md:mt-4 md:line-clamp-none">
              Expert reviews to help you make informed purchase decisions on budget smartphones, laptops, and accessories.
            </p>
            <div className="mt-4 flex gap-3 md:mt-6">
              {footerLinks.social.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex size-10 items-center justify-center rounded-full text-[#9ca3af] transition-all duration-200 hover:bg-white hover:text-[#2563eb]"
                  >
                    <Icon className="size-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Column 2: Categories - Accordion on Mobile */}
          <div>
            <button
              type="button"
              onClick={() => toggleSection("categories")}
              className="flex w-full items-center justify-between text-base font-semibold text-white md:cursor-default"
            >
              <span>Categories</span>
              <ChevronDown
                className={cn(
                  "size-5 transition-transform duration-200 md:hidden",
                  openSection === "categories" && "rotate-180"
                )}
              />
            </button>
            <ul
              className={cn(
                "mt-3 space-y-2 overflow-hidden transition-all duration-300 md:mt-4 md:space-y-3",
                openSection === "categories" ? "max-h-96" : "max-h-0 md:max-h-96"
              )}
            >
              {footerLinks.categories.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-[#d1d5db] transition-colors duration-200 hover:text-[#3b82f6]"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company - Accordion on Mobile */}
          <div>
            <button
              type="button"
              onClick={() => toggleSection("company")}
              className="flex w-full items-center justify-between text-base font-semibold text-white md:cursor-default"
            >
              <span>Company</span>
              <ChevronDown
                className={cn(
                  "size-5 transition-transform duration-200 md:hidden",
                  openSection === "company" && "rotate-180"
                )}
              />
            </button>
            <ul
              className={cn(
                "mt-3 space-y-2 overflow-hidden transition-all duration-300 md:mt-4 md:space-y-3",
                openSection === "company" ? "max-h-96" : "max-h-0 md:max-h-96"
              )}
            >
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-[#d1d5db] transition-colors duration-200 hover:text-[#3b82f6]"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter - Always Visible */}
          <div>
            <h4 className="text-base font-semibold text-white">Stay Updated</h4>
            <p className="mt-3 text-sm text-[#9ca3af] md:mt-4">
              Get weekly reviews and deals straight to your inbox
            </p>
            <form onSubmit={handleSubmit} className="mt-3 space-y-2 md:mt-4 md:space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full rounded-lg border border-[#4b5563] bg-[#374151] px-3 py-2 text-sm text-white placeholder-[#9ca3af] transition-colors duration-200 focus:border-[#2563eb] focus:outline-none focus:ring-1 focus:ring-[#2563eb] md:px-4 md:py-3"
              />
              <button
                type="submit"
                className="h-10 w-full rounded-lg bg-[#2563eb] text-sm font-medium text-white transition-colors duration-200 hover:bg-[#1d4ed8] focus:outline-none focus:ring-2 focus:ring-[#2563eb] focus:ring-offset-2 focus:ring-offset-[#1f2937] md:h-11"
              >
                {isSubmitted ? "Subscribed!" : "Subscribe"}
              </button>
            </form>
            <p className="mt-2 text-xs text-[#6b7280]">
              We respect your privacy. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#374151] bg-[#111827]">
        <div className="mx-auto max-w-7xl px-4 py-4 md:py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-2 text-center text-xs text-[#9ca3af] md:flex-row md:gap-4 md:text-left md:text-sm">
            <p>© 2026 TechBudget. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Made with <span className="text-red-500">❤️</span> in India 🇮🇳
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
