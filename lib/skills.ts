import type { ComponentType } from "react"
import {
  Bot,
  Clock3,
  LayoutTemplate,
  MessageCircle,
  RefreshCw,
  Server,
  Users,
  Zap,
} from "lucide-react"
import {
  SiBetterauth,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiGoogle,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiRedux,
  SiShadcnui,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si"

export type SkillIcon = ComponentType<{ className?: string }>

export type Skill = {
  name: string
  icon: SkillIcon
}

export type SkillGroup = {
  id: string
  title: string
  description: string
  skills: Skill[]
}

/**
 * Skill categories follow the updated resume exactly.
 * Add or remove skills here; the Skills section renders whatever is in this list.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "The core languages I use to structure and write web applications.",
    skills: [
      { name: "JavaScript (ES6+)", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Building responsive, accessible interfaces with modern React tooling.",
    skills: [
      { name: "React.js", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "shadcn/ui", icon: SiShadcnui },
      { name: "Responsive Web Design", icon: LayoutTemplate },
      { name: "Redux", icon: SiRedux },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "Creating server-side logic and REST APIs for full-stack applications.",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "RESTful APIs", icon: Server },
    ],
  },
  {
    id: "database-auth",
    title: "Database & Authentication",
    description: "Working with MongoDB data models and secure sign-in flows.",
    skills: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "Mongoose", icon: SiMongoose },
      { name: "Better Auth", icon: SiBetterauth },
      { name: "JWT", icon: SiJsonwebtokens },
      { name: "Google OAuth", icon: SiGoogle },
    ],
  },
  {
    id: "payments",
    title: "Payment Integration",
    description: "Handling online payments safely in live booking workflows.",
    skills: [{ name: "Stripe", icon: SiStripe }],
  },
  {
    id: "tools",
    title: "Development Tools",
    description: "Version control, collaboration, deployment, and AI-assisted coding.",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Vercel", icon: SiVercel },
      { name: "AI-Assisted Coding", icon: Bot },
    ],
  },
  {
    id: "soft-skills",
    title: "Soft Skills",
    description: "How I work with people, manage tasks, and keep improving.",
    skills: [
      { name: "Adaptability", icon: RefreshCw },
      { name: "Team Collaboration", icon: Users },
      { name: "Communication", icon: MessageCircle },
      { name: "Time Management", icon: Clock3 },
      { name: "Quick Learner", icon: Zap },
    ],
  },
]
