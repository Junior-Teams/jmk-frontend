import { CheckCircle2 } from "lucide-react";

import AgentDemo from "./AgentDemo";

const POINTS = [
  "Anda cukup menulis tujuan, bukan perintah teknis",
  "Setiap langkah dan data yang dipakai agen terlihat",
  "Tidak ada iklan untuk produk yang stoknya habis",
  "Uang keluar hanya setelah Anda setujui",
];

export default function AgentShowcase() {
  return (
    <section id="demo" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="min-w-0">
          <p data-aos="fade-up" className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Lihat Agen Bekerja
          </p>
          <h2 data-aos="fade-up" data-aos-delay="100" className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Dari satu kalimat tujuan menjadi kampanye siap tayang
          </h2>
          <p data-aos="fade-up" data-aos-delay="200" className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
            Agen memeriksa margin dan stok, menghitung budget yang aman,
            menyiapkan materi iklan, lalu berhenti dan menunggu keputusan Anda.
          </p>
          <ul className="mt-6 flex flex-col gap-3 text-sm text-foreground/80 sm:text-base">
            {POINTS.map((point, index) => (
              <li
                key={point}
                data-aos="fade-up"
                data-aos-delay={300 + index * 80}
                className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div data-aos="fade-up" data-aos-delay="150" className="min-w-0">
          <AgentDemo />
        </div>
      </div>
    </section>
  );
}
