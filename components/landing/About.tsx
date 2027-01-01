import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";


export default function AboutUs() {
  return (
    <section id="about" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div data-aos="fade-up" className="overflow-hidden rounded-sm bg-muted">
          <Image
            src="/illustrations/landing/about.jpg"
            alt="Tim UMKM sedang membahas pemasaran dan laporan bisnis"
            width={1200}
            height={800}
            className="h-full w-full object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="flex flex-col gap-6">
          <p data-aos="fade-up" data-aos-delay="100" className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Tentang Marketify
          </p>
          <h2 data-aos="fade-up" data-aos-delay="200" className="text-3xl font-semibold tracking-tight sm:text-4xl leading-normal">
            Satu platform untuk mengatur dan mengembangkan usaha UMKM
          </h2>

         
              <div data-aos="fade-up" data-aos-delay="300" className="flex gap-4">
                <p className="pt-1 text-base leading-7 text-muted-foreground sm:text-lg">
                Marketify dibangun untuk membantu bisnis UMKM mengelola dan mengembangkan usaha mereka dengan lebih efektif. Dengan fitur-fitur yang lengkap, Marketify memungkinkan pengguna untuk mencatat transaksi, mengelola inventaris, memantau laporan keuangan, dan meningkatkan strategi pemasaran mereka.
                </p>
              </div>
        
  <Button
            data-aos="fade-up"
            data-aos-delay="400"
            nativeButton={false}
            render={<Link href="/signup" />}
          >
            Daftar Sekarang
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </section>
  );
}
