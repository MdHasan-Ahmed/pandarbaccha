// Home page sections. Data ashe products.js theke (products.js age load korte hobe).
(function () {
  if (typeof PRODUCTS === "undefined") return;

  // ---- Settings -----------------------------------------------------
  const CHECKOUT_URL = "checkout.html";
  const MAX_PER_PRODUCT = 20;                 // cart.js er limit er sathe same
  const CAT_LABEL = { toys: "Toys", clothing: "Clothing", accessories: "Accessories" };
  // -------------------------------------------------------------------

  const money = (n) => "৳" + n.toLocaleString("en-US");
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (s) => document.querySelector(s);

  // ---- 1) Category card e "N টি পণ্য" --------------------------------
  document.querySelectorAll("[data-count-cat]").forEach((el) => {
    const n = PRODUCTS.filter((p) => p.cat === el.dataset.countCat).length;
    el.textContent = n ? n.toLocaleString("bn-BD") + " টি পণ্য" : "";
  });

  // ---- Cart (cart.js er sathe same sessionStorage "cart") ------------
  function readCart() {
    try { const a = JSON.parse(sessionStorage.getItem("cart") || "[]"); return Array.isArray(a) ? a : []; }
    catch (e) { return []; }
  }
  function addToCart(pid) {
    const cart = readCart();
    if (cart.filter((x) => x === pid).length >= MAX_PER_PRODUCT) return false;
    cart.push(pid);
    try { sessionStorage.setItem("cart", JSON.stringify(cart)); } catch (e) {}
    if (window.cartUI) window.cartUI.refresh();
    document.dispatchEvent(new CustomEvent("cart:changed"));
    return true;
  }

  let toastTimer;
  function toast(msg) {
    const t = $("#toast"); if (!t) return;
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
  }

  // ---- Product card (shop page er card er moto) ----------------------
  function cardHTML(p) {
    const im = (p.images && p.images[0]) || p.img;
    const href = `product.html?id=${p.id}`;
    const out = p.stock === false;
    return `
      <article class="card" data-href="${href}">
        <a class="thumb-link" href="${href}" aria-label="${esc(p.name)}">
          <div class="thumb" style="--tint:${p.tint}">
            ${out ? `<span class="badge soldout">স্টক শেষ</span>` : p.badge ? `<span class="badge ${p.badge === "New" ? "new" : ""}">${esc(p.badge)}</span>` : ""}
            ${im ? `<img src="${esc(im)}" alt="${esc(p.name)}" loading="lazy">` : `<span aria-hidden="true">${p.emoji}</span>`}
          </div>
        </a>
        <div class="info">
          <p class="cat">${CAT_LABEL[p.cat] || ""}</p>
          <h3 class="name bn"><a href="${href}">${esc(p.name)}</a></h3>
          <div class="price">${money(p.price)}${p.old ? `<s>${money(p.old)}</s>` : ""}</div>
          <div class="actions">
            <button class="btn g add" type="button" data-id="${p.id}" ${out ? "disabled" : ""}>Add to cart</button>
            <button class="btn r buy" type="button" data-id="${p.id}" ${out ? "disabled" : ""}>Buy now</button>
          </div>
        </div>
      </article>`;
  }

  // Kon section e kon product dekhabe
  const LISTS = {
    // sobcheye notun (boro id) age
    new: () => [...PRODUCTS].sort((a, b) => b.id - a.id),
    // products.js e best: true deya product gulo (products.js er order e). Kono product na thakle section hide hobe
    best: () => PRODUCTS.filter((p) => p.best === true)
  };

  document.querySelectorAll("[data-list]").forEach((box) => {
    const pick = LISTS[box.dataset.list];
    if (!pick) return;
    const limit = Number(box.dataset.limit) || 4;
    const list = pick().slice(0, limit);
    if (!list.length) { box.closest(".home-sec").hidden = true; return; }
    box.innerHTML = list.map(cardHTML).join("");

    box.addEventListener("click", (e) => {
      const add = e.target.closest(".add");
      const buy = e.target.closest(".buy");
      if (!add && !buy) {
        const card = e.target.closest(".card");
        if (card && !e.target.closest("a,button")) location.href = card.dataset.href;
        return;
      }
      const ok = addToCart(Number((add || buy).dataset.id));
      if (buy) { location.href = CHECKOUT_URL; return; }
      toast(ok ? "Added to cart" : "Cart e ar add kora jabe na (max " + MAX_PER_PRODUCT + ")");
    });
  });

  // ---- Customer reviews (reviews.js) ---------------------------------
  (function () {
    const sec = $("#reviews");
    if (!sec || typeof REVIEWS === "undefined" || !Array.isArray(REVIEWS)) return;
    const list = REVIEWS.filter((r) => r && r.name && r.text);
    if (!list.length) return;                       // review nai: section hide thakbe

    const MAX_SHOWN = 6;
    const rate = (r) => Math.min(5, Math.max(1, Math.round(Number(r.rating) || 5)));
    const bnum = (n) => n.toLocaleString("bn-BD");
    const stars = (n) => "★".repeat(n) + "☆".repeat(5 - n);

    const avg = list.reduce((s, r) => s + rate(r), 0) / list.length;
    $("#revSummary").textContent = `${bnum(list.length)} জন গ্রাহকের রিভিউ, গড় রেটিং ${bnum(Math.round(avg * 10) / 10)}/৫`;

    $("#revGrid").innerHTML = list.slice(0, MAX_SHOWN).map((r) => {
      const n = rate(r);
      const prod = r.product ? PRODUCTS.find((p) => p.id === r.product) : null;
      return `
        <li class="rev-card">
          <div class="rev-stars" role="img" aria-label="${n} out of 5">${stars(n)}</div>
          <p class="rev-text bn">${esc(r.text)}</p>
          <div class="rev-who">
            <strong class="bn">${esc(r.name)}</strong>
            ${r.place || r.date ? `<small class="bn">${[r.place, r.date].filter(Boolean).map(esc).join(" · ")}</small>` : ""}
            ${prod ? `<a class="rev-prod bn" href="product.html?id=${prod.id}">পণ্য: ${esc(prod.name)}</a>` : ""}
          </div>
        </li>`;
    }).join("");

    sec.hidden = false;
  })();
})();
