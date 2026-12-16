import { normalizeKey } from '@/utils/memory';
import { getIndex, getWordProgress, whenReady } from '@/utils/state';
import { ensureBookWords } from '@/utils/words';

const matched = (progress, scope) => (scope === 'star' ? Boolean(progress?.star) : progress?.status === scope);

// 收藏/生词只加载确实有标记的词书, 不必把整个词库拉下来
const bookIdsOf = scope => {
    const index = getIndex();
    return Object.keys(index).filter(bookId => Object.values(index[bookId]).some(item => matched(item, scope)));
};

// 范围 -> 词条列表; 跨词书时按单词去重, 与默写记录跨书共享的 key 保持一致
export const loadScopeWords = async (scope, bookId) => {
    await whenReady();
    const bookIds = scope === 'book' ? (bookId ? [bookId] : []) : bookIdsOf(scope);
    const lists = await Promise.all(bookIds.map(ensureBookWords));
    const seen = new Set();
    const words = [];
    lists.forEach(item1 => {
        item1.forEach(item2 => {
            const key = normalizeKey(item2.word);
            if (seen.has(key)) {
                return;
            }
            if (scope !== 'book' && !matched(getWordProgress(item2.bookId, item2.word), scope)) {
                return;
            }
            seen.add(key);
            words.push(item2);
        });
    });
    return words;
};
