interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  italicText?: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  subtitle,
  title,
  italicText,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={`mb-8 ${align === "center" ? "text-center" : "text-left"}`}>
      {subtitle && (
        <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-medium block mb-2">
          {subtitle}
        </span>
      )}
      <h2 className="font-serif text-3xl md:text-5xl text-[#F5F5F0] leading-tight">
        {title}{" "}
        {italicText && <span className="italic font-normal text-[#D4AF37]">{italicText}</span>}
      </h2>
      {description && (
        <p className="text-[#A3A3A3] text-sm md:text-base mt-3 max-w-xl">
          {description}
        </p>
      )}
    </div>
  );
}