import { renderHeader } from "../sectionsLoader/header.js";
import { renderSection1 } from "../sectionsLoader/section_1.js";
import { renderSection2 } from "../sectionsLoader/section_2.js";
import { renderSection3 } from "../sectionsLoader/section_3.js";
import { renderSection4 } from "../sectionsLoader/section_4.js";
import { renderSection5 } from "../sectionsLoader/section_5.js";
import { renderSection6 } from "../sectionsLoader/section_6.js";
import { renderSection7 } from "../sectionsLoader/section_7.js";
import { renderContact } from "../sectionsLoader/contact.js";
import { renderFooter } from "../sectionsLoader/footer.js";
import { loadCSS } from "../helpers/loadCSS.js";
import { loadScript } from "../helpers/loadScript.js";

const homeStyles = [
    "css/header.css",
    "css/sections/section_1.css",
    "css/sections/section_2.css",
    "css/sections/section_3.css",
    "css/sections/section_4.css",
    "css/sections/section_5.css",
    "css/sections/section_6.css",
    "css/sections/section_7.css",
    "css/sections/contact.css",
    "css/footer.css"
];

export async function renderHome(){

    await Promise.all([
        ...homeStyles.map(loadCSS),
        loadCSS("https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.css"),
        loadScript("https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.js")
    ]);

    await renderHeader();

    await renderSection1();

    await renderSection2();

    await renderSection3();

    await renderSection4();

    await renderSection5();

    document.getElementById("app").appendChild(await renderSection6());

    await renderSection7();

    document.getElementById("app").appendChild(await renderContact());

    await renderFooter();
    
}
