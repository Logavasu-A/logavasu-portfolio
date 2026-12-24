export type Diagram = {
  title: string;
  layers: {
    label: string;
    tone: "blue" | "teal" | "amber" | "violet";
    nodes: string[];
  }[];
  note?: string;
  /** Labels for the connectors between consecutive layers. */
  links?: string[];
};

export type Project = {
  id: string;
  number: string;
  name: string;
  tagline: string;
  role?: string;
  /** Who the work was for, shown as a badge, e.g. "Personal project". */
  label?: string;
  status?: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  workflow: string[];
  technologies: string[];
};

export const projects: Project[] = [
  {
    id: "printz",
    number: "01",
    name: "PrintZ",
    tagline: "Multi-Branch Printing & Payment Management Platform",
    label: "NavaNala client project",
    summary:
      "A full-stack platform that runs a multi-branch printing business from order to settlement.",
    highlights: [
      "Built 400+ modular REST endpoints and React screens, including sale orders, job orders, design, production and delivery.",
      "Covered invoicing, POS, inventory, attendance and salary.",
      "Secured APIs with access and refresh tokens, page-level permissions, branch data isolation and rate limiting.",
      "Documented the APIs with OpenAPI and Swagger UI.",
    ],
    workflow: [
      "Sale order and estimate",
      "Design and production",
      "Delivery and invoice",
      "Settlement and reports",
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "React",
      "Vite",
      "JWT",
      "Swagger",
    ],
  },
  {
    id: "navanala",
    number: "02",
    name: "NavaNala",
    tagline: "Corporate TV Dashboard & Content Management Suite",
    label: "NavaNala project",
    summary:
      "REST APIs that power an office TV dashboard with announcements, meetings, recognitions and visitor greetings.",
    highlights: [
      "Built 80+ REST endpoints, including one that combines 8 business domains into 1 payload for continuous TV displays.",
      "Built the React TV display and admin console with JWT-based admin sign-in.",
      "Added global exception handling, validation and structured logging.",
      "Designed the PostgreSQL data model with indexes through Entity Framework Core.",
    ],
    workflow: [
      "Admin publishes content",
      "API validates and stores",
      "Aggregate 8 domains",
      "TV displays",
    ],
    technologies: [
      "ASP.NET Core",
      "Entity Framework Core",
      "PostgreSQL",
      "React 19",
      "JWT",
      "FluentValidation",
      "Serilog",
    ],
  },
  {
    id: "sabcotcloth",
    number: "03",
    name: "SAB CotCloth",
    tagline: "Garments Platform Backend",
    label: "NavaNala project",
    summary:
      "A clean-architecture API handling login, users, permissions, concern-wise access and audit logs.",
    highlights: [
      "Developed 50+ endpoints, with role rights and per-user additions and blocks.",
      "Added temporary date-bound access, device session limits and idle logout.",
      "Recorded automatic change history and security event logs.",
      "Integrated external employee and concern APIs and wrote 80 unit tests.",
    ],
    workflow: [
      "Login with Bio ID",
      "Check employee status",
      "Resolve permissions",
      "Run action",
      "Write audit log",
    ],
    technologies: [
      ".NET 10",
      "ASP.NET Core",
      "MediatR",
      "FluentValidation",
      "EF Core",
      "PostgreSQL",
      "JWT",
      "BCrypt",
      "xUnit",
    ],
  },
  {
    id: "hrms",
    number: "04",
    name: "HRMS",
    tagline: "Multi-Tenant Human Resource Management System",
    label: "Personal project",
    summary:
      "A platform where many companies manage their HR work, with each company's data kept separate using PostgreSQL Row-Level Security.",
    highlights: [
      "Developed 100+ REST endpoints for employees, attendance, leave, payroll, recruitment, expenses and appraisals.",
      "Applied PostgreSQL Row-Level Security to 40+ of 53 tables and built a separate platform console for company onboarding.",
      "Designed role- and user-level access control with record scope and reviewed approvals of sensitive access.",
      "Added password re-verification and maker-checker approval for payroll and bank details.",
    ],
    workflow: [
      "Company onboarding",
      "Admin sets roles and users",
      "Daily HR operations",
      "Approvals and payroll",
      "Reports and audit",
    ],
    technologies: [
      "Java 21",
      "Spring Boot",
      "PostgreSQL",
      "Flyway",
      "JWT",
      "Vue 3",
      "Vite",
    ],
  },
];
