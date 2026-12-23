export const siteUrl = new URL(process.env.SITE_URL ?? "http://localhost:3000");
export const navigation = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#about", label: "About" },
] as const;
