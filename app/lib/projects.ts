import type { Dictionary } from "../i18n/config";

export const projectSlugs = ["casanet", "ccss", "api-transferencias"] as const;
export type ProjectSlug = (typeof projectSlugs)[number];

export function isProjectSlug(value: string): value is ProjectSlug {
  return projectSlugs.includes(value as ProjectSlug);
}

export type Project = {
  slug: ProjectSlug;
  index: string;
  title: string;
  shortTitle: string;
  label: string;
  description: string;
  technologies: string[];
  accent: "orange" | "blue" | "green";
  mark: string;
  problem: string;
  objective: string;
  participation: string;
  architecture: string;
  challenges: string[];
  result: string;
  learnings: string;
  flow: string[];
  integrations: string[];
  metrics?: { value: string; label: string }[];
  demoUrl?: string;
};

const projectDefinitions = [
  { slug: "casanet", index: "01", technologies: ["Python", "Django", "PostgreSQL + PostGIS", "Leaflet", "nginx · gunicorn"], accent: "orange", mark: "CN", demoUrl: "https://casanetcr.com" },
  { slug: "ccss", index: "02", technologies: ["Oracle APEX", "PL/SQL", "Oracle Database", "REST · JWT", "DBLINK"], accent: "blue", mark: "SITE" },
  { slug: "api-transferencias", index: "03", technologies: ["Flutter", "C#", "Web API", "SQL", "SMTP"], accent: "green", mark: "API" },
] as const;

export function getProjects(dictionary: Dictionary): Project[] {
  return projectDefinitions.map((definition, index) => ({ ...definition, ...dictionary.projects[index], technologies: [...definition.technologies], challenges: [...dictionary.projects[index].challenges], flow: [...dictionary.projects[index].flow], integrations: [...dictionary.projects[index].integrations] }));
}

export function getProjectBySlug(dictionary: Dictionary, slug: ProjectSlug) {
  return getProjects(dictionary).find((project) => project.slug === slug)!;
}

export type Skill = {
  name: string;
  context: string;
  project: string;
  use: string;
  preview?: ProjectSlug;
};

export type SkillCategoryId = "backend" | "frontend" | "datos" | "herramientas";
export type SkillCategory = { id: SkillCategoryId; label: string; description: string; skills: Skill[] };
type SkillDefinition = Pick<Skill, "name" | "preview">;

const skillDefinitions: Array<{ id: SkillCategoryId; skills: SkillDefinition[] }> = [
  {
    id: "backend",
    skills: [
      { name: "C#", preview: "api-transferencias" },
      { name: ".NET 8" },
      { name: "ASP.NET Core" },
      { name: "ASP.NET MVC" },
      { name: "REST APIs", preview: "ccss" },
      { name: "PHP", preview: "ccss" },
      { name: "Python" },
      { name: "Java" },
      { name: "Spring Boot" },
      { name: "Entity Framework" },
      { name: "Dapper" },
      { name: "Hibernate" },
      { name: "JWT" },
      { name: "OAuth2", preview: "casanet" },
      { name: "SignalR" },
      { name: "Django", preview: "casanet" },
      { name: "Claude API", preview: "casanet" }
    ]
  },
  {
    id: "frontend",
    skills: [
      { name: "HTML5", preview: "casanet" },
      { name: "CSS3", preview: "casanet" },
      { name: "JavaScript", preview: "ccss" },
      { name: "TypeScript" },
      { name: "React" },
      { name: "Bootstrap" },
      { name: "jQuery", preview: "ccss" },
      { name: "Razor" },
      { name: "Flutter", preview: "api-transferencias" },
      { name: "Leaflet", preview: "casanet" }
    ]
  },
  {
    id: "datos",
    skills: [
      { name: "SQL Server" },
      { name: "MySQL" },
      { name: "Oracle Database", preview: "ccss" },
      { name: "Oracle APEX", preview: "ccss" },
      { name: "MongoDB" },
      { name: "Redis" },
      { name: "PL/SQL", preview: "ccss" },
      { name: "PostgreSQL", preview: "casanet" },
      { name: "PostGIS", preview: "casanet" }
    ]
  },
  {
    id: "herramientas",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Postman" },
      { name: "Swagger" },
      { name: "Docker" },
      { name: "Linux · nginx", preview: "casanet" },
      { name: "Cloudflare", preview: "casanet" }
    ]
  }
];

export function getSkillCategories(dictionary: Dictionary): SkillCategory[] {
  return skillDefinitions.map((category, categoryIndex) => {
    const copy = dictionary.skillCategories[categoryIndex];
    return {
      id: category.id,
      label: copy.label,
      description: copy.description,
      skills: category.skills.map((skill, skillIndex) => ({ ...skill, ...copy.skills[skillIndex] })),
    };
  });
}
