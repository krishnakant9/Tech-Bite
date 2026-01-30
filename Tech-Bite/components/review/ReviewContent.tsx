"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ArrowUp,
  Award,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  Star,
  User,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export interface RelatedProduct {
  name: string;
  price: number;
  slug: string;
  image: string;
}

export interface ReviewData {
  slug: string;
  name: string; // product name
  category: string;
  rating: number;
  price: number;
  image: string;
  verdict: string;
  pros: string[];
  cons: string[];
  specs: string[]; // Changed from object to array
  sections: {
    id: string;
    title: string; // heading
    content: string;
  }[];
  author: string;
  publishDate: string;
  readingTime: string;
  relatedProducts: RelatedProduct[];
  amazonLink?: string | null;
  flipkartLink?: string | null;
}

interface ReviewContentProps {
  data: ReviewData;
}

export function ReviewContent({ data }: ReviewContentProps) {
  const [activeSection, setActiveSection] = useState("design"); // Default to first section relative?
  const [tocOpen, setTocOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  // Construct TOC from sections + verdict
  // Note: sections in DB have headings.
  // We need to map DB sections to this structure.
  // DB Section: { heading: string, content: string }
  // We'll trust the passed data structure.

  const tableOfContents = data.sections.map((s) => ({
    id: s.id || s.title.toLowerCase().replace(/\s+/g, "-"), // fallback ID generation
    title: s.title,
  }));

  // Track scroll position for back to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Track active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-100px 0px -60% 0px" },
    );

    tableOfContents.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) {
        sectionRefs.current[id] = element;
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [tableOfContents]); // Add dependency

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setTocOpen(false);
  };

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    return (
      <div className='flex items-center gap-1'>
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={cn(
              "size-5",
              index < fullStars
                ? "fill-[#f97316] text-[#f97316]"
                : index === fullStars && hasHalfStar
                  ? "fill-[#f97316]/50 text-[#f97316]"
                  : "fill-gray-200 text-gray-200",
            )}
          />
        ))}
        <span className='ml-2 text-lg font-semibold text-[#1f2937]'>
          {rating.toFixed(1)}/5
        </span>
      </div>
    );
  };

  return (
    <div className='min-h-screen bg-white'>
      <main className='mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8'>
        {/* Breadcrumb */}
        <nav className='mb-4 flex items-center gap-2 text-sm text-[#6b7280]'>
          <Link href='/' className='text-[#2563eb] hover:underline'>
            Home
          </Link>
          <ChevronRight className='size-4' />
          <span className='text-[#374151]'>{data.name} Review</span>
        </nav>

        {/* Author & Date Metadata */}
        <div className='mb-8 flex flex-wrap items-center gap-4 text-sm text-[#6b7280]'>
          <span className='flex items-center gap-1.5'>
            <User className='size-4' />
            {data.author}
          </span>
          <span className='hidden sm:inline'>|</span>
          <span className='flex items-center gap-1.5'>
            <Calendar className='size-4' />
            {data.publishDate}
          </span>
          <span className='hidden sm:inline'>|</span>
          <span className='flex items-center gap-1.5'>
            <Clock className='size-4' />
            {data.readingTime}
          </span>
        </div>

        {/* Hero Section */}
        <section className='mb-12 grid gap-8 lg:grid-cols-5'>
          {/* Product Image - 60% */}
          <div className='lg:col-span-3'>
            <div className='relative aspect-square w-full overflow-hidden rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 shadow-lg'>
              <Image
                src={data.image || "/placeholder.jpg"}
                alt={data.name}
                fill
                className='object-contain p-8'
                priority
              />
            </div>
          </div>

          {/* Product Info - 40% */}
          <div className='lg:col-span-2'>
            <Badge className='mb-4 bg-[#2563eb] text-white hover:bg-[#2563eb]/90'>
              {data.category}
            </Badge>

            <h1 className='mb-4 text-3xl font-bold text-[#1f2937] lg:text-4xl'>
              {data.name} Review
            </h1>

            <div className='mb-6'>{renderStars(data.rating)}</div>

            {/* Quick Verdict */}
            <div className='mb-6 rounded-lg border-l-4 border-[#2563eb] bg-[#eff6ff] p-5 shadow-sm'>
              <h3 className='mb-2 flex items-center gap-2 font-semibold text-[#1f2937]'>
                <Award className='size-5 text-[#2563eb]' />
                Our Verdict
              </h3>
              <p className='text-sm leading-relaxed text-[#374151]'>
                {data.verdict}
              </p>
            </div>

            {/* Price */}
            <p className='mb-6 text-3xl font-bold text-[#2563eb]'>
              Starting at{" "}
              {new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
              }).format(data.price)}
            </p>

            {/* CTA Buttons */}
            <div className='flex flex-col gap-3 sm:flex-row'>
              {data.amazonLink && (
                <Button
                  size='lg'
                  className='h-12 flex-1 gap-2 bg-[#f97316] text-white hover:bg-[#ea580c] cursor-pointer'
                  asChild
                >
                  <a
                    href={data.amazonLink}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    Buy on Amazon
                    <ExternalLink className='size-4' />
                  </a>
                </Button>
              )}
              {data.flipkartLink && (
                <Button
                  size='lg'
                  variant='outline'
                  className='h-12 flex-1 gap-2 border-2 border-[#2563eb] bg-transparent text-[#2563eb] hover:bg-[#2563eb] hover:text-white cursor-pointer'
                  asChild
                >
                  <a
                    href={data.flipkartLink}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    Check on Flipkart
                    <ExternalLink className='size-4' />
                  </a>
                </Button>
              )}
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className='grid gap-8 lg:grid-cols-4'>
          {/* Article Content - 70% */}
          <div className='lg:col-span-3'>
            {/* Mobile TOC - Collapsible */}
            <div className='mb-8 rounded-xl border border-[#e5e7eb] bg-[#f8fafc] lg:hidden'>
              <button
                type='button'
                onClick={() => setTocOpen(!tocOpen)}
                className='flex w-full items-center justify-between p-4'
              >
                <span className='font-semibold text-[#1f2937]'>
                  Table of Contents
                </span>
                <ChevronDown
                  className={cn(
                    "size-5 transition-transform",
                    tocOpen && "rotate-180",
                  )}
                />
              </button>
              {tocOpen && (
                <ul className='border-t border-[#e5e7eb] p-4 pt-0'>
                  {tableOfContents.map(({ id, title }) => (
                    <li key={id}>
                      <button
                        type='button'
                        onClick={() => scrollToSection(id)}
                        className={cn(
                          "block w-full py-2 text-left text-sm transition-colors",
                          activeSection === id
                            ? "font-medium text-[#2563eb]"
                            : "text-[#6b7280] hover:text-[#2563eb]",
                        )}
                      >
                        {title}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Pros & Cons */}
            <div className='mb-10 grid gap-6 rounded-xl border border-[#e5e7eb] p-6 sm:grid-cols-2'>
              <div>
                <h3 className='mb-4 flex items-center gap-2 font-semibold text-green-600'>
                  <Check className='size-5' />
                  Pros
                </h3>
                <ul className='space-y-2'>
                  {data.pros.map((pro, index) => (
                    <li
                      key={index}
                      className='flex items-start gap-2 text-sm text-[#374151]'
                    >
                      <Check className='mt-0.5 size-4 shrink-0 text-green-500' />
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className='mb-4 flex items-center gap-2 font-semibold text-red-600'>
                  <X className='size-5' />
                  Cons
                </h3>
                <ul className='space-y-2'>
                  {data.cons.map((con, index) => (
                    <li
                      key={index}
                      className='flex items-start gap-2 text-sm text-[#374151]'
                    >
                      <X className='mt-0.5 size-4 shrink-0 text-red-500' />
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Article Sections */}
            <article className='prose prose-lg max-w-none'>
              {data.sections.map((section) => (
                <section key={section.id} id={section.id} className='mb-12'>
                  <h2 className='mb-4 text-2xl font-bold text-[#1f2937]'>
                    {section.title}
                  </h2>
                  <div className='space-y-4 text-[#374151] whitespace-pre-wrap'>
                    {section.content}
                    {/* Simplified content rendering for now. In real app, might want Markdown */}
                  </div>
                </section>
              ))}
            </article>
          </div>

          {/* Sidebar - 30% */}
          <aside className='lg:col-span-1'>
            <div className='sticky top-24 space-y-6'>
              {/* Desktop TOC */}
              <div className='hidden rounded-xl border border-[#e5e7eb] bg-[#f8fafc] p-5 lg:block'>
                <h3 className='mb-4 font-semibold text-[#1f2937]'>
                  Table of Contents
                </h3>
                <ul className='space-y-2'>
                  {tableOfContents.map(({ id, title }) => (
                    <li key={id}>
                      <button
                        type='button'
                        onClick={() => scrollToSection(id)}
                        className={cn(
                          "block w-full text-left text-sm transition-colors",
                          activeSection === id
                            ? "font-medium text-[#2563eb]"
                            : "text-[#6b7280] hover:text-[#2563eb]",
                        )}
                      >
                        {title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Specs */}
              <div className='rounded-xl border border-[#e5e7eb] bg-white p-5'>
                <h3 className='mb-4 text-center font-semibold text-[#1f2937]'>
                  Quick Specs
                </h3>
                <ul className='space-y-3'>
                  {data.specs.map((spec, index) => (
                    <li key={index} className='flex items-start gap-3 text-sm'>
                      <Check className='size-4 text-[#2563eb] mt-0.5 shrink-0' />
                      <span className='font-medium text-[#374151]'>{spec}</span>
                    </li>
                  ))}

                  <li className='flex items-center gap-3 text-sm pt-2 border-t'>
                    <span className='text-[#6b7280]'>Price:</span>
                    <span className='font-medium text-[#2563eb]'>
                      {new Intl.NumberFormat("en-IN", {
                        style: "currency",
                        currency: "INR",
                        maximumFractionDigits: 0,
                      }).format(data.price)}
                    </span>
                  </li>
                </ul>
              </div>

              {/* Related Products */}
              <div className='rounded-xl border border-[#e5e7eb] bg-white p-5'>
                <h3 className='mb-4 font-semibold text-[#1f2937]'>
                  Related Products
                </h3>
                <ul className='space-y-3'>
                  {data.relatedProducts.map((product) => (
                    <li key={product.slug}>
                      <Link
                        href={`/review/${product.slug}`} // Or /products/slug?
                        className='flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-[#f8fafc]'
                      >
                        <div className='relative size-16 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-gray-50 to-gray-100'>
                          <Image
                            src={product.image || "/placeholder.jpg"}
                            alt={product.name}
                            fill
                            className='object-contain p-1'
                          />
                        </div>
                        <div>
                          <p className='text-sm font-medium text-[#374151]'>
                            {product.name}
                          </p>
                          <p className='text-sm font-semibold text-[#2563eb]'>
                            {new Intl.NumberFormat("en-IN", {
                              style: "currency",
                              currency: "INR",
                              maximumFractionDigits: 0,
                            }).format(product.price)}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </main>
      {/* Back to top button */}
      {showBackToTop && (
        <button
          type='button'
          onClick={scrollToTop}
          className='fixed bottom-5 right-5 z-50 flex size-12 items-center justify-center rounded-full bg-[#2563eb] text-white shadow-lg transition-all hover:bg-[#1d4ed8] hover:shadow-xl'
          aria-label='Back to top'
        >
          <ArrowUp className='size-5' />
        </button>
      )}
    </div>
  );
}
