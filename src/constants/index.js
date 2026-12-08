import { three } from "maath";
import {
  mobile,
  backend,
  creator,
  web,

  javascript,
  html,
  css,
  reactjs,
  tailwind,
  figma,

  django,
  sqlite,
  python,

  solaros,
  cypher,
  skillnest,
  codeconnect,
  echoplay,
  forreal,
  blogzaan,
  bakeryweb,
  todoweb,
  aerocasta,
  shophub,
  bankingSystem,

  naxasware,

  ccfj,
  techzone,
  ubit,

  java,
  cProg,
  firebase,
  msoffice,
  facebook,
  github,
  instagram,
  linkedin,
  expressjs,
  dsa,
  mongodb,
  nodejs,
  nextjs,
  threejs,
  git,
  reactrouter,
  postgresql,
  supabase,
  typescript,
  aws,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "skills",
    title: "Skills",
  },
  {
    id: "experience",
    title: "Experience",
  },
  {
    id: "work",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Frontend Developer",
    icon: web,
  },
  {
    title: "MERN Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Full Stack Developer",
    icon: creator,
  },
];

const skills = [
  {
    skill: "Building modern, scalable, and responsive web applications using React and Next.js with component-driven architecture.",
    name: "React & Next.js",
    proficiency: "Advanced",
    percent: 85,
    image: reactjs,
  },
  {
    skill: "Developing RESTful APIs, server-side logic, authentication systems, database integrations, and scalable backend services.",
    name: "Node.js & Express",
    proficiency: "Intermediate",
    percent: 75,
    image: nodejs,
  },
  {
    skill: "Designing and managing databases, handling queries, and structuring data with MongoDB and SQLite.",
    name: "MongoDB & SQLite",
    proficiency: "Intermediate",
    percent: 70,
    image: mongodb,
  },
  {
    skill: "Creating robust web applications, streamlining processes through automation, and building maintainable backend solutions.",
    name: "Python & Django",
    proficiency: "Intermediate",
    percent: 65,
    image: python,
  },
  {
    skill: "Crafting scalable user interfaces, smooth interactions, and mobile-friendly designs using JavaScript and Tailwind CSS.",
    name: "JavaScript & Tailwind",
    proficiency: "Advanced",
    percent: 85,
    image: javascript,
  },
  {
    skill: "Implementing secure authentication, cloud databases, and data management with Auth and Firestore.",
    name: "Firebase",
    proficiency: "Intermediate",
    percent: 60,
    image: firebase,
  },
  {
    skill: "Building well-structured, accessible, and responsive websites using semantic HTML and CSS while ensuring clean layouts.",
    name: "HTML & CSS",
    proficiency: "Expert",
    percent: 90,
    image: html,
  },
  {
    skill: "Solving algorithmic problems using efficient data structures, and strengthening problem-solving skills through C++ and DSA concepts.",
    name: "C++ (DSA)",
    proficiency: "Intermediate",
    percent: 75,
    image: cProg,
  },
  {
    skill: "Applying object-oriented programming principles and developing robust console-applications with Java.",
    name: "Java (OOP)",
    proficiency: "Intermediate",
    percent: 75,
    image: java,
  },
  {
    skill: "Managing documents, spreadsheets, reports, and presentations efficiently using Microsoft Office tools.",
    name: "MS Office",
    proficiency: "Advanced",
    percent: 90,
    image: msoffice,
  },


];

