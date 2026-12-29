import { useEffect } from "react";
import { breadcrumbLd, pages, site } from "../seo-meta.mjs";
import type { Page } from "./usePage";

function setMeta(selector: string, attr: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attr, value);
}

function setBreadcrumb(page: Page) {
  const id = "breadcrumb-ld";
  const data = breadcrumbLd(page);
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!data) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("script");
    el.id = id;
    el.type = "application/ld+json";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

export function useSeo(page: Page) {
  useEffect(() => {
    const m = pages[page];
    const url = site + (m.path === "/" ? "/" : m.path);
    document.title = m.title;
    setMeta('meta[name="description"]', "content", m.desc);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:title"]', "content", m.title);
    setMeta('meta[property="og:description"]', "content", m.desc);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[name="twitter:title"]', "content", m.title);
    setMeta('meta[name="twitter:description"]', "content", m.desc);
    setBreadcrumb(page);
  }, [page]);
}
