// ---- Settings (ekhane change koro) -------------------------------------
const DELIVERY = { dhaka: 60, outside: 120 };       // FAQ er charge
const ORDER_EMAIL = "pandarbacchabd@gmail.com";       // order email ekhane jabe
const PAY_NUMBERS = { bkash: "+880 1686307545", nagad: "+880 1686307545" };  // bKash ar Nagad number
// Google Apps Script "Web app" URL (.../exec) ekhane boshao. Khali rakhle email app khulbe.
const ORDER_ENDPOINT = "https://script.google.com/macros/s/AKfycbw7BvgAaz07T3iUnHnLBDiU1p-6Br7CDfoy7Whtzd33_Kl_IwXg8izFLU39f6HJmeen/exec";
// -------------------------------------------------------------------------
const BY_ID = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
const money = (n) => "৳" + n.toLocaleString("en-US");
const $ = (s) => document.querySelector(s);

const form = $("#orderForm"), emptyBox = $("#emptyBox"), done = $("#done");
const itemsEl = $("#items"), formNote = $("#formNote");

// Cart: shop.js e sessionStorage "cart" = product id er array (repeat hole quantity)
let qty = {};
try {
  JSON.parse(sessionStorage.getItem("cart") || "[]").forEach((id) => {
    if (BY_ID[id]) qty[id] = (qty[id] || 0) + 1;
  });
} catch (e) {}

function saveCart() {
  const flat = Object.entries(qty).flatMap(([id, n]) => Array(n).fill(Number(id)));
  try { sessionStorage.setItem("cart", JSON.stringify(flat)); } catch (e) {}
}

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

const area = () => form.elements.area.value;
const subtotal = () => Object.entries(qty).reduce((s, [id, n]) => s + BY_ID[id].price * n, 0);

function render() {
  const ids = Object.keys(qty);
  emptyBox.hidden = ids.length > 0;
  form.hidden = ids.length === 0;
  if (!ids.length) return;

  itemsEl.innerHTML = ids.map((id) => {
    const p = BY_ID[id], n = qty[id];
    return `
      <div class="item">
        <div class="th" style="--tint:${p.tint}" aria-hidden="true">${p.img ? `<img src="${p.img}" alt="">` : p.emoji}</div>
        <div>
          <p class="nm">${p.name}</p>
          <span class="unit">${money(p.price)}</span>
        </div>
        <div class="side">
          <span class="line">${money(p.price * n)}</span>
          <div class="qty">
            <button type="button" data-act="dec" data-id="${id}" aria-label="Decrease quantity">&minus;</button>
            <output>${n}</output>
            <button type="button" data-act="inc" data-id="${id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
      </div>`;
  }).join("");

  const sub = subtotal(), fee = DELIVERY[area()];
  $("#sub").textContent = money(sub);
  $("#fee").textContent = money(fee);
  $("#total").textContent = money(sub + fee);
    updatePay();
}

// delivery fee label
document.querySelectorAll("[data-fee]").forEach((el) => { el.textContent = money(DELIVERY[el.dataset.fee]); });

itemsEl.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const id = b.dataset.id;
  if (b.dataset.act === "inc") qty[id] = Math.min((qty[id] || 0) + 1, 20);
  else {
    qty[id] -= 1;
    if (qty[id] <= 0) delete qty[id];
  }
  saveCart(); render();
});
form.elements.area.forEach((r) => r.addEventListener("change", render));

// bKash / Nagad: number ar taka dekhano, TrxID lagbe
const PAY_NAME = { bkash: "বিকাশ", nagad: "নগদ" };
function updatePay() {
  const p = form.elements.pay.value;
  const on = p === "bkash" || p === "nagad";
  $("#payInfo").hidden = !on;
  form.elements.trxid.required = on;
  if (!on) return;
  $("#payName").textContent = PAY_NAME[p];
  $("#payNum").textContent = PAY_NUMBERS[p];
  $("#payAmt").textContent = money(subtotal() + DELIVERY[area()]);
}
form.elements.pay.forEach((r) => r.addEventListener("change", updatePay));

// ---- Order pathano -----------------------------------------------------
const PAY_LABEL = { cod: "Cash on Delivery", bkash: "bKash", nagad: "Nagad" };
const AREA_LABEL = { dhaka: "ঢাকার ভিতরে", outside: "ঢাকার বাইরে" };

