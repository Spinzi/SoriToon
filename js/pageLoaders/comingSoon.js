import { renderHeader } from "../sectionsLoader/header.js";
import { renderComingSoon } from "../sectionsLoader/comingSoon.js";
import { renderFooter } from "../sectionsLoader/footer.js";

export async function renderComingSoonPage(){
    await renderHeader();
    await renderComingSoon();
    await renderFooter();
}
