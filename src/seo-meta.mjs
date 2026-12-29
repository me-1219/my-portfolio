// Single source for titles and descriptions. index.html (home), useSeo.ts, and
// scripts/route-meta.mjs all read this file. The build fails if the home tags drift.

export const site = "https://mebit-portfolio.vercel.app";

export const pages = {
  home: {
    title: "Mebit Melak | Full-Stack Developer in Addis Ababa",
    desc: "Full-stack developer in Addis Ababa, open to freelance and full-time roles. Builds e-commerce platforms, REST APIs and web apps with React, Node.js and Django.",
    path: "/",
  },
  about: {
    title: "About Mebit Melak | Full-Stack Developer, Addis Ababa",
    desc: "BSc Computer Science, Haramaya University. Freelance full-stack developer in Addis Ababa working with React, Node.js, Django and PostgreSQL.",
    path: "/about",
    crumb: "About",
  },
  experience: {
    title: "Experience | Mebit Melak, Full-Stack Developer",
    desc: "Freelance full-stack developer since 2025, and a 2024 software internship at CDHIS building a React and Django healthcare system.",
    path: "/experience",
    crumb: "Experience",
  },
  projects: {
    title: "Projects | Mebit Melak, Full-Stack Developer",
    desc: "E-commerce stores, a research analytics platform and web apps by Mebit Melak, built with React, Node.js, Django and MongoDB.",
    path: "/projects",
    crumb: "Projects",
  },
  contact: {
    title: "Contact Mebit Melak | Freelance Developer, Addis Ababa",
    desc: "Contact Mebit Melak for freelance web development, e-commerce sites and VPS deployment. Based in Addis Ababa. Usually replies within 24 hours.",
    path: "/contact",
    crumb: "Contact",
  },
};

export function breadcrumbLd(page) {
  const m = pages[page];
  if (!m?.crumb) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Mebit Melak",
        item: `${site}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: m.crumb,
        item: `${site}${m.path}`,
      },
    ],
  };
}
