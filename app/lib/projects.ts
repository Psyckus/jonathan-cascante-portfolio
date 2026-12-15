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
  video?: { src: string; poster: string; caption: string };
  gallery?: { src: string; caption: string }[];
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

export type SkillLevel = "daily" | "project" | "basic";

export type Skill = {
  name: string;
  level: SkillLevel;
  context: string;
  project: string;
  use: string;
  preview?: ProjectSlug;
};

export type SkillCategoryId = "backend" | "frontend" | "datos" | "herramientas";
export type SkillCategory = { id: SkillCategoryId; label: string; description: string; skills: Skill[] };
type SkillDefinition = Pick<Skill, "name" | "level" | "preview">;

const skillDefinitions: Array<{ id: SkillCategoryId; skills: SkillDefinition[] }> = [
  {
    id: "backend",
    skills: [
      { name: "C#", level: "project", preview: "api-transferencias" },
      { name: ".NET 8", level: "project" },
      { name: "ASP.NET Core", level: "project" },
      { name: "ASP.NET MVC", level: "project" },
      { name: "REST APIs", level: "daily", preview: "ccss" },
      { name: "PHP", level: "project", preview: "ccss" },
      { name: "Python", level: "daily" },
      { name: "Java", level: "basic" },
      { name: "Spring Boot", level: "basic" },
      { name: "Entity Framework", level: "project" },
      { name: "Dapper", level: "project" },
      { name: "Hibernate", level: "basic" },
      { name: "JWT", level: "project" },
      { name: "OAuth2", level: "project", preview: "casanet" },
      { name: "SignalR", level: "basic" },
      { name: "Django", level: "daily", preview: "casanet" },
      { name: "Claude API", level: "project", preview: "casanet" }
    ]
  },
  {
    id: "frontend",
    skills: [
      { name: "HTML5", level: "daily", preview: "casanet" },
      { name: "CSS3", level: "daily", preview: "casanet" },
      { name: "JavaScript", level: "daily", preview: "ccss" },
      { name: "TypeScript", level: "project" },
      { name: "React", level: "project" },
      { name: "Bootstrap", level: "project" },
      { name: "jQuery", level: "project", preview: "ccss" },
      { name: "Razor", level: "project" },
      { name: "Flutter", level: "project", preview: "api-transferencias" },
      { name: "Leaflet", level: "daily", preview: "casanet" }
    ]
  },
  {
    id: "datos",
    skills: [
      { name: "SQL Server", level: "project" },
      { name: "MySQL", level: "project" },
      { name: "Oracle Database", level: "project", preview: "ccss" },
      { name: "Oracle APEX", level: "project", preview: "ccss" },
      { name: "MongoDB", level: "basic" },
      { name: "Redis", level: "basic" },
      { name: "PL/SQL", level: "project", preview: "ccss" },
      { name: "PostgreSQL", level: "daily", preview: "casanet" },
      { name: "PostGIS", level: "daily", preview: "casanet" }
    ]
  },
  {
    id: "herramientas",
    skills: [
      { name: "Git", level: "daily" },
      { name: "GitHub", level: "daily" },
      { name: "Postman", level: "project" },
      { name: "Swagger", level: "project" },
      { name: "Docker", level: "basic" },
      { name: "Linux · nginx", level: "daily", preview: "casanet" },
      { name: "Cloudflare", level: "project", preview: "casanet" }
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
