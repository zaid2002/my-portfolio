export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
};

export const experience: Experience[] = [
  {
    company: "Correct Cloud Pvt. Ltd.",
    role: "Junior Developer Intern",
    period: "Jul 2025 — Present",
    location: "Pune, India",
    description:
      "Building and maintaining responsive web applications for enterprise platforms in a collaborative Agile team.",
    achievements: [
      "Shipped responsive UIs using Vue.js, Angular, JavaScript, Tailwind CSS, Bootstrap, PrimeVue, and PrimeNG.",
      "Led UI/UX redesign of enterprise platforms — transforming Figma and Framer designs into pixel-perfect, reusable, mobile-friendly components.",
      "Integrated REST APIs for authentication, course schedules, filtering, pagination, and content-driven features.",
      "Collaborated with designers, backend engineers, and stakeholders via Git, GitHub, and Jira through code reviews and project delivery.",
      "Improved application quality through performance optimization, debugging, form validation, error handling, and cross-browser fixes.",
    ],
  },
];
