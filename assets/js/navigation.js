const header = document.querySelector(".site-header");
const toggle = header.querySelector(".menu-toggle");
const nav = header.querySelector("nav");
const join = header.querySelector(".join");
const compact = window.matchMedia("(max-width: 1023px)");

function closeMenu() {
    toggle.setAttribute("aria-expanded", "false");
}

function updateLayout() {
    closeMenu();
    // Keep keyboard focus order aligned with the visible controls.
    if (compact.matches) {
        header.insertBefore(join, toggle);
    } else {
        header.append(join);
    }
}

toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
        toggle.focus();
    }
});

document.addEventListener("click", event => {
    if (!toggle.contains(event.target)) closeMenu();
});

document.addEventListener("focusin", event => {
    if (!nav.contains(event.target) && event.target !== toggle) closeMenu();
});

compact.addEventListener("change", updateLayout);
window.addEventListener("pageshow", closeMenu);
updateLayout();
toggle.hidden = false;
