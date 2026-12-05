// Product details page. Shob data ashe products.js theke: product.html?id=1
// ---- Settings (ekhane change koro) ------------------------------------
const CHECKOUT_URL = "checkout.html";
const MAX_PER_PRODUCT = 20;                       // cart.js er limit er sathe same
const TRUST = [                                   // product page er "visha-sh" tin ta line
  { t: "ক্যাশ অন ডেলিভারি", s: "পণ্য হাতে পেয়ে টাকা দিন", i: '<path d="M3 7h18v10H3z"/><circle cx="12" cy="12" r="2.5"/>' },
  { t: "দ্রুত ডেলিভারি",    s: "ঢাকায় ১–২ দিন, ঢাকার বাইরে ৩–৫ দিন", i: '<path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>' },
  { t: "৭ দিনে রিটার্ন",    s: "অব্যবহৃত ও অক্ষত পণ্য ফেরত বা বদল", i: '<path d="M4 12a8 8 0 108-8H6"/><path d="M9 1L6 4l3 3"/>' }
];
// -----------------------------------------------------------------------

const CAT_LABEL = { toys: "Toys", clothing: "Clothing", accessories: "Accessories" };
const money = (n) => "৳" + n.toLocaleString("en-US");
const $ = (s) => document.querySelector(s);
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const root = $("#pd");
const id = Number(new URLSearchParams(location.search).get("id"));
const idx = PRODUCTS.findIndex((p) => p.id === id);

// ---- Cart (cart.js er sathe same sessionStorage "cart") ---------------
function readCart() {
  try { const a = JSON.parse(sessionStorage.getItem("cart") || "[]"); return Array.isArray(a) ? a : []; }
  catch (e) { return []; }
}
function addToCart(pid, n) {
  const cart = readCart();
  const have = cart.filter((x) => x === pid).length;
  const add = Math.max(0, Math.min(n, MAX_PER_PRODUCT - have));
  for (let i = 0; i < add; i++) cart.push(pid);
  try { sessionStorage.setItem("cart", JSON.stringify(cart)); } catch (e) {}
  if (window.cartUI) window.cartUI.refresh();
  document.dispatchEvent(new CustomEvent("cart:changed"));
  return add;
}

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

// ---- Not found --------------------------------------------------------
function renderMissing() {
  document.title = "Product not found – pandar Baccha";
  root.innerHTML = `
    <div class="pd-missing">
      <div class="big" aria-hidden="true">🧸</div>
      <h1>পণ্যটি খুঁজে পাওয়া যায়নি</h1>
      <p>লিংকটি ভুল হতে পারে, অথবা পণ্যটি আর নেই।</p>
      <a class="btn g" href="shop.html">Shop All</a>
    </div>`;
}

// ---- Small builders ---------------------------------------------------
const imagesOf = (p) => (p.images && p.images.length ? p.images : p.img ? [p.img] : []);
const paragraphs = (t) => String(t).split(/\n+/).map((x) => x.trim()).filter(Boolean).map((x) => `<p>${esc(x)}</p>`).join("");

function relatedOf(p) {
  // products.js e related: [5, 3, 2] dile shei product gulo-i (oi order e) dekhabe
  if (Array.isArray(p.related)) {
    const picked = p.related
      .map((rid) => PRODUCTS.find((x) => x.id === rid))
      .filter((x) => x && x.id !== p.id);
    if (picked.length) return picked.slice(0, 8);
  }
  // related na thakle: age same category, tarpor onno category (max 4)
  const same = PRODUCTS.filter((x) => x.id !== p.id && x.cat === p.cat);
  const other = PRODUCTS.filter((x) => x.id !== p.id && x.cat !== p.cat);
  return [...same, ...other].slice(0, 4);
}

