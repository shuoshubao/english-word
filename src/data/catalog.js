// 词库目录与词条: 统一走 utils/request.js 从 unpkg 的 dict-data 包加载
import { fetchDictData } from '@/utils/request';

// 展示顺序沿用旧版倒序(小学放最后)
export const stages = ['CET6', 'CET4', '高中', '初中', '小学'];

// 词书路径前缀 -> 阶段名 / 单词 id 前缀(单词 id 沿用词根数据的 category__word 格式)
const BOOK_TYPES = {
    primary: { stage: '小学', category: 'primary' },
    junior: { stage: '初中', category: 'middle' },
    senior: { stage: '高中', category: 'high' },
    cet4: { stage: 'CET4', category: 'cet4' },
    cet6: { stage: 'CET6', category: 'cet6' }
};

// cet/4-x、cet/6-x -> cet4/cet6, 其余取路径首段
const typeOf = id => {
    const [prefix, name] = id.split('/');
    return prefix === 'cet' ? `cet${name[0]}` : prefix;
};

// meta 条目 -> 词书对象(id 与 meta.json 路径一致, 不含 .json 后缀)
const toBook = item => {
    const id = item.path.replace(/\.json$/, '');
    return { id, title: item.title, wordCount: item.count, path: item.path, ...BOOK_TYPES[typeOf(id)] };
};

// 词书目录
export const getVocabularyCatalog = async () => {
    const meta = await fetchDictData('books/meta.json');
    return meta.map(toBook);
};

export const getBookById = async bookId => {
    const catalog = await getVocabularyCatalog();
    return catalog.find(book => book.id === bookId) ?? null;
};

// 拉取一本词书的完整词条, 补上运行期字段(id/bookId)
export const loadBookWords = async bookId => {
    const book = await getBookById(bookId);
    if (!book) {
        return [];
    }
    const wordMap = await fetchDictData(`words/${book.path}`);
    return Object.values(wordMap).map(item => ({
        ...item,
        id: `${book.category}__${item.word}`,
        bookId: book.id
    }));
};
