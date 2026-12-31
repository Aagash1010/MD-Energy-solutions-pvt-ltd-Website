import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/services/residential",
    "/services/commercial",
    "/services/industrial",
    "/services/on-grid",
    "/services/off-grid",
    "/services/hybrid",
    "/services/maintenance",
    "/services/panel-cleaning",
    "/products",
    "/products/panels",
    "/products/inverters",
    "/products/batteries",
    "/projects",
    "/testimonials",
    "/calculator",
    "/quote",
    "/book-inspection",
    "/book-maintenance",
    "/faq",
    "/blog",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
