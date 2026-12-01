import { useEffect, useState } from "react";

export type Page = "home" | "about" | "experience" | "projects" | "contact";

const routes: Record<string, Page> = {
  "/about": "about",
  "/experience": "experience",
  "/projects": "projects",
  "/contact": "contact",
};

const read = (): Page => routes[window.location.pathname.replace(/\/+$/, "") || "/"] ?? "home";

export function usePage() {
  const [page, setPage] = useState<Page>(read);

  useEffect(() => {
    const onPop = () => setPage(read());

    // Handle clicks on internal links without a full page reload.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return; // external, mailto:, tel:
      if (url.pathname === window.location.pathname && url.hash) return; // in-page anchor
      e.preventDefault();
      window.history.pushState(null, "", url.pathname + url.search + url.hash);
      setPage(read());
    };

    window.addEventListener("popstate", onPop);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [page]);

  return page;
}
