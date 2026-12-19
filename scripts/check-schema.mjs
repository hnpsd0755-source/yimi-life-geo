import assert from "node:assert/strict";

function normalize(s) {
  return s.replaceAll("‑", "-").replace(/\s+/g, " ").trim();
}

function plain(html) {
  return normalize(html.replace(/<!--.*?-->/gs, "").replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;/g, "'").replaceAll("&quot;", '"')
    .replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&"));
}

// Visit both @graph entries and inline entities, including ProductGroup variants.
function* nodes(value) {
  if (!value || typeof value !== "object") return;
  if (value["@type"] || value["@id"]) yield value;
  for (const child of Object.values(value)) yield* nodes(child);
}

export function parsePage(path, body, schema, canonical, description) {
  const html = body.replace(/<(script|style)\b[^>]*>.*?<\/\1>/gis, "");
  const headings = [...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gis)];
  assert.equal(headings.length, 1, path + " H1 count");
  const all = [...nodes(schema)];
  const roots = all.filter(n => n["@type"] && n["@id"] === canonical + "#webpage");
  assert.equal(roots.length, 1, path + " canonical page entity");
  const page = roots[0];
  assert.equal(page.url, canonical, path + " page URL");
  assert.ok(page.isPartOf?.["@id"], path + " parent");
  if (path !== "/") assert.equal(normalize(page.name), plain(headings[0][1]), path + " name vs H1");
  if (path.split("?")[0] === "/contact") {
    assert.equal(page["@type"], "ContactPage", path);
    assert.equal(page.mainEntity?.["@type"], "ContactPoint", path);
    assert.equal(page.about?.["@id"], new URL("/#organization", canonical).href, path);
  }
  const titles = [...html.matchAll(/<title\b[^>]*>(.*?)<\/title>/gis)];
  assert.equal(titles.length, 1, path + " title count");
  return { all, page, html, description: plain(description), text: plain(html), title: plain(titles[0][1]), h1: plain(headings[0][1]) };
}

