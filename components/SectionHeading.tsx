type SectionHeadingProps = {
  /** Must match the id used on the section's h2 for aria-labelledby. */
  id: string
  eyebrow?: string
  title: string
  description?: string
  className?: string
}

export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={className}>
      {eyebrow ? (
        <p className="mb-3 font-mono text-[12px] font-semibold tracking-[0.18em] text-primary uppercase sm:text-[13px] lg:text-[14px]">
          {eyebrow}
        </p>
      ) : null}

      <h2
        id={id}
        className="font-heading text-[1.9rem] leading-[1.15] font-semibold tracking-tight text-balance break-words sm:text-[2.25rem] sm:leading-[1.12] lg:text-[2.4rem] lg:leading-[1.08]"
      >
        {title}
      </h2>

      {description ? (
        <p className="mt-4 max-w-3xl text-[16px] leading-[1.75] text-pretty text-muted-foreground sm:mt-5 sm:text-[17px] lg:text-[18px] xl:text-[19px]">
          {description}
        </p>
      ) : null}
    </div>
  )
}
