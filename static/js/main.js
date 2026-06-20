/* =========================
   GLOBAL UTILITIES
========================= */

/* Smooth anchor scrolling (safe + modern) */
document.addEventListener("click", (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;

    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
        e.preventDefault();
        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
});


/* =========================
   NAVBAR ACTIVE STATE
========================= */

function setActiveNavLink() {
    const links = document.querySelectorAll(".navbar a");

    links.forEach(link => {
        if (link.href === window.location.href) {
            link.classList.add("active-link");
        }
    });
}


/* =========================
   PAGE LOADED STATE
========================= */

window.addEventListener("load", () => {
    document.body.classList.add("loaded");
    setActiveNavLink();
});


/* =========================
   TOAST SYSTEM (STACK SAFE)
========================= */

let toastContainer;

function getToastContainer() {
    if (!toastContainer) {
        toastContainer = document.createElement("div");
        toastContainer.style.position = "fixed";
        toastContainer.style.bottom = "25px";
        toastContainer.style.right = "25px";
        toastContainer.style.zIndex = "99999";
        toastContainer.style.display = "flex";
        toastContainer.style.flexDirection = "column";
        toastContainer.style.gap = "10px";
        document.body.appendChild(toastContainer);
    }
    return toastContainer;
}

function showToast(message) {
    const container = getToastContainer();

    const toast = document.createElement("div");
    toast.innerText = message;

    toast.style.background = "#111827";
    toast.style.color = "#fff";
    toast.style.padding = "12px 16px";
    toast.style.borderRadius = "10px";
    toast.style.border = "1px solid rgba(255,255,255,0.08)";
    toast.style.boxShadow = "0 10px 25px rgba(0,0,0,0.4)";
    toast.style.fontSize = "14px";
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    toast.style.transition = "all 0.25s ease";

    container.appendChild(toast);

    requestAnimationFrame(() => {
        toast.style.opacity = "1";
        toast.style.transform = "translateY(0)";
    });

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(10px)";
        setTimeout(() => toast.remove(), 250);
    }, 2500);
}


/* =========================
   COPY EMAIL (CONTACT PAGE)
========================= */

function copyEmail(email) {
    navigator.clipboard.writeText(email)
        .then(() => showToast("Email copied: " + email))
        .catch(() => showToast("Failed to copy email"));
}


/* =========================
   PROJECT FILTER SYSTEM
========================= */

function filterProjects(category) {
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        const tags = card.querySelector(".tags");
        if (!tags) return;

        const text = tags.innerText.toLowerCase();

        const match =
            category === "all" ||
            text.includes(category.toLowerCase());

        card.style.display = match ? "block" : "none";
    });
}


/* =========================
   COUNTER ANIMATION (SMOOTH)
========================= */

function animateCounter(id, target, duration = 1200) {
    const el = document.getElementById(id);
    if (!el) return;

    let start = 0;
    const startTime = performance.now();

    function update(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const value = Math.floor(progress * target);

        el.innerText = value + "+";

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}


/* =========================
   INIT
========================= */

document.addEventListener("DOMContentLoaded", () => {
    animateCounter("projectsCount", 10);
    animateCounter("techCount", 5);
});
