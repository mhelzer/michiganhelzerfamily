/*
    Michigan Helzer Family
    Centralized Navigation
    Version 1.6
*/

const navigationLinks = [
    { label: "Home", url: "index.html" },
    { label: "Our History", url: "index.html#history" },
    { label: "German Origins", url: "german-origins.html" },
    { label: "The Great Migration", url: "great-migration.html" },
    { label: "Life in Norka", url: "life-in-norka.html" },
    { label: "Journey to America", url: "journey-to-america.html" },
    { label: "The Michigan Years", url: "michigan-years.html" },
    { label: "Family Genealogy", url: "family-genealogy.html" },
    { label: "Our Vision", url: "index.html#vision" },
    { label: "Research", url: "index.html#research" }
];

function buildNavigation() {
    const nav = document.querySelector(
        'nav[aria-label="Main navigation"]'
    );

    if (!nav) return;

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    const currentHash = window.location.hash;

    const fragment = document.createDocumentFragment();

    navigationLinks.forEach(item => {
        const link = document.createElement("a");

        link.href = item.url;
        link.textContent = item.label;

        if (item.url === currentPage + currentHash ||
            (item.url === "family-genealogy.html" && /^person-.+\.html$/.test(currentPage))) {
            link.setAttribute("aria-current", "page");
        }

        fragment.appendChild(link);
    });

    nav.replaceChildren(fragment);
}

document.addEventListener("DOMContentLoaded", buildNavigation);
window.addEventListener("hashchange", buildNavigation);



