"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import type { ValueProp } from "@/content/site";

type ValuePropsCarouselProps = {
  items: readonly ValueProp[];
  locale: Locale;
};

export function ValuePropsCarousel({ items, locale }: ValuePropsCarouselProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const timer = setInterval(() => {
      setActive((i) => (i + 1) % items.length);
    }, 9000);
    return () => clearInterval(timer);
  }, [items.length]);

  if (items.length === 0) return null;

  return (
    <div className="relative w-full max-w-6xl">
      <div className="card-glow relative border border-cyberia-orange/20 bg-black/55 backdrop-blur-lg px-5 pb-7 pt-2 md:px-12 md:pb-12 md:pt-12">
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

        <div className="mt-4 flex items-center justify-center gap-2">
          {items.map((item, i) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActive(i)}
              aria-label={
                locale === "es" ? `Ir al slide ${i + 1}` : `Go to slide ${i + 1}`
              }
              aria-current={i === active}
              className={`h-2 w-2 rounded-full transition-colors ${
                i === active ? "bg-cyberia-orange" : "bg-cyberia-offwhite/30 hover:bg-cyberia-offwhite/60"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