export async function checkSchemas(pages, origin, checkAsset) {
  for (const field of ["title", "description", "h1"]) {
    const seen = new Map();
    for (const [path, row] of pages) {
      const value = row[field];
      assert.ok(value?.trim(), path + " missing " + field);
      assert.ok(!seen.has(value), path + " duplicate " + field + " with " + seen.get(value));
      seen.set(value, path);
    }
  }
  const company = origin + "/#organization";
  const ids = new Set(), refs = new Map(), assets = new Map();
  const models = new Set(), listed = new Set(), details = new Set();
  let crumbs = 0, categories = 0, articles = 0, questions = 0;
  const home = pages.get("/").all.find(n => n["@id"] === company && n["@type"] === "Organization");
  assert.deepEqual(pages.get("/contact").page.mainEntity, home.contactPoint, "Contact vs homepage");

  for (const [path, { all, page, html, text }] of pages) {
    const url = origin + path;
    if (/^\/(technology|resources|contact)(\/|$)/.test(path)) {
      assert.equal(normalize(page.description), pages.get(path).description, path + " schema vs meta description");
    }
    const byType = type => all.filter(n => n["@type"] === type);
    const localIds = new Set();
    function destination(address) {
      const target = new URL(address);
      assert.equal(target.origin, origin, path + " foreign URL " + address);
      const entry = pages.get(target.pathname);
      assert.ok(entry, path + " missing sitemap target " + address);
      if (target.hash) assert.ok(entry.html.includes('id="' + target.hash.slice(1) + '"'), path + " missing anchor " + address);
      return target.pathname;
    }
    function asset(address, type) {
      const target = new URL(address);
      assert.equal(target.origin, origin, path + " asset " + address);
      assets.set(target.pathname, type);
    }
    for (const node of all) {
      const id = node["@id"];
      if (id && node["@type"]) {
        assert.ok(!localIds.has(id), path + " duplicate definition " + id);
        localIds.add(id);
        ids.add(id);
      } else if (id) refs.set(id, path);
      if (node.url) destination(node.url);
      for (const image of [node.image, node.logo].flat().filter(Boolean)) asset(image, "image/");
      if (node["@type"] === "DigitalDocument") {
        asset(node.encoding.contentUrl, "application/pdf");
        assert.ok(html.includes('href="' + new URL(node.encoding.contentUrl).pathname + '"'), node.identifier);
      }
    }

    const trails = byType("BreadcrumbList");
    assert.equal(trails.length, path === "/" ? 0 : 1, path + " breadcrumb count");
    crumbs += trails.length;
    for (const list of [...trails, ...byType("ItemList")]) {
      const items = list.itemListElement;
      assert.ok(items?.length, path + " empty list");
      if (list.numberOfItems != null) assert.equal(list.numberOfItems, items.length, path);
      const trail = list["@type"] === "BreadcrumbList";
      const targets = items.map(({ position, item, name, url, "@type": type }, index) => {
        assert.equal(type, "ListItem", path);
        assert.equal(position, index + 1, path + " list position");
        assert.ok(name || item?.name, path + " list label");
        const address = trail ? item : url ?? item.url;
        const target = destination(address);
        if (!trail && path.startsWith("/products/")) listed.add(target);
        return address;
      });
      assert.equal(new Set(targets).size, items.length, path + " repeated destination");
      if (trail) {
        assert.equal(targets[0], origin + "/", path);
        assert.equal(targets.at(-1), url, path + " breadcrumb target");
      }
    }

    if (path.startsWith("/products/")) {
      const entity = page.mainEntity;
      if (page["@type"] === "CollectionPage") {
        categories++;
        assert.equal(entity["@type"], "ItemList", path);
      } else {
        details.add(path);
        assert.ok(["ProductGroup", "Product"].includes(entity["@type"]), path);
        const products = entity["@type"] === "ProductGroup" ? entity.hasVariant : [entity];
        assert.ok(products?.length, path);
        for (const product of products) {
          assert.equal(product["@type"], "Product", path);
          assert.equal(product.manufacturer?.["@id"], company, path);
          assert.equal(product.url, url, path);
          assert.ok(product.model && text.includes(product.model), path + " missing model");
          assert.ok(!models.has(product.model), "Duplicate model " + product.model);
          models.add(product.model);
          if (product.model !== "YS01") assert.ok(product.image, path + " missing image");
          for (const key of ["offers", "review", "aggregateRating"]) assert.ok(!(key in product), path + " unexpected " + key);
        }
      }
    }

    if (path === "/technology") assert.ok(page.image, "Missing technology hero");
    if (path === "/resources" || path === "/technology") {
      const links = page.mainEntity.itemListElement;
      const children = [...pages.keys()].filter(key => key.startsWith(path + "/"));
      assert.deepEqual(links.map(n => new URL(n.url).pathname).sort(), children.sort(), path + " article coverage");
      for (const link of links) {
        assert.equal(link.item["@id"], link.url + "#article", path);
        assert.ok(html.includes('href="' + new URL(link.url).pathname + '"'), link.url);
      }
    }
    if (path === "/resources") {
      assert.equal(page["@type"], "CollectionPage");
      assert.ok(page.relatedLink?.length, path);
      for (const address of page.relatedLink) {
        destination(address);
        assert.ok(html.includes('href="' + address.slice(origin.length) + '"'), address);
      }
    }
    if (/^\/(resources|technology|case-studies)\//.test(path)) {
      const technical = path.startsWith("/technology/");
      const entries = byType(technical ? "TechArticle" : "Article");
      assert.equal(entries.length, 1, path);
      articles++;
      const article = entries[0];
      assert.equal(article.url, url, path);
      assert.equal(article.headline, page.name, path);
      assert.equal(article.author["@id"], company, path);
      assert.equal(article.publisher["@id"], company, path);
      assert.equal(article.mainEntityOfPage["@id"], page["@id"], path);
      assert.equal(page.mainEntity["@id"], article["@id"], path);
      assert.equal(page.isPartOf["@id"], url.slice(0, url.lastIndexOf("/")) + "#webpage", path);
      if (!technical) assert.ok(article.image, path);
      if (path === "/resources/verify-fda-510k-pulse-oximeter") {
        assert.equal(article.citation?.length, 2, path + " sources");
        assert.deepEqual(new Set(article.citation.map(source => new URL(source).origin)),
          new Set([origin, "https://www.accessdata.fda.gov"]), path + " source origins");
        for (const source of article.citation) {
          const ref = new URL(source);
          if (ref.origin === origin) asset(source, "application/pdf");
          assert.ok(html.includes('href="' + (ref.origin === origin ? ref.pathname : source) + '"'), source);
        }
      }
    }
    if (path === "/oem-odm") {
      assert.equal(byType("Service").find(n => n["@id"] === page.mainEntity["@id"])?.provider["@id"], company);
      assert.ok(byType("HowTo")[0]?.step?.length, path);
    }
    if (path === "/technology" || path === "/oem-odm") {
      assert.equal(byType("FAQPage").length, 1, path);
      const faq = byType("FAQPage")[0];
      assert.ok(faq.mainEntity.length, path);
      for (const q of faq.mainEntity) {
        assert.equal(q["@type"], "Question");
        assert.equal(q.acceptedAnswer["@type"], "Answer");
        assert.ok(text.includes(normalize(q.name)) && text.includes(normalize(q.acceptedAnswer.text)), path + " FAQ mismatch: " + q.name);
        questions++;
      }
    }
  }
  for (const [id, path] of refs) assert.ok(ids.has(id), path + " unresolved " + id);
  for (const path of details) assert.ok(listed.has(path), path + " missing from product categories");
  assert.ok(categories >= 9 && details.size >= 28 && models.size >= 30, "Incomplete product coverage");
  for (const [path, type] of assets) await checkAsset(path, type);
  const pdfs = [...assets.values()].filter(type => type === "application/pdf").length;
  console.log("Schema checks passed:", { pages: pages.size, crumbs, categories, details: details.size,
    models: models.size, articles, questions, images: assets.size - pdfs, pdfs });
}
