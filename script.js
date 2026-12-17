const gallery = document.querySelector("#gallery");
const filters = document.querySelector("#filters");
const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightbox-img");
const lightboxCaption = document.querySelector("#lightbox-caption");
let items = [];
let active = "All";
const categories = ["All", "Branding", "Graphic Design", "Campaigns", "Advertising & Editorial", "Photography", "Retouching"];

function renderFilters() {
  filters.innerHTML = categories.map(c => `<button class="filter-btn ${c===active?"active":""}" data-filter="${c}">${c}</button>`).join("");
  filters.querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => {
    active = btn.dataset.filter; renderFilters(); renderGallery();
  }));
}
function renderGallery() {
  const shown = items.filter(item => active === "All" || item.category === active);
  if (!shown.length) {
    gallery.innerHTML = `<div class="empty">No images in this category yet. More selected work can be added here.</div>`;
    return;
  }
  gallery.innerHTML = shown.map((item, i) => `
    <article class="work-card" data-index="${items.indexOf(item)}">
      <img src="${item.src}" alt="${item.title}" loading="lazy">
      <div class="card-info"><div><h3>${item.title}</h3><p>${item.category}</p></div><span>↗</span></div>
    </article>`).join("");
  gallery.querySelectorAll(".work-card").forEach(card => card.addEventListener("click", () => {
    const item = items[Number(card.dataset.index)];
    lightboxImg.src = item.src; lightboxImg.alt = item.title;
    lightboxCaption.textContent = `${item.title} · ${item.category}`;
    lightbox.showModal();
  }));
}
fetch("assets/manifest.json").then(r => r.json()).then(data => {
  items = data;
  renderFilters(); renderGallery();
}).catch(() => {
  gallery.innerHTML = `<div class="empty">The work gallery could not load. Check that the assets folder is included when publishing the site.</div>`;
});
document.querySelector(".close-lightbox").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", e => { if (e.target === lightbox) lightbox.close(); });
const toggle = document.querySelector(".menu-toggle");
toggle.addEventListener("click", () => {
  const nav = document.querySelector(".nav");
  nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", nav.classList.contains("open"));
});
document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => document.querySelector(".nav").classList.remove("open")));
