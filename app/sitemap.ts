import { base, pages } from "./data";
export default function sitemap() {
  return Object.keys(pages).map((url) => ({ url: new URL(url, base).href }));
}
