import { useEffect } from "react";
import { profile } from "../data";
import type { Page } from "./usePage";

const base = profile.href.replace(/\/$/, "");

const meta: Record<Page, { title: string; desc: string; path: string }> = {
  home: {
    title: `${profile.name} – Full Stack Developer | Web, E-commerce & VPS Deployment`,
    desc: "Full-stack developer in Addis Ababa building e-commerce platforms and web apps with React, Node.js and Django, and deploying them on VPS servers.",
    path: "/",
  },
  about: {
    title: `About ${profile.name} – Full Stack Developer`,
    desc: "BSc Computer Science graduate from Haramaya University. Freelance full-stack developer working with React, Node.js, Django and PostgreSQL.",
    path: "/about",
  },
  experience: {
    title: `Experience – ${profile.name}`,
    desc: "Freelance full-stack development and a software development internship at CDHIS building healthcare management software.",
    path: "/experience",
  },
  projects: {
    title: `Projects – ${profile.name}`,
    desc: "E-commerce stores, a research analytics platform and web apps built with React, Node.js, Django and MongoDB.",
    path: "/projects",
  },
  contact: {
    title: `Contact – ${profile.name}`,
    desc: "Get in touch for freelance web development, e-commerce sites and VPS deployment. Based in Addis Ababa, Ethiopia.",
    path: "/contact",
  },
};

function setMeta(selector: string, attr: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attr, value);
}

export function useSeo(page: Page) {
  useEffect(() => {
    const m = meta[page];
    const url = base + (m.path === "/" ? "/" : m.path);
    document.title = m.title;
    setMeta('meta[name="description"]', "content", m.desc);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:title"]', "content", m.title);
    setMeta('meta[property="og:description"]', "content", m.desc);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[name="twitter:title"]', "content", m.title);
    setMeta('meta[name="twitter:description"]', "content", m.desc);
  }, [page]);
}
