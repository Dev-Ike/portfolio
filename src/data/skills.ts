import type { SkillCategory, SkillLevel } from "@/types/content";

export const levelLabels: Record<SkillLevel, string> = {
  1: "Familiar",
  2: "Basic",
  3: "Intermediate",
  4: "Proficient",
};

/** Levels are honest bands, not percentages. */
export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    skills: [
      { name: "HTML5", level: 4 },
      { name: "CSS3", level: 4 },
      { name: "JavaScript", level: 4 },
      { name: "Tailwind CSS", level: 4 },
      { name: "Vite", level: 4 },
      { name: "React", level: 3 },
      { name: "Next.js", level: 3 },
      { name: "TypeScript", level: 3 },
      { name: "Bootstrap", level: 3 },
      { name: "Chakra UI", level: 2, label: "Familiar to Intermediate" },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", level: 2 },
      { name: "Express", level: 2 },
      { name: "PHP", level: 3 },
      { name: "Java", level: 3 },
      { name: "Python", level: 3 },
      { name: "Authentication", level: 3 },
      { name: "API integration", level: 3 },
    ],
  },
  {
    name: "Data",
    skills: [
      { name: "Supabase", level: 4 },
      { name: "Firebase", level: 4 },
      { name: "Neon", level: 4 },
      { name: "Drizzle ORM", level: 4 },
      { name: "MySQL", level: 3 },
    ],
  },
  {
    name: "Mobile",
    skills: [
      { name: "React Native", level: 2 },
      { name: "Expo", level: 2 },
      { name: "Flutter", level: 2 },
      { name: "Android", level: 2 },
    ],
  },
  {
    name: "Design",
    skills: [
      { name: "Figma", level: 3 },
      { name: "Photoshop", level: 3 },
      { name: "Canva", level: 3 },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "Git and GitHub", level: 4 },
      { name: "VS Code", level: 4 },
      { name: "Vercel", level: 4 },
      { name: "Netlify", level: 4 },
      { name: "Clerk", level: 4 },
      { name: "WordPress", level: 4 },
      { name: "Paystack", level: 3 },
      { name: "npm and pnpm", level: 3 },
    ],
  },
];
