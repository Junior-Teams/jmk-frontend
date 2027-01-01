import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

const platformLinks = [
  { label: "Tentang Marketify", href: "/about" },
  { label: "Fitur Utama", href: "/features" },
  { label: "Masuk", href: "/signin" },
  { label: "Daftar", href: "/signup" },
];

const informationLinks = [
  { label: "Kebijakan Privasi", href: "/privacy-policy" },
  { label: "Syarat & Ketentuan", href: "/terms-and-conditions" },
];

export default function Footer() {
  return (
    <footer>
      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
            <div data-aos="fade-up" className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Satu alur untuk operasional bisnis
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Kelola bisnis tanpa kehilangan konteks
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
                Marketify menghubungkan pencatatan keuangan, stok bahan
                baku, estimasi biaya, dan aktivitas pemasaran dalam satu
                tampilan yang lebih mudah dipantau.
              </p>
            </div>

            <Link
              href="/signup"
              data-aos="fade-up"
              data-aos-delay="150"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand-700 lg:mt-0"
            >
              Mulai Bangun Bisnis Anda Tumbuh
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.9fr_1fr] lg:gap-12">
            <div>
              <Link href="/" aria-label="Kembali ke beranda">
                <Image
                  src="/logo/logo-white.png"
                  alt="Marketify"
                  width={190}
                  height={80}
                  className="h-16 w-auto object-contain"
                />
              </Link>
              <p className="mt-5 max-w-sm text-sm leading-6 font-medium">
                Dibangun untuk membantu pelaku UMKM mencatat transaksi,
                memperkirakan biaya dan laba/rugi, mengendalikan stok, serta
                menyiapkan pemasaran yang lebih terarah.
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em]">
                Platform
              </h2>
              <ul className="mt-5 space-y-3">
                {platformLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm font-medium text-white/75 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em]">
                Informasi
              </h2>
              <ul className="mt-5 space-y-3">
                {informationLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/75 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em]">
                Alamat Operasional
              </h2>
              <div className="mt-5 flex gap-3 text-sm leading-6 text-white/75">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-primary-foreground"
                  aria-hidden="true"
                />
                <p>
                  Indonesia
                  <br />
                 Jl . Ciherang Kidul. 35, RT.02/RW.02, Kec. Ciomas, Kabupaten Bogor, Jawa Barat 16610
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-white/15 bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 text-sm text-white/70 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>
            © {new Date().getFullYear()} Marketify. Seluruh hak dilindungi.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {informationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            
          </div>
        </div>
      </div>
    </footer>
  );
}
