import { base, live } from "./data";
export default function robots() {
  return {
    rules: { userAgent: "*", disallow: live ? "/api/" : "/" },
    sitemap: base + "/sitemap.xml",
  };
}
