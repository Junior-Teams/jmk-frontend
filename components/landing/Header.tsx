"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  /** id of the section on the landing page */
  id: string;
};

// Section anchors on the landing page. Legal pages live in the footer.
const NAV_ITEMS: NavItem[] = [
  { label: "Tentang", id: "about" },
  { label: "Fitur", id: "features" },
  { label: "AI Marketing", id: "ai-marketing" },
  { label: "Cara Kerja", id: "cara-kerja" },
  { label: "Kalkulator", id: "kalkulator" },
  { label: "FAQ", id: "faq" },
];

const HOME_PATH = "/";
const SCROLL_GAP = 16;

// Absolute page offset that ignores CSS transforms (AOS fade-up shifts
// not-yet-animated sections, which would make getBoundingClientRect overshoot).
function getDocumentTop(el: HTMLElement) {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

function scrollToSection(id: string, headerHeight: number) {
  const el = document.getElementById(id);
  if (!el) return false;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  window.scrollTo({
    top: Math.max(0, getDocumentTop(el) - headerHeight - SCROLL_GAP),
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
  window.history.replaceState(null, "", `#${id}`);
  return true;
}

// Highlights the section currently crossing the middle of the viewport.
function useActiveSection(enabled: boolean) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));

    const clearAtTop = () => {
      if (window.scrollY < 80) setActiveId(null);
    };
    window.addEventListener("scroll", clearAtTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", clearAtTop);
    };
  }, [enabled]);

  return enabled ? activeId : null;
}

type NavLinkProps = {
  item: NavItem;
  active: boolean;
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, id: string) => void;
};

function DesktopNavItem({ item, active, onNavigate }: NavLinkProps) {
  return (
    <Link
      href={`${HOME_PATH}#${item.id}`}
      onClick={(event) => onNavigate(event, item.id)}
      aria-current={active ? "location" : undefined}
      className={cn(
        "relative rounded-md px-3 py-2 text-sm font-semibold transition-colors xl:px-4 xl:text-base",
        active
          ? "bg-primary/10 text-primary"
          : "text-foreground hover:bg-primary/10 hover:text-primary"
      )}
    >
      {item.label}
    </Link>
  );
}

function MobileNavItem({ item, active, onNavigate }: NavLinkProps) {
  return (
    <Link
      href={`${HOME_PATH}#${item.id}`}
      onClick={(event) => onNavigate(event, item.id)}
      aria-current={active ? "location" : undefined}
      className={cn(
        "block rounded-xl px-4 py-3 text-base font-semibold transition-colors",
        active
          ? "bg-primary/10 text-primary"
          : "text-foreground hover:bg-primary/10"
      )}
    >
      {item.label}
    </Link>
  );
}

function MobileDrawer({
  open,
  onClose,
  activeId,
  onNavigate,
}: {
  open: boolean;
  onClose: () => void;
  activeId: string | null;
  onNavigate: NavLinkProps["onNavigate"];
}) {
  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onClose}
      />

      {/* Drawer panel */}
      <aside
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "fixed top-0 right-0 z-[70] flex h-full w-[300px] max-w-[85%] flex-col bg-background shadow-2xl transition-transform duration-300 lg:hidden",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-5">
          <span className="text-lg font-bold text-foreground">Menu</span>
          <button
            onClick={onClose}
            aria-label="Tutup menu"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <X size={24} />
          </button>
        </div>

        <nav
          aria-label="Navigasi seksi"
          className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
        >
          {NAV_ITEMS.map((item) => (
            <MobileNavItem
              key={item.id}
              item={item}
              active={activeId === item.id}
              onNavigate={onNavigate}
            />
          ))}
        </nav>

        <div className="space-y-3 border-t border-border px-5 py-4">
          <Button
            variant="outline"
            className="w-full"
            nativeButton={false}
            render={<Link href="/signin" onClick={onClose} />}
          >
            Masuk
          </Button>
          <Button
            className="w-full"
            nativeButton={false}
            render={<Link href="/signup" onClick={onClose} />}
          >
            Daftar
          </Button>
        </div>
      </aside>
    </>
  );
}

export default function LandingHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const isHome = pathname === HOME_PATH;
  const activeId = useActiveSection(isHome);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const getHeaderHeight = () => headerRef.current?.offsetHeight ?? 80;

  // On the landing page, scroll in place; elsewhere let the link go to /#id.
  const handleNavigate = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, id: string) => {
      setMobileOpen(false);
      if (!isHome) return;

      event.preventDefault();
      // Wait a frame so the drawer releases the body scroll lock first.
      requestAnimationFrame(() => scrollToSection(id, getHeaderHeight()));
    },
    [isHome]
  );

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isHome) return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(null, "", HOME_PATH);
  };

  // Arriving from another page via /#id: correct the offset once AOS and
  // images have laid out.
  useEffect(() => {
    if (!isHome) return;
    const id = window.location.hash.slice(1);
    if (!id) return;
    const timer = window.setTimeout(
      () => scrollToSection(id, getHeaderHeight()),
      100
    );
    return () => window.clearTimeout(timer);
  }, [isHome]);

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 bg-background shadow-md"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href={HOME_PATH}
            onClick={handleLogoClick}
            aria-label="Marketify — kembali ke atas"
            className="flex shrink-0 items-center gap-3 py-2"
          >
            <Image
              src="/logo/logo.png"
              alt="Marketify"
              width={200}
              height={80}
              priority
              className="h-auto w-[170px] object-contain xl:w-[200px]"
            />
          </Link>

          {/* Nav */}
          <nav
            aria-label="Navigasi seksi"
            className="hidden items-center gap-0.5 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <DesktopNavItem
                key={item.id}
                item={item}
                active={activeId === item.id}
                onNavigate={handleNavigate}
              />
            ))}
          </nav>

          {/* CTA (desktop) */}
          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href="/signin" />}
            >
              Masuk
            </Button>
            <Button nativeButton={false} render={<Link href="/features" />}>
              Daftar Sekarang
              <ArrowRight data-icon="inline-end" />
            </Button>
          </div>

          {/* Hamburger (mobile & tablet) */}
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Buka menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="inline-flex items-center justify-center rounded-lg p-2 text-foreground transition-colors hover:bg-primary/10 lg:hidden"
          >
            <Menu size={28} />
          </button>
        </div>
      </div>

      <MobileDrawer
        open={mobileOpen}
        onClose={closeMobile}
        activeId={activeId}
        onNavigate={handleNavigate}
      />
    </header>
  );
}
