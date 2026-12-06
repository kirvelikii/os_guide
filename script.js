"use strict";

// Общая навигация для всех страниц OS Guide.
document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".mobile-menu-toggle");
    const nav = document.querySelector(".main-nav");
    if (!toggle || !nav) return;

    const mobile = window.matchMedia("(max-width: 960px)");
    const setOpen = (open) => {
        nav.classList.toggle("active", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    };
    const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

    toggle.addEventListener("click", () => setOpen(!isOpen()));
    nav.addEventListener("click", (event) => {
        if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("click", (event) => {
        if (isOpen() && !nav.contains(event.target) && !toggle.contains(event.target)) {
            setOpen(false);
        }
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && isOpen()) {
            setOpen(false);
            toggle.focus();
        }
    });
    const onViewportChange = () => {
        const focusWasInMenu = nav.contains(document.activeElement);
        setOpen(false);
        if (mobile.matches && focusWasInMenu) toggle.focus();
    };
    if (mobile.addEventListener) mobile.addEventListener("change", onViewportChange);
    else mobile.addListener(onViewportChange);

    setOpen(false);
    document.documentElement.classList.add("nav-ready");
});
