"use client"

import { useMemo, useState, type CSSProperties } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import {
  skillCategories,
  skills,
  type Skill,
  type SkillCategory,
  type SkillCategoryId,
  type SkillIcon,
} from "@/lib/skills"
import { cn } from "@/lib/utils"

function hexToRgb(hex: string): string {
  const clean = hex.replace("#", "")
  const r = parseInt(clean.slice(0, 2), 16)
  const g = parseInt(clean.slice(2, 4), 16)
  const b = parseInt(clean.slice(4, 6), 16)
  return `${r}, ${g}, ${b}`
}

function isMonochromeHex(hex: string): boolean {
  return hex.toUpperCase() === "#FFFFFF"
}

function getSkillRgbCss(hex: string): string {
  return isMonochromeHex(hex) ? "var(--skill-mono-rgb)" : hexToRgb(hex)
}

function DottedPattern({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute grid grid-cols-5 gap-2 opacity-30",
        className
      )}
    >
      {Array.from({ length: 20 }).map((_, idx) => (
        <span key={idx} className="size-[3px] rounded-full bg-foreground/30" />
      ))}
    </div>
  )
}

function SkillLogo({
  skill,
  size = "md",
}: {
  skill: Skill
  size?: "sm" | "md"
}) {
  const Icon = skill.icon
  const box = size === "sm" ? "size-8" : "size-11"
  const iconSize = size === "sm" ? "size-7" : "size-10"

  if (skill.id === "javascript") {
    return (
      <span
        className={cn(
          "inline-flex items-center justify-center overflow-hidden rounded-lg bg-[#080D1C]",
          box
        )}
      >
        <Icon className={cn(box, "text-[#F7DF1E]")} aria-hidden="true" />
      </span>
    )
  }

  if (skill.id === "typescript") {
    return (
      <span
        className={cn(
          "relative inline-flex items-center justify-center overflow-hidden rounded-lg",
          box
        )}
      >
        <span
          aria-hidden="true"
          className="absolute inset-1 rounded-xs bg-white"
        />
        <Icon
          className={cn("relative text-[#3178C6]", box)}
          aria-hidden="true"
        />
      </span>
    )
  }

  if (skill.id === "expressjs") {
    return (
      <span
        className={cn(
          "inline-flex items-center justify-center rounded-full bg-slate-900 text-white shadow-sm dark:bg-white dark:text-[#080D1C]",
          box
        )}
      >
        <Icon
          className={size === "sm" ? "size-4.5" : "size-6.5"}
          aria-hidden="true"
        />
      </span>
    )
  }

  if (skill.isSoftSkill) {
    const rgb = hexToRgb(skill.color)
    return (
      <span
        style={{
          backgroundColor: `rgba(${rgb}, 0.14)`,
          borderColor: `rgba(${rgb}, 0.35)`,
          color: skill.color,
        }}
        className={cn(
          "inline-flex items-center justify-center rounded-xl border",
          box
        )}
      >
        <Icon
          className={size === "sm" ? "size-4" : "size-5.5"}
          aria-hidden="true"
        />
      </span>
    )
  }

  if (isMonochromeHex(skill.color)) {
    return (
      <span
        className={cn(
          "inline-flex items-center justify-center text-slate-900 dark:text-white",
          box
        )}
      >
        <Icon className={iconSize} aria-hidden="true" />
      </span>
    )
  }

  return (
    <span
      style={{ color: skill.color }}
      className={cn("inline-flex items-center justify-center", box)}
    >
      <Icon className={iconSize} aria-hidden="true" />
    </span>
  )
}

function SkillTabs({
  categories,
  countsByCategory,
  activeCategory,
  onSelect,
}: {
  categories: SkillCategory[]
  countsByCategory: Record<SkillCategoryId, number>
  activeCategory: SkillCategoryId | null
  onSelect: (id: SkillCategoryId) => void
}) {
  return (
    <div
      role="tablist"
      aria-label="Filter skills by category"
      className="mt-6 flex w-full max-w-full flex-nowrap items-center gap-1.5 overflow-x-auto pb-1.5 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0"
    >
      {categories.map((category) => {
        const Icon = category.icon
        const isActive = activeCategory === category.id
        const rgb = hexToRgb(category.accentColor)
        const count = countsByCategory[category.id] ?? 0

        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(category.id)}
            style={
              isActive
                ? ({
                    backgroundColor: `rgba(${rgb}, 0.15)`,
                    borderColor: `rgba(${rgb}, 0.65)`,
                    boxShadow: `0 0 18px -5px rgba(${rgb}, 0.4)`,
                  } as CSSProperties)
                : undefined
            }
            className={cn(
              "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap backdrop-blur-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:px-3 sm:text-xs",
              isActive
                ? "text-foreground"
                : "border-border bg-card/85 text-muted-foreground hover:border-primary/40 hover:text-foreground"
            )}
          >
            <span style={{ color: category.accentColor }} className="inline-flex">
              <Icon className="size-3.5" aria-hidden="true" />
            </span>
            <span>{category.tabLabel}</span>
            <span
              className={cn(
                "rounded-full px-1.5 py-0.25 text-[10px] font-semibold tabular-nums",
                isActive
                  ? "bg-foreground/10 text-foreground"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {count}
            </span>
          </button>
        )
      })}
    </div>
  )
}

