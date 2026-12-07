
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
} from "node:fs";

const base = "https://mebit-portfolio.vercel.app";

const pages = {
  about: {
    title: "About Mebit Melak | Full-Stack Developer",
    desc: "Learn about Mebit Melak, a Full-Stack Developer building web applications and practical digital solutions.",
  },

  experience: {
    title: "Experience | Mebit Melak",
    desc: "Explore Mebit Melak's freelance development, healthcare software internship, and independent project experience.",
  },

  projects: {
    title: "Projects | Mebit Melak",
    desc: "Explore web applications, e-commerce platforms, and research analytics projects built by Mebit Melak.",
  },

  contact: {
    title: "Contact Mebit Melak | Full-Stack Developer",
    desc: "Contact Mebit Melak for freelance web development, e-commerce platforms, backend development, and VPS deployment.",
  },
};

const html = readFileSync("dist/index.html", "utf8");

const replaceMeta = (src, regex, value) => {
  if (!regex.test(src)) {
    throw new Error(`SEO tag not found: ${regex}`);
  }

  return src.replace(regex, (_, before, after) =>
    before + value + after
  );
};

for (const [slug, meta] of Object.entries(pages)) {
  const url = `${base}/${slug}`;

  if (meta.desc.length > 155) {
    throw new Error(
      `${slug} description exceeds 155 characters`
    );
  }

  let out = html.replace(
    /<title>[\s\S]*?<\/title>/,
    () => `<title>${meta.title}</title>`
  );

  out = replaceMeta(
    out,
    /(<meta name="description" content=")[^"]*(")/,
    meta.desc
  );

  out = replaceMeta(
    out,
    /(<link rel="canonical" href=")[^"]*(")/,
    url
  );

  out = replaceMeta(
    out,
    /(<meta property="og:url" content=")[^"]*(")/,
    url
  );

  out = replaceMeta(
    out,
    /(<meta property="og:title" content=")[^"]*(")/,
    meta.title
  );

  out = replaceMeta(
    out,
    /(<meta property="og:description" content=")[^"]*(")/,
    meta.desc
  );

  out = replaceMeta(
    out,
    /(<meta name="twitter:title" content=")[^"]*(")/,
    meta.title
  );

  out = replaceMeta(
    out,
    /(<meta name="twitter:description" content=")[^"]*(")/,
    meta.desc
  );

  mkdirSync(`dist/${slug}`, { recursive: true });

  writeFileSync(
    `dist/${slug}/index.html`,
    out
  );

  console.log(
    `Generated /${slug} (${meta.desc.length} characters)`
  );
}
