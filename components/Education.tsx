import { GraduationCap, Sparkles } from "lucide-react"

import SectionHeading from "@/components/SectionHeading"
import { site } from "@/lib/site"

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="section"
    >
      <div className="container-page">
        <SectionHeading
          id="education-heading"
          eyebrow="Education"
          title="Where I started, and where I am heading"
        />

        <div className="mt-12 grid gap-7 lg:mt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
          <article className="rounded-2xl border border-border bg-card p-7 lg:p-8">
            <div className="flex items-start gap-4">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <GraduationCap className="size-6" aria-hidden="true" />
              </span>

              <div>
                <h3 className="text-[22px] leading-tight font-semibold text-balance lg:text-[24px]">
                  {site.education.degree}
                </h3>

                {site.education.institution ? (
                  <p className="mt-1.5 text-base text-muted-foreground">
                    {site.education.institution} · {site.education.period}
                  </p>
                ) : null}

                <p className="mt-3 inline-flex rounded-full border border-border bg-background/60 px-3 py-1 text-[13px] font-medium text-muted-foreground">
                  {site.education.status}
                </p>
              </div>
            </div>

            <p className="mt-6 text-[16px] leading-[1.75] text-muted-foreground sm:text-[17px]">
              {site.education.description}
            </p>
          </article>

          <article className="rounded-2xl border border-border bg-card p-7 lg:p-8">
            <div className="flex items-center gap-4">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Sparkles className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-[22px] leading-tight font-semibold lg:text-[24px]">
                  Learning journey
                </h3>
                <p className="text-[15px] text-muted-foreground">
                  What I am working on right now
                </p>
              </div>
            </div>

            <ul className="mt-6 grid gap-3">
              {site.currentlyLearning.map((topic) => (
                <li
                  key={topic}
                  className="flex items-start gap-2.5 text-[16px] leading-[1.7] text-muted-foreground sm:text-[17px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                  />
                  {topic}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}
