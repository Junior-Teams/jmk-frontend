"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Menu, Sparkles, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "cn";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Features", href: "/features" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight"
          aria-label="Northstar home"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-foreground text-background">
            <Sparkles className="size-4" />
          </span>
          Northstar
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/about" />}
          >
            Learn more
          </Button>
          <Button nativeButton={false} render={<Link href="/features" />}>
            Explore features
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>

        <Button
          size="icon"
          variant="ghost"
          className="md:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X /> : <Menu />}
        </Button>
      </div>

      <div
        id="mobile-navigation"
        className={cn(
          "fixed inset-x-0 top-18 h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-background px-5 py-6 transition-all duration-200 md:hidden",
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        )}
      >
        <nav className="flex flex-col" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              aria-current={pathname === item.href ? "page" : undefined}
              className="flex items-center justify-between border-b border-border py-5 text-2xl font-medium tracking-tight"
            >
              {item.label}
              <ArrowRight className="size-5 text-muted-foreground" />
            </Link>
          ))}
        </nav>
        <Button
          size="lg"
          className="mt-8 w-full"
          nativeButton={false}
          render={<Link href="/features" />}
        >
          Explore features
          <ArrowRight data-icon="inline-end" />
        </Button>
      </div>
    </header>
  );
}
