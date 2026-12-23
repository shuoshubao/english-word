import { normalizeKey } from '@/utils/memory';
import { filterWordsByProgress, whenReady } from '@/utils/state';
import { ensureBookWords } from '@/utils/words';
import { ScopeOptions } from './config';

export const uniqueWords = words => {
    const seen = new Set();
    return words.filter(item => {
        const key = normalizeKey(item.word);
        if (seen.has(key)) {
            return false;
        }
        seen.add(key);
        return true;
    });
};

export const loadScopeWords = async bookId => {
    const [words] = await Promise.all([ensureBookWords(bookId), whenReady()]);
    const wordsByScope = {};
    ScopeOptions.forEach(({ value }) => {
        wordsByScope[value] = uniqueWords(filterWordsByProgress(words, value));
    });
    return wordsByScope;
};
