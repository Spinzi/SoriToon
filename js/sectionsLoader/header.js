import { loadCSS } from "../helpers/loadCSS.js";
import { loadSVG } from "../helpers/loadSVG.js";

export async function renderHeader(){

    await loadCSS("css/header.css");

    console.log("Rendering header");

    const app = document.getElementById("app");

    const hd = document.createElement("header");

    const h_spacer = document.createElement("div");
    h_spacer.classList = "h_spacer";

    //creating two versions of the header in order to offer support for both pc and mobile
    const pc_hd = document.createElement("div");
    pc_hd.classList = "pc_header";
    const mb_hd = document.createElement("div");
    mb_hd.classList = "mb_header";

    const header_title = document.createElement("h1");
    header_title.innerText = "SoriToon";
    header_title.dataset.action = "goto-/";

    const header_links = ["cum_comand", "galerie", "cine_sunt", "contact"];
    
    const ul = document.createElement("ul");

    for(const key in header_links){
        const value = header_links[key];
        const li_el = document.createElement('li');
        const a_el = document.createElement('a');
        a_el.href = `?page=${value}`;
        a_el.dataset.translate = value;
        li_el.appendChild(a_el);
        ul.appendChild(li_el);
    }

    const 
    user_acc = document.createElement("li"),
    user_acc_a = document.createElement("a"),
    user_acc_txt = document.createElement("p"),
    user_acc_logo = document.createElement("img"),
    shopping_cart = document.createElement("li"),
    shopping_cart_a = document.createElement("a"),
    shopping_cart_txt = document.createElement("p"),
    shopping_cart_logo = document.createElement("img");

    user_acc_logo.classList.add("only_pc");
    user_acc_txt.classList.add("only_mobile");

    shopping_cart_logo.classList.add("only_pc");
    shopping_cart_txt.classList.add("only_mobile");

    user_acc_txt.dataset.translate = "cont_utilizator";
    shopping_cart_txt.dataset.translate= "cos_de_cumparaturi";

    user_acc_logo.src = "data/images/icons/user_acc.svg";
    shopping_cart_logo.src = "data/images/icons/shopping_cart.svg";

    user_acc_a.href = "?page=cont";
    user_acc_a.className = "account-link";
    shopping_cart_a.href = "?page=cos_cumparaturi";

    user_acc_a.appendChild(user_acc_logo);
    user_acc_a.appendChild(user_acc_txt);
    shopping_cart_a.appendChild(shopping_cart_logo);
    shopping_cart_a.appendChild(shopping_cart_txt);

    user_acc.appendChild(user_acc_a);
    shopping_cart.appendChild(shopping_cart_a);
    user_acc.className = "account-item";
    shopping_cart.className = "shopping-cart-item";
    shopping_cart_a.className = "shopping-cart-link";

    // Keep the cart entry available so it leads to the work-in-progress page.
    ul.appendChild(user_acc);
    ul.appendChild(shopping_cart);

    const controlsItem = document.createElement("li");
    controlsItem.className = "header-controls header-settings";
    const settingsButton = document.createElement("button");
    settingsButton.type = "button";
    settingsButton.className = "header-settings-toggle";
    settingsButton.dataset.action = "toggleSettingsMenu";
    settingsButton.dataset.translateAriaLabel = "aria_settings";
    settingsButton.setAttribute("aria-expanded", "false");
    settingsButton.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19.14 12.94c.04-.3.06-.61.06-.94s-.02-.64-.06-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.61-.22l-2.39.96a7.28 7.28 0 0 0-1.62-.94l-.36-2.54a.5.5 0 0 0-.5-.42h-3.84a.5.5 0 0 0-.5.42L9.19 5.3c-.59.23-1.13.55-1.62.94l-2.39-.96a.5.5 0 0 0-.61.22L2.65 8.82a.5.5 0 0 0 .12.64L4.8 11.04a6.7 6.7 0 0 0 0 1.92l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32a.5.5 0 0 0 .61.22l2.39-.96c.49.38 1.03.7 1.62.94l.36 2.54a.5.5 0 0 0 .5.42h3.84a.5.5 0 0 0 .5-.42l.36-2.54c.59-.23 1.13-.55 1.62-.94l2.39.96a.5.5 0 0 0 .61-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58ZM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Z"/></svg>`;
    controlsItem.appendChild(settingsButton);

    const settingsMenu = document.createElement("div");
    settingsMenu.className = "settings-menu";
    settingsMenu.setAttribute("aria-label", "Settings");
    const languageButton = document.createElement("button");
    languageButton.type = "button";
    languageButton.className = "header-control settings-menu-item";
    languageButton.dataset.action = "toggleLanguage";
    languageButton.dataset.translateAriaLabel = "aria_switch_language";
    const languageLabel = document.createElement("span");
    languageLabel.dataset.translate = (localStorage.getItem("lang") ?? "ro") === "ro"
        ? "language_switch_en"
        : "language_switch_ro";
    languageButton.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`;
    languageButton.appendChild(languageLabel);

    const themeButton = document.createElement("button");
    themeButton.type = "button";
    themeButton.className = "header-control settings-menu-item";
    themeButton.dataset.action = "toggleTheme";
    themeButton.dataset.translateAriaLabel = "aria_switch_theme";
    const themeLabel = document.createElement("span");
    themeLabel.dataset.translate = document.documentElement.dataset.theme === "dark"
        ? "theme_switch_light"
        : "theme_switch_dark";
    themeButton.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19.2 15.1A8 8 0 0 1 8.9 4.8 8.5 8.5 0 1 0 19.2 15.1Z"/></svg>`;
    themeButton.appendChild(themeLabel);
    settingsMenu.append(languageButton, themeButton);
    controlsItem.appendChild(settingsMenu);
    ul.appendChild(controlsItem);

    //PC VERSION

    const h_cpy = header_title.cloneNode(true);
    pc_hd.appendChild(h_cpy);
    
    const h_s_cpy = h_spacer.cloneNode(true);
    pc_hd.appendChild(h_s_cpy);

    const u_cpy = ul.cloneNode(true);
    pc_hd.appendChild(u_cpy);

    //PHONE UTILS

    const topSection = document.createElement("div");
    topSection.classList = "top_section";

    const hamburgerSection = document.createElement("div");
    hamburgerSection.classList = "hamburger_section";
    
    const dropdownBtn = document.createElement("button");
    const dropdownBtnImg = await loadSVG("data/images/icons/hamburger.svg", ["hamburger"]);

    dropdownBtn.appendChild(dropdownBtnImg);
    dropdownBtn.dataset.action = "header_toggle_button";
    
    topSection.appendChild(header_title);
    topSection.appendChild(h_spacer);
    topSection.appendChild(dropdownBtn);

    hamburgerSection.appendChild(ul);

    //PHONE VERSION

    mb_hd.appendChild(topSection);
    mb_hd.appendChild(hamburgerSection);
    
    hd.appendChild(pc_hd);
    hd.appendChild(mb_hd);

    app.appendChild(hd);
}
