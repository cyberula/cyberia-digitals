import type { Locale } from "@/lib/i18n";

type CtaSectionProps = {
  locale: Locale;
  title: string;
  subtitle: string;
  buttonLabel: string;
};

export function CtaSection({ title, subtitle }: CtaSectionProps) {
  return (
    <section className="relative w-full py-16 md:py-20 bg-cyberia-black overflow-hidden">
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: 'url("/assets/ezgif-28e648f985b5e163.gif")',
          backgroundRepeat: "repeat",
          backgroundSize: "180px auto",
          backgroundPosition: "center",
        }}
        aria-hidden="true"
      />
      <div
        className="relative z-10 container mx-auto max-w-4xl px-4 text-center"
        style={{ textShadow: "0 0 28px rgba(0, 0, 0, 0.65), 0 0 60px rgba(0, 0, 0, 0.45)" }}
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-neuropol text-cyberia-orange mb-4 leading-tight">
          {title}
        </h2>
        <p className="font-sans text-base text-cyberia-offwhite/90 mb-8 max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
        <div className="border border-cyberia-orange/20 bg-black/35 overflow-hidden text-left">
          <iframe
            src="https://cal.com/cyberia?embed=true&theme=dark"
            title="Cal.com — Cyberia Digitals"
            className="w-full h-[500px] border-0"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
