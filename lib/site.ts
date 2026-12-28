export const siteConfig = {
  name: "Marketify",
  title: "Marketify — Focused work, clearly delivered",
  description:
    "Marketify brings plans, people, and progress together in one focused workspace.",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.NEXTAUTH_URL ??
    "http://localhost:3000"
  ).replace(/\/$/, ""),
  locale: "en_US",
  colors: {
    brand: "#6F584A",
    accent: "#E4BF88",
    cream: "#F6EBCF",
    background: "#FFFFFF",
  },
} as const;

/** Public, indexable routes listed in the sitemap. */
export const publicRoutes = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/features", priority: 0.8, changeFrequency: "monthly" },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms-and-conditions", priority: 0.3, changeFrequency: "yearly" },
] as const;
