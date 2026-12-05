// Chalate: node add-og.js   (ekbar chalaleই hobe, abar chalale already thaka page skip kore)
const fs = require("fs");

const SITE_URL = "https://mdhasan-ahmed.github.io/pandarbaccha/";
const IMAGE = SITE_URL + "images/share-default.jpg";
const SKIP = ["product.html"];

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

fs.readdirSync(".").filter((f) => f.endsWith(".html") && !SKIP.includes(f)).forEach((f) => {
  let html = fs.readFileSync(f, "utf8");
  if (html.includes('property="og:title"')) { console.log("skip  " + f + " (already has OG)"); return; }

  const title = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || "pandar Baccha";
  const desc = (html.match(/<meta name="description" content="([^"]*)"/i) || [])[1] || "";
  const url = SITE_URL + (f === "index.html" ? "" : f);

  const tags = `
<meta property="og:type" content="website">
<meta property="og:site_name" content="pandar Baccha">
<meta property="og:title" content="${esc(title.replace(/&amp;/g, "&"))}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${IMAGE}">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary_large_image">`;

  const out = html.replace(/<meta charset="utf-8">/i, (m) => m + tags);
  if (out === html) { console.log("FAIL  " + f + " (meta charset khuje pai nai)"); return; }
  fs.writeFileSync(f, out);
  console.log("done  " + f);
});