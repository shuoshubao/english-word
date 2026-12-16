const Name = 'dict-data';

const cache = new Map();

const fetchJson = url => {
    if (!cache.has(url)) {
        cache.set(
            url,
            fetch(url).then(res => res.json())
        );
    }
    return cache.get(url);
};

const getUnpkgUrl = (version, path) => {
    if (process.env.NODE_ENV === 'development') {
        return `http://localhost:3000/${path}`;
    }
    return `https://unpkg.com/${Name}@${version}/${path}`;
};

const getJsDelivrUrl = (version, path) => {
    return `https://cdn.jsdelivr.net/npm/${Name}@${version}/${path}`;
};

export const fetchDictData = async path => {
    const { version } = await fetchJson(`https://unpkg.com/${Name}/package.json`);
    return fetchJson(getUnpkgUrl(version, path));
};
