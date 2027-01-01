import Image from "next/image";

import { imageAspectRatio, resolveLogo } from "./landing-assets";
import { INTEGRATIONS, type Integration } from "./landing-data";

// Logos wider than this already spell out the name, so the text label is dropped.
const WORDMARK_RATIO = 1.6;
const LOGO_HEIGHT = 48;

type ResolvedLogo = { src: string; ratio: number } | null;

function Logo({ integration, logo }: { integration: Integration; logo: ResolvedLogo }) {
  const isWordmark = logo !== null && logo.ratio > WORDMARK_RATIO;

  return (
    <li className="flex shrink-0 items-center gap-3 whitespace-nowrap px-8">
      {logo && (
        <Image
          src={logo.src}
          alt={isWordmark ? integration.name : ""}
          width={Math.round(LOGO_HEIGHT * logo.ratio)}
          height={LOGO_HEIGHT}
          className={
            isWordmark
              ? "h-9 w-auto max-w-50 object-contain sm:h-11"
              : "size-10 object-contain sm:size-12"
          }
        />
      )}
      {!isWordmark && (
        <span className="text-lg font-semibold text-foreground/80 sm:text-xl">
          {integration.name}
        </span>
      )}
      {integration.soon && (
        <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
          Segera
        </span>
      )}
    </li>
  );
}

export default function IntegrationMarquee() {
  const items = INTEGRATIONS.map((integration) => {
    const src = resolveLogo(integration.logo);
    return {
      integration,
      logo: src ? { src, ratio: imageAspectRatio(src) } : null,
    };
  });

  const row = (hidden?: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {items.map(({ integration, logo }) => (
        <Logo key={integration.name} integration={integration} logo={logo} />
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="integrasi-title" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p data-aos="fade-up" className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          Integrasi
        </p>
        <h2
          id="integrasi-title"
          data-aos="fade-up"
          data-aos-delay="100"
          className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
        >
          Terhubung dengan alat yang sudah Anda pakai
        </h2>
        <p data-aos="fade-up" data-aos-delay="200" className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
          Iklan, chat pelanggan, dan kanal penjualan dikelola dari satu tempat.
        </p>
      </div>

      <div data-aos="fade-up" data-aos-delay="250" className="relative mt-12 flex overflow-hidden py-4 mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee hover:paused">
          {row()}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
