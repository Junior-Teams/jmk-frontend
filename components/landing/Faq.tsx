import { ChevronDown } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

const faqItems: FaqItem[] = [
  {
    question: "Masalah apa yang sebenarnya bisa dibantu Marketify?",
    answer:
      "Marketify membantu menyatukan tiga pekerjaan yang sering terpisah bagi UMKM: mencatat kondisi bisnis, merencanakan kebutuhan produksi, dan mengelola aktivitas pemasaran. Fokusnya bukan sekadar menyediakan banyak fitur, tetapi membantu pemilik usaha melihat angka, stok, biaya, dan peluang pemasaran dalam satu alur kerja yang lebih jelas.",
  },
  {
    question: "Apakah Marketify bisa membantu pembukuan harian?",
    answer:
      "Ya. Platform ini dirancang untuk mencatat pemasukan, pengeluaran, utang, piutang, serta laporan produk. Dengan pencatatan yang lebih tertata, pemilik usaha dapat memantau arus kas dan memahami dari mana pendapatan serta pengeluaran utama berasal tanpa bergantung pada catatan yang tersebar.",
  },
  {
    question: "Bagaimana platform ini membantu mengatasi stok yang tidak akurat?",
    answer:
      "Marketify membantu mencatat stok produk dan bahan baku secara terstruktur. Informasi stok dapat digunakan untuk melihat kebutuhan pembelian, mengurangi risiko kekurangan bahan, dan menghindari pembelian berlebihan yang mengikat modal usaha.",
  },
  {
    question: "Bisakah membantu menentukan produk dan bahan baku yang perlu dibeli?",
    answer:
      "Ya. Marketify berperan sebagai media perencanaan bagi UMKM. Pengguna dapat membandingkan pilihan produk dan bahan baku, memperkirakan biaya keseluruhan, lalu melihat gambaran kebutuhan modal sebelum memutuskan untuk membeli atau memproduksi.",
  },
  {
    question: "Apakah bisa membantu memperkirakan laba dan rugi?",
    answer:
      "Platform ini dirancang untuk memberikan perhitungan kasar laba dan rugi berdasarkan biaya bahan, estimasi produksi, harga jual, dan pengeluaran yang dicatat. Hasilnya membantu sebagai dasar pertimbangan awal; keputusan akhir tetap perlu disesuaikan dengan kondisi nyata usaha.",
  },
  {
    question: "Apakah Marketify bisa membantu membuat dan menyebarkan iklan?",
    answer:
      "Marketify membantu menyiapkan arah iklan, pesan promosi, dan perencanaan budget agar kampanye lebih terstruktur. Integrasi dengan kanal pemasaran digital seperti Meta Ads dan Google Ads dirancang untuk menyederhanakan proses penerbitan dan pemantauan iklan.",
  },
  {
    question: "Apa yang akan dilakukan AI dalam pemasaran?",
    answer:
      "AI dirancang untuk membaca performa dari data pemasaran, mengidentifikasi kanal yang menghasilkan konversi, lalu membantu mengalokasikan budget berdasarkan target dan batas biaya yang ditentukan. AI tetap berfungsi sebagai penggerak yang diawasi, bukan mengambil keputusan tanpa persetujuan pengguna.",
  },
  {
    question: "Apakah Marketify cocok untuk UMKM yang baru mulai?",
    answer:
      "Cocok untuk usaha yang ingin membangun kebiasaan pencatatan dan perencanaan sejak awal. Alur platform dibuat untuk membantu pemilik usaha mulai dari data sederhana, lalu berkembang menuju laporan, perencanaan biaya, dan strategi pemasaran yang lebih terarah.",
  },
  {
    question: "Apakah platform ini menggantikan akuntan atau konsultan pemasaran?",
    answer:
      "Tidak. Marketify membantu mengurangi pekerjaan rutin, menata data, dan memberi gambaran awal untuk mengambil keputusan. Untuk kebutuhan pajak, laporan keuangan resmi, atau strategi bisnis yang kompleks, tetap disarankan menggunakan bantuan profesional.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p data-aos="fade-up" className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Pertanyaan Umum
          </p>
          <h2 data-aos="fade-up" data-aos-delay="100" className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Masalah UMKM yang kami bantu selesaikan
          </h2>
          <p data-aos="fade-up" data-aos-delay="200" className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            Marketify tidak hanya membantu mencatat. Platform ini membantu
            menghubungkan kondisi keuangan, kebutuhan stok, perencanaan biaya,
            dan pemasaran agar keputusan usaha bisa diambil dengan lebih tenang.
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {faqItems.map((item, index) => (
            <details
              key={item.question}
              data-aos="fade-up"
              data-aos-delay={Math.min(index, 5) * 80}
              className="group"
              open={index === 0}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left font-semibold leading-snug text-foreground marker:hidden sm:text-lg">
                <span>{item.question}</span>
                <ChevronDown
                  className="size-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="pb-6 pr-10">
                <p className="text-base leading-7 text-muted-foreground">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
