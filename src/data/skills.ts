import type { Localized } from "../contexts/LanguageContext";

export const skillGroups: { title: Localized; skills: string[] }[] = [
  {
    title: { en: "Languages", fr: "Langages", ar: "لغات البرمجة" },
    skills: ["Java", "TypeScript", "JavaScript", "Python", "C#", "SQL", "HTML", "CSS"],
  },
  {
    title: { en: "Back-end", fr: "Back-end", ar: "تطوير الخوادم" },
    skills: ["Spring Boot", "Spring Security", "Spring Data JPA", "Hibernate", "Java Servlets", "REST APIs", "Node.js", "Express.js", "ASP.NET"],
  },
  {
    title: { en: "Front-end", fr: "Front-end", ar: "تطوير الواجهات" },
    skills: ["React", "Next.js", "Tailwind CSS", "Vite", "Axios", "React Router"],
  },
  {
    title: { en: "Databases", fr: "Bases de données", ar: "قواعد البيانات" },
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Supabase", "Flyway", "jOOQ"],
  },
  {
    title: { en: "DevOps & tools", fr: "DevOps & outils", ar: "DevOps والأدوات" },
    skills: ["Git/GitHub", "Docker", "Linux", "Maven", "GitHub Actions", "JWT", "Postman", "Vercel", "Netlify"],
  },
];

export const certifications: Localized[] = [
  {
    en: "Advanced Java Backend & Software Architecture, The Gym × MaibornWolff",
    fr: "Back-end Java avancé & architecture logicielle, The Gym × MaibornWolff",
    ar: "تطوير الخوادم بـ Java المتقدم وهندسة البرمجيات، The Gym × MaibornWolff",
  },
  {
    en: "Full Stack Development Training (React.js & Spring Boot)",
    fr: "Formation développement full-stack (React.js & Spring Boot)",
    ar: "تدريب التطوير المتكامل (React.js وSpring Boot)",
  },
  { en: "Cisco Networking Essentials", fr: "Cisco Networking Essentials", ar: "أساسيات الشبكات من Cisco" },
  { en: "Graphic Design (Adobe Photoshop)", fr: "Design graphique (Adobe Photoshop)", ar: "التصميم الجرافيكي (Adobe Photoshop)" },
  { en: "Leadership & Team Management", fr: "Leadership & gestion d'équipe", ar: "القيادة وإدارة الفرق" },
  { en: "Red Cross Humanitarian Training", fr: "Formation humanitaire de la Croix-Rouge", ar: "تدريب إنساني مع الصليب الأحمر" },
];
