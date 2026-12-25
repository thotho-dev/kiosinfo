import { articles, categories } from "@/lib/articles";

// Ganti base URL ini dengan domain final (mis. https://kiosinfo.com)
const BASE = "https://kiosinfo.com";

export default function sitemap() {
  return [
    { url: BASE, changeFrequency: "daily", priority: 1 },
    ...categories.map((c) => ({
      url: `${BASE}/kategori/${c.slug}`,
      changeFrequency: "daily",
      priority: 0.8,
    })),
    ...articles.map((a) => ({
      url: `${BASE}/artikel/${a.slug}`,
      lastModified: a.date,
      changeFrequency: "weekly",
      priority: 0.7,
    })),
  ];
}
