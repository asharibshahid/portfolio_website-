"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { siteContent } from "@/content/site-content";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "./magnetic-button";
import { PremiumCapsuleButton } from "./premium-capsule-button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="glass-panel luxury-border mx-auto flex max-w-7xl items-center justify-between rounded-full border border-accent/12 px-4 py-3 backdrop-blur-xl">
        <Link href="#top" className="flex items-center gap-3">
          <div className="gold-spot flex size-11 items-center justify-center rounded-full border border-accent/18 bg-[linear-gradient(135deg,rgba(201,151,69,0.16),rgba(255,255,255,0.02))] text-xs font-semibold uppercase tracking-[0.3em] text-accent-strong">
            {siteContent.brandMark}
          </div>
          <div className="hidden min-[480px]:block">
            <p className="text-sm font-medium tracking-tight text-foreground">
              {siteContent.displayName}
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">
              {siteContent.role}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {siteContent.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted hover:text-accent-strong"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <MagneticButton>
            <PremiumCapsuleButton
              href={siteContent.contact.whatsappHref}
              icon="arrow"
              rel="noreferrer"
              target="_blank"
              variant="gold"
            >
              Start on WhatsApp
            </PremiumCapsuleButton>
          </MagneticButton>
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="secondary" size="icon" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>{siteContent.displayName}</SheetTitle>
                <SheetDescription>
                  Premium web and AI systems for founders who need serious execution.
                </SheetDescription>
              </SheetHeader>
              <nav className="flex flex-col gap-3">
                {siteContent.navigation.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className="rounded-2xl border border-white/10 bg-white/4 px-4 py-3 text-sm text-foreground hover:bg-white/8"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto space-y-3">
                <PremiumCapsuleButton
                  className="w-full"
                  href={siteContent.contact.whatsappHref}
                  icon="arrow"
                  rel="noreferrer"
                  target="_blank"
                  variant="gold"
                >
                  Start on WhatsApp
                </PremiumCapsuleButton>
                <PremiumCapsuleButton
                  className="w-full"
                  href={`mailto:${siteContent.contact.email}`}
                  icon="mail"
                  variant="white"
                >
                  Email directly
                </PremiumCapsuleButton>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
