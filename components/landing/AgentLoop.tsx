import AgentLoopScroller from "./AgentLoopScroller";
import { publicFileExists } from "./landing-assets";
import { HOW_IT_WORKS_STEPS } from "./landing-data";

export default function AgentLoop() {
  const available = HOW_IT_WORKS_STEPS.map((step) =>
    publicFileExists(step.image.src),
  );

  return (
    <section id="cara-kerja" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p data-aos="fade-up" className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          Cara Kerja
        </p>
        <h2 data-aos="fade-up" data-aos-delay="100" className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          Satu data, satu agen, empat langkah yang saling terhubung
        </h2>
        <p data-aos="fade-up" data-aos-delay="200" className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
          Aplikasi pembukuan tidak tahu iklan Anda. Ads Manager tidak tahu stok
          dan margin Anda. Marketify tahu keduanya.
        </p>
      </div>

      <AgentLoopScroller steps={HOW_IT_WORKS_STEPS} available={available} />
    </section>
  );
}
