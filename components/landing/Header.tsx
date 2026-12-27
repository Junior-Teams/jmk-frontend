"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Button } from "../ui/button";

type NavItem = {
  label: string;
  href: string;
};

const NAV_ITEMS: NavItem[] = [
  {
    label: "Tentang",
    href: "#about",
  },
  {
    label: "Fitur",
    href: "/features",
  },
  {
    label: "Kebijakan Privasi",
    href: "/privacy-policy",
  },
  {
    label: "Syarat & Ketentuan",
    href: "/terms-and-conditions",
  },
];

// const HEADER_GRADIENT =
//   "linear-gradient(135deg, #F6EBCE 0%, #E5BF89 60%, #F5F3EF 100%)";

function DesktopNavItem({ item }: { item: NavItem }) {
  return (
    <Link
      href={item.href}
      className="flex items-center gap-1 px-4 py-2 rounded-md text-base font-semibold text-gray-900 hover:bg-primary/10 transition-colors"
    >
      {item.label}
    </Link>
  );
}

function MobileNavItem({
  item,
  onNavigate,
}: {
  item: NavItem;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className="block px-4 py-3 rounded-xl text-base font-semibold text-gray-900 hover:bg-black/10 transition-colors"
    >
      {item.label}
    </Link>
  );
}

function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Drawer panel */}
      <aside
        className={`fixed top-0 right-0 z-[70] flex h-full w-[300px] max-w-[85%] flex-col bg-white shadow-2xl transition-transform duration-300 md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        // style={{ background: HEADER_GRADIENT }}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-black/15">
          <span className="text-gray-900 font-bold text-lg">Menu</span>
          <button
            onClick={onClose}
            aria-label="Tutup menu"
            className="text-gray-700 hover:text-gray-900 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <MobileNavItem key={item.label} item={item} onNavigate={onClose} />
          ))}
        </nav>

        <div className="border-t border-black/15 px-5 py-4 space-y-3">
          <Link
            href="/signin"
            onClick={onClose}
            className="block w-full rounded-lg border border-gray-900/30 px-5 py-2.5 text-center text-base font-medium text-gray-900 hover:bg-black/10 transition-colors"
          >
            Masuk
          </Link>
          <Link
            href="/signup"
            onClick={onClose}
            className="block w-full rounded-lg bg-gray-900 px-5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-gray-700 transition-colors"
          >
            Daftar
          </Link>
        </div>
      </aside>
    </>
  );
}

export default function LandingHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 shadow-md bg-white"
    //   style={{ background: HEADER_GRADIENT }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 py-2">
            <Image
              src="/logo/logo.webp"
              alt="Logo Team"
              width={120}
              height={80}
              className="object-contain"
            />
          </Link>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <DesktopNavItem key={item.label} item={item} />
            ))}
          </nav>

          {/* CTA (desktop) */}
          <div className="hidden md:flex items-center gap-3">
            {/* <Link
              href="/signin"
              className="text-base font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Masuk
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-gray-700 transition-colors"
            >
              Daftar
            </Link> */}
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

          {/* Hamburger (mobile) */}
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Buka menu"
            className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-gray-900 hover:bg-black/10 transition-colors"
          >
            <Menu size={28} />
          </button>
        </div>
      </div>

      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}