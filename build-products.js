// Chalate: node build-products.js
const fs = require("fs");
const vm = require("vm");

const SITE_URL = "https://mdhasan-ahmed.github.io/pandarbaccha/";
const DEFAULT_IMG = "images/share-default.jpg";
const SHOP_NAME = "Panda Baccha";

// products.js theke PRODUCTS (PRODUCT_IMAGES block shoho) pori
const code = fs.readFileSync("products.js", "utf8");
const PRODUCTS = vm.runInNewContext(code + "\n;PRODUCTS");

const template = fs.readFileSync("product.html", "utf8");
const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

fs.mkdirSync("p", { recursive: true });

PRODUCTS.forEach((p) => {
  const name = p.name || p.title || "Product";
  const desc = p.desc || p.description || `${name} - ${SHOP_NAME}`;
  const rel = p.img || (p.images && p.images[0]) || DEFAULT_IMG; // photo na thakle default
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

  let html = template
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta[^>]+(property="og:|name="description")[^>]*>/gi, "")
    .replace(/<head([^>]*)>/i, `<head$1>${head}`);

  fs.writeFileSync(`p/${p.id}.html`, html);
  console.log("p/" + p.id + ".html  ->  " + rel);
});