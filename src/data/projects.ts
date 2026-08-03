export type ProjectCategory = "Full-Stack" | "Game Dev";

export interface Project {
  slug: string;
  title: string;
  description: string;
  bullets: string[];
  stack: string[];
  category: ProjectCategory;
  period: string;
  featured: boolean;
  /** "shipped" projects link out to a repo; "in-progress" ones just show a status badge. */
  status: "shipped" | "in-progress";
  githubUrl?: string;
  liveUrl?: string;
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

export const projectCategories: ProjectCategory[] = ["Full-Stack", "Game Dev"];
