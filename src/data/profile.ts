import profileImage from "@/assets/profile-image-half.jpeg";

export const profile = {
  name: "Zaid Shariff",
  role: "Frontend Developer",
  tagline: "Crafting fast, accessible, beautifully designed interfaces.",
  description:
    "I build responsive, scalable web applications with Vue, Angular, and React — focused on modernizing enterprise platforms and shipping reusable component systems in Agile teams.",
  location: "Pune, India · Open to remote",
  status: "Open to opportunities",
  email: "zaidshamsahmed@gmail.com",
  phone: "+91 9922760020",
  resumeUrl: "/resume.pdf",
  avatar: profileImage,
  socials: {
    github: "https://github.com/zaid2002",
    linkedin: "https://www.linkedin.com/in/zaid-shariff-6354902b9/",
  },
  stats: [
    { label: "Year of experience", value: "1+" },
    { label: "Frontend frameworks", value: "4" },
    { label: "Enterprise platforms", value: "2" },
    { label: "Based in", value: "Pune" },
  ],
} as const;
