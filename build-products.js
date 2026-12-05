// Chalate: node build-products.js
const fs = require("fs");
const vm = require("vm");

const SITE_URL = "https://mdhasan-ahmed.github.io/pandarbaccha/";
const DEFAULT_IMG = "images/share-default.jpg";
const SHOP_NAME = "pandar Baccha";

const code = fs.readFileSync("products.js", "utf8");
const PRODUCTS = vm.runInNewContext(code + "\n;PRODUCTS");

const template = fs.readFileSync("product.html", "utf8");
const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
// "TODO" lekha thakle seta preview-e jabe na
const clean = (s) => (s && !/TODO/.test(s) ? String(s).replace(/\s+/g, " ").trim() : "");

fs.mkdirSync("p", { recursive: true });

PRODUCTS.forEach((p) => {
  const name = p.name || "Product";
  const desc = clean(p.short) || clean(p.desc).slice(0, 150) || `${name} - ${SHOP_NAME}`;
  const rel = p.img || (p.images && p.images[0]) || DEFAULT_IMG;
  const image = SITE_URL + rel.replace(/^\//, "");
  const url = SITE_URL + "p/" + p.id + ".html";

  const head = `
<base href="${SITE_URL}">
<title>${esc(name)} | ${SHOP_NAME}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="product">
<meta property="og:site_name" content="${SHOP_NAME}">
<meta property="og:title" content="${esc(name)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${image}">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary_large_image">
<script>window.PRODUCT_ID = ${p.id};</script>`;

  const html = template
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta[^>]+(property="og:|name="description")[^>]*>/gi, "")
    .replace(/<meta charset="utf-8">/i, (m) => m + head);   // charset er pore boshbe

  fs.writeFileSync(`p/${p.id}.html`, html);
  console.log("p/" + p.id + ".html  ->  " + rel + "  |  " + desc.slice(0, 40));
});