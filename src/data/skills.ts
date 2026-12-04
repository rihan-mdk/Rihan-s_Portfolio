export interface SkillCategory {
  title: string;
  subtitle: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "WEB DEVELOPMENT",
    subtitle: "Frontend Markup & Styling",
    items: ["HTML", "CSS"],
  },
  {
    title: "PROGRAMMING LANGUAGES",
    subtitle: "Core Fundamentals",
    items: ["Python (Basic)", "C (Basic)"],
  },
  {
    title: "DATABASES",
    subtitle: "Querying & Data Management",
    items: ["SQL"],
  },
  {
    title: "TOOLS & DESIGN",
    subtitle: "Platforms, Workflow & Visuals",
    items: ["Antigravity", "Stitch", "GitHub", "Supabase", "Vercel", "Figma", "Canva", "Excel"],
  },
];
