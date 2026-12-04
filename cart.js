// Shob page e floating cart icon + cart panel (checkout.html e lage na)
// Product list ashe products.js theke. products.js ke eta r age load korte hobe.
(function () {
  if (typeof PRODUCTS === "undefined") return;

  const BY_ID = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
  const money = (n) => "৳" + n.toLocaleString("en-US");

  // Cart = sessionStorage "cart" (product id er array, repeat hole quantity)
  function read() {
    try {
      const a = JSON.parse(sessionStorage.getItem("cart") || "[]");
      return Array.isArray(a) ? a.filter((id) => BY_ID[id]) : [];
    } catch (e) { return []; }
  }
  function write(a) {
    try { sessionStorage.setItem("cart", JSON.stringify(a)); } catch (e) {}
  }

  // Icon + panel er HTML page e boshano
  const holder = document.createElement("div");
  holder.innerHTML = `
    <button class="float-cart" id="floatCart" type="button" aria-label="Open cart" hidden>
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h2l2.2 11h11l2-8H6.5"/></svg>
      <span id="floatCount">0</span>
    </button>
    <div class="drawer-overlay" id="overlay" hidden></div>
    <aside class="drawer" id="drawer" aria-label="Your cart" aria-hidden="true">
      <div class="drawer-head">
        <h2 class="bn">আপনার কার্ট</h2>
        <button class="drawer-close" id="drawerClose" type="button" aria-label="Close cart">&times;</button>
      </div>
      <div class="drawer-items" id="drawerItems"></div>
      <div class="drawer-foot">
        <div class="drawer-total"><span class="bn">সাবটোটাল</span><b id="drawerTotal">৳0</b></div>
        <a class="btn g drawer-checkout" href="checkout.html">Checkout</a>
      </div>
    </aside>`;
  while (holder.firstChild) document.body.appendChild(holder.firstChild);

  const floatBtn = document.getElementById("floatCart");
  const floatCount = document.getElementById("floatCount");
  const drawer = document.getElementById("drawer");
  const overlay = document.getElementById("overlay");
  const itemsEl = document.getElementById("drawerItems");
  const totalEl = document.getElementById("drawerTotal");

  function render() {
    const cart = read();
    const counts = {};
    cart.forEach((id) => { counts[id] = (counts[id] || 0) + 1; });
    const ids = Object.keys(counts);
    let total = 0;

    floatBtn.hidden = cart.length === 0;
    floatCount.textContent = cart.length;

    itemsEl.innerHTML = ids.length ? ids.map((id) => {
      const p = BY_ID[id], n = counts[id];
      total += p.price * n;
      return `
        <div class="d-item">
          <div class="th" style="--tint:${p.tint}" aria-hidden="true">${p.img ? `<img src="${p.img}" alt="">` : p.emoji}</div>
          <div>
            <p class="nm">${p.name}</p>
            <span class="unit">${money(p.price)}</span>
          </div>
          <div class="side">
            <span class="line">${money(p.price * n)}</span>
            <div class="d-qty">
              <button type="button" data-act="dec" data-id="${p.id}" aria-label="Decrease quantity">&minus;</button>
              <output>${n}</output>
              <button type="button" data-act="inc" data-id="${p.id}" aria-label="Increase quantity">+</button>
            </div>
          </div>
        </div>`;
    }).join("") : `<p class="drawer-empty bn">কার্ট খালি</p>`;

    totalEl.textContent = money(total);
    if (cart.length === 0) close();
  }

  function open() {
    if (read().length === 0) return;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    overlay.hidden = false;
    document.body.classList.add("no-scroll");
  }
  function close() {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    overlay.hidden = true;
    document.body.classList.remove("no-scroll");
  }

  floatBtn.addEventListener("click", open);
  overlay.addEventListener("click", close);
  document.getElementById("drawerClose").addEventListener("click", close);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

  itemsEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    const id = Number(b.dataset.id);
    const cart = read();
    if (b.dataset.act === "inc") {
      if (cart.filter((x) => x === id).length < 20) cart.push(id);
    } else {
      const i = cart.indexOf(id);
      if (i > -1) cart.splice(i, 1);
    }
    write(cart);
    render();
    // shop.js ke jaanano, jate tar nijer cart o ek thake
    document.dispatchEvent(new CustomEvent("cart:changed"));
  });

  // Back button diye phire ashle abar ager cart dekhabe
  window.addEventListener("pageshow", render);

  // shop.js theke use korar jonno
  window.cartUI = { refresh: render, open: open };

  render();
})();