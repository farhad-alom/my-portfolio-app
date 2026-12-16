import {
  Braces,
  LayoutTemplate,
  Server,
  ShieldCheck,
  Users,
} from "lucide-react"

import SectionHeading from "@/components/SectionHeading"
import { content } from "@/lib/site"
import { skillGroups, type SkillGroup } from "@/lib/skills"

const groupIcons: Record<string, typeof Braces> = {
  languages: Braces,
  frontend: LayoutTemplate,
  backend: Server,
  "auth-tools": ShieldCheck,
  "soft-skills": Users,
}

function SkillCard({ group }: { group: SkillGroup }) {
  const Icon = groupIcons[group.id] ?? Braces

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary/40 lg:p-8">
      <div className="flex items-center gap-4">
        <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-5.5" aria-hidden="true" />
        </span>
        <h3 className="text-[22px] leading-tight font-semibold text-balance lg:text-[24px]">
          {group.title}
        </h3>
      </div>

      <p className="mt-4 text-[16px] leading-[1.7] text-muted-foreground sm:text-[17px]">
        {group.description}
      </p>

      <ul className="mt-6 flex flex-wrap gap-2.5">
        {group.skills.map((skill) => (
          <li
            key={skill.name}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/60 px-3 py-1.5 text-[13px] font-medium text-foreground"
          >
            <skill.icon
              className="size-4 text-muted-foreground"
              aria-hidden="true"
            />
            {skill.name}
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section border-y border-border/60 bg-muted/30"
    >
      <div className="container-page">
        <SectionHeading
          id="skills-heading"
          eyebrow="Skills"
          title="The tools I use to build for the web"
          description={content.skillsIntro}
        />

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-8">
          {skillGroups.map((group) => (
            <SkillCard key={group.id} group={group} />
          ))}
        </div>
      </div>
    </section>
  )
}
