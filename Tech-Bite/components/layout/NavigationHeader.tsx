"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import * as React from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/phones", label: "Phones" },
  { href: "/laptops", label: "Laptops" },
  { href: "/earphones", label: "Earphones" },
  { href: "/reviews", label: "Reviews" },
  { href: "/compare", label: "Compare" },
];

export function NavigationHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isDark, setIsDark] = React.useState(false);
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  // Handle theme toggle
  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  const handleSearchSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const query = e.currentTarget.value.trim();
      if (query) {
        router.push(`/search?q=${encodeURIComponent(query)}`);
        setIsSearchOpen(false);
      }
    }
  };

  // Focus search input when opened
  React.useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  // Close search on escape
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <header className='sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-sm shadow-sm'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='flex h-14 items-center justify-between md:h-16'>
          {/* Logo - Left */}
          <div className='flex items-center'>
            <Link href='/' className='flex flex-col'>
              <span className='text-xl font-bold tracking-tight text-foreground md:text-2xl'>
                TechBudget
              </span>
              <span className='hidden text-[10px] font-medium text-muted-foreground sm:block'>
                Smart gadget reviews
              </span>
            </Link>
          </div>

          {/* Desktop Navigation - Center */}
          <nav className='hidden items-center gap-1 md:flex'>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-primary",
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className='absolute bottom-0 left-3 right-3 h-0.5 bg-primary' />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Side Actions */}
          <div className='flex items-center gap-2'>
            {/* Search - Desktop */}
            <div className='relative hidden sm:block'>
              {isSearchOpen ? (
                <div className='flex items-center gap-2'>
                  <Input
                    ref={searchInputRef}
                    type='search'
                    placeholder='Search gadgets...'
                    className='w-48 lg:w-64'
                    onKeyDown={handleSearchSubmit}
                  />
                  <Button
                    variant='ghost'
                    size='icon'
                    onClick={() => setIsSearchOpen(false)}
                    className='size-9'
                  >
                    <X className='size-4' />
                    <span className='sr-only'>Close search</span>
                  </Button>
                </div>
              ) : (
                <Button
                  variant='ghost'
                  size='icon'
                  onClick={() => setIsSearchOpen(true)}
                  className='size-9'
                >
                  <Search className='size-4' />
                  <span className='sr-only'>Open search</span>
                </Button>
              )}
            </div>

            {/* Search - Mobile */}
            <Button
              variant='ghost'
              size='icon'
              className='size-9 sm:hidden'
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <Search className='size-4' />
              <span className='sr-only'>Search</span>
            </Button>

            {/* Theme Toggle */}
            <Button
              variant='ghost'
              size='icon'
              onClick={toggleTheme}
              className='size-9'
            >
              {isDark ? (
                <Sun className='size-4' />
              ) : (
                <Moon className='size-4' />
              )}
              <span className='sr-only'>Toggle theme</span>
            </Button>

            {/* Mobile Menu */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant='ghost'
                  size='icon'
                  className='size-9 md:hidden'
                >
                  <Menu className='size-5' />
                  <span className='sr-only'>Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side='right' className='w-72'>
                <SheetHeader>
                  <SheetTitle className='text-left'>
                    <span className='text-xl font-bold'>TechBudget</span>
                  </SheetTitle>
                </SheetHeader>
                <nav className='mt-6 flex flex-col gap-1'>
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                          "rounded-md px-3 py-2.5 text-base font-medium transition-colors",
                          isActive
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground",
                        )}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Mobile Search Bar - Below header */}
        {isSearchOpen && (
          <div className='border-t border-border py-3 sm:hidden'>
            <Input
              type='search'
              placeholder='Search gadgets...'
              className='w-full'
              autoFocus
              onKeyDown={handleSearchSubmit}
            />
          </div>
        )}
      </div>
    </header>
  );
}
