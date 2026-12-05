import { loadCSS } from "../helpers/loadCSS.js";

export async function renderContact() {
    await loadCSS("css/sections/contact.css");

    const section = document.createElement("section");
    section.className = "contact-section";
    section.id = "contact";
    section.innerHTML = `
        <h3 data-translate="contact_h"></h3>
        <p data-translate="contact_intro"></p>
        <div class="contact-options">
            <div class="contact-option">
                <h4 data-translate="contact_instagram"></h4>
                <a class="contact-link" href="https://www.instagram.com/tablouri_.personalizate0/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <span class="contact-value" data-translate="contact_instagram_placeholder"></span>
                    <span class="contact-action" data-translate="contact_action_instagram"></span>
                </a>
            </div>
            <div class="contact-option">
                <h4 data-translate="contact_whatsapp"></h4>
                <a class="contact-link" href="https://wa.me/40771767236" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                    <span class="contact-value" data-translate="contact_whatsapp_placeholder"></span>
                    <span class="contact-action" data-translate="contact_action_whatsapp"></span>
                </a>
            </div>
            <div class="contact-option">
                <h4 data-translate="contact_email"></h4>
                <a class="contact-link" href="mailto:sorinaabalt@gmail.com" aria-label="Email">
                    <span class="contact-value" data-translate="contact_email_placeholder"></span>
                    <span class="contact-action" data-translate="contact_action_email"></span>
                </a>
            </div>
        </div>
    `;

    return section;
}
