// Edit this file to make the portfolio yours.

/* ---------- types ---------- */
export type ProjectImage = { src: string; alt: string };

export type Project = {
  title: string;
  year: string;
  role: string;
  description: string;
  tags: string[];
  live?: string;
  code?: string;
  featured?: boolean;
  highlights?: string[];
  images?: ProjectImage[];
};

export type Experience = {
  org: string;
  role: string;
  period: string;
  place?: string;
  current?: boolean;
  text: string;
  points: string[];
  tags: string[];
};

/* ---------- profile ---------- */
export const profile = {
  name: "Mebit Melak",
  initials: "MM",
  photo: "/mebit.jpg", // file must be in /public. Set to "" to show initials instead.
  role: "Full Stack Developer · Web & Mobile Apps",
  bio: "I develop modern web and mobile applications, build reliable backend systems, and deploy them to production.",
  location: "Addis Ababa, Ethiopia",
  site: "my-portfolio",
  href: "https://mebit-portfolio.vercel.app",
  email: "melakmebit75@gmail.com",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/me-1219" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mebit-melak-gashaye-31b2b1379/" },
];

export type Channel = { k: string; v: string; href?: string; copy?: boolean };

export const contactPage: {
  available: boolean;
  status: string;
  reply: string;
  channels: Channel[];
} = {
  available: true,
  status: "Available for freelance work and full-time roles.",
  reply: "I usually reply within 24 hours.",
  channels: [
    { k: "Email", v: profile.email, href: `mailto:${profile.email}`, copy: true },
    { k: "LinkedIn", v: "mebit-melak", href: "https://www.linkedin.com/in/mebit-melak-gashaye-31b2b1379/" },
    { k: "GitHub", v: "me-1219", href: "https://github.com/me-1219/" },
    {k: "phone", v: "+251 97 392 1904", href: "tel:+251973921904", copy: true},
    { k: "Location", v: "Addis Ababa, Ethiopia" },
  ],
};

/* ---------- about page ---------- */
export const about = {
  line: "Full-Stack Software Developer · Addis Ababa, Ethiopia",
  path: [
    "BSc in Computer Science · Haramaya University (2022 – 2025)",
    "Software Development Intern · CDHIS (Jun 2024 – Sep 2024)",
    "Freelance & Independent Software Developer · 2025 – Present",
  ],
  reactions: [
    { emoji: "❤️", label: "Love", count: 4 },
    { emoji: "🔥", label: "Fire", count: 4 },
    { emoji: "✨", label: "Sparkles", count: 2 },
    { emoji: "😊", label: "Smile", count: 2 },
    { emoji: "😮", label: "Wow", count: 2 },
    { emoji: "👏", label: "Clap", count: 2 },
  ],
};

/* ---------- experience page ---------- */
export const experience: Experience[] = [
  {
    org: "Freelance & Independent Projects",
    role: "Full-Stack Software Developer",
    period: "2025 – Present",
    place: "Addis Ababa, Ethiopia",
    current: true,
    text: "Developing real-world e-commerce platforms and web applications for clients and independent projects, while contributing to volunteer-based technology work.",
    points: [
      "Developed e-commerce platforms and responsive web applications.",
      "Built REST APIs, database integrations, and full-stack features.",
      "Worked on client projects, independent products, and volunteer technology initiatives.",
      "Deployed and maintained web applications using VPS servers and cloud infrastructure.",
    ],
    tags: ["React", "JavaScript", "Python", "Django", "Node.js", "Express.js", "MongoDB", "PostgreSQL"],
  },
  {
    org: "Center for Digital Health Implementation Science (CDHIS)",
    role: "Software Development Intern",
    period: "Jun 2024 – Sep 2024",
    place: "Ethiopia",
    text: "Participated in developing web-based healthcare management solutions using Django and React.",
    points: [
      "Developed frontend components using React.",
      "Worked on backend functionality and REST API integration using Django.",
      "Contributed to database operations and application development.",
      "Collaborated with the development team during the internship.",
    ],
    tags: ["Python", "Django", "React", "REST API", "PostgreSQL"],
  },
];

/* ---------- home page ---------- */
export const services = [
  { title: "Web Development", text: "Modern, responsive websites and web applications tailored to business needs."},
  { title: "Backend & API Development", text: "Secure REST APIs, backend systems, and database integration."},
  { title: "Mobile App Development", text: "User-friendly mobile applications for Android and iOS."},
  { title: "Server & Deployment", text: "Linux server setup, cPanel hosting, deployment, and maintenance."},
];

export const tools = ["React", "TypeScript", "Tailwind","React Native", "Node.js","Express.js", "Django", "Python", "PostgreSQL", "MongoDB"];

