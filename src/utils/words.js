// 词库数据访问: 全部词书都在 unpkg 上, 按需异步加载后缓存在内存.
// getBookWords 只返回已加载的缓存; 需要 ensureBookWords / ensureStages 先加载.
import { getVocabularyCatalog, loadBookWords } from '@/data/catalog';

const bookCache = {};
const pendingLoads = {};

// 同步取某本词书(仅已加载的); 未加载返回空数组
export const getBookWords = bookId => bookCache[bookId] ?? [];

// 异步确保某本词书已加载; 返回该书单词. 并发调用复用同一个请求.
export const ensureBookWords = async bookId => {
    if (!Object.hasOwn(bookCache, bookId)) {
        pendingLoads[bookId] ??= loadBookWords(bookId);
        try {
            bookCache[bookId] = await pendingLoads[bookId];
        } finally {
            delete pendingLoads[bookId];
        }
    }
    return bookCache[bookId];
};

// 异步确保若干阶段的全部词书已加载; 单本失败不影响其它
export const ensureStages = async stageList => {
    const catalog = await getVocabularyCatalog();
    const ids = catalog.filter(book => stageList.includes(book.stage)).map(book => book.id);
    await Promise.all(
        ids.map(id =>
            ensureBookWords(id).catch(error => {
                console.warn('词书加载失败', id, error);
                return null;
            })
        )
    );
};

// 基于已加载的词书构建索引: { byId, byStage }. 不触发下载.
export const getWordIndex = async () => {
    const catalog = await getVocabularyCatalog();
    const byId = {};
    const byStage = {};
    catalog.forEach(book => {
        byStage[book.stage] ??= [];
        const words = bookCache[book.id];
        if (!words) {
            return;
        }
        const stageIds = new Set(byStage[book.stage].map(word => word.id));
        words.forEach(word => {
            byId[word.id] = word;
            if (!stageIds.has(word.id)) {
                stageIds.add(word.id);
                byStage[book.stage].push(word);
            }
        });
    });
    return { byId, byStage };
};