function SkillCloud({
  items,
  shouldReduceMotion,
}: {
  items: Skill[]
  shouldReduceMotion: boolean | null
}) {
  return (
    <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-3">
      {items.map((skill, index) => {
        const rgb = getSkillRgbCss(skill.color)

        return (
          <motion.div
            key={skill.id}
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.28,
              delay: shouldReduceMotion ? 0 : index * 0.015,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={
              shouldReduceMotion
                ? undefined
                : {
                    y: -3,
                    transition: { duration: 0.16, ease: "easeOut" },
                  }
            }
            style={{ "--tile-rgb": rgb } as CSSProperties}
            className={cn(
              "group flex flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-card/90 px-2.5 py-3 text-center shadow-xs",
              "hover:border-[rgba(var(--tile-rgb),0.55)] hover:shadow-[0_8px_22px_-8px_rgba(var(--tile-rgb),0.3)]",
              "dark:bg-card/70 dark:hover:bg-[radial-gradient(120%_100%_at_50%_0%,rgba(var(--tile-rgb),0.16)_0%,rgba(17,26,46,0.92)_100%)] dark:hover:shadow-[0_6px_20px_-8px_rgba(var(--tile-rgb),0.45)]"
            )}
          >
            <div className="transition-transform duration-200 ease-out group-hover:scale-105">
              <SkillLogo skill={skill} size="sm" />
            </div>
            <span className="line-clamp-1 text-[11.5px] font-medium text-foreground-secondary group-hover:text-foreground sm:text-xs">
              {skill.name}
            </span>
          </motion.div>
        )
      })}
    </div>
  )
}

