// Check a running Next.js build. Local production tests only change the Host header.
import assert from "node:assert/strict";
import http from "node:http";
import https from "node:https";
import { parseArgs } from "node:util";
import { checkSchemas, parsePage } from "./check-schema.mjs";

const { values } = parseArgs({
  options: {
    base: { type: "string", default: "http://127.0.0.1:3044" },
    production: { type: "boolean", default: false },
  },
});
const base = new URL(values.base);
const local = ["127.0.0.1", "localhost", "[::1]"].includes(base.hostname);
const official = "https://www.yimilife.com";
const production = values.production;
const origin = production ? official : new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://yimi-life-geo.vercel.app").origin;
const host = local && production ? new URL(official).hostname : base.host;
const client = base.protocol === "https:" ? https : http;

function get(path, requestHost = host, method = "GET") {
  // Don't follow redirects or request URLs supplied by a sitemap.
  return new Promise((resolve, reject) => {
    const request = client.get(base, { path, method, headers: { Host: requestHost } }, (response) => {
      let body = "";
      response.setEncoding("utf8");
      response.on("data", (part) => { body += part; });
      response.on("error", reject);
      response.on("end", () => resolve({
        status: response.statusCode,
        contentType: response.headers["content-type"] ?? "",
        robots: response.headers["x-robots-tag"] ?? "",
        body,
      }));
    });
    request.setTimeout(15000, () => request.destroy(new Error("Timed out: " + path)));
    request.on("error", reject);
  });
}

function blocked(value) {
  return /\b(noindex|none)\b/i.test(value);
}

