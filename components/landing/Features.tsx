import {
  Calculator,
  ClipboardList,
  Megaphone,
  Package,
  ReceiptText,
  type LucideIcon,
} from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    icon: ClipboardList,
    title: "Catatan bisnis yang lebih tertata",
    description:
      "Kelola laporan keuangan, daftar produk, dan stok bahan baku dalam satu tempat agar aktivitas usaha lebih mudah dipantau.",
  },
  {
    icon: Calculator,
    title: "Rencana produksi dengan estimasi jelas",
    description:
      "Pilihan produk dan bahan baku dapat disusun bersama perkiraan biaya, kebutuhan bahan, serta gambaran laba dan rugi.",
  },
  {
    icon: Megaphone,
    title: "Iklan siap dijalankan",
    description:
      "Buat dan sebarkan iklan untuk menjangkau pelanggan, dengan dukungan integrasi ke kanal digital seperti Meta Ads dan Google Ads.",
  },
  {
    icon: ReceiptText,
    title: "Laporan keuangan lebih mudah dibaca",
    description:
      "Pantau pemasukan, pengeluaran, utang, dan piutang dalam laporan yang lebih terstruktur untuk membantu keputusan bisnis.",
  },
  {
    icon: Package,
    title: "Stok produk dan bahan baku terkendali",
    description:
      "Lacak ketersediaan produk serta bahan baku agar kebutuhan produksi dan pembelian dapat direncanakan lebih tepat.",
  },
];

export default function LandingFeatures() {
  return (
    <section id="features" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p data-aos="fade-up" className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          Fitur Utama
        </p>
        <h2 data-aos="fade-up" data-aos-delay="100" className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          Lima kemampuan utama untuk menjalankan usaha UMKM
        </h2>
        <p data-aos="fade-up" data-aos-delay="200" className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
          Dari pencatatan sampai pemasaran, Marketify membantu setiap
          langkah bisnis berjalan lebih terarah.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <article
              key={feature.title}
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 120}
              className={`flex min-h-[330px] flex-col rounded-md border border-border bg-card p-8 shadow-sm transition-transform duration-300 hover:-translate-y-1 lg:col-span-2 ${
                index === 3 ? "lg:col-start-2" : ""
              }`}
            >
              <div className="flex size-12 items-center justify-center rounded-full bg-primary text-white">
                <Icon className="size-5" aria-hidden="true" />
              </div>

              <h3 className="mt-10 text-xl font-semibold leading-snug tracking-tight">
                {feature.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-muted-foreground">
                {feature.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
