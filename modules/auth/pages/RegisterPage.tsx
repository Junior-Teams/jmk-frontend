import { GalleryVerticalEnd } from "lucide-react";
import { RegisterForm } from "../components/RegisterForm";
import Link from "next/link";
import Image from "next/image";

export default function RegisterPage() {
    return (
      <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        {/* <Image
                     src="/logo/logo.png"
                     alt="Logo Team"
                     width={200}
                     height={80}
                     className="object-contain"
                   /> */}
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-lg">
            <RegisterForm />
          </div>
        </div>
      </div>
      <div className="relative hidden bg-muted lg:block">
        <img
          src="/illustrations/auth/auth-illustration.png"
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
        {/* <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 480 480"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <g fill="#FFAC00">
            <circle cx="240" cy="240" r="240" />
          </g>
        </svg> */}
      </div>
    </div>
    )
}