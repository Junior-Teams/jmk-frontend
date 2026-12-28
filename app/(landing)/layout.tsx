import "aos/dist/aos.css";

import AosInit from "@/components/landing/AosInit";
import Footer from "@/components/landing/Footer";
import LandingHeader from "@/components/landing/Header";

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen overflow-x-clip bg-white flex flex-col">
      <AosInit />
      <LandingHeader />
      <main className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        {children}
      </main>
      <Footer/>
    </div>
  );
}
