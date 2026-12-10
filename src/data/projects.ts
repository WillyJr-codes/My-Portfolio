import { siteConfig } from "./site";

export type ProjectCategory = "Full-Stack" | "Requirements" | "Game Dev";

export interface Project {
  slug: string;
  title: string;
  description: string;
  bullets: string[];
  stack: string[];
  category: ProjectCategory;
  period: string;
  featured: boolean;
  /** "in-progress" shows a "Building" badge; "coming-soon" shows a "Coming soon" badge. */
  status: "shipped" | "in-progress" | "coming-soon";
  githubUrl?: string;
  liveUrl?: string;
  /** Optional call-to-action shown as the card's primary link, e.g. an early-access request. */
  cta?: { label: string; href: string };
  /**
   * Optional screenshot, e.g. "/projects/hr-system.png".
   * When omitted, ProjectCard renders a generated gradient cover instead —
   * drop an image in /public/projects and set this field to use a real screenshot.
   */
  image?: string;
}

/** Every project card on the site is generated from this array — add, remove, or reorder freely. */
export const projects: Project[] = [
  {
    slug: "loop",
    title: "LOOP",
    description:
      "Not another to-do list: a commitment manager with an AI assistant that takes what you capture and moves it forward, researching ideas, analyzing documents, comparing options, and turning plans into milestones and tasks.",
    bullets: [
      "AI help on every captured item: background research, document analysis, side-by-side comparisons, and reports that turn into actionable plans.",
      "Tracks commitments in three directions (I owe, they owe me, for myself) with due dates, reminders, and per-person balances.",
      "Overview of late, today, and upcoming items, plus quick capture, search, and keyboard shortcuts.",
      "Supabase Postgres and Auth with Row Level Security on every table; the app never uses the service-role key.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "shadcn/ui"],
    category: "Full-Stack",
    period: "Dec 2026",
    featured: true,
    status: "coming-soon",
    cta: {
      label: "Request early access",
      href: `mailto:${siteConfig.email}?subject=${encodeURIComponent("LOOP early access")}&body=${encodeURIComponent("Hi Mohammed, I'd like early access to LOOP.")}`,
    },
  },
  {
    slug: "mini-jira",
    title: "Mini-Jira",
    description:
      "A team task manager deployed on AWS: managers assign work across teams, employees see only their own team's tasks, and everything runs in a high-availability, two-zone setup.",
    bullets: [
      "Role-based access with team isolation enforced server-side through DynamoDB global secondary indexes, so employees can't reach other teams' tasks.",
      "Kanban board with drag-and-drop, comments, image attachments, and an audit log of status changes.",
      "Event-driven backend: SNS and SQS fan out task assignments, Lambda resizes uploads and sends a daily digest via EventBridge.",
      "EC2 auto-scaling behind an Application Load Balancer across two availability zones, with the React app served from S3 through CloudFront.",
    ],
    stack: ["React", "Express", "AWS", "DynamoDB", "Lambda", "Cognito", "Tailwind CSS"],
    category: "Full-Stack",
    period: "May 2026",
    featured: true,
    status: "shipped",
    githubUrl: "https://github.com/WillyJr-codes/Mini-Jira",
  },
  {
    slug: "clinicbook",
    title: "ClinicBook",
    description:
      "Online appointment booking for the GIU University Health Center, specified and prototyped as a five-person team for the Requirements Engineering course.",
    bullets: [
      "Wrote the Software Requirements Specification covering patients, receptionists, and clinicians, including confidential appointments that hide their type from reception.",
      "Built a clickable prototype that demonstrates the SRS and opens offline as a single HTML file.",
      "Worked across two milestones in a branch-per-iteration Git workflow with hooks that block force pushes and secrets.",
    ],
    stack: ["Requirements", "React", "TypeScript", "Vite", "Tailwind CSS"],
    category: "Requirements",
    period: "Nov – Dec 2026",
    featured: false,
    status: "shipped",
    githubUrl: "https://github.com/WillyJr-codes/incs508-ws26-ClinicBook",
  },
  {
    slug: "hr-system-payroll",
    title: "HR System — Payroll-Tracking Service",
    description:
      "The payroll-tracking microservice inside a 7-microservice HR platform, owning salary computation, tax and deduction logic, and REST contracts with the Employee and Attendance services.",
    bullets: [
      "Implemented role-based access control to protect sensitive salary data, integrated with the platform's shared JWT authentication service.",
      "Developed the Next.js admin interface for submitting, viewing, and auditing payroll runs.",
      "Coordinated API contracts with teammates building the Employee and Attendance services in a Git feature-branch workflow with pull-request reviews.",
    ],
    stack: ["NestJS", "TypeScript", "Next.js", "REST", "JWT"],
    category: "Full-Stack",
    period: "Sep – Dec 2025",
    featured: true,
    status: "shipped",
    githubUrl: "https://github.com/WillyJr-codes/payrollTracking",
  },
  {
    slug: "restaurant-reservation-system",
    title: "Restaurant Reservation System",
    description:
      "A full-stack reservation platform with JWT authentication, time-slot availability checks, and double-booking prevention using atomic MongoDB updates.",
    bullets: [
      "Prevented double-booking with atomic findOneAndUpdate operations instead of read-then-write checks.",
      "Modeled reservation, table, and user schemas in Mongoose; added compound indexes on (date, table_id) to speed up availability lookups.",
      "Enforced server-side validation for time-slot conflicts so clients cannot bypass availability rules; built a responsive React booking UI.",
    ],
    stack: ["MongoDB", "Express", "React", "Node.js"],
    category: "Full-Stack",
    period: "Sep – Dec 2025",
    featured: true,
    status: "shipped",
    githubUrl: "https://github.com/WillyJr-codes",
  },
  {
    slug: "online-ticketing-system",
    title: "Online Ticketing System",
    description:
      "A ticket booking platform with authentication, a seat-selection UI, and a Stripe-integrated payment flow running in test mode.",
    bullets: [
      "Implemented optimistic concurrency control on seat reservations to stop two users from booking the same seat under load.",
      "Replaced nested queries with MongoDB aggregation pipelines and added compound indexes on (event_id, seat_id) to cut API response times.",
      "Built the seat-selection UI and wired up the Stripe test-mode payment flow end to end.",
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "Stripe"],
    category: "Full-Stack",
    period: "Mar – Jun 2025",
    featured: true,
    status: "shipped",
    githubUrl: "https://github.com/WillyJr-codes",
  },
  {
    slug: "study-buddy-matcher",
    title: "Study Buddy Matcher",
    description:
      "An event-driven microservices platform that matches students into study groups based on courses, availability, and goals.",
    bullets: [
      "Designing the event-driven architecture around Kafka topics for match requests, acceptances, and group formation.",
      "Modeling relational data in PostgreSQL (NeonDB) with Prisma; exposing a GraphQL API to the React client.",
      "Containerizing every service with Docker for local, reproducible development.",
    ],
    stack: ["Prisma", "NeonDB", "GraphQL", "Kafka", "Docker", "React"],
    category: "Full-Stack",
    period: "2026 — ongoing",
    featured: true,
    status: "in-progress",
    githubUrl: "https://github.com/WillyJr-codes",
  },
  {
    slug: "tower-defense-attack-on-titan",
    title: "Tower Defense — Attack on Titan",
    description:
      "A wave-based tower-defense game with an enemy AI state machine, built as a JavaFX desktop application.",
    bullets: [
      "Designed a finite state machine to drive enemy behavior across patrol, chase, and attack states.",
      "Built wave-based level progression with increasing difficulty curves.",
      "Laid out the UI in SceneBuilder and wired it to game logic in Java.",
    ],
    stack: ["Java", "JavaFX", "SceneBuilder", "OOP"],
    category: "Game Dev",
    period: "2025",
    featured: false,
    status: "shipped",
    githubUrl: "https://github.com/WillyJr-codes",
  },
  {
    slug: "memory-match-card-game",
    title: "Memory Match Card Game",
    description:
      "A classic memory-matching card game with randomized card distribution and full game-state management.",
    bullets: [
      "Implemented randomized card distribution and shuffle logic.",
      "Built match validation and win-condition detection.",
      "Managed game state (turns, flipped cards, score) cleanly in C++ with OOP principles.",
    ],
    stack: ["C++", "OOP"],
    category: "Game Dev",
    period: "2025",
    featured: false,
    status: "shipped",
    githubUrl: "https://github.com/WillyJr-codes",
  },
];

export const projectCategories: ProjectCategory[] = ["Full-Stack", "Requirements", "Game Dev"];