const techStack = {
  frontend: [
    { name: "Tailwind CSS", icon: tailwind },
    { name: "React", icon: reactjs },
    { name: "Next.js", icon: nextjs },
    { name: "TypeScript", icon: typescript },
  ],

  backend: [
    { name: "Express.js", icon: expressjs },
    { name: "Node.js", icon: nodejs },
    { name: "Django", icon: django },
    { name: "SQlite", icon: sqlite },
  ],

  databases: [
    { name: "PostgreSQL", icon: postgresql },
    { name: "Firebase", icon: firebase },
    { name: "MongoDB", icon: mongodb },
    { name: "Supabase", icon: supabase },
  ],

  languages: [
    { name: "JavaScript", icon: javascript },
    { name: "Python", icon: python },
    { name: "C++", icon: cProg },
    { name: "Java", icon: java },
  ],

  tools: [
    { name: "HTML", icon: html },
    { name: "CSS", icon: css },
    { name: "React Router", icon: reactrouter },
    { name: "Git", icon: git },
    { name: "AWS", icon: aws },
  ],
};

const learningTechs = [
  { name: "DSA", icon: dsa },
  { name: "Next.js", icon: nextjs },
  { name: "Three.js", icon: threejs },
  { name: "GitHub Actions", icon: git },
  { name: "Figma Advanced", icon: figma },
];

const experiences = [
  {
    role: "Frontend Developer",
    company: "Naxasware",
    type: "Part-time",
    period: "May 2026 – Aug 2026",
    location: "Hybrid",
    accentClass: "text-[#a855f7]",
    accentHex: "#a855f7",
    glowHex: "rgba(168,85,247,0.30)",
    borderHex: "rgba(168,85,247,0.45)",
    pillBg: "rgba(168,85,247,0.15)",
    logo: naxasware,
    description:
      "Developed and delivered frontend solutions for end-to-end digital projects, transforming requirements and designs into production-ready user interfaces. ",
    highlights: [
      "Built scalable, maintainable, and responsive web applications using React.js and Next.js, with a strong focus on performance optimization and user experience.",
      "Collaborated with stakeholders to estimate project scope and participated in design discussions and code reviews.",
      "Utilized Git for version control, enabling efficient collaboration and streamlined development workflows."

    ],
    skills: ["Next.js", "React", "Typescript", "Javascript", "ShadCN", "Figma", "Tailwind CSS", "Product Design"],
  },
];

export const experienceCredentials = {
  naxasware: [
    {
      id: "experience-letter",
      title: "Experience Letter",
      pdf: "https://drive.google.com/file/d/18pt_xGQyKM_BcghObtqedUxrCWUoGZVb/preview",
      previewImage: null,
    },
    {
      id: "letter-of-recommendation",
      title: "Letter of Recommendation",
      pdf: "https://drive.google.com/file/d/1pqtjWAHmB8MVJ6choi5veJAqE93N_8nh/preview",
      previewImage: null,
    },
  ],
};

export const productContributions = {
  naxasware: [
    {
      id: "times-website",
      name: "Times Website",
      thumbnail: "https://res.cloudinary.com/dttmiez4n/image/upload/v1795862012/Screenshot_2026-11-27_223055_yjvnsf.png",
      screenshots: [
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795862012/Screenshot_2026-11-27_223055_yjvnsf.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795862011/Screenshot_2026-11-27_223130_uactdx.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795862011/Screenshot_2026-11-27_223226_hbxqsb.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795862012/Screenshot_2026-11-27_223249_xn3y1m.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795862011/Screenshot_2026-11-27_223309_dukski.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795862010/Screenshot_2026-11-27_223341_xw3qkr.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795862011/Screenshot_2026-11-27_223424_slnhbj.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795862010/Screenshot_2026-11-27_223404_phyjfy.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795862010/Screenshot_2026-11-27_223446_udjyru.png"
      ],
      video: null,
    },
    {
      id: "brand-os",
      name: "Brand-OS",
      thumbnail: "https://res.cloudinary.com/dttmiez4n/image/upload/v1795863306/Screenshot_2026-11-27_221527_e5b3wc.png",
      screenshots: [
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795863306/Screenshot_2026-11-27_221527_e5b3wc.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795863305/Screenshot_2026-11-27_221659_lxn1gq.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795863300/Screenshot_2026-11-27_221726_n1z8cv.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795863296/Screenshot_2026-11-27_221835_bb3qzo.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795863293/Screenshot_2026-11-27_221910_r6jqf8.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795863289/Screenshot_2026-11-27_221956_fffuhv.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795863288/Screenshot_2026-11-27_222044_gvxwin.png"
      ],
      video: null,
    },
    {
      id: "journey-os",
      name: "Journey-OS",
      thumbnail: "https://res.cloudinary.com/dttmiez4n/image/upload/v1795862610/Screenshot_2026-11-27_220535_d3mizx.png",
      screenshots: [
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795862610/Screenshot_2026-11-27_220535_d3mizx.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795862594/Screenshot_2026-11-27_221102_gmlaci.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795862598/Screenshot_2026-11-27_220859_tcto02.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795863154/Screenshot_2026-11-28_155142_clxx2t.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795862594/Screenshot_2026-11-27_221004_dt0byo.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795862594/Screenshot_2026-11-27_221214_odaoxh.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795862593/Screenshot_2026-11-27_221245_mo9hfp.png",
        "https://res.cloudinary.com/dttmiez4n/image/upload/v1795862836/Screenshot_2026-11-27_221324_qbc9ke.png"
      ],
      video: null,
    },
  ],
};

