const CAT_LABEL = { toys: "Toys", clothing: "Clothing", accessories: "Accessories" };
const bn = (n) => "৳" + n.toLocaleString("en-US");

// Buy now ey page e niye jabe. Tomar checkout/order page er link ekhane dao.
const CHECKOUT_URL = "checkout.html";

const $ = (s) => document.querySelector(s);
const grid = $("#grid"), empty = $("#empty"), count = $("#count");
const state = { cat: "all", q: "", sort: "featured" };

const urlCat = new URLSearchParams(location.search).get("cat");
if (CAT_LABEL[urlCat]) state.cat = urlCat;

function render() {
  let list = PRODUCTS.filter((p) =>
    (state.cat === "all" || p.cat === state.cat) &&
    p.name.toLowerCase().includes(state.q.trim().toLowerCase())
  );
  if (state.sort === "low") list.sort((a, b) => a.price - b.price);
  if (state.sort === "high") list.sort((a, b) => b.price - a.price);
  if (state.sort === "new") list.sort((a, b) => b.id - a.id);

  grid.innerHTML = list.map((p) => `
    <article class="card" data-href="product.html?id=${p.id}">
      <a class="thumb-link" href="product.html?id=${p.id}" aria-label="${p.name}">
      <div class="thumb" style="--tint:${p.tint}">
        ${p.stock === false ? `<span class="badge soldout">স্টক শেষ</span>` : p.badge ? `<span class="badge ${p.badge === "New" ? "new" : ""}">${p.badge}</span>` : ""}
        ${(p.images && p.images[0]) || p.img ? `<img src="${(p.images && p.images[0]) || p.img}" alt="${p.name}" loading="lazy">` : `<span aria-hidden="true">${p.emoji}</span>`}
      </div>
      </a>
      <div class="info">
        <p class="cat">${CAT_LABEL[p.cat]}</p>
        <h3 class="name bn"><a href="product.html?id=${p.id}">${p.name}</a></h3>
        <div class="price">${bn(p.price)}${p.old ? `<s>${bn(p.old)}</s>` : ""}</div>
        <div class="actions">
          <button class="btn g add" type="button" data-id="${p.id}" ${p.stock === false ? "disabled" : ""}>Add to cart</button>
          <button class="btn r buy" type="button" data-id="${p.id}" ${p.stock === false ? "disabled" : ""}>Buy now</button>
        </div>
      </div>
    </article>`).join("");

  empty.hidden = list.length > 0;
  count.textContent = `${list.length} products`;
  document.querySelectorAll(".chip").forEach((c) =>
    c.setAttribute("aria-pressed", String(c.dataset.cat === state.cat)));

  // keep nav highlight + URL in sync with the chip
  if (window.setNavActive) window.setNavActive(state.cat);
  const u = new URL(location.href);
  if (state.cat === "all") u.searchParams.delete("cat");
  else u.searchParams.set("cat", state.cat);
  history.replaceState(null, "", u);
}

// Cart (in memory + sessionStorage guarded)
let cart = [];
try { cart = JSON.parse(sessionStorage.getItem("cart") || "[]"); } catch (e) {}
const updateCart = () => {
  const n = cart.length;
  $("#cartCount").textContent = n;
  $("#cartCount").hidden = n === 0;
  try { sessionStorage.setItem("cart", JSON.stringify(cart)); } catch (e) {}
  if (window.cartUI) window.cartUI.refresh();
};

// cart.js er panel theke quantity bodlale shop.js er cart o update hobe
function reloadCart() {
  try { cart = JSON.parse(sessionStorage.getItem("cart") || "[]"); } catch (e) { cart = []; }
  $("#cartCount").textContent = cart.length;
  $("#cartCount").hidden = cart.length === 0;
}
document.addEventListener("cart:changed", reloadCart);
window.addEventListener("pageshow", reloadCart);
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

$("#chips").addEventListener("click", (e) => {
  const c = e.target.closest(".chip"); if (!c) return;
  state.cat = c.dataset.cat; render();
});
$("#search").addEventListener("input", (e) => { state.q = e.target.value; render(); });
$("#sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
$("#reset").addEventListener("click", () => {
  state.cat = "all"; state.q = ""; $("#search").value = ""; render();
});

grid.addEventListener("click", (e) => {
  const add = e.target.closest(".add");
  const buy = e.target.closest(".buy");
  if (!add && !buy) {
    // card er faka jaygay click korle product page e jabe
    const card = e.target.closest(".card");
    if (card && !e.target.closest("a,button")) location.href = card.dataset.href;
    return;
  }

  cart.push(Number((add || buy).dataset.id));
  updateCart();

  if (buy) { location.href = CHECKOUT_URL; return; }
  toast("Added to cart");
});

// Nav bar "Buy now": cart e kichu thakle checkout e niye jay
$("#navBuy").addEventListener("click", () => {
  if (!cart.length) { toast("Your cart is empty. Add a product first"); return; }
  location.href = CHECKOUT_URL;
});

render(); updateCart();

// Nav bar "Cart": cart e kichu thakle panel khole
$("#cartBtn").addEventListener("click", () => {
  if (!cart.length) { toast("Your cart is empty. Add a product first"); return; }
    if (window.cartUI) window.cartUI.open();
});
