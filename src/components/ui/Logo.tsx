import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/lib/i18n";

type LogoProps = {
  locale: Locale;
  className?: string;
  imgClassName?: string;
};

export function Logo({ locale, className, imgClassName }: LogoProps) {
  return (
    <Link
      href={`/${locale}`}
      aria-label="Cyberia Digitals — Inicio"
      className={`flex items-center justify-center ${className ?? ""}`}
    >
      <Image
        src="/assets/234013230.png"
        alt="Cyberia Digitals"
        width={240}
        height={60}
        priority
        className={`${imgClassName ?? "w-40 sm:w-56"} h-auto hover:opacity-90 transition-opacity`}
      />
    </Link>
  );
}