const projects = [
  {
    name: "Solar_OS_ERP",
    description:
      "A solar business management system that centralizes customer records, leads, site inspections, inventory, quotations, and installation schedules, streamlining operations from inquiry to installation.",
    tags: [
      {
        name: "next.js",
        color: "blue-text-gradient",
      },
      {
        name: "prisma",
        color: "green-text-gradient",
      },
      {
        name: "supabase",
        color: "pink-text-gradient",
      },
      {
        name: "postgresql",
        color: "blue-text-gradient",
      },
      {
        name: "REST API",
        color: "pink-text-gradient",
      },
      {
        name: "typescript",
        color: "blue-text-gradient",
      },
    ],
    image: solaros,
    live_link: "https://solar-installation-os-erp.vercel.app/dashboard",
    source_code_link: "https://github.com/AzaanK-dev/Solar-Installation-OS-ERP",
  },

  {
    name: "CodeConnect'26",
    description:
      "CodeConnect'26 is a full-stack hackathon platform for UBIT, University of Karachi, enabling online team registration, project submissions, and competition management through a modern, responsive interface.",
    tags: [
      {
        name: "next.js",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
      {
        name: "figma",
        color: "blue-text-gradient",
      },
      {
        name: "full-stack",
        color: "green-text-gradient",
      },
    ],
    image: codeconnect,
    live_link: "https://vibecoding-cc26.vercel.app/",
    source_code_link: "https://github.com/AzaanK-dev/VibeCoding-CC26",
  },

  {
    name: "Cypher",
    description:
      "Cypher is an anonymous messaging platform that lets users create profiles and generate unique shareable links, enabling anyone to send private, anonymous messages without revealing their identity.",
    tags: [
      {
        name: "next.js",
        color: "pink-text-gradient",
      },
      {
        name: "mongodb",
        color: "blue-text-gradient",
      },
      {
        name: "resend",
        color: "pink-text-gradient",
      },
      {
        name: "shadcn",
        color: "green-text-gradient",
      },
      {
        name: "REST API",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
    ],
    image: cypher,
    live_link: "https://cypher-anonymous.vercel.app/",
    source_code_link: "https://github.com/AzaanK-dev/Cypher",
  },

  {
    name: "SkillNest",
    description:
      "SkillNest is a GitHub-powered developer profile builder that analyzes coding activity, repositories, and contribution history to automatically generate structured, ATS-friendly resumes for recruitment purposes.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "github API",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
      {
        name: "firebase",
        color: "blue-text-gradient",
      },
      {
        name: "ATS resume",
        color: "green-text-gradient",
      },
    ],
    image: skillnest,
    live_link: "https://skillnest-web.netlify.app/",
    source_code_link: "https://github.com/AzaanK-dev/SkillNest-Project",
  },

  {
    name: "Shophub",
    description:
      "Shophub is a modern React e-commerce web app demonstrating real-world frontend architecture, global state management, Firebase authentication, and a complete shopping flow with smooth UI animations.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "firebase",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
      {
        name: "context API",
        color: "blue-text-gradient",
      },
      {
        name: "axios",
        color: "green-text-gradient",
      },
    ],
    image: shophub,
    live_link: "https://akshophub.netlify.app/",
    source_code_link: "https://github.com/AzaanK-dev/Shophub-Ecommerce-Website-with-React-and-Firebase.git",
  },

  {
    name: "Echoplay - Backend",
    type: "console",
    description:
      "Echoplay is a YouTube-like backend system, featuring RESTful APIs for video uploads, authentication, likes, comments, tweets and user interactions with a scalable and modular backend architecture.",
    tags: [
      {
        name: "express",
        color: "blue-text-gradient",
      },
      {
        name: "node",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
      {
        name: "mongoose",
        color: "blue-text-gradient",
      },
      {
        name: "REST APIs",
        color: "green-text-gradient",
      },
    ],
    image: echoplay,
    live_link: "",
    source_code_link: "https://github.com/AzaanK-dev/Backend-Project",
  },

  {
    name: "ForReal",
    description:
      "ForReal is a prototype of an AI-powered scam detection platform designed to analyze suspicious messages, screenshots, and URLs using AI integration, OCR, and URL verification to identify potential online scams.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "AI integration",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
      {
        name: "API integration",
        color: "blue-text-gradient",
      },
      {
        name: "prompt engineering",
        color: "green-text-gradient",
      },
    ],
    image: forreal,
    live_link: "https://forreal-web.netlify.app",
    source_code_link: "https://github.com/AzaanK-dev/ForReal",
  },

  {
    name: "Aerocasta",
    description:
      "A cutting-edge, responsive weather dashboard providing real-time updates and 7-day forecasts with a sleek glassmorphic design, detailed atmospheric data, global city search, and geolocation support.",
    tags: [
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "green-text-gradient",
      },
      {
        name: "openmetio",
        color: "pink-text-gradient",
      },
      {
        name: "HTML",
        color: "blue-text-gradient",
      },
      {
        name: "geolocation API",
        color: "green-text-gradient",
      },
    ],
    image: aerocasta,
    live_link: "https://aerocasta.netlify.app/",
    source_code_link: "https://github.com/AzaanK-dev/Aerocasta-Weather-Dashboard-with-TailwindCSS-and-JS",
  },

  {
    name: "Blogzaan",
    description:
      "A dynamic blog web application built with React, Firebase, Tailwind CSS, and AOS animations, allowing users to create, read, edit, and delete blog posts with a modern and responsive interface.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "firebase",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
      {
        name: "CRUD operations",
        color: "blue-text-gradient",
      },
      {
        name: "AOS animations",
        color: "green-text-gradient",
      },
    ],
    image: blogzaan,
    live_link: "https://blogzaan.netlify.app/",
    source_code_link: "https://github.com/AzaanK-dev/Blogs-Website-with-React-and-Firebase.git",
  },

  {
    name: "BakersnBlessed - UI",
    description:
      "A simple and elegant Bakery website user interface built using HTML and CSS.It features a modern layout with a homepage banner, product showcase, and a clean, responsive design to highlight bakery items attractively.",
    tags: [
      {
        name: "html",
        color: "blue-text-gradient",
      },
      {
        name: "css",
        color: "green-text-gradient",
      },
      {
        name: "responsive design",
        color: "pink-text-gradient",
      },
      {
        name: "UI design",
        color: "blue-text-gradient",
      },
      {
        name: "frontend",
        color: "green-text-gradient",
      },
    ],
    image: bakeryweb,
    live_link: "https://bakersnblessed.netlify.app/",
    source_code_link: "https://github.com/AzaanK-dev/Bakery-Website-UI-with-html-css.git",
  },

  {
    name: "Modern todo-list",
    description:
      "A stylish and responsive To-Do List web app built using HTML, CSS, and JavaScript, featuring a clean UI, smooth interactions, and efficient task management for better productivity.",
    tags: [
      {
        name: "html",
        color: "blue-text-gradient",
      },
      {
        name: "css",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
      {
        name: "DOM manipulation",
        color: "blue-text-gradient",
      },
      {
        name: "local storage",
        color: "green-text-gradient",
      },
    ],
    image: todoweb,
    live_link: "https://moderntodolistweb.netlify.app/",
    source_code_link: "https://github.com/AzaanK-dev/Modern-Todo-list.git",
  },

  {
    name: "Java Banking Console",
    type: "console",
    description:
      "A Console-based OOP banking system in Java, simulating real-world operations with savings and current accounts, loans, admin and user menus, transaction tracking, and file-based data persistence.",
    tags: [
      {
        name: "java",
        color: "blue-text-gradient",
      },
      {
        name: "OOP",
        color: "green-text-gradient",
      },
      {
        name: "file handling",
        color: "pink-text-gradient",
      },
      {
        name: "exception handling",
        color: "blue-text-gradient",
      },
      {
        name: "data persistence",
        color: "green-text-gradient",
      },
    ],
    image: bankingSystem,
    live_link: "",
    source_code_link: "https://github.com/AzaanK-dev/OOP-Bank-Management-System",
  },

];

