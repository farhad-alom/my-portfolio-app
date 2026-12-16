/**
 * Every piece of personal information lives here.
 * Change it once and it updates across the whole website.
 */
export const site = {
  name: "Md. Farhad Alom",
  title: "Junior MERN Stack Web Developer",
  focus: "Junior MERN Stack Web Development",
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
    "Working with MongoDB and Mongoose for application data",
    "Implementing authentication flows with Better Auth, JWT, and Google OAuth",
    "Integrating Stripe Checkout in a real booking workflow",
  ],

  /** Areas I am actively improving through hands-on development. */
  currentlyLearning: [
    "Advanced Next.js App Router concepts",
    "TypeScript for safer, maintainable code",
    "Authentication and authorization patterns",
    "REST API design and error handling",
    "MongoDB data modelling",
    "Payment integration and secure application development",
    "Clean, maintainable code and practical debugging",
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
    "I am a Junior MERN Stack Web Developer focused on building modern, responsive web applications. Through projects like SalonBook and StudioSpace, I have worked across the frontend and backend with React, Next.js, Node.js, Express.js, and MongoDB. I enjoy solving real development problems and I am looking to join a collaborative team where I can contribute, learn, and grow as a developer.",

  aboutParagraphs: [
    "I am Md. Farhad Alom, a Junior MERN Stack Web Developer based in Rajshahi, Bangladesh. My current focus is on modern web development, where I work with JavaScript, TypeScript, React, Next.js, Node.js, Express.js, and MongoDB to build practical, user-friendly applications.",
    "My programming journey began with frontend fundamentals such as HTML, CSS, and JavaScript. As I built more projects, I became interested in how complete applications work behind the interface, which led me to learn backend development with Node.js, Express.js, RESTful APIs, and MongoDB.",
    "I learn best through hands-on development. While building projects like SalonBook and StudioSpace, I worked with real application needs such as API integration, database modelling, authentication, booking workflows, payment handling, and role-based access. These experiences have helped me understand how different parts of a web application connect and support each other.",
    "I value continuous learning, problem-solving, adaptability, and team collaboration. I enjoy exploring new technologies, improving my code through practice, and understanding how to build reliable features step by step. My goal is to keep growing into a stronger full-stack developer who can contribute meaningful work to a professional team.",
  ],

  skillsIntro:
    "These are the technologies and skills I use in my projects. I am still growing as a developer, so I focus on practical use, readable code, and steady improvement rather than claiming expert-level knowledge.",

  learningIntro:
    "I continue to improve through hands-on development. The areas below show what I have practiced in real projects and what I am actively learning next.",

  projectsIntro:
    "Hands-on projects are where I learn the most. Here are the two full-stack applications I have built so far.",

  contactIntro:
    "I am open to junior web development roles, internships, and project collaborations. If you think I could be a good fit for your team, I would be glad to hear from you.",
}

export const meta = {
  description:
    "Md. Farhad Alom is a Junior MERN Stack Web Developer based in Rajshahi, Bangladesh. Explore his skills in React, Next.js, Node.js, and MongoDB, view his projects, and download his CV.",
  /** Optional: set NEXT_PUBLIC_SITE_URL in .env later for absolute links (e.g. Open Graph). */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "",
}
