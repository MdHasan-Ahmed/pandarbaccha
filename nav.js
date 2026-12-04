// Highlights the current page in the top nav (all pages).
// On shop.html it also follows the category: Shop All / Toys / Clothing / Accessories.
(function () {
  const links = document.querySelectorAll(".links a");

  // "/shop.html", "/shop" and "/" all become a clean file name
  function fileOf(pathname) {
    let f = pathname.split("/").pop();
    if (!f) f = "index.html";
    if (!f.includes(".")) f += ".html";
    return f;
  }

  const page = fileOf(location.pathname);

  // cat = "all" | "toys" | "clothing" | "accessories" (only matters on shop.html)
  window.setNavActive = function (cat) {
    const current = cat || new URLSearchParams(location.search).get("cat") || "all";

    links.forEach((a) => {
      const url = new URL(a.getAttribute("href"), location.href);
      const sameFile = fileOf(url.pathname) === page;
      let on = sameFile;

      if (sameFile && page === "shop.html") {
        on = (url.searchParams.get("cat") || "all") === current;
      }

      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  };

  window.setNavActive();
})();

// ===== Mobile hamburger menu =====
(function () {
  const nav = document.querySelector("nav");
  const links = nav && nav.querySelector(".links");
  if (!nav || !links) return;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "menu-btn";
  btn.setAttribute("aria-label", "Menu");
  btn.setAttribute("aria-expanded", "false");
  btn.innerHTML = "<span></span>";

  // Button ta logo r nav-er shesh button er majhkhane boshbe
  nav.insertBefore(btn, links.nextSibling);

  function setOpen(open) {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
  }

  btn.addEventListener("click", () => setOpen(!nav.classList.contains("open")));

  // Link e click korle menu bondho hobe
  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });

  // Menu-r baire click korle ba Esc chaple bondho hobe
  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });

  // Desktop size e gele menu reset hobe
  window.addEventListener("resize", () => {
    if (window.innerWidth > 960) setOpen(false);
  });
})();