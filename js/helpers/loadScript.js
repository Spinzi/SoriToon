const scriptRequests = new Map();

export function loadScript(src) {
    const url = new URL(src, document.baseURI).href;
    if (scriptRequests.has(url)) return scriptRequests.get(url);

    const existing = [...document.scripts].find((script) => script.src === url);
    if (existing?.dataset.loaded === "true") return Promise.resolve(existing);

    const script = existing ?? document.createElement("script");
    const request = new Promise((resolve, reject) => {
        script.addEventListener("load", () => {
            script.dataset.loaded = "true";
            resolve(script);
        }, { once: true });
        script.addEventListener("error", () => {
            scriptRequests.delete(url);
            script.remove();
            reject(new Error(`Failed to load script: ${src}`));
        }, { once: true });
    });

    scriptRequests.set(url, request);
    if (!existing) {
        script.src = url;
        script.async = true;
        document.head.append(script);
    }
    return request;
}
