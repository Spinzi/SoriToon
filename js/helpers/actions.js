import { loadLanguage } from "../essentials/lang.js";
import { get_cache } from "../variables/cache.js";
import { openModal } from "./modal.js";
import { setTheme } from "../essentials/theme.js";
export async function initAction(){

    document.addEventListener("click", async (event) => {

        const target = event.target.closest("[data-action]");
        const settings = document.querySelector(".header-settings");
        if (settings && !settings.contains(event.target)) {
            settings.classList.remove("is-open");
            settings.querySelector(".header-settings-toggle")?.setAttribute("aria-expanded", "false");
        }

        if(target){

            const action = target.dataset.action;

            if(action.startsWith("share-")){
                let share = action.slice(6);
                
                if(navigator.share){
                    navigator.share({
                        url: share
                    });
                }else{
                    navigator.clipboard.writeText(share);
                }
                
                return;
            }

            if(action.startsWith("goto-")){
                let goto = action.slice(5);
                console.log(goto);
                window.location.href = goto;
                return;
            }

            switch(action){
                case "toggleLanguage": {
                    const nextLanguage = (localStorage.getItem("lang") ?? "ro") === "ro" ? "en" : "ro";
                    localStorage.setItem("lang", nextLanguage);
                    document.documentElement.lang = nextLanguage;
                    document.querySelectorAll('[data-action="toggleLanguage"]').forEach((button) => {
                        button.querySelector("span").dataset.translate = nextLanguage === "ro" ? "language_switch_en" : "language_switch_ro";
                    });
                    document.querySelectorAll(".header-settings").forEach((menu) => {
                        menu.classList.remove("is-open");
                        menu.querySelector(".header-settings-toggle")?.setAttribute("aria-expanded", "false");
                    });
                    await loadLanguage();
                    break;
                }
                case "toggleTheme": {
                    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
                    setTheme(nextTheme);
                    document.querySelectorAll('[data-action="toggleTheme"]').forEach((button) => {
                        button.querySelector("span").dataset.translate = nextTheme === "dark" ? "theme_switch_light" : "theme_switch_dark";
                    });
                    document.querySelectorAll(".header-settings").forEach((menu) => {
                        menu.classList.remove("is-open");
                        menu.querySelector(".header-settings-toggle")?.setAttribute("aria-expanded", "false");
                    });
                    await loadLanguage();
                    break;
                }
                case "toggleSettingsMenu": {
                    const isOpen = target.closest(".header-settings").classList.toggle("is-open");
                    target.setAttribute("aria-expanded", String(isOpen));
                    break;
                }
                case "header_toggle_button":
                    document.querySelector(".hamburger_section").classList.toggle("active");
                    document.querySelector(".hamburger").classList.toggle("active");
                    console.log("activating");
                    break;
                case "closeModal":
                    document.getElementById("modal_overlay").classList.toggle('active');
                    break;
                case "openArt":
                    const id = target.dataset.id;
                    const data = await get_cache("data/cards/gallery.json");
                    const item = data.find(item => item.id === id);
                    console.log(item);
                    await openModal([
                        {
                            type:"img",
                            src:item.image
                        },
                        {
                            type:"buttons",
                            buttons:[
                                {
                                    translate: "distribuie",
                                    action: `share-/?page=galerie&id=${item.id}`,
                                },
                                {
                                    translate: "vezi_in_galerie",
                                    action: "goto-?page=galerie",
                                }
                            ]
                        }
                    ]);
                    loadLanguage();
                    break;
            }
        }else{
            console.log("Did not find data-action on click");
            console.log(event.target);
        }


    });

}