function cardHTML(p) {
  const im = imagesOf(p)[0];
  const href = `product.html?id=${p.id}`;
  return `
    <article class="card" data-href="${href}">
      <a class="thumb-link" href="${href}" aria-label="${esc(p.name)}">
        <div class="thumb" style="--tint:${p.tint}">
          ${p.stock === false ? `<span class="badge soldout">স্টক শেষ</span>` : p.badge ? `<span class="badge ${p.badge === "New" ? "new" : ""}">${esc(p.badge)}</span>` : ""}
          ${im ? `<img src="${esc(im)}" alt="${esc(p.name)}" loading="lazy">` : `<span aria-hidden="true">${p.emoji}</span>`}
        </div>
      </a>
      <div class="info">
        <p class="cat">${CAT_LABEL[p.cat] || ""}</p>
        <h3 class="name bn"><a href="${href}">${esc(p.name)}</a></h3>
        <div class="price">${money(p.price)}${p.old ? `<s>${money(p.old)}</s>` : ""}</div>
        <span class="view">বিস্তারিত দেখুন →</span>
      </div>
    </article>`;
}

// ---- Main render ------------------------------------------------------
function render() {
  const p = PRODUCTS[idx];
  const imgs = imagesOf(p);
  const out = p.stock === false;
  const off = p.old && p.old > p.price ? Math.round(((p.old - p.price) / p.old) * 100) : 0;

  document.title = `${p.name} – pandar Baccha`;
  const md = document.querySelector('meta[name="description"]');
  if (md) md.content = (p.short || (p.desc ? String(p.desc).replace(/\s+/g, " ").slice(0, 150) : `${p.name} – pandar Baccha`));

  const specs = Object.assign({}, p.specs || {});
  if (p.age && !specs["বয়স"]) specs["বয়স"] = p.age;
  const specKeys = Object.keys(specs);

  const prev = PRODUCTS[(idx - 1 + PRODUCTS.length) % PRODUCTS.length];
  const next = PRODUCTS[(idx + 1) % PRODUCTS.length];

  root.innerHTML = `
    <div class="crumbs" aria-label="Breadcrumb">
      <a href="index.html#home">Home</a><i>/</i>
      <a href="shop.html">Shop</a><i>/</i>
      <a href="shop.html?cat=${p.cat}">${CAT_LABEL[p.cat] || "All"}</a><i>/</i>
      <b>${esc(p.name)}</b>
    </div>

    <div class="pd-grid">
      <div class="gallery">
        <div class="g-main" id="gMain" style="--tint:${p.tint}">
          ${out ? `<span class="badge soldout">স্টক শেষ</span>` : p.badge ? `<span class="badge ${p.badge === "New" ? "new" : ""}">${esc(p.badge)}</span>` : ""}
          ${imgs.length ? `<img id="gImg" src="${esc(imgs[0])}" alt="${esc(p.name)}">` : `<span aria-hidden="true">${p.emoji}</span>`}
        </div>
        ${imgs.length > 1 ? `<div class="g-thumbs" id="gThumbs">${imgs.map((s, i) =>
          `<button class="g-thumb" type="button" data-i="${i}" aria-label="Photo ${i + 1}" aria-current="${i === 0}"><img src="${esc(s)}" alt=""></button>`).join("")}</div>` : ""}
      </div>

      <div class="pd-info">
        <a class="pd-cat" href="shop.html?cat=${p.cat}">${CAT_LABEL[p.cat] || ""}</a>
        <h1>${esc(p.name)}</h1>
        ${p.short ? `<p class="pd-short">${esc(p.short)}</p>` : ""}

        <div class="pd-price">${money(p.price)}${p.old ? `<s>${money(p.old)}</s>` : ""}${off ? `<span class="off">${off}% OFF</span>` : ""}</div>
        ${p.age ? `<div class="pd-age"><b>বয়স:</b> ${esc(p.age)}</div>` : ""}

        <div class="pd-buy">
          ${out ? `<p class="pd-stock out">এই মুহূর্তে স্টকে নেই</p>` : `
          <div class="pd-qty">
            <span>পরিমাণ</span>
            <div class="stepper">
              <button type="button" id="qMinus" aria-label="Decrease quantity">&minus;</button>
              <output id="qVal" aria-live="polite">1</output>
              <button type="button" id="qPlus" aria-label="Increase quantity">+</button>
            </div>
          </div>`}
          <div class="pd-actions">
            <button class="btn g" id="addBtn" type="button" ${out ? "disabled" : ""}>Add to cart</button>
            <button class="btn r" id="buyBtn" type="button" ${out ? "disabled" : ""}>Buy now</button>
          </div>
        </div>

        <ul class="trust">
          ${TRUST.map((t) => `<li><span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24">${t.i}</svg></span><div><strong>${t.t}</strong><span class="s">${t.s}</span></div></li>`).join("")}
        </ul>
      </div>
    </div>

    <div class="pd-details">
      ${p.desc ? `<section class="pd-sec"><h2>পণ্যের বিবরণ</h2>${paragraphs(p.desc)}</section>` : ""}
      ${p.features && p.features.length ? `<section class="pd-sec"><h2>বিশেষত্ব</h2><ul class="feat">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></section>` : ""}
      ${specKeys.length ? `<section class="pd-sec"><h2>স্পেসিফিকেশন</h2><dl class="specs">${specKeys.map((k) => `<div><dt>${esc(k)}</dt><dd>${esc(specs[k])}</dd></div>`).join("")}</dl></section>` : ""}
      <section class="pd-help">
        <div><h2>এই পণ্য নিয়ে প্রশ্ন আছে?</h2><p>সাইজ, বয়স বা স্টক নিয়ে জানতে সরাসরি ফোন করুন।</p></div>
        <a class="btn g" href="tel:+8801686307545">Call us</a>
      </section>
    </div>

    <section class="pd-more" aria-labelledby="moreTitle">
      <h2 id="moreTitle">আরও পছন্দ হতে পারে</h2>
      <div class="grid" id="moreGrid">${relatedOf(p).map(cardHTML).join("")}</div>
      <div class="pager">
        <a class="prev" href="product.html?id=${prev.id}"><small>← আগের পণ্য</small><b>${esc(prev.name)}</b></a>
        <a class="next" href="product.html?id=${next.id}"><small>পরের পণ্য →</small><b>${esc(next.name)}</b></a>
      </div>
    </section>`;

  wire(p);
}

// ---- Interactions -----------------------------------------------------
function wire(p) {
  // gallery thumbs
  const thumbs = $("#gThumbs");
  if (thumbs) {
    const imgs = imagesOf(p);
    thumbs.addEventListener("click", (e) => {
      const b = e.target.closest(".g-thumb"); if (!b) return;
      $("#gImg").src = imgs[Number(b.dataset.i)];
      thumbs.querySelectorAll(".g-thumb").forEach((t) => t.setAttribute("aria-current", String(t === b)));
    });
  }

  // quantity
  let qty = 1;
  const qVal = $("#qVal");
  const setQty = (n) => { qty = Math.max(1, Math.min(n, 10)); if (qVal) qVal.textContent = qty; };
  if ($("#qMinus")) {
    $("#qMinus").addEventListener("click", () => setQty(qty - 1));
    $("#qPlus").addEventListener("click", () => setQty(qty + 1));
  }

  // buttons
  $("#addBtn").addEventListener("click", () => {
    const n = addToCart(p.id, qty);
    toast(n ? "Added to cart" : "Cart e ar add kora jabe na (max " + MAX_PER_PRODUCT + ")");
  });
  $("#buyBtn").addEventListener("click", () => {
    addToCart(p.id, qty);
    location.href = CHECKOUT_URL;
  });

  // related cards: faka jaygay click korleo product e jabe
  $("#moreGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card && !e.target.closest("a")) location.href = card.dataset.href;
  });
}

if (idx === -1) renderMissing(); else render();
