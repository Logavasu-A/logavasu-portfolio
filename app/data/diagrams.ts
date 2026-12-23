import type { Diagram } from "./projects";

export const diagrams: Record<string, Diagram> = {
  hrms: {
    title: "System architecture",
    links: ["HTTPS · REST", "authorized calls", "JPA · SQL"],
    layers: [
      {
        label: "Vue 3 frontend",
        tone: "blue",
        nodes: ["Company workspace", "Platform console", "Self-service"],
      },
      {
        label: "Security layer",
        tone: "amber",
        nodes: ["JWT sessions", "Role and user permissions", "Audit logging"],
      },
      {
        label: "Spring Boot modules",
        tone: "teal",
        nodes: [
          "Core HR",
          "Attendance and leave",
          "Payroll and expense",
          "Hiring and appraisal",
        ],
      },
      {
        label: "Data layer",
        tone: "violet",
        nodes: ["JPA / JDBC", "PostgreSQL", "Row-Level Security", "Flyway"],
      },
    ],
  },
  printz: {
    title: "System architecture",
    links: ["HTTPS · REST", "authorized calls", "Mongoose ODM"],
    layers: [
      {
        label: "React + Vite frontend",
        tone: "blue",
        nodes: ["Role-based portals", "Route guards", "Axios token handling"],
      },
      {
        label: "Express security",
        tone: "amber",
        nodes: [
          "JWT access + refresh",
          "RBAC permissions",
          "Helmet and rate limiting",
        ],
      },
      {
        label: "Domain modules",
        tone: "teal",
        nodes: [
          "Orders",
          "Design and production",
          "Invoices and POS",
          "Inventory and HR",
        ],
      },
      {
        label: "Data layer",
        tone: "violet",
        nodes: ["Mongoose", "MongoDB", "File uploads"],
      },
    ],
  },
  navanala: {
    title: "System architecture",
    links: ["HTTPS · REST", "validated requests", "EF Core · SQL"],
    layers: [
      {
        label: "Clients",
        tone: "blue",
        nodes: ["React admin console", "React TV display"],
      },
      {
        label: "API pipeline",
        tone: "amber",
        nodes: [
          "JWT sign-in",
          "FluentValidation",
          "Exception handling",
          "Serilog",
        ],
      },
      {
        label: "Domain services",
        tone: "teal",
        nodes: ["Announcements", "Meetings", "Recognitions", "Visitors"],
      },
      {
        label: "Data layer",
        tone: "violet",
        nodes: ["EF Core", "PostgreSQL", "B-tree indexes"],
      },
    ],
    note: "The TV dashboard consumes one aggregated payload covering eight business domains.",
  },
  sabcotcloth: {
    title: "System architecture",
    links: ["MediatR", "domain rules", "persistence"],
    layers: [
      {
        label: "API layer",
        tone: "blue",
        nodes: ["Controllers", "Authorization", "Middleware"],
      },
      {
        label: "Application layer",
        tone: "amber",
        nodes: ["MediatR commands and queries", "FluentValidation"],
      },
      {
        label: "Domain layer",
        tone: "teal",
        nodes: ["Users and access", "Concerns", "Sessions", "History"],
      },
      {
        label: "Infrastructure",
        tone: "violet",
        nodes: ["EF Core", "PostgreSQL", "External APIs"],
      },
    ],
  },
};
