import Image from "next/image";
import type { CSSProperties } from "react";
import {
  Megaphone,
  MessageCircle,
  Sparkles,
  Store,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { imageAspectRatio, resolveLogo } from "./landing-assets";
import { INTEGRATIONS, type Integration } from "./landing-data";

// Logos wider than this are wordmarks and get a pill instead of a circle.
const WORDMARK_RATIO = 1.6;

type Capability = {
  icon: LucideIcon;
  title: string;
  description: string;
  tools: string[];
  soon?: boolean;
};

const CAPABILITIES: Capability[] = [
  {
    icon: Sparkles,
    title: "Gemini sebagai otak agen",
    description:
      "Membaca foto nota, menalar data bisnis, dan menulis materi iklan lewat function calling.",
    tools: ["Gemini"],
  },
  {
    icon: Megaphone,
    title: "Iklan & media sosial",
    description:
      "Kampanye disiapkan langsung di akun iklan Anda, lalu performanya ditarik kembali sebagai data.",
    tools: ["Meta Ads", "Google Ads", "Instagram", "Facebook"],
  },
  {
    icon: MessageCircle,
    title: "Chat bisnis",
    description:
      "Kirim pesanan bahan baku ke supplier dan notifikasi penting lewat WhatsApp.",
    tools: ["WhatsApp"],
  },
  {
    icon: Store,
    title: "Marketplace",
    description: "Sinkronisasi stok dan penjualan dari toko online Anda.",
    tools: ["Shopee", "Tokopedia", "TikTok Shop"],
    soon: true,
  },
];

// The rings spin in opposite directions, so the inner ring only holds round
// icon chips and every wide wordmark lives on the outer ring; with the ring
// gaps below they can pass each other without overlapping.
// `iconOnly` crops a wordmark to its leading symbol (Gemini's sparkle).
const INNER_RING = [
  { name: "Gemini", iconOnly: true },
  { name: "WhatsApp" },
  { name: "Google Ads" },
  { name: "Facebook" },
];
const OUTER_RING = [
  { name: "Meta Ads" },
  { name: "Instagram" },
  { name: "Shopee" },
  { name: "Tokopedia" },
  { name: "TikTok Shop" },
];
const ALL_NAMES = [...INNER_RING, ...OUTER_RING].map((item) => item.name);

type OrbitLogo = {
  integration: Integration;
  src: string | null;
  ratio: number;
  iconOnly?: boolean;
};

function resolveRing(
  items: { name: string; iconOnly?: boolean }[]
): OrbitLogo[] {
  return items.flatMap(({ name, iconOnly }) => {
    const integration = INTEGRATIONS.find((item) => item.name === name);
    if (!integration) return [];
    const src = resolveLogo(integration.logo);
    return [
      { integration, src, ratio: src ? imageAspectRatio(src) : 1, iconOnly },
    ];
  });
}

/** Point on the ring's circumference, as % of the ring box. */
function ringPosition(index: number, count: number, offsetDeg: number) {
  const angle = ((360 / count) * index + offsetDeg) * (Math.PI / 180);
  const round = (n: number) => Math.round(n * 100) / 100;
  return {
    left: `${round(50 + 50 * Math.cos(angle))}%`,
    top: `${round(50 + 50 * Math.sin(angle))}%`,
  };
}

function OrbitChip({ logo, spin }: { logo: OrbitLogo; spin: string }) {
  const { integration, src, ratio, iconOnly } = logo;
  const isWordmark = src !== null && ratio > WORDMARK_RATIO && !iconOnly;

  return (
    // Counter-rotates against the ring so the logo stays upright.
    <div className={cn(spin, "group-hover:[animation-play-state:paused]")}>
      <div
        className={cn(
          "relative flex items-center justify-center border border-brand-100 bg-card shadow-brand-sm transition-transform duration-300 hover:scale-110",
          isWordmark
            ? "h-8 rounded-full px-2.5 sm:h-11 sm:px-4"
            : "size-10 rounded-full sm:size-14"
        )}
        title={integration.name}
      >
        {src ? (
          <Image
            src={src}
            alt={integration.name}
            width={Math.round(48 * ratio)}
            height={48}
            className={cn(
              isWordmark
                ? "h-3.5 w-auto max-w-[56px] object-contain sm:h-5 sm:max-w-[88px]"
                : "size-5 sm:size-7",
              !isWordmark &&
                (iconOnly ? "object-cover object-left" : "object-contain")
            )}
          />
        ) : (
          <span className="text-xs font-semibold text-brand-700">
            {integration.name}
          </span>
        )}
        {integration.soon && (
          <span className="absolute -top-2 -right-2 rounded-full bg-sand-300 px-1.5 py-0.5 text-[9px] font-semibold leading-none text-brand-800 shadow-sm">
            Segera
          </span>
        )}
      </div>
    </div>
  );
}

function OrbitRing({
  logos,
  className,
  duration,
  reverse,
  offsetDeg = 0,
}: {
  logos: OrbitLogo[];
  className: string;
  duration: string;
  reverse?: boolean;
  offsetDeg?: number;
}) {
  const ringSpin = reverse ? "animate-orbit-reverse" : "animate-orbit";
  const chipSpin = reverse ? "animate-orbit" : "animate-orbit-reverse";

  return (
    <div
      className={cn(
        "absolute rounded-full border border-dashed border-brand-300/70",
        ringSpin,
        "group-hover:[animation-play-state:paused]",
        className
      )}
      style={{ "--orbit-duration": duration } as CSSProperties}
    >
      {logos.map((logo, index) => (
        <div
          key={logo.integration.name}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={ringPosition(index, logos.length, offsetDeg)}
        >
          <OrbitChip logo={logo} spin={chipSpin} />
        </div>
      ))}
    </div>
  );
}

function IntegrationOrbit() {
  const inner = resolveRing(INNER_RING);
  const outer = resolveRing(OUTER_RING);

  return (
    <div
      role="img"
      aria-label={`Marketify terhubung dengan ${ALL_NAMES.join(", ")}`}
      className="group relative mx-auto aspect-square w-full max-w-[520px]"
    >
      {/* Warm glow */}
      <div
        aria-hidden="true"
        className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,var(--color-cream-200)_0%,var(--color-sand-100)_45%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[37%] rounded-full border border-brand-200/60 bg-background/60 sm:inset-[34%]"
      />

      {/* Marketify hub */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-pulse-ring rounded-[1.6rem] bg-sand-400/45"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-pulse-ring rounded-[1.6rem] bg-sand-400/35 [animation-delay:1.6s]"
        />
        <div className="relative size-16 overflow-hidden rounded-[1.4rem] shadow-brand-lg ring-4 ring-background sm:size-22 sm:rounded-[1.6rem]">
          <Image
            src="/marketify-favico/android-chrome-192x192.png"
            alt=""
            width={192}
            height={192}
            className="size-full object-cover"
          />
        </div>
      </div>

      <OrbitRing
        logos={outer}
        className="inset-[11%] sm:inset-[6%]"
        duration="60s"
        reverse
        offsetDeg={-90}
      />
      <OrbitRing
        logos={inner}
        className="inset-[31%] sm:inset-[27%]"
        duration="40s"
        offsetDeg={-45}
      />
    </div>
  );
}

export default function AIIntegrations() {
  return (
    <section
      id="integrasi"
      aria-labelledby="ai-integrated-title"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div className="min-w-0">
          <p
            data-aos="fade-up"
            className="inline-flex items-center gap-2 rounded-full bg-sand-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700"
          >
            <Sparkles className="size-3.5" aria-hidden="true" />
            AI Integrated System
          </p>
          <h2
            id="ai-integrated-title"
            data-aos="fade-up"
            data-aos-delay="100"
            className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
          >
            Bukan sekadar AI,{" "}
            <span className="text-primary">
              tapi sistem yang terhubung ke seluruh bisnis Anda
            </span>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg"
          >
            Agen Marketify tidak hanya menjawab pertanyaan. Ia membaca data
            pembukuan dan stok Anda, lalu bertindak langsung di kanal yang sudah
            Anda pakai: dari iklan, chat, sampai marketplace.
          </p>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {CAPABILITIES.map((capability, index) => {
              const Icon = capability.icon;

              return (
                <li
                  key={capability.title}
                  data-aos="fade-up"
                  data-aos-delay={250 + index * 100}
                  className="rounded-md border border-border bg-card p-5 shadow-brand-sm transition-colors hover:border-brand-200"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-semibold leading-snug">
                      {capability.title}
                    </h3>
                    {capability.soon && (
                      <span className="ml-auto rounded-full bg-sand-100 px-2 py-0.5 text-[11px] font-semibold text-brand-700">
                        Segera
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {capability.description}
                  </p>
                  <p className="mt-3 text-xs font-semibold text-brand-600">
                    {capability.tools.join(" · ")}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>

        <div data-aos="fade-up" data-aos-delay="150" className="min-w-0">
          <IntegrationOrbit />
        </div>
      </div>
    </section>
  );
}
