"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { ValueProp } from "@/content/site";

type ValuePropsCarouselProps = {
  items: readonly ValueProp[];
  locale: Locale;
};

export function ValuePropsCarousel({ items, locale }: ValuePropsCarouselProps) {
  const [active, setActive] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (items.length <= 1) return;
    const timer = setInterval(() => {
      setActive((i) => (i + 1) % items.length);
    }, 9000);
    return () => clearInterval(timer);
  }, [items.length]);

  if (items.length === 0) return null;

  const prev = () => setActive((i) => (i - 1 + items.length) % items.length);
  const next = () => setActive((i) => (i + 1) % items.length);
  const prevLabel = locale === "es" ? "Anterior" : "Previous";
  const nextLabel = locale === "es" ? "Siguiente" : "Next";

  return (
    <div className="relative w-full max-w-6xl">
      <div
        className="card-glow relative touch-pan-y border border-cyberia-orange/20 bg-black/55 backdrop-blur-lg px-5 pb-7 pt-2 md:px-12 md:pb-12 md:pt-12"
        onTouchStart={(e) => {
          const touch = e.touches[0];
          touchStart.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchEnd={(e) => {
          const start = touchStart.current;
          if (!start) return;
          touchStart.current = null;
          const touch = e.changedTouches[0];
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
          if (dx < 0) next();
          else prev();
        }}
      >
        <span
          className="absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-cyberia-orange"
          aria-hidden="true"
        />
        <span
          className="absolute right-0 top-0 h-6 w-6 border-r-2 border-t-2 border-cyberia-orange"
          aria-hidden="true"
        />
        <span
          className="absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-cyberia-orange"
          aria-hidden="true"
        />
        <span
          className="absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-cyberia-orange"
          aria-hidden="true"
        />
        <div className="grid">
          {items.map((item, i) => (
            <div
              key={item.title}
              aria-hidden={i !== active}
              className={`col-start-1 row-start-1 grid grid-cols-1 items-center gap-4 transition-all duration-700 md:grid-cols-2 md:gap-8 ${
                i === active
                  ? "pointer-events-auto translate-x-0 opacity-100"
                  : "pointer-events-none translate-x-4 opacity-0"
              }`}
            >
              <div className="order-2 text-center md:order-1 md:text-left">
                <h2 className="font-neuropol text-xl leading-tight text-cyberia-orange sm:text-2xl md:text-4xl">
                  {item.title}
                </h2>
                <p className="mt-3 font-sans text-base leading-relaxed text-cyberia-offwhite/90 md:text-xl">
                  {item.description}
                </p>
              </div>
              <div className="relative order-1 mt-4 h-72 w-full sm:mt-0 sm:h-64 md:order-2 md:h-96">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 90vw, 40vw"
                  className="object-contain opacity-70"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-2 top-1/2 z-20 flex -translate-y-1/2 items-center justify-between md:pointer-events-auto md:static md:mt-4 md:translate-y-0 md:justify-start md:gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label={prevLabel}
            className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center bg-transparent text-cyberia-orange transition-colors md:border md:border-cyberia-orange/20 md:hover:border-cyberia-orange md:hover:bg-cyberia-orange md:hover:text-black"
          >
            <ChevronLeft className="h-7 w-7 md:h-5 md:w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label={nextLabel}
            className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center bg-transparent text-cyberia-orange transition-colors md:border md:border-cyberia-orange/20 md:hover:border-cyberia-orange md:hover:bg-cyberia-orange md:hover:text-black"
          >
            <ChevronRight className="h-7 w-7 md:h-5 md:w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
