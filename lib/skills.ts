import type { ComponentType } from "react"
import {
  Bot,
  Braces,
  Clock3,
  CreditCard,
  Database,
  LayoutTemplate,
  MessageCircle,
  Monitor,
  RefreshCw,
  Server,
  ShieldCheck,
  Users,
  Wrench,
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
  SiFramer,
  SiGooglegemini,
} from "react-icons/si"

export type SkillIcon = ComponentType<{ className?: string }>

export type SkillCategoryId =
  | "languages"
  | "frontend"
  | "backend"
  | "database-auth"
  | "payments"
  | "tools"
  | "soft-skills"

export interface SkillCategory {
  id: SkillCategoryId
  name: string
  tabLabel: string
  description: string
  accentColor: string
  icon: SkillIcon
}

export interface Skill {
  id: string
  name: string
  category: SkillCategoryId
  icon: SkillIcon
  color: string
  description: string
  isSoftSkill?: boolean
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    name: "Programming Languages",
    tabLabel: "Programming Languages",
    description:
      "The core languages I use to structure and write web applications.",
    accentColor: "#FACC15",
    icon: Braces,
  },
  {
    id: "frontend",
    name: "Frontend Development",
    tabLabel: "Frontend Development",
    description:
      "Building responsive, accessible interfaces with modern React tooling.",
    accentColor: "#38BDF8",
    icon: Monitor,
  },
  {
    id: "backend",
    name: "Backend Development",
    tabLabel: "Backend Development",
    description:
      "Creating server-side logic, application architecture, and RESTful APIs.",
    accentColor: "#4ADE80",
    icon: Server,
  },
  {
    id: "database-auth",
    name: "Database & Authentication",
    tabLabel: "Database & Auth",
    description:
      "Working with database models, data management, and secure authentication flows.",
    accentColor: "#10B981",
    icon: Database,
  },
  {
    id: "payments",
    name: "Payment Integration",
    tabLabel: "Payment Integration",
    description:
      "Handling online payment processing and payment gateway integrations.",
    accentColor: "#EC4899",
    icon: CreditCard,
  },
  {
    id: "tools",
    name: "Development Tools & Deployment",
    tabLabel: "Development Tools",
    description:
      "Version control, collaboration, deployment, and AI-assisted development workflows.",
    accentColor: "#F97316",
    icon: Wrench,
  },
  {
    id: "soft-skills",
    name: "Soft Skills",
    tabLabel: "Soft Skills",
    description:
      "How I collaborate with people, manage responsibilities, and continuously improve.",
    accentColor: "#C084FC",
    icon: ShieldCheck,
  },
]

/**
 * Single source of truth for all 29 skills across 7 categories.
 */
