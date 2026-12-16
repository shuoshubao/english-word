// 词库目录与词条: 统一走 utils/request.js 从 unpkg 的 dict-data 包加载
import { fetchDictData } from '@/utils/request';

// 阶段展示顺序与 meta.json 一致
export const stages = ['小学', '初中', '高中', '四级', '六级', 'PTE'];

// meta.json 是「阶段 -> 书」两层结构, 展平成书列表
// id = 阶段id/书path, 例如 primary/3-1、cet4/1
export const getVocabularyCatalog = async () => {
    const meta = await fetchDictData('books/meta.json');
    return meta.flatMap(({ id, title, children }) =>
        children.map(book => ({
            ...book,
            id: `${id}/${book.path}`,
            stageId: id,
            stage: title
        }))
    );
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
    const wordMap = await fetchDictData(`words/${book.id}.json`);
    return Object.values(wordMap).map(item => ({
        ...item,
        id: `${book.stageId}__${item.word}`,
        bookId: book.id
    }));
};
