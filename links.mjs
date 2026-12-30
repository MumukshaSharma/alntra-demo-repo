import assert from "node:assert/strict";
const host = process.env.HOST_URL || "http://localhost:3000";
const pending = new Set(["/", "/industries", "/services"]);
const anchors = [];
const pages = new Map();
for (const path of pending) {
  const res = await fetch(host + path);
  assert.equal(res.status, 200, path);
  const html = await res.text();
  pages.set(path, html);
  for (const [, href] of html.matchAll(/<a\b[^>]*?href="([/#][^"]*)"/g)) {
    const { pathname, hash } = new URL(href, host + path);
    pending.add(pathname);
    if (hash) anchors.push([pathname, hash.slice(1)]);
  }
}
for (const [path, id] of anchors) {
  assert(pages.get(path).includes('id="' + id + '"'), path + "#" + id);
}
assert.equal(pages.size, 19);
console.log(pages.size, "pages,", anchors.length, "internal anchor references checked");
