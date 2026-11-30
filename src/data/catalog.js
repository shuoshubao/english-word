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

// 最新版本号
export const getLatestVersion = async () => {
    const response = await fetch(`${CDN}/${PACKAGE}/package.json`);
    const pkg = await response.json();
    return pkg.version;
};

// meta 条目 -> 词书对象(id 与 meta.json 路径一致, 不含 .json 后缀)
const toBook = item => {
    const [prefix, file] = item.path.split('/');
    const name = file.replace(/\.json$/, '');
    const isCet6 = prefix === 'cet' && name.split('-')[0] === '6';
    const stage = prefix === 'cet' ? (isCet6 ? 'CET6' : 'CET4') : STAGE_BY_PREFIX[prefix];
    const category = prefix === 'cet' ? (isCet6 ? 'cet6' : 'cet4') : CATEGORY_BY_PREFIX[prefix];
    return {
        id: item.path.replace(/\.json$/, ''),
        title: item.title,
        wordCount: item.count,
        path: item.path,
        stage,
        category
    };
};

// 词书目录
export const getVocabularyCatalog = async () => {
    const version = await getLatestVersion();
    const response = await fetch(`${CDN}/${PACKAGE}@${version}/books/meta.json`);
    const meta = await response.json();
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
    const response = await fetch(`${CDN}/${PACKAGE}@${version}/words/${book.path}`);
    const wordMap = await response.json();
    return Object.values(wordMap).map(item => ({
        ...item,
        id: `${book.category}__${item.word}`,
        bookId: book.id,
        category: book.category,
        categoryLabel: book.stage
    }));
};
