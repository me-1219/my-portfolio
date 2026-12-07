import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const base = "https://mebit-portfolio.vercel.app";

const pages = {
  about: {
    title: "About Mebit Melak – Full Stack Developer",
    desc: "BSc Computer Science graduate from Haramaya University. Freelance full-stack developer working with React, Node.js, Django and PostgreSQL.",
    body: `<h1>About Mebit Melak – Full-Stack Developer</h1>
<p>Mebit Melak is a full-stack software developer in Addis Ababa, Ethiopia, with a BSc in Computer Science from Haramaya University. He builds web applications, e-commerce platforms and REST APIs with React, Node.js, Django, PostgreSQL and MongoDB.</p>
<p><a href="/">Home</a> · <a href="/projects">Projects</a> · <a href="/experience">Experience</a> · <a href="/contact">Contact</a></p>`,
  },
  experience: {
    title: "Experience – Mebit Melak",
    desc: "Freelance full-stack development and a software development internship at CDHIS building healthcare management software.",
    body: `<h1>Experience – Mebit Melak</h1>
<ul>
<li>Freelance &amp; Independent Full-Stack Developer, 2025 – present: e-commerce platforms and web apps for clients.</li>
<li>Software Development Intern, Center for Digital Health Implementation Science (CDHIS), Jun – Sep 2024: React and Django healthcare management system.</li>
</ul>
<p><a href="/">Home</a> · <a href="/projects">Projects</a> · <a href="/about">About</a> · <a href="/contact">Contact</a></p>`,
  },
  projects: {
    title: "Projects – Mebit Melak",
    desc: "E-commerce stores, a research analytics platform and web apps built with React, Node.js, Django and MongoDB.",
    body: `<h1>Projects – Mebit Melak</h1>
<ul>
<li><a href="https://msglcd.com">Misgie LCD Store</a> – e-commerce platform with catalog, cart, orders and inventory.</li>
<li><a href="https://mulie-shoes.vercel.app/">Mulie Shoes</a> – responsive shoe store built with React and TypeScript.</li>
<li><a href="https://task-management-seven-red.vercel.app/">Task Management System</a> – task and progress tracking app.</li>
<li>Ethiopian Research Analytics Platform – analytics on Ethiopian universities, researchers and publications.</li>
</ul>
<p><a href="/">Home</a> · <a href="/experience">Experience</a> · <a href="/about">About</a> · <a href="/contact">Contact</a></p>`,
  },
  contact: {
    title: "Contact – Mebit Melak",
    desc: "Get in touch for freelance web development, e-commerce sites and VPS deployment. Based in Addis Ababa, Ethiopia.",
    body: `<h1>Contact Mebit Melak</h1>
<p>Available for freelance web development, e-commerce sites and VPS deployment. Based in Addis Ababa, Ethiopia.</p>
<p><a href="mailto:melakmebit75@gmail.com">melakmebit75@gmail.com</a> · <a href="https://github.com/me-1219">GitHub</a> · <a href="https://www.linkedin.com/in/mebit-melak-gashaye-31b2b1379/">LinkedIn</a></p>
<p><a href="/">Home</a> · <a href="/projects">Projects</a> · <a href="/experience">Experience</a> · <a href="/about">About</a></p>`,
  },
};

const html = readFileSync("dist/index.html", "utf8");

// Function replacers avoid problems with "$" characters in the text.
const setAttr = (src, re, value) => src.replace(re, (_, a, b) => a + value + b);
const fallback = /<section id="seo-fallback">[\s\S]*?<\/section>/;

if (!fallback.test(html)) {
  console.error('Could not find <section id="seo-fallback"> in dist/index.html');
  process.exit(1);
}

for (const [slug, m] of Object.entries(pages)) {
  const url = `${base}/${slug}`;
  let out = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${m.title}</title>`);
  out = setAttr(out, /(<meta name="description" content=")[^"]*(")/, m.desc);
  out = setAttr(out, /(<link rel="canonical" href=")[^"]*(")/, url);
  out = setAttr(out, /(<meta property="og:url" content=")[^"]*(")/, url);
  out = setAttr(out, /(<meta property="og:title" content=")[^"]*(")/, m.title);
  out = setAttr(out, /(<meta property="og:description" content=")[^"]*(")/, m.desc);
  out = setAttr(out, /(<meta name="twitter:title" content=")[^"]*(")/, m.title);
  out = setAttr(out, /(<meta name="twitter:description" content=")[^"]*(")/, m.desc);
  out = out.replace(fallback, () => `<section id="seo-fallback">\n${m.body}\n</section>`);

  mkdirSync(`dist/${slug}`, { recursive: true });
  writeFileSync(`dist/${slug}/index.html`, out);
  console.log("wrote", `dist/${slug}/index.html`);
}
