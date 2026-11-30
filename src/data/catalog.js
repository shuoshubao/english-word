// 词库目录: 从 unpkg 上的 dict-data npm 包加载
// 1. 请求 /dict-data/package.json 拿最新版本号
// 2. 请求 /dict-data@{version}/books/meta.json 拿书本信息
// 3. 按需请求 /dict-data@{version}/words/{path} 拿单词详情
const CDN = 'https://unpkg.com';
const PACKAGE = 'dict-data';

// 展示顺序沿用旧版倒序(小学放最后); 词书数据里已没有 PTE
export const stages = ['CET6', 'CET4', '高中', '初中', '小学'];

const STAGE_BY_PREFIX = { primary: '小学', junior: '初中', senior: '高中' };
const CATEGORY_BY_PREFIX = { primary: 'primary', junior: 'middle', senior: 'high' };

const fetchJson = async url => {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`请求词库数据失败: ${response.status} ${url}`);
    }
    return response.json();
};

// 最新版本号
export const getLatestVersion = async () => {
    const pkg = await fetchJson(`${CDN}/${PACKAGE}/package.json`);
    return pkg.version;
};

// meta 条目 -> 词书对象(id 用于路由, category 用于生成单词 id 前缀, count -> wordCount)
const toBook = item => {
    const [prefix, file] = item.path.split('/');
    const name = file.replace(/\.json$/, '');
    const base = { title: item.title, wordCount: item.count, path: item.path };
    if (prefix === 'primary') {
        return { id: `p${name}`, category: CATEGORY_BY_PREFIX.primary, stage: STAGE_BY_PREFIX.primary, ...base };
    }
    if (prefix === 'junior') {
        return { id: `m${name}`, category: CATEGORY_BY_PREFIX.junior, stage: STAGE_BY_PREFIX.junior, ...base };
    }
    if (prefix === 'senior') {
        return { id: `h-${name}`, category: CATEGORY_BY_PREFIX.senior, stage: STAGE_BY_PREFIX.senior, ...base };
    }
    // cet/4-x, cet/6-x
    const level = name.split('-')[0];
    const stage = level === '6' ? 'CET6' : 'CET4';
    const category = level === '6' ? 'cet6' : 'cet4';
    return { id: `cet${name}`, category, stage, ...base };
};

// 词书目录
export const getVocabularyCatalog = async () => {
    const version = await getLatestVersion();
    const meta = await fetchJson(`${CDN}/${PACKAGE}@${version}/books/meta.json`);
    return meta.map(toBook);
};

export const getBookById = async bookId => {
    const catalog = await getVocabularyCatalog();
    return catalog.find(book => book.id === bookId) ?? null;
};

// 拉取一本词书的完整词条, 并补上运行期字段(id/category/categoryLabel)
export const loadBookWords = async bookId => {
    const book = await getBookById(bookId);
    if (!book) {
        return [];
    }
    const version = await getLatestVersion();
    const wordMap = await fetchJson(`${CDN}/${PACKAGE}@${version}/words/${book.path}`);
    return Object.values(wordMap).map(item => ({
        ...item,
        id: `${book.category}__${item.word}`,
        bookId: book.id,
        category: book.category,
        categoryLabel: book.stage
    }));
};
