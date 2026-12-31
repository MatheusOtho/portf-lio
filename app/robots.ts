import { base } from "./site";
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/resumes/", "/certificates/"],
    },
    sitemap: new URL("/sitemap.xml", base).href,
  };
}