function buildOrder() {
  const f = form.elements;
  const sub = subtotal(), fee = DELIVERY[area()];
  return {
    id: "PB-" + Date.now().toString(36).toUpperCase().slice(-6),
    name: f.name.value.trim(),
    phone: f.phone.value.trim(),
    address: f.address.value.trim(),
    note: f.note.value.trim(),
    area: area(),
    pay: f.pay.value,
        trxid: f.pay.value === "cod" ? "" : f.trxid.value.trim(),
    items: Object.entries(qty).map(([id, n]) => ({ name: BY_ID[id].name, qty: n, price: BY_ID[id].price })),
    subtotal: sub, fee, total: sub + fee
  };
}

function orderText(o) {
  return [
    `Order ${o.id}`,
    ``,
    `Name: ${o.name}`,
    `Phone: ${o.phone}`,
    `Address: ${o.address}`,
    `Area: ${AREA_LABEL[o.area]}`,
    `Payment: ${PAY_LABEL[o.pay]}`,
        o.trxid ? `TrxID: ${o.trxid}` : null,
    o.note ? `Note: ${o.note}` : null,
    ``,
    ...o.items.map((i) => `${i.name} x ${i.qty} = ${money(i.price * i.qty)}`),
    ``,
    `Subtotal: ${money(o.subtotal)}`,
    `Delivery: ${money(o.fee)}`,
    `Total: ${money(o.total)}`
  ].filter((l) => l !== null).join("\n");
}

function mailtoFor(o) {
  return `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent("New order " + o.id)}&body=${encodeURIComponent(orderText(o))}`;
}

function showDone(o, viaEmail) {
  form.hidden = true;
  done.hidden = false;
  $("#doneName").textContent = o.name;
  $("#doneId").textContent = o.id;
  const again = $("#mailAgain");
  if (viaEmail) {
    $("#doneMsg").textContent = "ইমেইল অ্যাপে আপনার অর্ডারটি তৈরি হয়ে গেছে। অর্ডার আমাদের কাছে পৌঁছাতে সেখানে Send চাপুন।";
    again.href = mailtoFor(o);
    again.hidden = false;
  } else {
    $("#doneMsg").textContent = "আপনার অর্ডারটি কনফার্ম করা হয়েছে। আমরা শীঘ্রই ফোনে যোগাযোগ করব।";
    again.hidden = true;
  }
  qty = {}; saveCart();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  formNote.hidden = true;
  if (!form.checkValidity()) { form.reportValidity(); return; }
    if (form.elements.pay.value !== "cod" && !/^[A-Za-z0-9]{6,20}$/.test(form.elements.trxid.value.trim())) {
    formNote.textContent = "সঠিক ট্রানজেকশন আইডি (TrxID) দিন। এতে শুধু অক্ষর ও সংখ্যা থাকবে।";
    formNote.hidden = false;
    form.elements.trxid.focus();
    return;
  }

  const o = buildOrder();
  const btn = form.querySelector(".confirm");

    if (ORDER_ENDPOINT) {
    const token = (form.elements["cf-turnstile-response"] || {}).value || "";
    if (!token) {
      formNote.textContent = "একটু অপেক্ষা করুন, যাচাই হচ্ছে। কয়েক সেকেন্ড পর আবার Confirm order চাপুন।";
      formNote.hidden = false;
      return;
    }
    btn.disabled = true; btn.textContent = "Sending...";
    try {
      // text/plain rakhle browser preflight kore na, Apps Script e ey ta lagbe
      const r = await fetch(ORDER_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...o, text: orderText(o), website: form.elements.website.value, token })
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || !data.ok) {
        throw new Error(`${r.status} ${data.error || ""}`.trim());
      }
      showDone(o, false);
    } catch (err) {
      console.error("Order send failed:", err);
      formNote.textContent = "অর্ডার পাঠানো যায়নি। আবার চেষ্টা করুন, অথবা আমাদের ফোন করুন। (" + err.message + ")";
      formNote.hidden = false;
    } finally {
      btn.disabled = false; btn.textContent = "Confirm order";
      if (window.turnstile) window.turnstile.reset();
    }
    return;
  }

  // endpoint nai: email app e prefilled order khule
  showDone(o, true);
  location.href = mailtoFor(o);
});

render();
