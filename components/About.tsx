import { BookOpen, Globe, MapPin, Target } from "lucide-react"

import SectionHeading from "@/components/SectionHeading"
import { content, site } from "@/lib/site"

const quickFacts = [
  { icon: MapPin, label: "Based in", value: site.location },
  { icon: Target, label: "Focus", value: site.focus },
  {
    icon: BookOpen,
    label: "Currently learning",
    value: site.currentlyLearning.slice(0, 3).join(", "),
  },
  {
    icon: Globe,
    label: "Languages",
    value: site.languages.join(", "),
  },
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section">
      <div className="container-page">
        <SectionHeading
          id="about-heading"
          eyebrow="About"
          title="About Me"
          description="A brief look at who I am, how I learn, and where I am heading as a developer."
        />

        <div className="mt-12 lg:mt-16 grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-start lg:gap-14">
          <div>
            {content.aboutParagraphs.map((paragraph, index) => (
              <p key={index} className="max-w-2xl text-pretty text-[17px] leading-[1.8] text-muted-foreground mb-7 lg:mb-9">
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="grid gap-6 rounded-2xl border border-border bg-card p-6 lg:p-8">
            {quickFacts.map((fact) => (
              <div key={fact.label} className="flex gap-3">
                <fact.icon
                  className="mt-0.5 size-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[13px] font-medium tracking-wide text-muted-foreground uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-base leading-relaxed text-foreground">
                    {fact.value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
