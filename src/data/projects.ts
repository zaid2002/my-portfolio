export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  year: string;
  role: string;
  image: string;
  href?: string;
  repoHref?: string;
  featured?: boolean;
  accent?: "amber" | "mono";
};

export const projects: Project[] = [
  {
    id: "edu-platform",
    title: "Enterprise Education Platform",
    tagline: "A modern learning & certification experience, rebuilt from the ground up.",
    description:
      "Led the frontend redevelopment of an enterprise learning and certification platform — designing and implementing landing pages, course portals, registration workflows, and reusable UI components. Integrated backend APIs for course management, search, filtering, and pagination while improving performance, accessibility, and engagement.",
    tags: ["Angular", "Tailwind CSS", "PrimeNG", "REST APIs"],
    year: "2026 — Present",
    role: "Frontend Developer",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
    featured: true,
    accent: "amber",
  },
  {
    id: "cyber-risk",
    title: "Cybersecurity Risk Management Platform",
    tagline: "Responsive frontend for a secure cybersecurity risk platform.",
    description:
      "Built responsive and secure frontend interfaces using Vue.js and Tailwind CSS for a seamless experience across devices. Integrated REST APIs and developed reusable components to display, manage, and process dynamic application data efficiently. Collaborated with designers and backend teams to deliver new features, optimize performance, and enhance overall usability.",
    tags: ["Vue.js", "Tailwind CSS", "REST APIs", "Figma"],
    year: "2025",
    role: "Frontend Developer",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=80",
    featured: true,
    accent: "mono",
  },
];
