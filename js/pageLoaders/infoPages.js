import { get_cache } from "../variables/cache.js";
import { createPageIntro, renderPageFrame } from "./pageFrame.js";
import { renderContact } from "../sectionsLoader/contact.js";
import { renderSection6 } from "../sectionsLoader/section_6.js";
import { loadCSS } from "../helpers/loadCSS.js";

async function loadPageStyles() {
    await loadCSS("css/pages.css");
}

export async function renderContactPage() {
    await loadPageStyles();
    const main = createPageIntro("contact_page_h", "contact_page_intro", "contact-page");
    main.appendChild(await renderContact());

    const note = document.createElement("p");
    note.className = "page-note";
    note.dataset.translate = "contact_page_note";
    main.appendChild(note);

    await renderPageFrame(main);
}

export async function renderOrderingPage() {
    await loadPageStyles();
    const main = createPageIntro("ordering_page_h", "ordering_page_intro", "ordering-page");
    const steps = await get_cache("data/cards/shippingSteps.json");
    const list = document.createElement("ol");
    list.className = "ordering-steps";

    for (const step of steps) {
        const item = document.createElement("li");
        item.innerHTML = `
            <span class="step-number">${list.children.length + 1}</span>
            <div>
                <h3 data-translate="${step.h}"></h3>
                <p data-translate="${step.p}"></p>
            </div>
        `;
        list.appendChild(item);
    }

    main.appendChild(list);

    const notice = document.createElement("p");
    notice.className = "page-notice";
    notice.dataset.translate = "ordering_page_notice";
    main.appendChild(notice);

    const actions = document.createElement("div");
    actions.className = "ordering-page-actions";

    const orderButton = document.createElement("a");
    orderButton.className = "page-cta online-order-button";
    orderButton.href = "?page=comanda";
    orderButton.dataset.translate = "ordering_page_cta";
    actions.appendChild(orderButton);

    const contactButton = document.createElement("a");
    contactButton.className = "page-cta page-cta-secondary";
    contactButton.href = "?page=contact";
    contactButton.dataset.translate = "ordering_page_contact_cta";
    actions.appendChild(contactButton);

    main.appendChild(actions);

    await renderPageFrame(main);
}

export async function renderGalleryPage() {
    await loadPageStyles();
    const main = createPageIntro("gallery_page_h", "gallery_page_intro", "gallery-page");
    const gallery = await get_cache("data/cards/gallery.json");
    const grid = document.createElement("div");
    grid.className = "gallery-grid";

    for (const art of gallery) {
        const card = document.createElement("button");
        card.className = "gallery-card";
        card.type = "button";
        card.dataset.action = "openArt";
        card.dataset.id = art.id;
        card.setAttribute("aria-label", `Deschide ${art.id}`);
        card.innerHTML = `
            <img src="${art.image}" alt="${art.title || art.id}" loading="lazy">
            <span data-translate="gallery_art_label"></span>
            <strong>${art.title || art.id}</strong>
        `;
        grid.appendChild(card);
    }

    main.appendChild(grid);
    await renderPageFrame(main);
}

export async function renderAboutPage() {
    await loadPageStyles();
    const main = createPageIntro("about_page_h", "about_page_intro", "about-page");
    const story = document.createElement("div");
    story.className = "about-story";
    story.innerHTML = `
        <img src="data/images/queen/773217971_2248103179281128_8855315673475727143_n.jpg"
             alt="Portretul Sorinei" loading="lazy">
        <div>
            <section>
                <h3 data-translate="about_story_h"></h3>
                <p data-translate="about_story_p"></p>
            </section>
            <section>
                <h3 data-translate="about_work_h"></h3>
                <p data-translate="about_work_p"></p>
            </section>
        </div>
    `;
    main.appendChild(story);
    await renderPageFrame(main);
}

export async function renderReviewsPage() {
    await loadPageStyles();
    const main = createPageIntro("reviews_page_h", "reviews_page_intro", "reviews-page");
    main.appendChild(await renderSection6());
    await renderPageFrame(main);
}
