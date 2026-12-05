import { renderHeader } from "../sectionsLoader/header.js";
import { renderPageErr } from "../sectionsLoader/pageErr.js";
import { renderFooter } from "../sectionsLoader/footer.js";

export async function renderErr(){
    await renderHeader();
    await renderPageErr();
    await renderFooter();

}
