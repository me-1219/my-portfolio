import { useEffect, useState } from "react";

export type Page = "home" | "about" | "experience" | "projects" | "contact";

const routes: Record<string, Page> = {
  "#/about": "about",
  "#/experience": "experience",
  "#/projects": "projects",
  "#/contact": "contact",
};

const read = (): Page => routes[window.location.hash] ?? "home";

export function usePage() {
  const [page, setPage] = useState<Page>(read);

  useEffect(() => {
    const onChange = () => setPage(read());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  // After switching pages: go to the top, or to a section on the home page.
  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (page !== "home" || !id || id.startsWith("/")) {
      window.scrollTo({ top: 0 });
      return;
    }
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, [page]);

  return page;
}
