/**
 * Project data — this is the only file you need to edit to add real work.
 * Append a new object here when another real project is ready.
 * Any link you leave out is automatically hidden (no fake buttons).
 */
export type Project = {
  /** Used in the URL: /projects/your-project-slug */
  slug: string
  title: string
  /** One or two lines shown on the project card. */
  summary: string
  /** Short labels shown as badges. */
  stack: string[]
  /** Optional path to a screenshot inside /public, e.g. "/projects/task-app.png". */
  image?: string
  overview: string
  features: string[]
  challenges: { title: string; solution: string }[]
  improvements: string[]
  repoUrl?: string
  liveUrl?: string
  /** true = shown with a "Placeholder" badge and a notice on the detail page. */
  isPlaceholder: boolean
}

export const projects: Project[] = [

  {
    slug: "haatnexus",
    title: "HaatNexus",
    image: "/haatnexus.png",
    summary:
      "A full-stack community marketplace for buying and selling pre-owned goods, with verified sellers, moderated listings, Stripe and SSLCommerz payments, and an AI shopping assistant.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "JWT",
      "Stripe",
      "SSLCommerz",
      "Gemini API",
      "Tailwind CSS",
      "shadcn/ui",
      "Motion",
    ],
    overview:
      "HaatNexus is a marketplace where community members can buy and sell pre-owned products. Sellers need admin approval, and every new listing is reviewed before it goes public. Buyers can search, filter, save, pay online, track orders, and leave reviews. I built the client with Next.js and the REST API with Express.js, TypeScript, and MongoDB. Authentication uses Better Auth, protected API routes verify JWT and roles, and payments support Stripe and SSLCommerz in test mode.",
    features: [
      "Separate dashboards for buyers, sellers, and admins with role-based access",
      "Seller approval and listing moderation by the admin",
      "Search, filters, sorting, and pagination handled by the backend",
      "Stripe and SSLCommerz checkout with server-side payment verification",
      "Order tracking, PDF receipts, wishlist, and reviews for delivered orders",
      "AI shopping assistant that recommends real listings from the platform",
      "Analytics built with MongoDB aggregation pipelines",
      "Email and dashboard notifications for important updates",
    ],
    challenges: [
      {
        title: "Handling two payment gateways",
        solution:
          "Stripe and SSLCommerz work differently and charge in different currencies. I kept one shared order fulfillment flow, verified every payment on the server, and added checks so the same order is not paid or processed twice.",
      },
      {
        title: "Risky SSLCommerz payments",
        solution:
          "Some payments can be flagged as high risk. These orders are not confirmed automatically. The admin reviews them and then approves or refunds them.",
      },
      {
        title: "Build error during deployment",
        solution:
          "The server deployment failed because TypeScript did not recognize req.user on Vercel. I fixed it by correcting how the custom Express type declaration was included.",
      },
    ],
    improvements: [
      "Add real-time chat between buyers and sellers",
      "Notify users when a wishlist item's price drops",
      "Cancel old unpaid orders automatically",
      "Add automated tests for the payment and approval flows",
    ],
    repoUrl: "https://github.com/farhad-alom/haatnexus-client",
    liveUrl: "https://haatnexus-web.vercel.app",
    isPlaceholder: false,
  },


  {
    slug: "salonbook",
    title: "SalonBook",
    image: "/salonbook.png",
    summary:
      "A full-stack salon appointment booking platform where customers browse services, request bookings, and pay with Stripe after admin confirmation. Admins manage services, appointments, users, and payments from a dashboard.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Better Auth",
      "JWT",
      "Stripe",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    overview:
      "SalonBook lets customers explore salon services, request an appointment, and pay online once the admin confirms it. The admin has a separate dashboard to manage services, appointments, customers, and payment transactions. I built the client with Next.js and the REST API with Node.js, Express.js, and MongoDB. Authentication uses Better Auth, protected API routes use JWT, and payments use Stripe Checkout with a verified webhook.",
    features: [
      "Browse services with search by name, category filter, and sort by price",
      "Email/password and Google sign-in with Better Auth",
      "Appointment booking with date, time slot, and message, with duplicate slot protection",
      "Customer dashboard: appointment statistics, cancel pending requests, and pay for confirmed ones",
      "Stripe Checkout in test mode, with payment marked as Paid only after a verified webhook",
      "Admin dashboard: manage services with image upload, confirm or cancel appointments, block or unblock users, and view transactions",
      "Role-based access checked on the server, so users cannot open another role's dashboard or APIs",
      "Fully responsive design with toast notifications and loading states",
    ],
    challenges: [
      {
        title: "Stripe webhook and payment verification",
        solution:
          "The payment status must change only after Stripe confirms it, not when the customer returns to the success page. I verified the webhook signature on the server, then updated the appointment to Paid and saved the transaction. This taught me how real payment flows work.",
      },
      {
        title: "Role-based security on the server",
        solution:
          "Hiding dashboard links is not real security. I added JWT verification middleware on the Express server and checked the user's role and blocked status on every protected API.",
      },
      {
        title: "Google sign-in error on the live site",
        solution:
          "After deployment, Google sign-in returned an account linking error. I debugged the authentication and deployment settings until it worked on the live site.",
      },
    ],
    improvements: [
      "Show only the time slots that are free for the selected service and date",
      "Send email notifications when an appointment is confirmed or cancelled",
      "Let customers leave ratings and reviews after their appointment",
      "Add pagination to the admin tables and the services page",
      "Add automated tests for the booking and payment flow",
    ],
    repoUrl: "https://github.com/farhad-alom/salonbook-client",
    liveUrl: "https://salonbook-client-puce.vercel.app",
    isPlaceholder: false,
  },
  {
    slug: "studiospace",
    title: "StudioSpace",
    image: "/studiospace3.png",
    summary:
      "A full-stack marketplace where photographers, filmmakers, podcasters, and musicians can find, book, and list creative studios by the hour.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Better Auth",
      "JWT",
      "Tailwind CSS",
      "shadcn/ui",
      "jsPDF",
    ],
    overview:
      "StudioSpace is a peer-to-peer platform for sharing creative workspaces. Visitors can search studios by title or location, filter by category, and book a date and time slot with a live hourly price. Studio owners can add, update, and delete their own listings. I built the client with Next.js and the REST API with Express.js and MongoDB. Authentication uses Better Auth with Google login, and the session is kept in an HTTPOnly cookie.",
    features: [
      "Search studios by title or location and filter by category",
      "Booking with date, time slot, and live hourly price calculation",
      "Email/password and Google login with a JWT session in an HTTPOnly cookie",
      "Add, edit, and delete studios with image upload, and the server checks ownership",
      "Booking status flow: Pending, Confirmed, Completed, or Cancelled",
      "Double-booking prevention, so overlapping confirmed bookings are blocked",
      "Private routes protected with proxy.ts and a client-side PrivateRoute",
      "PDF invoice download for confirmed bookings, plus dark and light theme",
      "Responsive design with skeleton loaders and toast notifications",
    ],
    challenges: [
      {
        title: "Login cookie not working between two deployed domains",
        solution:
          "The client and server are on different Vercel domains, so the session cookie was not sent reliably. I routed all API calls through relative /api URLs and used a Next.js rewrite to the backend. This keeps requests same-origin, so the cookie is always sent.",
      },
      {
        title: "Preventing double bookings",
        solution:
          "Two bookings must not use the same studio at overlapping times. Before saving a booking, the server checks existing confirmed bookings for a time overlap and returns a 409 error if there is a clash.",
      },
      {
        title: "Protecting private pages and APIs",
        solution:
          "I added authentication middleware on the server for private endpoints, ownership checks for studios and bookings, and proxy.ts on the client so unauthenticated users are redirected before the page loads.",
      },
    ],
    improvements: [
      "Add online payment for confirmed bookings",
      "Add ratings and reviews for studios",
      "Show an availability calendar for each studio",
      "Add email notifications for booking updates",
      "Add pagination and more filters on the studios page",
    ],
    repoUrl: "https://github.com/farhad-alom/studioSpace-client",
    liveUrl: "https://studio-space-client-five.vercel.app",
    isPlaceholder: false,
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
