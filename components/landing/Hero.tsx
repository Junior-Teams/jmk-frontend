import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "../ui/button";

export default function Hero() {
  return (
    <section
      className="pb-16 pt-22 sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-32"
    >
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <h1 className="animate-fade-up text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          Connecting Your Brand To Customer.
          </h1>

          <p className="animate-fade-up [animation-delay:120ms] max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Marketify adalah platform yang dirancang untuk membantu bisnis UMKM mengelola dan mengembangkan usaha mereka dengan lebih efektif. Dengan fitur-fitur yang lengkap, Marketify memungkinkan pengguna untuk mencatat transaksi, mengelola inventaris, memantau laporan keuangan, dan meningkatkan strategi pemasaran mereka.
          </p>
          <div className="animate-fade-up [animation-delay:240ms] flex flex-row gap-6">
             <Button
             variant='outline'
            size="lg"
            nativeButton={false}
            render={<Link href="/signup" />}
          >
            Lihat Lebih Lanjut
          </Button>
           <Button
            size="lg"
            nativeButton={false}
            render={<Link href="/signup" />}
          >
            Daftar Sekarang
            <ArrowRight data-icon="inline-end" />
          </Button>
          </div>
         
        </div>

        <div className="animate-fade-up [animation-delay:200ms] relative">
          <div className="absolute inset-8 -z-10 rounded-sm" />
          <div className="overflow-hidden rounded-sm">
            <Image
              src="/illustrations//landing/marketplace-commerce.svg"
              alt="Tim UMKM sedang membahas pemasaran dan laporan bisnis"
              width={1200}
              height={800}
              className="h-full w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
