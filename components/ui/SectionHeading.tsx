interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  /** h1 when this is the title of the page */
  as?: "h1" | "h2";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
  as: Heading = "h2",
}: SectionHeadingProps) {
  const hasMaxWidth = /\bmax-w-/.test(className);

  return (
    <div
      className={[
        align === "center" ? "text-center mx-auto" : "",
        hasMaxWidth ? "" : "max-w-3xl",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {eyebrow ? (
        <p className="mb-3 text-xs uppercase tracking-brand text-mist">
          {eyebrow}
        </p>
      ) : null}
      <Heading className="title-section text-balance text-mist">
        {title}
      </Heading>
      {description ? (
        <p className="mt-3 text-sm leading-relaxed text-mist-dim sm:mt-4 sm:text-base md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
