import { loadCSS } from "../helpers/loadCSS.js";


export async function renderSection6(){
    console.log("Starting section 6...");
        
    await loadCSS("css/sections/section_6.css");

    const section = document.createElement("section");
    section.className = "section_6";
    section.id = "reviews";
    section.innerHTML = `
        <h3 data-translate="s_6_h"></h3>
        <article class="review-placeholder">
            <p data-translate="review_placeholder"></p>
            <span data-translate="review_author_placeholder"></span>
        </article>
    `;

    return section;

    console.log("Finished section 6.");
}
