const stylesheetRequests = new Map();

export function loadCSS(url) {
    const href = new URL(url, document.baseURI).href;
    if (stylesheetRequests.has(href)) return stylesheetRequests.get(href);

    const existing = [...document.querySelectorAll('link[rel="stylesheet"]')]
        .find((link) => link.href === href);
    if (existing?.sheet) return Promise.resolve(existing);

    const link = existing ?? document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;

    const request = new Promise((resolve, reject) => {
        link.addEventListener("load", () => resolve(link), { once: true });
        link.addEventListener("error", () => {
            stylesheetRequests.delete(href);
            link.remove();
            reject(new Error(`Failed to load stylesheet: ${url}`));
        }, { once: true });
    });

    stylesheetRequests.set(href, request);
    if (!existing) document.head.append(link);
    return request;
}