function SkillCard({
  skill,
  categoryIcon: CategoryIcon,
  index,
  shouldReduceMotion,
}: {
  skill: Skill
  categoryIcon: SkillIcon
  index: number
  shouldReduceMotion: boolean | null
}) {
  const rgb = getSkillRgbCss(skill.color)
  const mono = isMonochromeHex(skill.color)

  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.32,
        delay: shouldReduceMotion ? 0 : index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -5,
              transition: { duration: 0.18, ease: "easeOut" },
            }
      }
      style={{ "--card-rgb": rgb } as CSSProperties}
      className={cn(
        "group relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] border p-5",
        "border-border bg-card shadow-sm hover:border-[rgba(var(--card-rgb),0.55)] hover:shadow-[0_12px_28px_-10px_rgba(var(--card-rgb),0.26)]",
        "bg-[radial-gradient(120%_100%_at_18%_0%,rgba(var(--card-rgb),0.08)_0%,transparent_55%)]",
        "dark:border-[rgba(var(--card-rgb),0.3)] dark:hover:border-[rgba(var(--card-rgb),0.68)]",
        "dark:bg-[radial-gradient(120%_100%_at_18%_0%,rgba(var(--card-rgb),0.17)_0%,rgba(var(--card-rgb),0.05)_45%,rgba(17,26,46,0.92)_100%)]",
        "dark:hover:bg-[radial-gradient(125%_105%_at_18%_0%,rgba(var(--card-rgb),0.25)_0%,rgba(var(--card-rgb),0.08)_48%,rgba(17,26,46,0.96)_100%)]",
        "dark:shadow-[0_0_24px_-10px_rgba(var(--card-rgb),0.24),inset_0_1px_0_0_rgba(255,255,255,0.06)]",
        "dark:hover:shadow-[0_12px_30px_-10px_rgba(var(--card-rgb),0.42),inset_0_1px_0_0_rgba(255,255,255,0.12)]"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="transition-transform duration-200 ease-out group-hover:scale-105">
          <SkillLogo skill={skill} size="md" />
        </div>

        <span
          aria-hidden="true"
          style={
            mono
              ? undefined
              : {
                  backgroundColor: `rgba(${rgb}, 0.12)`,
                  borderColor: `rgba(${rgb}, 0.25)`,
                  color: skill.color,
                }
          }
          className={cn(
            "inline-flex size-7.5 shrink-0 items-center justify-center rounded-lg border backdrop-blur-sm",
            mono &&
              "border-border bg-muted text-foreground/80 dark:border-white/25 dark:bg-white/10 dark:text-white"
          )}
        >
          <CategoryIcon className="size-3.5" />
        </span>
      </div>

      <div className="mt-4">
        <h4 className="text-[17px] font-bold tracking-tight text-foreground">
          {skill.name}
        </h4>
        <p className="mt-1 text-[13px] leading-[1.5] text-muted-foreground">
          {skill.description}
        </p>
      </div>
    </motion.article>
  )
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId | null>(
    null
  )
  const shouldReduceMotion = useReducedMotion()

  const countsByCategory = useMemo(() => {
    const counts = {} as Record<SkillCategoryId, number>
    for (const cat of skillCategories) {
      counts[cat.id] = 0
    }
    for (const item of skills) {
      counts[item.category] = (counts[item.category] ?? 0) + 1
    }
    return counts
  }, [])

  const selectedCategoryObj = activeCategory
    ? skillCategories.find((c) => c.id === activeCategory) ?? null
    : null

  const filteredSkills = activeCategory
    ? skills.filter((s) => s.category === activeCategory)
    : skills

  const handleSelectCategory = (id: SkillCategoryId) => {
    setActiveCategory((prev) => (prev === id ? null : id))
  }

  const selectedGridCols =
    filteredSkills.length === 2
      ? "mx-auto max-w-2xl grid-cols-1 sm:grid-cols-2"
      : filteredSkills.length === 3
        ? "mx-auto max-w-4xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-24 overflow-hidden border-y border-border/60 bg-background py-12 text-foreground sm:py-14 lg:py-16"
    >
      {/* Subtle theme-aware corner ambient decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-28 size-72 rounded-full bg-gradient-to-br from-indigo-500/12 via-purple-500/10 to-sky-500/5 blur-3xl dark:from-fuchsia-500/25 dark:via-purple-600/20 dark:to-blue-600/10 sm:size-88"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -bottom-28 size-72 rounded-full bg-gradient-to-tl from-sky-500/12 via-indigo-500/10 to-purple-500/5 blur-3xl dark:from-blue-600/25 dark:via-indigo-500/20 dark:to-purple-600/15 sm:size-88"
      />

      {/* Dotted decorative patterns */}
      <DottedPattern className="top-6 right-6 sm:top-8 sm:right-10" />
      <DottedPattern className="bottom-6 left-6 sm:bottom-8 sm:left-10" />

      <div className="container-page relative z-10">
        {/* Compact Centered Heading */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-2 flex items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-r from-transparent to-primary/50 sm:w-10"
            />
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-primary uppercase">
              SKILLS
            </p>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-l from-transparent to-primary/50 sm:w-10"
            />
          </div>

          <h2
            id="skills-heading"
            className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
          >
            My{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-sky-600 to-purple-600 bg-clip-text text-transparent dark:from-sky-400 dark:via-blue-400 dark:to-purple-400">
              Tech Stack &amp; Skills
            </span>
          </h2>

          <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            These are the technologies and skills I use in my projects. I am
            still growing as a developer, so I focus on practical use, readable
            code, and steady improvement rather than claiming expert-level
            knowledge.
          </p>
        </motion.div>

        {/* 7 Horizontal Category Tabs */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.35,
            delay: shouldReduceMotion ? 0 : 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <SkillTabs
            categories={skillCategories}
            countsByCategory={countsByCategory}
            activeCategory={activeCategory}
            onSelect={handleSelectCategory}
          />
        </motion.div>

        {/* Content Area: Default All-Skills Cloud OR Selected Category Cards */}
        <AnimatePresence mode="wait">
          {selectedCategoryObj === null ? (
            <motion.div
              key="all-skills"
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: shouldReduceMotion ? 0.01 : 0.2 }}
            >
              <SkillCloud
                items={skills}
                shouldReduceMotion={shouldReduceMotion}
              />
            </motion.div>
          ) : (
            <motion.div
              key={selectedCategoryObj.id}
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
              }
              transition={{ duration: shouldReduceMotion ? 0.01 : 0.22 }}
              className="mt-7"
            >
              {/* Selected Category Header */}
              <div className="mb-5 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    style={{
                      backgroundColor: `rgba(${hexToRgb(selectedCategoryObj.accentColor)}, 0.14)`,
                      borderColor: `rgba(${hexToRgb(selectedCategoryObj.accentColor)}, 0.35)`,
                      color: selectedCategoryObj.accentColor,
                    }}
                    className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl border"
                  >
                    <selectedCategoryObj.icon className="size-4.5" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                      <h3 className="text-lg font-bold text-foreground sm:text-xl">
                        {selectedCategoryObj.name}
                      </h3>
                      <span className="rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                        {filteredSkills.length}{" "}
                        {filteredSkills.length === 1 ? "skill" : "skills"}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground sm:text-sm">
                      {selectedCategoryObj.description}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCategory(null)}
                  className="shrink-0 cursor-pointer rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground-secondary transition-colors hover:border-primary/40 hover:bg-accent hover:text-foreground"
                >
                  Show all {skills.length} skills
                </button>
              </div>

              {/* Selected Category Cards */}
              <div className={cn("grid gap-4 sm:gap-5", selectedGridCols)}>
                {filteredSkills.map((skill, index) => (
                  <SkillCard
                    key={skill.id}
                    skill={skill}
                    categoryIcon={selectedCategoryObj.icon}
                    index={index}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