async function checkPage(path, expected) {
  const { status, robots, body } = await get(path);
  assert.equal(status, 200, path + " HTTP " + status);
  const tags = body.match(/<(?:meta|link)\s[^>]*>/gi) ?? [];
  function field(key, attribute) {
    const matches = tags.filter((tag) => tag.includes(key));
    assert.equal(matches.length, 1, path + " expected one " + key);
    const value = matches[0].match(new RegExp(attribute + '="([^"]+)"'))?.[1];
    assert.ok(value, path + " missing " + attribute);
    return value;
  }

  assert.equal(new URL(field('rel="canonical"', "href")).href, expected, path + " canonical");
  assert.equal(new URL(field('property="og:url"', "content")).href, expected, path + " og:url");
  assert.equal(blocked(robots), !production, path + " X-Robots-Tag");
  for (const name of ["robots", "googlebot"]) {
    assert.equal(blocked(field('name="' + name + '"', "content")), !production, path + " " + name);
  }
  const schema = [...body.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    .map((match) => JSON.parse(match[1]));
  const entities = schema.flat().flatMap((item) => item["@graph"] ?? [item]);
  const website = entities.find((item) => item["@type"] === "WebSite");
  const organizationId = origin + "/#organization";
  assert.equal(website?.["@id"], origin + "/#website", path + " WebSite");
  assert.equal(website.url, origin + "/");
  assert.equal(website.publisher?.["@id"], organizationId);
  for (const entity of entities) {
    if (entity.publisher) assert.equal(entity.publisher["@id"], organizationId, path + " publisher");
    if (entity["@type"] === "Organization") {
      assert.equal(entity["@id"], organizationId);
      assert.equal(entity.name, "YimiLife");
      assert.equal(entity.url, origin + "/");
      assert.equal(entity.logo, origin + "/homepage/P2/Yimilife-logo.png");
      assert.equal(Boolean(entity.legalName), path === "/", path + " company profile");
    }
  }
  if (path === "/") {
    const company = entities.find((item) => item["@id"] === organizationId);
    assert.ok(company?.legalName && company.alternateName && company.address && company.contactPoint);
    assert.equal((await get(new URL(company.logo).pathname)).status, 200, "Company logo");
    const list = entities.find((item) => item["@id"] === origin + "/#products");
    assert.equal(list.itemListElement.length, 3);
    for (const { item } of list.itemListElement) {
      assert.equal(item["@type"], "CollectionPage");
      assert.equal(item["@id"], item.url + "#webpage");
      assert.ok(body.includes('href="' + new URL(item.url).pathname + '"'), item.url);
    }
  }
  if (path === "/manufacturing-quality") {
    const docs = entities.find((item) => item["@type"] === "WebPage")?.mainEntity?.itemListElement;
    assert.equal(docs?.length, 6, "Quality documents");
    assert.equal(new Set(docs.map(({ item }) => item.identifier)).size, docs.length);
    for (const { item } of docs) {
      assert.equal(item["@type"], "DigitalDocument");
      const url = new URL(item.url);
      assert.equal(url.origin + url.pathname, expected);
      assert.ok(url.hash && body.includes('id="' + url.hash.slice(1) + '"'), item.url);
      assert.ok(body.includes(item.identifier), item.identifier);
    }
  } else {
    assert.doesNotMatch(JSON.stringify(schema), /"@type":"DigitalDocument"/, path);
  }
  const json = JSON.stringify(schema);
  if (production) assert.doesNotMatch(json, /vercel\.app|localhost|127\.0\.0\.1/, path + " preview URL in JSON-LD");
  return parsePage(path, body, schema, expected, field('name="description"', "content"));
}

async function check() {
  assert.equal(origin === official, production, "Use --production to check the official origin");
  const robots = await get("/robots.txt");
  assert.equal(robots.status, 200);
  assert.match(robots.body, /^User-agent:\s*\*\s+Allow:\s*\/\s*$/im);
  assert.doesNotMatch(robots.body, /^Disallow:\s*\/\s*$/im);
  assert.deepEqual([...robots.body.matchAll(/^Sitemap:\s*(\S+)/gim)].map((m) => m[1]), [origin + "/sitemap.xml"]);
  const sitemap = await get("/sitemap.xml");
  assert.equal(sitemap.status, 200);
  if (production) assert.ok(!blocked(sitemap.robots), "Sitemap has a noindex header");
  const urls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(urls.length >= 51, "Incomplete sitemap: " + urls.length);
  assert.equal(new Set(urls).size, urls.length, "Duplicate sitemap entries");
  for (const path of ["/", "/about", "/contact", "/manufacturing-quality", "/oem-odm", "/technology", "/resources", "/case-studies", "/case-studies/private-label-pulse-oximeter-ym202"]) {
    assert.ok(urls.includes(origin + path), "Missing " + path);
  }
  const pages = new Map();
  for (const address of urls) {
    const { pathname } = new URL(address);
    assert.equal(address, origin + pathname, "Unexpected host, query or fragment: " + address);
    pages.set(pathname, await checkPage(pathname, address));
  }
  await checkSchemas(pages, origin, async (path, type) => {
    const asset = await get(path, host, "HEAD");
    assert.equal(asset.status, 200, path);
    assert.ok(asset.contentType.startsWith(type), path + " content type " + asset.contentType);
  });
  for (const path of ["/preview", "/3d-studio/preview.html"]) {
    assert.ok(!urls.includes(origin + path), path + " in sitemap");
    const page = await get(path);
    assert.equal(page.status, 200);
    assert.match(page.body, /<meta name="robots" content="noindex/i, path);
  }
  for (const query of ["model=YM403", "product=pulse-oximeter&interest=YM403&request=quote", "request=quality-documents"]) {
    const { page } = await checkPage("/contact?" + query, origin + "/contact");
    assert.deepEqual(page.mainEntity, pages.get("/contact").page.mainEntity, query);
  }
  await checkPage("/oem-odm?expand=project-workflow", origin + "/oem-odm");
  if (local) {
    for (const alias of ["yimi-life-geo.vercel.app", "localhost", "staging.yimilife.com"]) {
      const page = await get("/", alias);
      assert.equal(page.status, 200);
      assert.ok(blocked(page.robots), "Unprotected alias: " + alias);
    }
  }
  console.log("SEO checks passed:", base.origin, "Host:", host, "pages:", urls.length, "site:", origin);
}

check().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
