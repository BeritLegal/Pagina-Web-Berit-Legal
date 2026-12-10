
import { articles } from "./data/articles";

const siteUrl = process.env.SITE_URL || "http://localhost:3000";

const routes = [
  {
    path: "",
    changeFrequency: "weekly",
    priority: 1,
  },
  {
    path: "/nuestra-firma",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/servicios",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/servicios/cobro-prejuridico",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/servicios/cobro-juridico",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/servicios/recuperacion-cartera",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/servicios/negociacion-acuerdos",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/servicios/gestion-empresarial",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/blog",
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    path: "/contacto",
    changeFrequency: "yearly",
    priority: 0.7,
  },
  {
    path: "/politica-de-privacidad",
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    path: "/aviso-legal",
    changeFrequency: "yearly",
    priority: 0.3,
  },
];

export default function sitemap() {
  const staticPages = routes.map((route) => ({
    url: new URL(route.path, siteUrl).toString(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const blogPages = articles.map((article) => ({
    url: new URL(`/blog/${article.slug}`, siteUrl).toString(),
    lastModified: new Date(`${article.date}T00:00:00`),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...blogPages];
}
