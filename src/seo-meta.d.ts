export const site: string;

export const pages: {
  home: { title: string; desc: string; path: string };
  about: { title: string; desc: string; path: string; crumb: string };
  experience: { title: string; desc: string; path: string; crumb: string };
  projects: { title: string; desc: string; path: string; crumb: string };
  contact: { title: string; desc: string; path: string; crumb: string };
};

export function breadcrumbLd(
  page: "home" | "about" | "experience" | "projects" | "contact",
): {
  "@context": string;
  "@type": string;
  itemListElement: { "@type": string; position: number; name: string; item: string }[];
} | null;
