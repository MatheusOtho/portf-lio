import { base, languages } from "./site";
export default function sitemap() {
  const links = Object.fromEntries(
    Object.entries(languages).map(([k, v]) => [k, new URL(v, base).href]),
  );
  return ["pt", "en"].map((lang) => ({
    url: new URL(lang, base).href,
    alternates: { languages: links },
  }));
}
