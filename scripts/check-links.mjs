// Build-output check for issue #54: no internal link may point at a 404, and
// the course redirect must be a single HTTP 301/308 hop configured in Vercel.
// Run after `npm run build`: node scripts/check-links.mjs
import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import { join, relative } from "node:path";

const DIST = "dist";
const ACADEMY_COURSE =
  "https://academy.codepassion.co/courses/ai-fluency-for-executives/";

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) return htmlFiles(path);
      return entry.name.endsWith(".html") ? [path] : [];
    }),
  );
  return nested.flat();
}

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

// Map a site path to the file Vercel would serve for it, or null.
async function resolve(pathname) {
  const clean = decodeURIComponent(pathname).replace(/^\/+/, "");
  const candidates =
    clean.endsWith("/") || clean === ""
      ? [join(DIST, clean, "index.html")]
      : [
          join(DIST, clean),
          join(DIST, clean, "index.html"),
          join(DIST, `${clean}.html`),
        ];
  for (const candidate of candidates)
    if (await exists(candidate)) return candidate;
  return null;
}

function ids(html) {
  return new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
}

const pages = await htmlFiles(DIST);
assert(pages.length > 0, "dist has no HTML; run `npm run build` first");

const htmlByFile = new Map(
  await Promise.all(pages.map(async (p) => [p, await readFile(p, "utf8")])),
);

const broken = [];
for (const [page, html] of htmlByFile) {
  for (const [, attr, raw] of html.matchAll(/\b(href|src)="([^"]*)"/g)) {
    const url = raw.replaceAll("&amp;", "&");
    if (!url || /^(https?:|mailto:|tel:|data:|javascript:)/.test(url)) continue;
    if (url.startsWith("//")) continue;

    const [beforeHash, hash] = url.split("#");
    const pathname = beforeHash.split("?")[0];

    let target = page;
    if (pathname) {
      if (!pathname.startsWith("/")) continue; // relative asset paths: none today
      target = await resolve(pathname);
      if (!target) {
        broken.push(`${relative(DIST, page)}: ${attr}="${raw}" -> 404`);
        continue;
      }
    }
    if (hash && target.endsWith(".html")) {
      const targetHtml =
        htmlByFile.get(target) ?? (await readFile(target, "utf8"));
      if (!ids(targetHtml).has(hash))
        broken.push(
          `${relative(DIST, page)}: ${attr}="${raw}" -> missing #${hash}`,
        );
    }
  }
}
assert.deepEqual(broken, [], `Broken internal links:\n${broken.join("\n")}`);

// The footer must not advertise the disabled careers page.
for (const [page, html] of htmlByFile)
  assert(
    !/href="\/(en\/)?careers\/?"/.test(html),
    `${relative(DIST, page)} still links to /careers`,
  );

// Course redirect: HTTP redirects in vercel.json, not a meta-refresh page.
assert(
  !(await exists("public/courses/ai-fluency-for-executives/index.html")),
  "remove the meta-refresh page; vercel.json redirects replace it",
);
const vercel = JSON.parse(await readFile("vercel.json", "utf8"));
assert.deepEqual(vercel.regions, ["sin1"], "keep the existing Vercel region");
const redirects = vercel.redirects ?? [];
const find = (source) => redirects.findIndex((r) => r.source === source);

for (const source of [
  "/courses/ai-fluency-for-executives",
  "/courses/ai-fluency-for-executives/",
  "/courses/ai-fluency-for-:rest*",
]) {
  const rule = redirects[find(source)];
  assert(rule, `missing redirect for ${source}`);
  assert.equal(
    rule.destination,
    ACADEMY_COURSE,
    `${source} must land in one hop`,
  );
  assert.equal(rule.permanent, true, `${source} must be permanent`);
}
assert(
  find("/courses/ai-fluency-for-executives") <
    find("/courses/ai-fluency-for-:rest*") &&
    find("/courses/ai-fluency-for-executives/") <
      find("/courses/ai-fluency-for-:rest*"),
  "specific course rules must come before the wildcard",
);

const careers = redirects[find("/careers")];
assert(careers, "missing redirect for /careers");
assert.equal(careers.destination, "/#contact");
assert.equal(careers.permanent, false, "/careers redirect stays temporary");

console.log(`check-links: ${pages.length} pages, no broken internal links`);
