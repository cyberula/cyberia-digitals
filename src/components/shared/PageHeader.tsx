type PageHeaderProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  glow?: boolean;
};

export function PageHeader({ eyebrow, title, intro, glow = false }: PageHeaderProps) {
  return (
    <div
      className="w-full border-b border-cyberia-orange/20 bg-gradient-to-b from-black to-cyberia-black"
      style={
        glow
          ? { textShadow: "0 0 28px rgba(0, 0, 0, 0.65), 0 0 60px rgba(0, 0, 0, 0.45)" }
          : undefined
      }
    >
      <div className="container mx-auto max-w-4xl px-4 py-14 md:py-20 text-center">
        <span className="font-magnetik text-xs uppercase tracking-widest text-cyberia-offwhite/80">
          {eyebrow}
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-neuropol text-cyberia-orange mt-3 leading-tight">
          {title}
        </h1>
        {intro && (
          <p className="font-sans text-base text-cyberia-offwhite/90 mt-4 max-w-2xl mx-auto leading-relaxed">
            {intro}
          </p>
        )}
      </div>
    </div>
  );
}
