// 特殊单词: 词条自带释义, 不依赖词书索引; 进度归属到 special 伪书
import specialList from '@/data/special/index.json';
import * as stateStore from '@/utils/state';
import { getWordProgress } from '@/utils/state';

const SPECIAL_BOOK_ID = 'special';

export const loadSpecialCategory = slug => {
    const category = specialList.find(item => item.slug === slug);
    return {
        category: category ?? null,
        words: (category?.words ?? []).map(word => ({ ...word, bookId: SPECIAL_BOOK_ID }))
    };
};

export const listSpecialWithStats = async () => {
    await stateStore.whenReady();
    return specialList.map(category => {
        let known = 0;
        let unknown = 0;
        category.words.forEach(word => {
            const progress = getWordProgress(SPECIAL_BOOK_ID, word.word);
            if (progress?.status === 'known') {
                known += 1;
            } else if (progress?.status === 'unknown') {
                unknown += 1;
            }
        });
        const count = category.words.length;
        return { title: category.title, slug: category.slug, count, known, unknown, unread: count - known - unknown };
    });
};