const qualifications = [
  {
    title: "UBIT, University of Karachi",
    company_name: "Gulshan-e-Iqbal, Karachi",
    icon: ubit,
    iconBg: "#383E56",
    date: "January 2025 - Present",
    points: [
      "Pursuing a Bachelor's degree in Software Engineering from University of Karachi.",
      "Developing a solid understanding of both theoretical and practical aspects of software engineering.",
      "Actively enhancing technical and teamwork skills through academic projects, assignments, and collaborative learning.",
    ],
  },
  {
    title: "Techzone Learning Institute",
    company_name: "Sharah-e-Faisal, Karachi",
    icon: techzone,
    iconBg: "#E6DEDD",
    date: "October 2024 - May 2025",
    points: [
      "Completed a Frontend Development course from TechZone Learning, focusing on modern web technologies and real-world project building.",
      "Built interactive and responsive web pages using HTML, CSS, JavaScript, React, and Tailwind CSS.",
      "Strengthened understanding of responsiveness, reusable components, and clean layout structures",
    ],
  },
  {
    title: "Cadet College Fateh Jang",
    company_name: "Fateh Jang, Rawalpindi",
    icon: ccfj,
    iconBg: "#383E56",
    date: "August 2022 - July 2024",
    points: [
      "Completed Pre-Engineering from Cadet College Fateh Jang, a reputed residential institution known for academic excellence and discipline.",
      "Secured 86% marks in HSSC (FSc Pre-Engineering), with a strong performance in Mathematics.",
      "Gained valuable experience in leadership, discipline, and teamwork through cadet-based educational and extracurricular activities."
    ],
  },
];

const socialLinks = [
  {
    name: "github",
    icon: github,
    url: "https://github.com/AzaanK-dev",
    bg: "bg-[#3D3D3D]",
  },
  {
    name: "linkedin",
    icon: linkedin,
    url: "https://www.linkedin.com/in/azaan-mehtab-khan-556a86369?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    bg: "bg-white",
  },
  {
    name: "facebook",
    icon: facebook,
    url: "https://www.facebook.com/share/1ALvtCkrrB/",
    bg: "bg-white",
  },
  {
    name: "instagram",
    icon: instagram,
    url: "https://www.instagram.com/azaan.k_17?igsh=MTVuYWpqM2xmZjNzbA==",
    bg: "bg-white",
  },
];


export { services, techStack, learningTechs, qualifications, skills, experiences, projects, socialLinks };
