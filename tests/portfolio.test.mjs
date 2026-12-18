// Run with node --test tests/portfolio.test.mjs after npm run build.
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { test } from "node:test";

const origin = "https://www.nddstudio.in";
const read = path => readFileSync(".next/server/app/" + path, "utf8");
const sitemap = read("sitemap.xml.body");
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
const paths = urls.map(url => new URL(url).pathname);
const cases = paths.filter(path => path.startsWith("/work/"));
const html = path => read((path === "/" ? "index" : path.slice(1)) + ".html").replace(/<script(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/g, "");

test("the sitemap contains unique, crawlable, self-canonical pages", () => {
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(paths.includes("/services/shopify-development"));
  for (const slug of ["smbbmt", "al-aiman-sanitary", "godhra-jamaat", "saifee-homeopathy", "digital-bareeq"]) {
    assert.ok(cases.includes("/work/" + slug), slug);
  }
  const titles = new Set();
  for (const url of urls) {
    const u = new URL(url);
    assert.equal(u.origin, origin);
    const body = html(u.pathname);
    assert.ok(body.includes('rel="canonical" href="' + url.replace(/\/$/, "") + '"'), url);
    assert.equal((body.match(/<h1[ >]/g) || []).length, 1, url);
    assert.doesNotMatch(body, /name="robots" content="[^"]*noindex/i);
    const title = body.match(/<title>(.+?)<\/title>/)?.[1];
    assert.ok(title && !titles.has(title), url);
    titles.add(title);
    for (const ld of body.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(ld[1]);
  }
});

test("project links and local screenshots are present before hydration", () => {
  const work = html("/work");
  assert.doesNotMatch(work, /<iframe\b/);
  assert.match(work, /Website in progress/);
  assert.match(work, /Al Aiman Sanitary/);
  assert.match(work, /href="https:\/\/smbbmt\.ae\/"/);
  assert.doesNotMatch(work, />Shopify<\/button>/);
  for (const path of cases) {
    assert.ok(work.includes('href="' + path + '"'), path);
    assert.ok(work.includes('src="' + path + '.webp"'), path);
    assert.ok(existsSync("public" + path + ".webp"));
    const story = html(path);
    assert.ok(story.includes(origin + path + ".webp"), path);
    assert.match(story, /BreadcrumbList/);
    assert.match(story, /CreativeWork/);
  }
});

test("retired client work is absent from pages, previews, search data and chatbot replies", () => {
  const retired = /bintelsoor|i[ -]?best[ -]?fze/i;
  assert.doesNotMatch(sitemap, retired);
  for (const path of paths) {
    assert.doesNotMatch(read((path === "/" ? "index" : path.slice(1)) + ".html"), retired, path);
  }
  assert.doesNotMatch(readFileSync("app/api/chat/route.ts", "utf8"), retired);
  for (const slug of ["bintelsoor", "i-best-fze"]) {
    assert.ok(!existsSync("public/work/" + slug + ".webp"));
    assert.ok(!existsSync(".next/server/app/work/" + slug + ".html"));
  }
});

test("SMB has a catalogue case study and stays separate from the Shopify service", () => {
  assert.ok(cases.includes("/work/smbbmt"));
  assert.match(html("/work/smbbmt"), /href="https:\/\/smbbmt\.ae\/"/);
  assert.match(html("/work/smbbmt"), /WooCommerce/);

  assert.doesNotMatch(html("/services/shopify-development"), /href="\/work\/smbbmt"/);
});

test("SMB and Al Aiman lead the current portfolio together", () => {
  const work = html("/work");
  const cards = [...work.matchAll(/<article\b[^>]*>(.*?)<\/article>/gs)].map(m => m[1]);
  assert.equal(cards.length, cases.length);
  assert.match(cards[0], /href="\/work\/smbbmt"/);
  assert.match(cards[1], /href="\/work\/al-aiman-sanitary"/);
  assert.match(cards[1], /Website in progress/);
  assert.deepEqual(cards.filter(c => c.includes("Latest project")), cards.slice(0, 2));
});

test("local review examples and staging links stay off public pages", () => {
  for (const path of paths) {
    assert.doesNotMatch(html(path), /fictional reviews|Layout samples|Sample ·|alaiman\.vercel\.app|sample-store/);
  }
});
