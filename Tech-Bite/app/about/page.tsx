import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  Target,
  Users,
  Award,
  Heart,
  Mail,
  MapPin,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "About Us - TechBudget",
  description:
    "Learn about TechBudget - India's trusted source for budget gadget reviews and tech buying guides.",
}

const teamMembers = [
  {
    name: "Rahul Sharma",
    role: "Founder & Editor-in-Chief",
    image: "/images/team-rahul.jpg",
    bio: "10+ years in tech journalism, former Gadgets360 editor",
  },
  {
    name: "Priya Patel",
    role: "Senior Reviewer",
    image: "/images/team-priya.jpg",
    bio: "Smartphone expert with 500+ device reviews",
  },
  {
    name: "Amit Kumar",
    role: "Technical Lead",
    image: "/images/team-amit.jpg",
    bio: "Hardware specialist and benchmark analyst",
  },
  {
    name: "Sneha Reddy",
    role: "Content Manager",
    image: "/images/team-sneha.jpg",
    bio: "SEO expert and buying guide specialist",
  },
]

const values = [
  {
    icon: Target,
    title: "Honest Reviews",
    description:
      "We never accept payment for positive reviews. Our verdicts are based purely on testing and analysis.",
  },
  {
    icon: Users,
    title: "User First",
    description:
      "Every review is written with the Indian consumer in mind - considering local pricing, availability, and use cases.",
  },
  {
    icon: Award,
    title: "Thorough Testing",
    description:
      "Each product goes through our comprehensive 2-week testing protocol before we publish a review.",
  },
  {
    icon: Heart,
    title: "Community Driven",
    description:
      "We actively listen to our readers' feedback and requests to improve our coverage.",
  },
]

const stats = [
  { value: "500+", label: "Products Reviewed" },
  { value: "2M+", label: "Monthly Readers" },
  { value: "50K+", label: "Community Members" },
  { value: "4.8/5", label: "Reader Rating" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-[#eff6ff] to-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-4xl text-center">
            {/* Breadcrumb */}
            <nav className="mb-6 flex items-center justify-center gap-2 text-sm text-[#6b7280]">
              <Link href="/" className="text-[#2563eb] hover:underline">
                Home
              </Link>
              <ChevronRight className="size-4" />
              <span className="text-[#374151]">About Us</span>
            </nav>

            <h1 className="mb-4 text-3xl font-bold text-[#1f2937] sm:text-4xl lg:text-5xl">
              Helping India Buy Smarter
            </h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[#6b7280]">
              TechBudget is India&apos;s most trusted source for honest gadget
              reviews and buying guides, helping millions make informed purchase
              decisions.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="border-b border-[#e5e7eb] bg-white px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-[#2563eb] sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-[#6b7280]">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Our Story */}
        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 text-center text-2xl font-bold text-[#1f2937] sm:text-3xl">
              Our Story
            </h2>
            <div className="space-y-4 text-[#374151]">
              <p className="leading-relaxed">
                TechBudget was founded in 2020 with a simple mission: to help
                Indian consumers navigate the overwhelming world of gadgets
                without breaking the bank. We noticed that most tech reviews
                focused on expensive flagship devices, leaving budget-conscious
                buyers without reliable guidance.
              </p>
              <p className="leading-relaxed">
                Today, we&apos;ve reviewed over 500 products and helped millions
                of readers find the perfect gadget for their needs and budget.
                Our team of experienced tech journalists tests every product
                thoroughly before sharing our honest verdicts.
              </p>
              <p className="leading-relaxed">
                We&apos;re proudly independent and never accept payment for
                reviews. When you read our recommendations, you can trust
                they&apos;re based purely on merit and value for money.
              </p>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="bg-[#f8fafc] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-10 text-center text-2xl font-bold text-[#1f2937] sm:text-3xl">
              What We Stand For
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => {
                const Icon = value.icon
                return (
                  <div
                    key={value.title}
                    className="rounded-xl border border-[#e5e7eb] bg-white p-6 text-center"
                  >
                    <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-[#eff6ff]">
                      <Icon className="size-7 text-[#2563eb]" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-[#1f2937]">
                      {value.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#6b7280]">
                      {value.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-10 text-center text-2xl font-bold text-[#1f2937] sm:text-3xl">
              Meet the Team
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {teamMembers.map((member) => (
                <div
                  key={member.name}
                  className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white"
                >
                  <div className="relative aspect-square bg-gradient-to-br from-[#eff6ff] to-[#dbeafe]">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-[#1f2937]">
                      {member.name}
                    </h3>
                    <p className="text-sm text-[#2563eb]">{member.role}</p>
                    <p className="mt-2 text-sm text-[#6b7280]">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-[#1f2937] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl">
              Want to Work With Us?
            </h2>
            <p className="mb-8 text-[#d1d5db]">
              Whether you&apos;re a brand looking for honest reviews or a reader
              with suggestions, we&apos;d love to hear from you.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                className="h-12 gap-2 bg-[#2563eb] px-6 text-white hover:bg-[#1d4ed8]"
                asChild
              >
                <Link href="/contact">
                  <Mail className="size-5" />
                  Contact Us
                </Link>
              </Button>
              <div className="flex items-center gap-2 text-[#9ca3af]">
                <MapPin className="size-4" />
                <span className="text-sm">Mumbai, India</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
