export type SeoPageKey = "home" | "about" | "experience" | "projects" | "contact";

export interface SeoPage {
  title: string;
  desc: string;
  path: string;
  crumb?: string;
}

export interface BreadcrumbListItem {
  "@type": "ListItem";
  position: number;
  name: string;
  item: string;
}

export interface BreadcrumbList {
  "@context": "https://schema.org";
  "@type": "BreadcrumbList";
  itemListElement: BreadcrumbListItem[];
}

export const site: string;

export const pages: Record<SeoPageKey, SeoPage>;

export function breadcrumbLd(page: SeoPageKey): BreadcrumbList | null;
