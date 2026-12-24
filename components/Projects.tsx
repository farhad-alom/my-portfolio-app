import ProjectCard from "@/components/ProjectCard"
import SectionHeading from "@/components/SectionHeading"
import { projects } from "@/lib/projects"
import { content } from "@/lib/site"

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section"
    >
      <div className="container-page">
        <SectionHeading
          id="projects-heading"
          eyebrow="Projects"
          title="Things I have built and I am building"
          description={content.projectsIntro}
        />

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:mt-14 lg:gap-8">
          {projects.map((project, index) => (
            <div key={project.slug} className={index === 0 ? "sm:col-span-2" : ""}>
              <ProjectCard project={project} featured={index === 0} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
