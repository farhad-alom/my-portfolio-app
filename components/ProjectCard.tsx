import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ExternalLink, FolderCode } from "lucide-react"
import { SiGithub } from "react-icons/si"

import { buttonVariants } from "@/components/ui/button"
import type { Project } from "@/lib/projects"
import { cn } from "@/lib/utils"

export default function ProjectCard({ project, featured = false }: { project: Project, featured?: boolean }) {
  return (
    <article className={cn("group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg", featured && "lg:flex-row")}>
      {/* Preview image, or a clean fallback illustration. */}
      <div className={cn("relative aspect-video overflow-hidden border-b border-border bg-linear-to-br from-primary/15 via-card to-card", featured && "lg:aspect-auto lg:w-1/2 lg:border-r lg:border-b-0")}>
        {project.image ? (
          <Image
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 576px"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <FolderCode
              className="size-10 text-primary/60 transition-transform duration-300 group-hover:scale-110"
              aria-hidden="true"
            />
          </div>
        )}

        {project.isPlaceholder ? (
          <span className="absolute top-3 left-3 rounded-full border border-border bg-background/80 px-2 py-0.5 font-mono text-[0.65rem] tracking-wider text-muted-foreground uppercase backdrop-blur">
            Placeholder
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-6 lg:p-7">
        <h3 className="text-[22px] leading-tight font-semibold text-balance transition-colors group-hover:text-primary lg:text-[24px]">
          {project.title}
        </h3>

        <p className="mt-3 line-clamp-4 text-[16px] leading-[1.7] text-pretty text-muted-foreground sm:text-[17px]">
          {project.summary}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-border bg-background/60 px-2.5 py-1 font-mono text-[12px] text-muted-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-border pt-5">
          <Link
            href={`/projects/${project.slug}`}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "min-w-32 flex-1 text-[14px]"
            )}
          >
            View Details
            <ArrowRight aria-hidden="true" />
            <span className="sr-only">about {project.title}</span>
          </Link>

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "ghost" }),
                "min-w-32 flex-1 text-[14px]"
              )}
            >
              <SiGithub aria-hidden="true" />
              GitHub
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : null}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "ghost" }),
                "min-w-32 flex-1 text-[14px]"
              )}
            >
              <ExternalLink aria-hidden="true" />
              Live Site
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            <span
              aria-disabled="true"
              title="No live demo link has been added for this project yet."
              className={cn(
                buttonVariants({ variant: "ghost" }),
                "min-w-32 flex-1 cursor-not-allowed text-[14px] opacity-60"
              )}
            >
              <ExternalLink aria-hidden="true" />
              Live Demo
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
