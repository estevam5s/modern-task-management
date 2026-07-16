import type { MetadataRoute } from "next";
const BASE = "https://gerenciamento-tarefas-ten.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ["", "/termos", "/privacidade", "/login", "/register"].map((p) => ({ url: `${BASE}${p}`, lastModified: now, changeFrequency: p === "" ? "weekly" : "monthly", priority: p === "" ? 1 : 0.6 }));
}
