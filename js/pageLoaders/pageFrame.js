import { renderHeader } from "../sectionsLoader/header.js";
import { renderFooter } from "../sectionsLoader/footer.js";

export async function renderPageFrame(main) {
    await renderHeader();
    document.getElementById("app").appendChild(main);
    await renderFooter();
}

export function createPageIntro(titleKey, introKey, className) {
    const main = document.createElement("main");
    main.className = `content-page ${className}`;

    const intro = document.createElement("div");
    intro.className = "content-page-intro";
    intro.innerHTML = `
        <h2 data-translate="${titleKey}"></h2>
        <p data-translate="${introKey}"></p>
    `;

    main.appendChild(intro);
    return main;
}
