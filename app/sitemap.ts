import type { MetadataRoute } from "next";
import { absolutePageUrl } from "@/lib/site";

const routes = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/contacts", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/reviews", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/information", priority: 0.7, changeFrequency: "monthly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority, changeFrequency }) => ({
    url: absolutePageUrl(path),
    changeFrequency,
    priority,
  }));
}
