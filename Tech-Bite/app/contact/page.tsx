"use client"

import React from "react"

import { useState } from "react"
import Link from "next/link"
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  ChevronRight,
  CheckCircle,
  MessageSquare,
  Building,
  HelpCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const contactReasons = [
  { id: "general", label: "General Inquiry", icon: HelpCircle },
  { id: "review", label: "Review Request", icon: MessageSquare },
  { id: "business", label: "Business Partnership", icon: Building },
  { id: "feedback", label: "Feedback", icon: Mail },
]

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@techbudget.in",
    href: "mailto:hello@techbudget.in",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 22 1234 5678",
    href: "tel:+912212345678",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Andheri East, Mumbai 400069",
    href: null,
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Mon-Fri, 10AM - 6PM IST",
    href: null,
  },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    reason: "general",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email"
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required"
    if (!formData.message.trim()) {
      newErrors.message = "Message is required"
    } else if (formData.message.trim().length < 20) {
      newErrors.message = "Message must be at least 20 characters"
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white">
        <main className="flex min-h-[60vh] items-center justify-center px-4 py-16">
          <div className="max-w-md text-center">
            <div className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-green-100">
              <CheckCircle className="size-10 text-green-600" />
            </div>
            <h1 className="mb-4 text-2xl font-bold text-[#1f2937]">
              Message Sent!
            </h1>
            <p className="mb-8 text-[#6b7280]">
              Thank you for reaching out. We&apos;ll get back to you within 24-48
              hours.
            </p>
            <Button
              className="bg-[#2563eb] text-white hover:bg-[#1d4ed8]"
              asChild
            >
              <Link href="/">Return to Home</Link>
            </Button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-[#eff6ff] to-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            {/* Breadcrumb */}
            <nav className="mb-6 flex items-center justify-center gap-2 text-sm text-[#6b7280]">
              <Link href="/" className="text-[#2563eb] hover:underline">
                Home
              </Link>
              <ChevronRight className="size-4" />
              <span className="text-[#374151]">Contact</span>
            </nav>

            <h1 className="mb-4 text-3xl font-bold text-[#1f2937] sm:text-4xl">
              Get in Touch
            </h1>
            <p className="text-[#6b7280]">
              Have questions or feedback? We&apos;d love to hear from you.
            </p>
          </div>
        </section>

        {/* Contact Content */}
        <section className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 lg:grid-cols-5">
              {/* Contact Info */}
              <div className="lg:col-span-2">
                <h2 className="mb-6 text-xl font-bold text-[#1f2937]">
                  Contact Information
                </h2>
                <div className="space-y-5">
                  {contactInfo.map((info, index) => {
                    const Icon = info.icon
                    const content = (
                      <div className="flex items-start gap-4" key={index}>
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#eff6ff]">
                          <Icon className="size-5 text-[#2563eb]" />
                        </div>
                        <div>
                          <p className="text-sm text-[#6b7280]">{info.label}</p>
                          <p className="font-medium text-[#1f2937]">
                            {info.value}
                          </p>
                        </div>
                      </div>
                    )
                    return info.href ? (
                      <a
                        key={info.label}
                        href={info.href}
                        className="block transition-opacity hover:opacity-80"
                      >
                        {content}
                      </a>
                    ) : (
                      <div key={info.label}>{content}</div>
                    )
                  })}
                </div>

                {/* Map placeholder */}
                <div className="mt-8 overflow-hidden rounded-xl border border-[#e5e7eb]">
                  <div className="flex aspect-video items-center justify-center bg-[#f8fafc]">
                    <div className="text-center">
                      <MapPin className="mx-auto mb-2 size-8 text-[#9ca3af]" />
                      <p className="text-sm text-[#6b7280]">
                        Mumbai, Maharashtra
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-3">
                <div className="rounded-xl border border-[#e5e7eb] bg-white p-6 shadow-sm sm:p-8">
                  <h2 className="mb-6 text-xl font-bold text-[#1f2937]">
                    Send us a Message
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Reason Selection */}
                    <div>
                      <label className="mb-2 block text-sm font-medium text-[#374151]">
                        How can we help?
                      </label>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {contactReasons.map((reason) => {
                          const Icon = reason.icon
                          return (
                            <button
                              key={reason.id}
                              type="button"
                              onClick={() =>
                                setFormData((prev) => ({
                                  ...prev,
                                  reason: reason.id,
                                }))
                              }
                              className={cn(
                                "flex flex-col items-center gap-2 rounded-lg border-2 p-3 text-center transition-all",
                                formData.reason === reason.id
                                  ? "border-[#2563eb] bg-[#eff6ff]"
                                  : "border-[#e5e7eb] hover:border-[#d1d5db]"
                              )}
                            >
                              <Icon
                                className={cn(
                                  "size-5",
                                  formData.reason === reason.id
                                    ? "text-[#2563eb]"
                                    : "text-[#6b7280]"
                                )}
                              />
                              <span
                                className={cn(
                                  "text-xs font-medium",
                                  formData.reason === reason.id
                                    ? "text-[#2563eb]"
                                    : "text-[#374151]"
                                )}
                              >
                                {reason.label}
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Name & Email Row */}
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-2 block text-sm font-medium text-[#374151]"
                        >
                          Your Name *
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          className={cn(
                            "w-full rounded-lg border px-4 py-3 text-sm text-[#1f2937] placeholder-[#9ca3af] transition-colors focus:outline-none focus:ring-1",
                            errors.name
                              ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                              : "border-[#e5e7eb] focus:border-[#2563eb] focus:ring-[#2563eb]"
                          )}
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-red-500">
                            {errors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-sm font-medium text-[#374151]"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className={cn(
                            "w-full rounded-lg border px-4 py-3 text-sm text-[#1f2937] placeholder-[#9ca3af] transition-colors focus:outline-none focus:ring-1",
                            errors.email
                              ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                              : "border-[#e5e7eb] focus:border-[#2563eb] focus:ring-[#2563eb]"
                          )}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-500">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <label
                        htmlFor="subject"
                        className="mb-2 block text-sm font-medium text-[#374151]"
                      >
                        Subject *
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="How can we help you?"
                        className={cn(
                          "w-full rounded-lg border px-4 py-3 text-sm text-[#1f2937] placeholder-[#9ca3af] transition-colors focus:outline-none focus:ring-1",
                          errors.subject
                            ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                            : "border-[#e5e7eb] focus:border-[#2563eb] focus:ring-[#2563eb]"
                        )}
                      />
                      {errors.subject && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-sm font-medium text-[#374151]"
                      >
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us more about your inquiry..."
                        className={cn(
                          "w-full resize-none rounded-lg border px-4 py-3 text-sm text-[#1f2937] placeholder-[#9ca3af] transition-colors focus:outline-none focus:ring-1",
                          errors.message
                            ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                            : "border-[#e5e7eb] focus:border-[#2563eb] focus:ring-[#2563eb]"
                        )}
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.message}
                        </p>
                      )}
                      <p className="mt-1 text-xs text-[#9ca3af]">
                        {formData.message.length}/500 characters
                      </p>
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="h-12 w-full gap-2 bg-[#2563eb] text-white hover:bg-[#1d4ed8] disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="size-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
