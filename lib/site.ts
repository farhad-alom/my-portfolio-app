/**
 * Every piece of personal information lives here.
 * Change it once and it updates across the whole website.
 */
export const site = {
  name: "Md. Farhad Alom",
  title: "Full-Stack Web Developer",
  focus: "Full-Stack Web Development",
  location: "Rajshahi, Bangladesh",
  email: "farhadwebdevs@gmail.com",
  phone: "+8801735287645",
  phoneHref: "tel:+8801735287645",

  languages: [
    "Bangla (Native)",
    "English (Professional Efficiency)",
    "Hindi (Conversational)",
  ],

  github: "https://github.com/farhad-alom",
  linkedin: "https://www.linkedin.com/in/farhad-alom/",
  portfolio: "https://farhad-alom.vercel.app/",

  logo: "/logo.png",
  profileImage: "/My%20image.png",

  /** The updated CV that lives in the public folder. */
  cv: {
    href: "/Farhad_Alom_Resume.pdf",
    /** Name the file gets when the visitor downloads it. */
    downloadName: "Farhad_Alom_Resume.pdf",
  },

  education: {
    degree: "Bachelor of Business Administration (BBA)",
    institution: "Bangladesh Open University",
    period: "2021–2024",
    status: "Coursework completed up to the 4th Semester",
    note: "I have not completed the full BBA degree.",
    description:
      "My BBA coursework at Bangladesh Open University has strengthened my communication, organization, and discipline. I bring that foundation into web development by learning consistently, managing tasks carefully, and approaching problems with a practical mindset.",
  },

  /** Areas where I already have hands-on project experience. */
  practicalExperience: [
    "Building responsive interfaces with React.js, Next.js, and Tailwind CSS",
    "Developing RESTful APIs with Node.js and Express.js",
    "Working with MongoDB, Mongoose, and aggregation pipelines",
    "Implementing authentication and role-based access with Better Auth, JWT, and Google OAuth",
    "Integrating Stripe and SSLCommerz payments with server-side verification",
  ],

  /** Areas I am actively improving through hands-on development. */
  currentlyLearning: [
    "Advanced Next.js and server-side rendering",
    "Advanced TypeScript patterns",
    "Automated testing for APIs and payment flows",
    "System design and scalable backend architecture",
    "MongoDB indexing and aggregation performance",
    "Web application security best practices",
    "AI integration in real-world applications",
  ],
} as const

/** Main navigation. Every link starts with "/" so it also works from project pages. */
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
] as const

/** Long copy that you may want to rewrite — kept in one place. */
export const content = {
  heroIntro:
    "I am a Full-Stack Web Developer building secure, responsive web applications. From HaatNexus, my largest marketplace project, to SalonBook and StudioSpace, I work with TypeScript, React, Next.js, Node.js, Express.js, and MongoDB, including authentication and payments. I enjoy solving real problems and am eager to join a collaborative team where I can contribute, learn, and grow.",

  aboutParagraphs: [
    "I am Md. Farhad Alom, a Full-Stack Web Developer from Rajshahi, Bangladesh. I work with TypeScript, React, Next.js, Node.js, Express.js, and MongoDB, having started with HTML, CSS, and JavaScript. I learn best by building. HaatNexus, SalonBook, and StudioSpace gave me hands-on experience with authentication, role-based access, payments, and database design. I am eager to learn, open to feedback, and ready to contribute to a collaborative team.",
  ],

  skillsIntro:
    "These are the technologies and skills I use in my projects. I am still growing as a developer, so I focus on practical use, readable code, and steady improvement rather than claiming expert-level knowledge.",

  learningIntro:
    "I continue to improve through hands-on development. The areas below show what I have practiced in real projects and what I am actively learning next.",

  projectsIntro:
    "Hands-on projects are where I learn the most. Here are the two full-stack applications I have built so far.",

  contactIntro:
    "I am open to full-stack web development roles, internships, and project collaborations. I am eager to learn and contribute, so if you think I could be a good fit for your team, I would be glad to hear from you.",
}

export const meta = {
  description:
    "Md. Farhad Alom is a Full-Stack Web Developer from Rajshahi, Bangladesh. Explore HaatNexus and other projects built with Next.js, TypeScript, Node.js, and MongoDB, and download his CV.",
  /** Optional: set NEXT_PUBLIC_SITE_URL in .env later for absolute links (e.g. Open Graph). */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "",
}
