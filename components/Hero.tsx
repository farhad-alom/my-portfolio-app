import Image from "next/image"
import { Mail, MapPin } from "lucide-react"
import { FaLinkedinIn } from "react-icons/fa6"
import { SiGithub } from "react-icons/si"

import profileImage from "@/public/My image.png"
import DownloadResumeButton from "@/components/DownloadResumeButton"
import { buttonVariants } from "@/components/ui/button"
import { content, site } from "@/lib/site"
import { cn } from "@/lib/utils"

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border/60"
    >
      {/* Soft accent glow. Purely decorative. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/2 h-80 w-2xl -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="container-page relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:py-28">
        {/* Text */}
        <div className="animate-in duration-500 fade-in-0 slide-in-from-bottom-2">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3.5 py-1.5 text-[13px] font-medium text-muted-foreground sm:text-sm">
            <MapPin className="size-5 text-primary" aria-hidden="true" />
            {site.location}
          </p>

          <h1
            id="hero-heading"
            className="mt-6 font-heading text-[2.5rem] leading-[1.08] font-semibold tracking-tight text-balance break-words sm:text-[3.25rem] lg:text-[3.75rem]"
          >
            Hi, I&apos;m <span className="text-primary">{site.name}</span>
          </h1>

          <p className="mt-4 text-xl font-semibold text-foreground/90 sm:text-[1.5rem] lg:text-[1.75rem]">
            {site.title}
          </p>

          <p className="mt-5 max-w-2xl text-[17px] leading-[1.75] text-pretty text-muted-foreground sm:text-[18px]">
            {content.heroIntro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
            <DownloadResumeButton size="lg" className="text-[17px]" />

            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "text-[17px]"
              )}
            >
              <SiGithub aria-hidden="true" />
              GitHub
              <span className="sr-only">(opens in a new tab)</span>
            </a>

            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "text-[17px]"
              )}
            >
              <FaLinkedinIn aria-hidden="true" />
              LinkedIn
              <span className="sr-only">(opens in a new tab)</span>
            </a>

            <a
              href={`https://mail.google.com/mail/?view=cm&to=${site.email}`}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "text-[17px]"
              )}
            >
              <Mail aria-hidden="true" />
              Email
            </a>
          </div>
        </div>

        {/* Photo */}
        <div className="relative mx-auto w-full max-w-[21rem] animate-in duration-500 fade-in-0 zoom-in-95 sm:max-w-md">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-3xl bg-primary/10 blur-2xl"
          />
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-sm">
            <div className="aspect-square overflow-hidden rounded-xl bg-muted">
              <Image
                src={profileImage}
                alt="Portrait of Farhad Alom"
                width={560}
                height={560}
                priority
                sizes="(max-width: 640px) 80vw, 448px"
                className="size-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
