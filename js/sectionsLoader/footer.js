import { loadCSS } from "../helpers/loadCSS.js";

export async function renderFooter() {
    await loadCSS("css/footer.css");

    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `
        <div class="footer-main">
            <div class="footer-brand">
                <a class="footer-logo" href="?page=acasa">SoriToon</a>
                <p data-translate="footer_tagline"></p>
            </div>
            <nav class="footer-links" aria-label="Link-uri rapide">
                <h3 data-translate="footer_quick_links"></h3>
                <a href="?page=acasa" data-translate="footer_home"></a>
                <a href="?page=cum_comand" data-translate="cum_comand"></a>
                <a href="?page=galerie" data-translate="galerie"></a>
                <a href="?page=cine_sunt" data-translate="cine_sunt"></a>
                <a href="?page=reviews" data-translate="footer_reviews"></a>
                <a href="?page=contact" data-translate="contact"></a>
            </nav>
            <div class="footer-policies">
                <h3 data-translate="footer_policies"></h3>
                <a href="legal/terms.txt" target="_blank" rel="noopener noreferrer" data-translate="footer_terms"></a>
                <a href="legal/privacy.txt" target="_blank" rel="noopener noreferrer" data-translate="footer_privacy"></a>
                <a href="legal/cookies.txt" target="_blank" rel="noopener noreferrer" data-translate="footer_cookies"></a>
            </div>
        </div>
        <div class="footer-bottom">
            <span data-translate="footer_copyright"></span>
            <div class="footer-credit footer-owner">
                <span data-translate="footer_owner_label"></span>
                <strong data-translate="footer_owner_name"></strong>
                <nav class="footer-credit-icons" aria-label="Owner contact links">
                    <a href="https://www.instagram.com/tablouri_.personalizate0/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><img src="https://cdn.simpleicons.org/instagram/FE488B" alt="" width="17" height="17" loading="lazy" decoding="async"></a>
                    <a href="https://wa.me/40771767236" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><img src="https://cdn.simpleicons.org/whatsapp/FE488B" alt="" width="17" height="17" loading="lazy" decoding="async"></a>
                    <a href="mailto:sorinaabalt@gmail.com" aria-label="Email"><img src="https://cdn.simpleicons.org/gmail/FE488B" alt="" width="17" height="17" loading="lazy" decoding="async"></a>
                </nav>
            </div>
            <div class="footer-credit footer-developer">
                <span data-translate="footer_developer_prefix"></span>
                <strong>Spinzi - Gisca Alin Nicusor</strong>
                <nav class="footer-credit-icons" aria-label="Developer contact links">
                    <a href="https://github.com/Spinzi" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><img src="https://cdn.simpleicons.org/github/FE488B" alt="" width="17" height="17" loading="lazy" decoding="async"></a>
                    <a href="https://guns.lol/spinzi" target="_blank" rel="noopener noreferrer" aria-label="guns.lol"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13.5a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.72M14 10.5a5 5 0 0 0-7.07 0l-3 3A5 5 0 0 0 11 20.57l1.72-1.72M8.5 15.5l7-7"/></svg></a>
                    <a href="mailto:alinnicusorgisca@gmail.com" aria-label="Email"><img src="https://cdn.simpleicons.org/gmail/FE488B" alt="" width="17" height="17" loading="lazy" decoding="async"></a>
                </nav>
            </div>
        </div>
    `;

    document.getElementById("app").appendChild(footer);
}