/* ---------- projects (home preview + projects page) ---------- */
export const projects: Project[] = [
  {
    title: "Misgie LCD Store",
    year: "2026",
    role: "Full stack",
    featured: true,
    description:
      "An e-commerce platform for phone LCD suppliers and customers, featuring product catalogs, shopping carts, orders, and inventory management.",
    highlights: [
      "Product catalog and shopping cart",
      "Order and inventory management",
      "Built for LCD suppliers and their customers",
    ],
    tags: ["Node.js", "Express.js", "MongoDB", "E-commerce"],
    live: "https://msglcd.com",
    images: [
      { src: "/projects/misgie-lcd-store/1.webp", alt: "Misgie LCD Store home page" },
      { src: "/projects/misgie-lcd-store/2.webp", alt: "Misgie LCD Store product catalog" },
      { src: "/projects/misgie-lcd-store/3.webp", alt: "Misgie LCD Store shopping cart" },
    ],
  },
  {
    title: "Ethiopian Research Analytics Platform",
    year: "2026",
    role: "Full stack",
    featured: true,
    description:
      "A research analytics platform providing insights into Ethiopian universities, researchers, academic publications, and institutional research performance.",
    highlights: [
      "Insights on universities, researchers and publications",
      "Institutional research performance",
      "Built with Django REST, React and PostgreSQL, using OpenAlex data",
    ],
    tags: ["Python", "Django REST", "React", "PostgreSQL", "OpenAlex"],
    live: "http://81.208.170.152",
    images: [
      { src: "/projects/research-platform/1.webp", alt: "Ethiopian Research Analytics Platform dashboard" },
    ],
  },
  {
    title: "Mulie Shoes",
    year: "2025",
    role: "Frontend",
    description:
      "A responsive shoe e-commerce website designed to showcase footwear products and provide a smooth shopping experience.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    live: "https://mulie-shoes.vercel.app/",
    images: [
      { src: "/projects/mulie-shoes/1.webp", alt: "Mulie Shoes home page" },
      { src: "/projects/mulie-shoes/2.webp", alt: "Mulie Shoes product list" },
    ],
  },
  {
    title: "Task Management System",
    year: "2025",
    role: "Frontend",
    description:
      "A web application for organizing tasks, managing activities, and tracking work progress.",
    tags: ["React", "JavaScript", "Tailwind CSS"],
    live: "https://task-management-seven-red.vercel.app/",
    images: [
      { src: "/projects/task-manager/1.webp", alt: "Task Management System board" },
    ],
  },
];

export const cv = {
  file: "/cv.pdf",
  alias: "",
  tagline: "Open to freelance and full-time roles · Addis Ababa",
  summary:
    " Full-Stack Software Developer building modern web applications and digital solutions. Experienced in frontend and backend development, API integration, database management, and deploying applications to production. My experience includes client projects, a healthcare software internship, and independently developed products.",
  contact: [
    { k: "Email", v: "melakmebit75@gmail.com", href: "mailto:melakmebit75@gmail.com" },
    { k: "Phone", v: "+251 97 392 1904", href: "tel:+251973921904" },
    { k: "Web", v: "mebit-portfolio.vercel.app", href: "https://mebit-portfolio.vercel.app/" },
    { k: "GitHub", v: "github.com/me-1219", href: "https://github.com/me-1219/" },
    { k: "LinkedIn", v: "linkedin.com/in/mebit-melak", href: "https://www.linkedin.com/in/mebit-melak-gashaye-31b2b1379/" },
    { k: "Based in", v: "Addis Ababa, Ethiopia" },
    // { k: "Phone", v: "+251 9XX XXX XXX", href: "tel:+2519XXXXXXXX" }, // add if you want it on the CV
  ],
  experience: [
    {
      org: "Freelance / Independent Projects",
      role: "Full-Stack Software Developer",
      period: "2025 – Present",
      text: "Develop and deploy web applications and e-commerce platforms for clients and independent projects. Work across frontend development, backend APIs and database integration. Also contribute to community technology projects."
    },
    {
      org: "CDHIS",
      role: "Software Development Intern",
      period: "Jun – Sep 2024",
      text: "Built React frontend components and Django REST API features for a healthcare management system, working with PostgreSQL in a team.",
    },
  ],
  projects: [
    {
      title: "Publication Analytics Platform",
      year: "2025 –",
      text: "Platform for exploring Ethiopian universities, researchers, publications and research performance, using OpenAlex data.",
      tags: ["Django", "React", "PostgreSQL", "Docker"],
    },
    {
      title: "Misgie LCD Store",
      year: "2026",
      text: "E-commerce platform for phone LCD suppliers and customers: catalog, cart, orders and inventory management.",
      tags: ["Node.js", "Express", "MongoDB", "TypeScript"],
    },
    {
      title: "Mulie Shoes",
      year: "2025",
      text: "Responsive shoe store with product browsing and a smooth shopping experience.",
      tags: ["React", "TypeScript", "Tailwind"],
    },
    {
      title: "Task Management System",
      year: "2025",
      text: "Web app for organizing tasks and tracking work progress.",
      tags: ["React", "JavaScript", "Tailwind"],
    },
  ],
  services: ["Web applications", "Backend & API Development", "Mobile App Development", "Server & Deployment"],
  skills: ["React", "TypeScript", "JavaScript", "Python", "Django", "Node.js", "Express", "MongoDB", "PostgreSQL", "Docker", "Git", "Linux", "REST APIs"],
  education: ["BSc, Computer Science · Haramaya University", "2022 – 2025"],
  languages: [
    { k: "English", v: "Working Proficiency" },
    { k: "Amharic", v: "Native" },
  ],
  elsewhere: [
    { k: "Store", v: "msglcd.com", href: "https://msglcd.com" },
    { k: "Shoes", v: "mulie-shoes.vercel.app", href: "https://mulie-shoes.vercel.app/" },
    { k: "Tasks", v: "task-management-seven-red.vercel.app", href: "https://task-management-seven-red.vercel.app/" },
  ],
};


