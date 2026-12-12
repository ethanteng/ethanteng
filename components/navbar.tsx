"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAVIGATION, SITE } from "@/lib/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="wrap nav-inner">
        <Link
          href="/"
          className="wordmark"
          aria-label="Ethan Teng — Home"
        >
          <BrandMark />
          Ethan Teng
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {NAVIGATION.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.name}
            </Link>
          ))}
          <a href={SITE.calendly} className="nav-contact">
            Book a call
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-trigger size-11"
              aria-label="Open navigation"
            >
              <Menu size={22} aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent className="p-7 pt-14">
            <SheetTitle>{SITE.company}</SheetTitle>
            <SheetDescription>{SITE.title}</SheetDescription>
            <nav className="mobile-nav" aria-label="Mobile navigation">
              {NAVIGATION.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.name}
                </Link>
              ))}
              <a href={SITE.calendly} onClick={() => setOpen(false)}>
                Book a call
              </a>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
