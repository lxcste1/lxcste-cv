import type { ExperienceItem } from "@/types/resume";

export const experience: ExperienceItem[] = [
  {
    company: "La Nación",
    role: "Frontend Developer",
    period: "Apr 2024 - Present",
    description:
      "Develop and maintain reusable React component libraries used across multiple digital products. Contribute to the Canchallena redesign and implement frontend features focused on maintainability, reusability, accessibility and performance.",
    stack: ["React", "React Testing Library", "Redux Toolkit", "GraphQL"],
  },
  {
    company: "PinApp",
    role: "Frontend Developer",
    period: "Aug 2023 - Jan 2024",
    description:
      "Developed tailored ecommerce experiences for retailers in Peru using VTEX IO. Collaborated with cross-functional teams to deliver reusable components aligned with each brand.",
    stack: ["React", "GraphQL", "VTEX IO", "Styled Components"],
  },
  {
    company: "TOBS",
    role: "Frontend Developer",
    period: "Apr 2021 - Aug 2023",
    description:
      "Implemented ecommerce features, API integrations and responsive user interfaces. Contributed to migrations from VTEX Legacy to VTEX IO and improved reusable frontend patterns.",
    stack: ["React", "Next.js", "GraphQL", "VTEX IO", "REST APIs"],
  },
];

export const localizedExperience: Record<"es" | "en", ExperienceItem[]> = {
  en: experience,
  es: [
    {
      ...experience[0],
      role: "Desarrollador Frontend",
      period: "Abr 2024 - Actualidad",
      description:
        "Desarrollo y mantengo bibliotecas reutilizables de componentes React utilizadas en múltiples productos digitales. Participo en el rediseño de Canchallena e implemento funcionalidades con foco en mantenibilidad, reutilización, accesibilidad y rendimiento.",
    },
    {
      ...experience[1],
      role: "Desarrollador Frontend",
      period: "Ago 2023 - Ene 2024",
      description:
        "Desarrollé experiencias de comercio electrónico personalizadas para retailers de Perú utilizando VTEX IO. Colaboré con equipos multidisciplinarios para entregar componentes reutilizables y alineados con cada marca.",
    },
    {
      ...experience[2],
      role: "Desarrollador Frontend",
      period: "Abr 2021 - Ago 2023",
      description:
        "Implementé funcionalidades de comercio electrónico, integraciones con APIs e interfaces adaptables. Participé en migraciones de VTEX Legacy a VTEX IO y mejoré patrones frontend reutilizables.",
    },
  ],
};

const technologyCategories: [string, ...string[]][] = [
  ["Frontend", "React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  ["Architecture & UI", "Frontend Architecture", "Design Systems", "Component Libraries", "Storybook", "shadcn/ui", "Radix UI"],
  ["State & data", "Redux Toolkit", "Zustand", "React Query", "GraphQL", "REST APIs"],
  ["Testing & quality", "React Testing Library", "Jest", "Playwright (AI-assisted)", "Web Accessibility", "Core Web Vitals", "Web Performance"],
  ["Backend & databases", "NestJS", "Supabase", "PostgreSQL", "Firebase", "Prisma", "OAuth"],
  ["DevOps & CI/CD", "Docker", "GitHub Actions", "Azure DevOps", "Azure Pipelines"],
  ["AI-assisted development", "AI Agents", "Specification Driven Development (SDD)", "OpenSpec", "OpenCode", "Prompt Engineering", "Google GenAI", "Zod", "Structured Outputs", "AI Evals", "Tool Calling"],
  ["E-commerce & integrations", "VTEX IO", "VTEX Legacy", "Styled Components", "Resend", "Webhooks"],
];

export const localizedTechnology: Record<"es" | "en", [string, ...string[]][]> = {
  en: technologyCategories,
  es: [
    ["Frontend", "React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
    ["Arquitectura e interfaz", "Arquitectura frontend", "Sistemas de diseño", "Bibliotecas de componentes", "Storybook", "shadcn/ui", "Radix UI"],
    ["Estado y datos", "Redux Toolkit", "Zustand", "React Query", "GraphQL", "APIs REST"],
    ["Testing y calidad", "React Testing Library", "Jest", "Playwright (asistido por IA)", "Accesibilidad web", "Core Web Vitals", "Rendimiento web"],
    ["Backend y bases de datos", "NestJS", "Supabase", "PostgreSQL", "Firebase", "Prisma", "OAuth"],
    ["DevOps y CI/CD", "Docker", "GitHub Actions", "Azure DevOps", "Azure Pipelines"],
    ["Desarrollo asistido por IA", "Agentes de IA", "SDD", "OpenSpec", "OpenCode", "Ingeniería de prompts", "Google GenAI", "Zod", "Structured Outputs", "AI Evals", "Tool Calling"],
    ["E-commerce e integraciones", "VTEX IO", "VTEX Legacy", "Styled Components", "Resend", "Webhooks"],
  ],
};
