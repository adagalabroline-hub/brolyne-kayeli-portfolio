/* =========================================================
   BROLYNE KAYELI
   PORTFOLIO INTERACTIONS
========================================================= */

"use strict";


/* =========================================================
   01. ELEMENT REFERENCES
========================================================= */

const gallery = document.querySelector("#gallery");
const filters = document.querySelector("#filters");

const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightbox-img");
const lightboxCaption = document.querySelector("#lightbox-caption");
const closeLightbox = document.querySelector(".close-lightbox");

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#primary-navigation");


/* =========================================================
   02. APPLICATION STATE
========================================================= */

let items = [];
let active = "All";
let currentIndex = 0;

const categories = [
    "All",
    "Branding",
    "Graphic Design",
    "Campaigns",
    "Advertising & Editorial",
    "Photography",
    "Retouching"
];


/* =========================================================
   03. HTML SAFETY
========================================================= */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);

}


/* =========================================================
   04. CATEGORY FILTERS
========================================================= */

function renderFilters() {

    if (!filters) return;

    filters.innerHTML = categories.map(category => `
        <button
            type="button"
            class="filter-btn ${category === active ? "active" : ""}"
            data-filter="${escapeHTML(category)}"
            aria-pressed="${category === active}"
        >
            ${escapeHTML(category)}
        </button>
    `).join("");


    filters.querySelectorAll(".filter-btn").forEach(button => {

        button.addEventListener("click", () => {

            active = button.dataset.filter;

            renderFilters();
            renderGallery();

        });

    });

}


/* =========================================================
   05. PORTFOLIO GALLERY
========================================================= */

function renderGallery() {

    if (!gallery) return;

    const shown = items
        .map((item, index) => ({
            ...item,
            originalIndex: index
        }))
        .filter(item =>
            active === "All" || item.category === active
        );


    if (!shown.length) {

        gallery.innerHTML = `
            <div class="empty">
                No images in this category yet.
                More selected work can be added here.
            </div>
        `;

        return;

    }


    gallery.innerHTML = shown.map(item => `

        <article
            class="work-card"
            data-index="${item.originalIndex}"
        >

            <button
                class="work-card-button"
                type="button"
                aria-label="View ${escapeHTML(item.title)}"
            >

                <img
                    src="${escapeHTML(item.src)}"
                    alt="${escapeHTML(item.title)}"
                    loading="lazy"
                >

                <div class="card-info">

                    <div>

                        <h3>${escapeHTML(item.title)}</h3>

                        <p>${escapeHTML(item.category)}</p>

                    </div>

                    <span aria-hidden="true">↗</span>

                </div>

            </button>

        </article>

    `).join("");


    gallery.querySelectorAll(".work-card-button").forEach(button => {

        button.addEventListener("click", () => {

            const index = Number(
                button.closest(".work-card").dataset.index
            );

            openLightbox(index);

        });

    });


    /* Handle missing portfolio images */

    gallery.querySelectorAll("img").forEach(img => {

        img.addEventListener("error", () => {

            img.style.display = "none";

            const card = img.closest(".work-card");

            if (card) {
                card.classList.add("image-error");
            }

        });

    });

}


/* =========================================================
   06. LIGHTBOX
========================================================= */

function openLightbox(index) {

    if (!items.length || !lightbox) return;

    currentIndex = index;

    updateLightbox();

    if (!lightbox.open) {

        lightbox.showModal();

    }

}


function updateLightbox() {

    const item = items[currentIndex];

    if (!item) return;

    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;

    lightboxCaption.textContent =
        `${item.title} · ${item.category}`;

}


function showNextImage() {

    if (!items.length) return;

    currentIndex = (currentIndex + 1) % items.length;

    updateLightbox();

}


function showPreviousImage() {

    if (!items.length) return;

    currentIndex =
        (currentIndex - 1 + items.length) % items.length;

    updateLightbox();

}


/* =========================================================
   07. LIGHTBOX EVENTS
========================================================= */

if (closeLightbox && lightbox) {

    closeLightbox.addEventListener("click", () => {

        lightbox.close();

    });

}


if (lightbox) {

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {

            lightbox.close();

        }

    });

}


document.addEventListener("keydown", event => {

    if (!lightbox || !lightbox.open) return;

    if (event.key === "ArrowRight") {

        showNextImage();

    }

    if (event.key === "ArrowLeft") {

        showPreviousImage();

    }

});


/* =========================================================
   08. MOBILE NAVIGATION
========================================================= */

if (menuToggle && nav) {

    menuToggle.addEventListener("click", () => {

        const isOpen = nav.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });


    nav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            nav.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation"
            );

        });

    });

}


/* =========================================================
   09. PORTFOLIO MANIFEST
========================================================= */

async function loadPortfolio() {

    if (!gallery) return;

    try {

        const response = await fetch("assets/manifest.json");

        if (!response.ok) {

            throw new Error(
                `Portfolio manifest could not be loaded: ${response.status}`
            );

        }


        const data = await response.json();


        if (!Array.isArray(data)) {

            throw new Error(
                "Portfolio manifest has an invalid structure."
            );

        }


        items = data.filter(item =>

            item &&
            typeof item.src === "string" &&
            typeof item.title === "string" &&
            typeof item.category === "string"

        );


        renderFilters();
        renderGallery();


        console.info(
            `Portfolio loaded successfully: ${items.length} projects.`
        );


    } catch (error) {

        console.error("Portfolio loading error:", error);

        gallery.innerHTML = `

            <div class="empty">

                The portfolio gallery could not load.

                Please refresh the page or check the published assets.

            </div>

        `;

    }

}


/* =========================================================
   10. INITIALISE
========================================================= */

loadPortfolio();