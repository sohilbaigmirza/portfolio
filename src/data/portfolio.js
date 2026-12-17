export const profile = {
  name: "Sohil Baig Mirza",
  role: "B.Tech CSE (AI & ML) '28 · Backend & Full-Stack Developer",
  location: "Gwalior, Madhya Pradesh, India",
  summary:
    "3rd-year Computer Science & Engineering (AI & ML) student at ITM Gwalior building backend APIs and full-stack web apps with Python, FastAPI, PostgreSQL, and React.",
  email: "your.email@example.com",
  github: "https://github.com/sohilbaigmirza",
  linkedin: "https://linkedin.com/in/your-profile",
  resumeFile: "/Sohil_Baig_Mirza_SDE_Intern_Resume.pdf",
};

export const skills = [
  {
    category: "Languages",
    items: ["Python", "C/C++", "Java", "SQL", "JavaScript"],
  },
  {
    category: "Backend & Web",
    items: ["FastAPI", "REST APIs", "Pydantic", "SQLAlchemy", "React", "Vite"],
  },
  {
    category: "Databases & Cloud",
    items: ["PostgreSQL (Neon.tech)", "Firebase Auth", "Vercel", "Render"],
  },
  {
    category: "Tools & Core CS",
    items: ["Git", "GitHub", "Data Structures & Algorithms", "DBMS", "Operating Systems"],
  },
];

export const featuredProject = {
  title: "MeetRa — Social Outing & Itinerary Platform",
  period: "Sep 2026 – Present",
  stack: ["Python", "FastAPI", "PostgreSQL", "Neon.tech", "React", "Vite", "Firebase Auth", "Vercel", "Render"],
  architectureNote:
    "Decoupled architecture: React/Vite frontend on Vercel communicating with a FastAPI backend on Render and PostgreSQL on Neon.tech, paired with Firebase Google Sign-In.",
  coldStartNote:
    "Note: If the Render backend is idle, the first API request may take ~30–50s to wake up.",
  highlights: [
    "Built a decoupled full-stack outing and itinerary-planning web app with a React/Vite frontend on Vercel and a FastAPI backend (meetra-backend) on Render.",
    "Integrated Firebase Google Sign-In authentication with backend user profile syncing for personalized outings feeds and peer matching.",
    "Structured relational data models, request/response schemas, and automated itinerary generation using SQLAlchemy, Pydantic, and PostgreSQL on Neon.tech.",
  ],
  links: [
    { label: "Live Demo", url: "https://meetra-frontend-sable.vercel.app/" },
    { label: "Backend Repo", url: "https://github.com/sohilbaigmirza/meetra-backend" },
    { label: "Frontend Repo", url: "https://github.com/sohilbaigmirza/meetra-frontend" },
  ],
};

export const extraProjects = [
  {
    title: "[Second Project Title]",
    period: "[Month Year]",
    stack: ["Python", "[Framework / Library]", "[Database or Tool]"],
    description:
      "[1–2 sentences describing what you built, what problem it solves, and the key technical implementation detail.]",
    github: "https://github.com/sohilbaigmirza/[repo-name]",
    demo: "",
  },
];

export const education = {
  institution: "Institute of Technology & Management (ITM), Gwalior",
  degree: "B.Tech in Computer Science & Engineering (AI & ML)",
  timeline: "Expected June 2028",
  coursework: "Data Structures & Algorithms, Database Management Systems (DBMS), Operating Systems, Deep Learning",
};

export const credentials = [
  "[Exact AWS Certification Title] — Amazon Web Services",
  "[Add verified hackathon, coding contest, or academic achievement]",
];