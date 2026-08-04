import {
  FaRobot,
  FaMoneyBillWave,
  FaFilm,
  FaChartBar,
  FaGlobe,
  FaDatabase,
} from "react-icons/fa";

//Skills Section
export const skills = [
  {
    title: "Languages",
    items: ["Java", "JavaScript", "Python", "C++", "SQL"],
  },
  {
    title: "Frontend",
    items: ["React", "HTML", "CSS", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Backend",
    items: ["Spring Boot", "Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    items: ["PostgreSQL", "MySQL"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code", "Postman", "Maven"],
  },
];

//Project Section


export const projects = [
  {
    title: "AI Resume Analyzer",
    icon: FaRobot,
    description:
      "ATS Resume Analyzer using Java, Spring Boot and Gemini API with skill matching and resume suggestions.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "Gemini API"],
    github: "#",
    demo: "#",
  },

  {
    title: "Personal Finance Dashboard",
    icon: FaMoneyBillWave,
    description:
      "Expense tracking dashboard with analytics, monthly reports and CSV import.",
    tech: ["React", "Node.js", "PostgreSQL"],
    github: "#",
    demo: "#",
  },

  {
    title: "Movie Recommendation System",
    icon: FaFilm,
    description:
      "Content-based recommendation system using cosine similarity and TMDB dataset.",
    tech: ["Python", "Machine Learning", "Streamlit"],
    github: "#",
    demo: "#",
  },

  {
    title: "FINER Website",
    icon: FaGlobe,
    description:
      "Dynamic website developed during internship using Laravel and MySQL.",
    tech: ["Laravel", "PHP", "MySQL"],
    github: "#",
    demo: "#",
  },

  {
    title: "Fraud Detection Analysis",
    icon: FaChartBar,
    description:
      "Performed data cleaning and exploratory analysis on financial transaction data.",
    tech: ["Python", "Pandas", "SQL"],
    github: "#",
    demo: "#",
  },

  {
    title: "Student Management System",
    icon: FaDatabase,
    description:
      "CRUD application for managing student records with database integration.",
    tech: ["Java", "MySQL"],
    github: "#",
    demo: "#",
  },
];

// =========================
// Experience
// =========================

export const experience = [
  {
    company: "Achyutha Technologies",
    location: "Hyderabad",
    role: "Software Engineering Intern",
    duration: "Jan 2025 – Jun 2025",
    description: [
      "Developed backend pipelines for an AI-based Diabetic Retinopathy system handling 5,000+ retinal images.",
      "Reduced prediction latency and improved response efficiency by nearly 25%.",
      "Integrated ML inference APIs contributing to 92% classification accuracy.",
      "Improved backend stability through debugging and workflow optimization.",
    ],
  },
  {
    company: "Indigi Consulting & Solutions Pvt. Ltd.",
    location: "Guwahati",
    role: "Backend Engineering Intern",
    duration: "Jun 2024 – Jul 2024",
    description: [
      "Developed REST APIs and backend modules using Laravel MVC architecture.",
      "Implemented CRUD operations and role-based authentication for secure data management.",
      "Optimized MySQL queries and backend workflows to improve application performance.",
    ],
  },
];

// =========================
// Education
// =========================

export const education = {
  degree: "B.Tech in Computer Science & Engineering",
  college: "Sikkim Manipal Institute of Technology",
  year: "Graduated 2025",
};

// =========================
// Social Links
// =========================

export const socialLinks = {
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  email: "your@email.com",
};

// =========================
// Resume
// =========================

export const resume = {
  education: {
    degree: "Bachelor of Technology",
    branch: "Computer Science & Engineering",
    college: "Sikkim Manipal Institute of Technology",
    year: "Graduated • 2025",
  },

  certifications: [
    "Machine Learning - Internshala",
    "Data Science - Internshala",
    "Web Development Internship",
  ],

  achievements: [
    "Completed 2 Software Engineering Internships",
    "Built AI Resume Analyzer using Spring Boot & Gemini API",
    "Developed Personal Finance Dashboard",
    "Backend developer for AI-based Diabetic Retinopathy System",
  ],

  resumeLink: "/resume.pdf",
};

// =========================
// Contact
// =========================

export const contact = {
  email: "prabindewan08@gmail.com",
  phone: "+91 9365892137",
  location: "Hyderabad, India",
  github: "https://github.com/Prabin211",
  linkedin: "https://www.linkedin.com/in/prabin-dewan/",
};

// =========================
// Footer
// =========================

export const footer = {
  name: "Prabin Dewan",
  year: new Date().getFullYear(),
  quote: "Building scalable software, one project at a time.",
};