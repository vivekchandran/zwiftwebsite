"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled || mobileOpen
          ? "glass border-b border-primary-100/60 shadow-sm dark:border-white/10"
          : "bg-transparent"
      )}
    >
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center" aria-label={siteConfig.name}>
          <Image
            src="/images/logo-light.svg"
            alt={siteConfig.name}
            width={160}
            height={36}
            className="hidden h-9 w-auto dark:block"
            priority
          />
          <Image
            src="/images/logo.svg"
            alt={siteConfig.name}
            width={160}
            height={36}
            className="h-9 w-auto dark:hidden"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                pathname === item.href
                  ? "text-accent"
                  : "text-primary-600 hover:text-accent dark:text-primary-200 dark:hover:text-highlight"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button href="/contact" size="sm">
            Request Consultation
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="rounded-full p-2 text-primary dark:text-white"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="glass border-t border-primary-100/60 px-4 pb-6 pt-2 dark:border-white/10 lg:hidden">
          <nav className="flex flex-col gap-1">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-4 py-3 text-sm font-medium",
                  pathname === item.href
                    ? "bg-accent/10 text-accent"
                    : "text-primary-600 dark:text-primary-200"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Button href="/contact" className="mt-4 w-full">
            Request Consultation
          </Button>
        </div>
      )}
    </header>
  );
}
