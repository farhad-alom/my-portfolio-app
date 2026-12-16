/**
 * Every piece of personal information lives here.
 * Change it once and it updates across the whole website.
 */
export const site = {
  name: "Farhad Alom",
  title: "Aspiring Full-Stack Web Developer",
  location: "Rajshahi, Bangladesh",
  // https://mail.google.com/mail/u/1/
  email: "farhadwebdevs@gmail.com",
  phone: "+8801735287645",
  phoneHref: "tel:+8801735287645",

  github: "https://github.com/farhad-alom",
  linkedin: "https://www.linkedin.com/in/farhad-alom/",

  logo: "/logo.png",
  profileImage: "/My%20image.png",

  /** The real CV that already lives in the public folder. */
  cv: {
    href: "/Farhad-Alom-Resume.pdf",
    /** Name the file gets when the visitor downloads it. */
    downloadName: "Farhad-Alom-Resume.pdf",
  },

  education: {
    degree: "Bachelor of Business Administration (BBA)",
    status: "Studied up to the fourth semester — degree not completed.",
    /** Leave empty ("") and the line is hidden. Add your university name here. */
    institution: "",
    description:
      "My BBA studies gave me a foundation in business and communication. I am now focusing that same discipline on web development, where I learn best by building real projects.",
  },

  /** Honest, current learning topics — update them as you grow. */
  currentlyLearning: [
    "Next.js App Router",
    "TypeScript",
    "Better Auth & authentication",
    "MongoDB & Mongoose data modelling",
    "Clean, accessible UI design",

  ],
} as const

/** Main navigation. Every link starts with "/" so it also works from project pages. */
export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
] as const

/** Long copy that you may want to rewrite — kept in one place. */

export const content = {
  heroIntro:
    "I'm a Junior MERN (Full-Stack) Web Developer focused on building responsive and user-friendly web applications. I work with React, Next.js, TypeScript, Node.js, Express.js, and MongoDB. Through hands-on projects, I'm developing my skills in full-stack development, authentication, REST APIs, and database management. I'm currently seeking an entry-level opportunity or internship where I can contribute, collaborate, and grow as a developer.",

  aboutIntro: `I'm a Junior MERN Stack Web Developer with a strong interest in building modern, scalable, and user-friendly web applications.

My journey in web development started with learning HTML, CSS, and JavaScript, followed by React and Next.js for frontend development. Gradually, I expanded my knowledge into backend development using Node.js, Express.js, MongoDB, and Mongoose.

I have developed full-stack projects like SalonBook and StudioSpace, where I gained practical experience in REST APIs, authentication, role-based access control, booking systems, database management, and payment integration.

I believe in learning by building real-world applications, solving technical challenges, and continuously improving my development skills.

Currently, I'm focused on strengthening my MERN stack knowledge, improving code quality, and preparing myself for a Junior Web Developer role or internship.`,
};


export const meta = {
  description:
    "Farhad Alom is an aspiring Full-Stack Web Developer based in Rajshahi, Bangladesh. Explore his skills in React, Next.js, Node.js and MongoDB, view his projects, and download his CV.",
  /** Optional: set NEXT_PUBLIC_SITE_URL in .env later for absolute links (e.g. Open Graph). */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "",
}