export const skills: Skill[] = [
  // Category 1: Programming Languages (2)
  {
    id: "javascript",
    name: "JavaScript (ES6+)",
    category: "languages",
    icon: SiJavascript,
    color: "#F7DF1E",
    description: "The core language of the web for interactive applications.",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "languages",
    icon: SiTypescript,
    color: "#3178C6",
    description: "Strongly typed JavaScript for safer, maintainable code.",
  },

  // Category 2: Frontend Development (8)
  {
    id: "html5",
    name: "HTML5",
    category: "frontend",
    icon: SiHtml5,
    color: "#E34F26",
    description: "Semantic markup for accessible web document structure.",
  },
  {
    id: "css3",
    name: "CSS3",
    category: "frontend",
    icon: SiCss,
    color: "#1572B6",
    description: "Modern styling, layouts, grid, flexbox, and animations.",
  },
  {
    id: "react",
    name: "React.js",
    category: "frontend",
    icon: SiReact,
    color: "#61DAFB",
    description: "Component-based library for building user interfaces.",
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend",
    icon: SiNextdotjs,
    color: "#FFFFFF",
    description: "Full-stack React framework for production-grade web apps.",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "frontend",
    icon: SiTailwindcss,
    color: "#06B6D4",
    description: "Utility-first CSS framework for rapid UI development.",
  },
  {
    id: "redux",
    name: "Redux",
    category: "frontend",
    icon: SiRedux,
    color: "#764ABC",
    description: "Predictable state management for complex React apps.",
  },
  {
    id: "shadcn",
    name: "shadcn/ui",
    category: "frontend",
    icon: SiShadcnui,
    color: "#FFFFFF",
    description: "Accessible, customizable UI components built on Radix.",
  },
  {
    id: "responsive-design",
    name: "Responsive Web Design",
    category: "frontend",
    icon: LayoutTemplate,
    color: "#38BDF8",
    description: "Fluid layouts that adapt cleanly across all screen sizes.",
  },

  {
    id: "motion",
    name: "Motion",
    category: "frontend",
    icon: SiFramer,
    color: "#FFF312",
    description: "Animations and interactions for React interfaces.",
  },

  // Category 3: Backend Development (3)
  {
    id: "nodejs",
    name: "Node.js",
    category: "backend",
    icon: SiNodedotjs,
    color: "#68A063",
    description: "JavaScript runtime for building scalable server apps.",
  },
  {
    id: "expressjs",
    name: "Express.js",
    category: "backend",
    icon: SiExpress,
    color: "#FFFFFF",
    description: "Fast, minimalist web framework for Node.js APIs.",
  },
  {
    id: "restful-apis",
    name: "RESTful APIs",
    category: "backend",
    icon: Server,
    color: "#34D399",
    description: "Structured HTTP endpoints, validation, and error handling.",
  },

  // Category 4: Database & Authentication (5)
  {
    id: "mongodb",
    name: "MongoDB",
    category: "database-auth",
    icon: SiMongodb,
    color: "#00ED64",
    description: "Flexible NoSQL document database for modern apps.",
  },
  {
    id: "mongoose",
    name: "Mongoose",
    category: "database-auth",
    icon: SiMongoose,
    color: "#E11D48",
    description: "Schema-based MongoDB object modeling for Node.js.",
  },
  {
    id: "better-auth",
    name: "Better Auth",
    category: "database-auth",
    icon: SiBetterauth,
    color: "#FFFFFF",
    description: "Modern TypeScript authentication and session management.",
  },
  {
    id: "google-oauth",
    name: "Google OAuth",
    category: "database-auth",
    icon: SiGoogle,
    color: "#4285F4",
    description: "Secure third-party sign-in with Google identity.",
  },
  {
    id: "jwt",
    name: "JWT (JSON Web Tokens)",
    category: "database-auth",
    icon: SiJsonwebtokens,
    color: "#D946EF",
    description: "Stateless token-based authentication and authorization.",
  },

  // Category 5: Payment Integration (2)
  {
    id: "stripe",
    name: "Stripe",
    category: "payments",
    icon: SiStripe,
    color: "#635BFF",
    description: "Checkout sessions and secure online card payments.",
  },
  {
    id: "sslcommerz",
    name: "SSLCommerz",
    category: "payments",
    icon: CreditCard,
    color: "#EC4899",
    description: "Local payment gateway integration for marketplace payments.",
  },

  // Category 6: Development Tools & Deployment (4)
  {
    id: "git",
    name: "Git",
    category: "tools",
    icon: SiGit,
    color: "#F05032",
    description: "Distributed version control for tracking code changes.",
  },
  {
    id: "github",
    name: "GitHub",
    category: "tools",
    icon: SiGithub,
    color: "#FFFFFF",
    description: "Code hosting, pull requests, and team collaboration.",
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "tools",
    icon: SiVercel,
    color: "#FFFFFF",
    description: "Zero-config cloud deployment for Next.js applications.",
  },

  {
    id: "gemini-api",
    name: "Google Gemini API",
    category: "tools",
    icon: SiGooglegemini,
    color: "#8E75B2",
    description: "Adding AI assistant features to web applications.",
  },
  {
    id: "ai-assisted-coding",
    name: "AI-Assisted Coding",
    category: "tools",
    icon: Bot,
    color: "#F59E0B",
    description: "Accelerating debugging, refactoring, and delivery.",
  },

  // Category 7: Soft Skills (5)
  {
    id: "adaptability",
    name: "Adaptability",
    category: "soft-skills",
    icon: RefreshCw,
    color: "#C084FC",
    description: "Adjusting smoothly to new tools, feedback, and priorities.",
    isSoftSkill: true,
  },
  {
    id: "team-collaboration",
    name: "Team Collaboration",
    category: "soft-skills",
    icon: Users,
    color: "#F472B6",
    description: "Working constructively with teammates to ship features.",
    isSoftSkill: true,
  },
  {
    id: "communication",
    name: "Communication",
    category: "soft-skills",
    icon: MessageCircle,
    color: "#38BDF8",
    description: "Sharing ideas, blockers, and progress clearly.",
    isSoftSkill: true,
  },
  {
    id: "time-management",
    name: "Time Management",
    category: "soft-skills",
    icon: Clock3,
    color: "#A78BFA",
    description: "Prioritizing tasks and meeting milestones reliably.",
    isSoftSkill: true,
  },
  {
    id: "quick-learner",
    name: "Quick Learner",
    category: "soft-skills",
    icon: Zap,
    color: "#FBBF24",
    description: "Picking up unfamiliar concepts through hands-on practice.",
    isSoftSkill: true,
  },
]
