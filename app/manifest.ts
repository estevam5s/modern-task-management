import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Donezo — Gestão de Tarefas", short_name: "Donezo", description: "Gerenciador de tarefas com quadros Kanban e colaboração.", start_url: "/", display: "standalone", background_color: "#0b1220", theme_color: "#0ea5e9", lang: "pt-BR",
    icons: [ { src: "/brand-logo.png", sizes: "192x192", type: "image/png", purpose: "any" }, { src: "/brand-logo.png", sizes: "512x512", type: "image/png", purpose: "any" }, { src: "/brand-logo.png", sizes: "512x512", type: "image/png", purpose: "maskable" } ] };
}
