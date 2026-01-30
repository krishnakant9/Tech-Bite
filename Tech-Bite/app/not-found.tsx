'use client';

import Link from "next/link"
import { Home, Search, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-white px-4 py-16">
      <div className="max-w-md text-center">
        {/* 404 Display */}
        <div className="mb-8">
          <p className="text-[120px] font-bold leading-none text-[#2563eb] sm:text-[160px]">
            404
          </p>
          <div className="mx-auto h-1.5 w-24 rounded-full bg-[#2563eb]" />
        </div>

        {/* Message */}
        <h1 className="mb-3 text-2xl font-bold text-[#1f2937] sm:text-3xl">
          Page Not Found
        </h1>
        <p className="mb-8 text-[#6b7280]">
          Oops! The page you&apos;re looking for doesn&apos;t exist or has been
          moved. Let&apos;s get you back on track.
        </p>

        {/* Actions */}
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button
            className="h-11 w-full gap-2 bg-[#2563eb] text-white hover:bg-[#1d4ed8] sm:w-auto"
            asChild
          >
            <Link href="/">
              <Home className="size-4" />
              Back to Home
            </Link>
          </Button>
          <Button
            variant="outline"
            className="h-11 w-full gap-2 border-[#e5e7eb] bg-transparent sm:w-auto"
            asChild
          >
            <Link href="/search">
              <Search className="size-4" />
              Search
            </Link>
          </Button>
        </div>

        {/* Go Back Link */}
        <button
          type="button"
          onClick={() => window.history.back()}
          className="mt-6 inline-flex items-center gap-1 text-sm text-[#6b7280] transition-colors hover:text-[#2563eb]"
        >
          <ArrowLeft className="size-4" />
          Go back to previous page
        </button>

        {/* Popular Links */}
        <div className="mt-12 border-t border-[#e5e7eb] pt-8">
          <p className="mb-4 text-sm font-medium text-[#374151]">
            Popular Pages
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { label: "Smartphones", href: "/phones" },
              { label: "Laptops", href: "/laptops" },
              { label: "Compare", href: "/compare" },
              { label: "About Us", href: "/about" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-[#e5e7eb] px-4 py-1.5 text-sm text-[#374151] transition-colors hover:border-[#2563eb] hover:text-[#2563eb]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
