export const cache = {};
const pendingRequests = new Map();

export async function get_cache(url) {
    if (Object.hasOwn(cache, url)) return cache[url];
    if (pendingRequests.has(url)) return pendingRequests.get(url);

    const request = (async () => {
        const resp = await fetch(url);
        if (!resp.ok) throw new Error(`Failed to fetch "${url}" (${resp.status})`);
        const data = await resp.json();
        cache[url] = data;
        return data;
    })();

    pendingRequests.set(url, request);
    try {
        return await request;
    } finally {
        pendingRequests.delete(url);
    }
}
