type PageHeaderProps = {
  eyebrow: string;
  title: string;
  intro?: string;
};

export function PageHeader({ eyebrow, title, intro }: PageHeaderProps) {
  return (
    <div className="w-full border-b border-cyberia-orange/20 bg-gradient-to-b from-black to-cyberia-black">
      <div className="container mx-auto max-w-4xl px-4 py-14 md:py-20 text-center">
        <span className="font-roboto-mono text-xs uppercase tracking-widest text-cyberia-offwhite/80">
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
