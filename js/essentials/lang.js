import { get_cache } from "../variables/cache.js";

export async function loadLanguage(){

    console.log("Starting loadLanguage in website");

    const lang = localStorage.getItem("lang") ?? "ro";
    document.documentElement.lang = lang;


    try {
        const result = await get_cache(`data/translations/${lang}.json`);

        document.querySelectorAll("[data-translate]").forEach((el)=>{
            const translation = (result[el.dataset.translate] ?? "Missing translation")
                .replaceAll("{year}", String(new Date().getFullYear()));
            el.innerHTML = translation;
        });

        document.querySelectorAll("[data-translate-aria-label]").forEach((el) => {
            el.setAttribute("aria-label", result[el.dataset.translateAriaLabel] ?? "");
        });

    } catch (error) {
        console.error(error.message);
    }

    console.log("Finished loadLanguage");
}
