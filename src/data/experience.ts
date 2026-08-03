export interface ExperienceEntry {
  role: string;
  organization: string;
  period: string;
  current: boolean;
  type: "project" | "education";
  bullets: string[];
}

/** Powers the Experience timeline, newest first. */
export const experience: ExperienceEntry[] = [
  {
    role: "Full-Stack Developer",
    organization: "Study Buddy Matcher",
    period: "2026 — ongoing",
    current: true,
    type: "project",
    bullets: [
      "Building an event-driven microservices platform for matching study partners.",
      "Architecting Kafka-based communication between matching, notification, and user services.",
      "Modeling data in PostgreSQL (NeonDB) with Prisma and exposing it through GraphQL.",
    ],
  },
  {
    role: "Payroll-Tracking Service Engineer",
    organization: "HR System — 7-microservice platform",
    period: "Sep – Dec 2025",
    current: false,
    type: "project",
    bullets: [
      "Owned salary computation, tax and deduction logic, and REST contracts with the Employee and Attendance services.",
      "Implemented role-based access control integrated with the platform's shared JWT auth service.",
      "Built the Next.js admin interface for submitting, viewing, and auditing payroll runs.",
    ],
  },
  {
    role: "Full-Stack Developer",
    organization: "Restaurant Reservation System",
    period: "Sep – Dec 2025",
    current: false,
    type: "project",
    bullets: [
      "Built JWT authentication, availability checks, and double-booking prevention with atomic MongoDB updates.",
      "Modeled reservation, table, and user schemas with compound indexes for fast availability lookups.",
    ],
  },
  {
    role: "Full-Stack Developer",
    organization: "Online Ticketing System",
    period: "Mar – Jun 2025",
    current: false,
    type: "project",
    bullets: [
      "Built seat selection with optimistic concurrency control and a Stripe test-mode payment flow.",
      "Optimized read performance with MongoDB aggregation pipelines and compound indexes.",
    ],
  },
  {
    role: "B.Sc. Software Engineering",
    organization: "German International University (GIU) — Faculty of Informatics & Computer Science",
    period: "Since Oct 2023",
    current: true,
    type: "education",
    bullets: [
      "Relevant coursework: Data Structures & Algorithms, Databases, OOP, Software Construction & Testing, Cloud Computing.",
    ],
  },
];
