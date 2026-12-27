import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";


export default function AboutUs() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="overflow-hidden rounded-sm bg-muted">
          <Image
            src="/illustrations//landing/about.jpg"
            alt="Tim UMKM sedang membahas pemasaran dan laporan bisnis"
            width={1200}
            height={800}
            className="h-full w-full object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="flex flex-col gap-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Tentang EasyMarketing
          </p>
          <h2 className=" text-3xl font-semibold tracking-tight sm:text-4xl leading-normal">
            Satu platform untuk mengatur dan mengembangkan usaha UMKM
          </h2>

         
              <div className="flex gap-4">
                <p className="pt-1 text-base leading-7 text-muted-foreground sm:text-lg">
                Catat Uang adalah aplikasi pencatatan keuangan yang dirancang untuk membantu individu dan usaha kecil mengelola arus kas harian. Dengan fitur lengkap seperti catat pendapatan, pengeluaran, transfer, utang, dan piutang. Aplikasi ini mudah digunakan dan dapat diakses dari komputer atau handphone.
                </p>
              </div>
        
  <Button nativeButton={false} render={<Link href="/signup" />}>
            Daftar Sekarang
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </section>
  );
}