export const github = { user: "me-1219" };

export type RepoCard = {
  name: string;
  url: string;
  description: string;
  language?: string;
};

export const githubRepos: RepoCard[] = [
  {
    name: "Phone-lcd-store",
    url: "https://github.com/me-1219/Phone-lcd-store",
    description: "Full-stack phone LCD and accessories e-commerce platform with a React frontend and Express.js, MongoDB backend, featuring product management, categories, cart, wishlist, orders, reviews, authentication, and admin dashboard.",
    language: "JavaScript",
  },
  {
    name: "shoe-ecommerce-platform",
    url: "https://github.com/me-1219/shoe-ecommerce-platform",
    description: "Responsive shoe-shopping web app with customer and admin panels, product browsing, cart, checkout and order management.",
    language: "TypeScript",
  },
  {
    name: "hotel-management-system",
    url: "https://github.com/me-1219/hotel-management-system",
    description: "Hotel management system for rooms, bookings, guests and billing.",
    language: "JavaScript",
  },
  {
    name: "healthaid-MobileApp-ui",
    url: "https://github.com/me-1219/healthaid-MobileApp-ui",
    description: "React Native UI for a pregnancy and maternal health companion app, built with Expo and mock data.",
    language: "TypeScript",
  },
  {
    name: "mern-auth-system",
    url: "https://github.com/me-1219/mern-auth-system",
    description: "MERN authentication app with email verification, Google sign-in, protected routes and password recovery.",
    language: "JavaScript",
  },
  {
    name: "my-portfolio",
    url: "https://github.com/me-1219/my-portfolio",
    description: "This portfolio website, built with React, TypeScript and Vite.",
    language: "TypeScript",
  },
];

export const links = [
  { label: "GitHub", href: "https://github.com/me-1219" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mebit-melak-gashaye-31b2b1379/" },
  { label: "Portfolio", href: "https://mebit-portfolio.vercel.app" },
  { label: "Email", href: `mailto:${profile.email}` },
];


export const hero: {
  photo: string;
  photoHover: string;
  photoStyle: "cutout";
  tagline: string;
  bio: string[];
  links: { label: string; href: string; icon: string }[];
} = {
  photo:"/me-1.webp",
  photoHover: "/me-2.webp",             // later: "/me-2.webp"
  photoStyle: "cutout",         // later: "cutout" for transparent photos
  tagline: "Full-Stack Developer | Web & Mobile Apps",
  bio: [
    "Hello! I'm Mebit, a Full-Stack Software Developer building modern web applications and digital solutions. Experienced in frontend and backend development, API integration, database management, and deploying applications to production.",
  ],
  links: [
    { label: "GitHub", href: "https://github.com/me-1219", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mebit-melak-gashaye-31b2b1379/", icon: "linkedin" },
    { label: "Email", href: "mailto:melakmebit75@gmail.com", icon: "mail" },
    { label: "Telegram", href: "https://t.me/mebtu_19", icon: "telegram" },
     { label: "Phone", href: "tel:+251973921904", icon: "phone" },
     {label: "WhatsApp", href: "https://wa.me/251973921904", icon: "whatsapp"},
    // { label: "Location", href: "https://goo.gl/maps/1x7v6g9Z5yQ2", icon: "location" },
   // { label: "Instagram", href: "https://instagram.com/your_name", icon: "instagram" },
    // { label: "YouTube", href: "https://youtube.com/@your_channel", icon: "youtube" },
  ],
};
