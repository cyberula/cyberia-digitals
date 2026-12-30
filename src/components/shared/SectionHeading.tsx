type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <div className={`flex flex-col gap-3 ${alignClass}`}>
      {eyebrow && (
        <span className="font-magnetik text-xs uppercase tracking-widest text-cyberia-offwhite/80">
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-neuropol text-cyberia-orange leading-tight whitespace-normal md:whitespace-pre-line">
        {title}
      </h2>
      {subtitle && (
        <p className="font-sans text-base text-cyberia-offwhite/90 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
