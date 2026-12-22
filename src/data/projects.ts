import type { Project } from "@/types/content";

/** Add a new project by adding one object here and its images under public/images/projects/<slug>/. */
export const projects: Project[] = [
  {
    slug: "ibuiltthis",
    title: "iBuiltThis",
    status: "Completed",
    tags: ["Next.js", "Tailwind CSS", "shadcn/ui", "Lucide React"],
    blurb: "A platform where developers share what they have built and discover new launches.",
    about:
      "iBuiltThis is a community platform where developers showcase their creations, such as apps, AI tools, SaaS products and creative projects, and discover what other builders are launching. I built it with Next.js and the modern tooling that goes alongside it.",
    features: [
      "Home page with a hero section and calls to action to share a project or explore projects",
      "Featured Today section with project cards, category tags and vote controls",
      "Recently Launched section with a designed empty state",
      "Explore page, plus sign in and sign up from the navigation",
    ],
    links: [{ label: "View on GitHub", href: "https://github.com/Dev-Ike/nextjs_project" }],
    images: [
      { src: "/images/projects/ibuiltthis/01-home.webp", alt: "iBuiltThis home page with the hero section", caption: "Home page hero", width: 1400, height: 655 },
      { src: "/images/projects/ibuiltthis/02-featured.webp", alt: "iBuiltThis Featured Today section", caption: "Featured Today section", width: 1400, height: 655 },
      { src: "/images/projects/ibuiltthis/03-recently-launched.webp", alt: "iBuiltThis Recently Launched section showing an empty state", caption: "Recently Launched section (empty state)", width: 1400, height: 653 },
    ],
  },
  {
    slug: "connect-power",
    title: "Connect Power",
    status: "Completed",
    tags: ["HTML5", "CSS3", "JavaScript", "Supabase", "Resend", "Paystack", "Vercel"],
    blurb: "A platform that helps Nigerians learn practical skills and connects them to jobs across five sectors.",
    about:
      "Connect Power helps Nigerians learn practical skills and connects them to jobs across five sectors: Tech, Agro, Health, Build and Teach Connect. Visitors browse the programmes, create an account and complete a six-step application, then receive an acknowledgement slip after payment. It is built with pure HTML, CSS and vanilla JavaScript, without a frontend framework, using Supabase for authentication and the database and Resend for email forwarding.",
    features: [
      "Landing page with a launch countdown, programme overview and mission, vision and core-purpose sections",
      "Sliding showcase of the five sectors, with a pause control",
      "Sign up with phone number, state selection, a password strength meter and a data-protection consent checkbox",
      "Login with show and hide password and a forgot-password link",
      "Six-step application and an acknowledgement slip after payment",
      "Email forwarding through Resend",
    ],
    links: [
      { label: "Visit live site", href: "https://connectpower.com.ng" },
      { label: "View on GitHub", href: "https://github.com/Dev-Ike/Connect_Power" },
      { label: "Development preview", href: "https://connectpower-green.vercel.app" },
    ],
    images: [
      { src: "/images/projects/connect-power/01-landing.webp", alt: "Connect Power landing page with a launch countdown", caption: "Landing page with launch countdown", width: 1306, height: 895 },
      { src: "/images/projects/connect-power/02-mission.webp", alt: "Connect Power mission, vision and core purpose section", caption: "Mission, vision and core purpose", width: 1400, height: 655 },
      { src: "/images/projects/connect-power/03-programmes.webp", alt: "Connect Power programme cards for the five sectors", caption: "The five programme sectors", width: 1400, height: 653 },
      { src: "/images/projects/connect-power/04-sign-up.webp", alt: "Connect Power sign up page", caption: "Sign up page", width: 1400, height: 655 },
      { src: "/images/projects/connect-power/05-login.webp", alt: "Connect Power login page", caption: "Login page", width: 1400, height: 655 },
    ],
  },
  {
    slug: "hospital-management-system",
    title: "Hospital Management System",
    status: "Academic project",
    tags: ["WordPress", "Amelia", "ACF", "WPForms Lite", "Code Snippets", "Admin Menu Editor"],
    blurb: "A WordPress site where patients can book appointments with their doctors.",
    about:
      "A hospital management website where patients can book appointments with their doctors. The site is branded iKE Hospital and was built with WordPress as a Computer Science course project, using these plugins: Code Snippets, Advanced Custom Fields (ACF), WPForms Lite, Amelia and Admin Menu Editor.",
    features: [
      "Online appointment booking in three steps: service, date and time, and patient details",
      "Patient registration form with a consent checkbox",
      "Doctor profiles showing each doctor's specialty and clinic days",
      "Department sections for General Medicine, Pediatrics, Maternity and Gynecology, and Surgery",
      "Home page with a hero section, opening hours and a Why choose us section",
    ],
    links: [],
    images: [
      { src: "/images/projects/hospital-management-system/01-home.webp", alt: "iKE Hospital home page", caption: "Home page", width: 1400, height: 655 },
      { src: "/images/projects/hospital-management-system/02-departments.webp", alt: "iKE Hospital departments and why choose us sections", caption: "Departments and Why choose us", width: 1400, height: 653 },
      { src: "/images/projects/hospital-management-system/03-doctors.webp", alt: "iKE Hospital doctor profiles", caption: "Meet our doctors", width: 1400, height: 655 },
      { src: "/images/projects/hospital-management-system/04-registration.webp", alt: "iKE Hospital patient registration form", caption: "Patient registration form", width: 1400, height: 655 },
      { src: "/images/projects/hospital-management-system/05-booking.webp", alt: "iKE Hospital online booking steps", caption: "Online booking", width: 1400, height: 653 },
    ],
  },
  {
    slug: "job-tracker",
    title: "Job Tracker",
    status: "Completed",
    tags: ["Next.js", "TypeScript", "React", "Tailwind CSS", "shadcn/ui", "Lucide React", "ESLint"],
    blurb: "A Next.js app to capture, organize and manage your job search in one place.",
    about:
      "Job Tracker helps you capture, organize and manage your job search in one place. You create boards and columns for every stage of the process, from wish list to applied, interviewing, offer and rejected, and keep every application together. It is built with Next.js, React and TypeScript, styled with Tailwind CSS and shadcn/ui, with Lucide React icons and ESLint for code quality.",
    features: [
      "Landing page with a hero and Start for free and Log In calls to action",
      "Kanban board preview with Wish List, Applied, Interviewing, Offer and Rejected columns",
      "Custom boards and columns to track applications at every stage",
      "Feature highlights: Organize Applications, Track Progress and Stay Organized",
    ],
    note: "Not deployed yet. The source code is on GitHub.",
    links: [{ label: "View on GitHub", href: "https://github.com/Dev-Ike/Job_tracker" }],
    images: [
      { src: "/images/projects/job-tracker/01-landing.webp", alt: "Job Tracker landing page", caption: "Landing page", width: 1400, height: 655 },
      { src: "/images/projects/job-tracker/02-board.webp", alt: "Job Tracker Kanban board preview", caption: "Kanban board preview", width: 1400, height: 655 },
      { src: "/images/projects/job-tracker/03-features.webp", alt: "Job Tracker feature highlights", caption: "Feature highlights", width: 1400, height: 345 },
    ],
  },
];
