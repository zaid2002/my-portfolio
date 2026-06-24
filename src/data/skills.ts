export type SkillCategory = {
  title: string;
  description: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    description: "The core of everything I ship.",
    items: ["JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    title: "Frameworks",
    description: "Frontend and full-stack frameworks I work with day to day.",
    items: ["Vue.js", "Angular", "React.js", "Node.js"],
  },
  {
    title: "Styling & UI",
    description: "Design systems, component libraries, and UI kits.",
    items: ["Tailwind CSS", "Bootstrap", "PrimeVue", "PrimeNG"],
  },
  {
    title: "Workflow",
    description: "How I design, collaborate, and ship.",
    items: ["Figma", "Framer", "Git", "GitHub", "Jira", "Agile / Scrum"],
  },
];

export const techMarquee: string[] = [
  "Vue.js",
  "Angular",
  "React.js",
  "JavaScript",
  "TypeScript",
  "Tailwind CSS",
  "Bootstrap",
  "PrimeVue",
  "PrimeNG",
  "Node.js",
  "REST APIs",
  "Figma",
  "Framer",
  "Git",
  "GitHub",
  "Jira",
  "Agile",
  "Responsive Design",
];
