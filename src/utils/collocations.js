// 固定搭配: 自带释义, 不依赖词书; 进度归属到 collocation 伪书
import collocationData from '@/data/collocations/index.json';
import { getWordProgress } from '@/utils/state';
import * as stateStore from '@/utils/state';

const COLLOCATION_BOOK_ID = 'collocation';

export const listCollocationLevels = () => collocationData.map(item => item.level);

export const loadCollocationLevel = level => {
    const group = collocationData.find(item => item.level === level);
    if (!group) {
        return [];
    }
    return group.phrases.map(item => {
        return {
            ...item,
            id: `collocation__${item.word}`,
            bookId: COLLOCATION_BOOK_ID,
            phonetic: '',
            partOfSpeech: 'phrase',
            examples: []
        };
    });
};

export const listCollocationsWithStats = async () => {
    await stateStore.whenReady();
    return collocationData.map(group => {
        let known = 0;
        let unknown = 0;
        group.phrases.forEach(item => {
            const progress = getWordProgress(COLLOCATION_BOOK_ID, item.word);
            if (progress?.status === 'known') {
                known += 1;
            } else if (progress?.status === 'unknown') {
                unknown += 1;
            }
        });
        const count = group.phrases.length;
        return { level: group.level, count, known, unknown, unread: count - known - unknown };
    });
};
