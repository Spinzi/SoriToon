import { state } from "../variables/state.js";

import { renderHome } from "../pageLoaders/home.js";
import { renderErr } from "../pageLoaders/err.js";
import { renderComingSoonPage } from "../pageLoaders/comingSoon.js";
import {
    renderAboutPage,
    renderContactPage,
    renderGalleryPage,
    renderOrderingPage,
    renderReviewsPage
} from "../pageLoaders/infoPages.js";

export async function renderPage(){
    switch(state.route.page){

        case "acasa":
            await renderHome();
            break;
        case "cont":
            await renderComingSoonPage();
            break;
        case "cos_cumparaturi":
        case "comanda":
            await renderComingSoonPage();
            break;
        case "cum_comand":
            await renderOrderingPage();
            break;
        case "galerie":
            await renderGalleryPage();
            break;
        case "cine_sunt":
            await renderAboutPage();
            break;
        case "contact":
            await renderContactPage();
            break;
        case "reviews":
            await renderReviewsPage();
            break;
        default:
            await renderErr();
            console.warn(`Unknown page "${state.route.page}"`);

    }
}
