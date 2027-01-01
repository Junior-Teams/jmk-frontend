import {
  Bot,
  ChartNoAxesCombined,
  RobotArm,
  ShieldCheck,
  Sparkles,
  WalletCards,
  type LucideIcon,
} from "lucide-react";

type Capability = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const capabilities: Capability[] = [
  {
    icon: ChartNoAxesCombined,
    title: "Membaca performa lintas kanal",
    description:
      "AI akan membaca sinyal dari GA4, Meta Ads, dan Google Ads untuk melihat kanal mana yang benar-benar menghasilkan konversi.",
  },
  {
    icon: WalletCards,
    title: "Menjalankan alokasi budget",
    description:
      "Anggaran dapat dipindahkan antar kanal berdasarkan performa, batas biaya, dan target pertumbuhan yang Anda tetapkan.",
  },
  {
    icon: ShieldCheck,
    title: "Tetap berada di bawah kendali Anda",
    description:
      "Setiap keputusan akan memiliki batas anggaran, aturan persetujuan, dan riwayat perubahan sehingga AI tidak bekerja tanpa pengawasan.",
  },
];

export default function MarketingAI() {
  return (
    <section id="ai-marketing" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p data-aos="fade-up" className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          AI Marketing
        </p>
        <h2 data-aos="fade-up" data-aos-delay="100" className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          Budget marketing yang bisa dijalankan AI,
          <span className="block text-primary">tetap berada di tangan Anda</span>
        </h2>
        <p data-aos="fade-up" data-aos-delay="200" className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
          Marketify dirancang untuk mengubah data performa menjadi
          keputusan anggaran yang adaptif bukan sekadar rekomendasi yang harus
          Anda jalankan sendiri.
        </p>
      </div>

      <div data-aos="fade-up" className="mt-12 rounded-[2rem] bg-[linear-gradient(135deg,#6F5849_0%,#dce9ff_48%,#6F5849_100%)] p-3 shadow-[0_24px_80px_-35px_rgba(79,70,229,0.45)] sm:p-6">
        <div className="grid gap-4 rounded-[1.35rem] bg-white/75 p-4 backdrop-blur-sm sm:p-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-5">
          <div data-aos="fade-up" data-aos-delay="150" className="flex flex-col justify-between rounded-2xl border border-white/80 bg-white/70 p-6 sm:p-8">
            <div>
              <div className="flex size-12 items-center justify-center rounded-full bg-primary text-white">
                <Bot className="size-5" aria-hidden="true" />
              </div>
              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                Autonomous Budgeting
              </p>
              <h3 className="mt-3 text-2xl font-semibold leading-snug tracking-tight">
                Dari data menjadi keputusan anggaran
              </h3>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                AI akan menghubungkan performa penjualan, biaya akuisisi, dan
                target laba untuk menentukan arah budget berikutnya secara
                otomatis.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {["GA4", "Meta Ads", "Google Ads"].map((integration) => (
                <span
                  key={integration}
                  className="rounded-full border border-primary/15 bg-white px-3 py-1.5 text-xs font-semibold text-primary"
                >
                  {integration}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-3">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;

              return (
                <article
                  key={capability.title}
                  data-aos="fade-up"
                  data-aos-delay={250 + index * 120}
                  className="rounded-2xl border border-white/80 bg-white/85 p-6"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold leading-snug">
                    {capability.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {capability.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
