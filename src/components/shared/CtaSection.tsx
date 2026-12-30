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
        <div className="card-glow relative border border-cyberia-orange/20 bg-black/55 backdrop-blur-sm px-4 pb-4 pt-8 md:px-8 md:pb-8 md:pt-10">
          <span
            className="absolute left-0 top-0 z-10 h-6 w-6 border-l-2 border-t-2 border-cyberia-orange"
            aria-hidden="true"
          />
          <span
            className="absolute right-0 top-0 z-10 h-6 w-6 border-r-2 border-t-2 border-cyberia-orange"
            aria-hidden="true"
          />
          <span
            className="absolute bottom-0 left-0 z-10 h-6 w-6 border-b-2 border-l-2 border-cyberia-orange"
            aria-hidden="true"
          />
          <span
            className="absolute bottom-0 right-0 z-10 h-6 w-6 border-b-2 border-r-2 border-cyberia-orange"
            aria-hidden="true"
          />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-neuropol text-cyberia-orange mb-4 leading-tight">
            {title}
          </h2>
          <p className="font-sans text-base text-cyberia-offwhite/90 mb-8 max-w-xl mx-auto leading-relaxed">
            {subtitle}
          </p>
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
