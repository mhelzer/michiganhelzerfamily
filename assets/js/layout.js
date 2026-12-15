/*
    Michigan Helzer Family
    Centralized Website Layout
    Version 1.3
    Established December 2026
*/

const siteIdentity = {
    name: "Michigan Helzer Family",
    subtitle: "From Hessen to the Volga to Michigan",
    emblem: "heritage-emblem.webp",
    established: "December 13, 2026",
    domain: "MichiganHelzerFamily.com",
    description: "Genealogy, History and Heritage",
    motto: "Accuracy over Antiquity"
};

function buildHeader() {
    const header = document.querySelector("header");

    if (!header) return;

    header.innerHTML = `
        <a href="index.html">
            <img src="${siteIdentity.emblem}"
                 alt="${siteIdentity.name} Heritage Emblem"
                 class="heritage-emblem">
        </a>

        <h1>${siteIdentity.name}</h1>

        <p class="subtitle">
            ${siteIdentity.subtitle}
        </p>
    `;
}

function buildFooter() {
    const footer = document.querySelector("footer");

    if (!footer) return;

    footer.innerHTML = `
        <p>${siteIdentity.name}</p>
        <p>Established ${siteIdentity.established}</p>
        <p>${siteIdentity.domain}</p>
        <p>${siteIdentity.description}</p>
    `;
}

function buildLayout() {
    buildHeader();
    buildFooter();
}

document.addEventListener("DOMContentLoaded", buildLayout);
