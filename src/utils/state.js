// 学习进度: { books: { [bookId]: { [日期]: { [单词]: { status?, star? } } } } }
// - status: 'known'(认识) | 'unknown'(不认识), 互斥
// - star: true 表示收藏
// - 同一天一个词只保留一条记录; status 和 star 都不存在时删除该词的当日记录
// - index 是派生索引(不持久化): { [bookId]: { [word]: { ...record, date } } }, 每个词取最近一天
import { clearState, loadState, saveState } from '@/utils/storage';

let state = { books: {} };
let index = {};
let ready = false;
let readyPromise = null;
const listeners = new Set();

const pad = value => String(value).padStart(2, '0');

const localDate = () => {
    const now = new Date();
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

const notify = () => listeners.forEach(listener => listener(state));

// 产生新的 state 引用以触发 useSyncExternalStore 重新渲染
const commit = () => {
    state = { ...state };
    saveState(state.books);
    notify();
};

const hasState = record => Boolean(record && (record.status || record.star));

// 获取/创建今天的记录; 首次创建时继承最近一天的标记, 避免只改一个字段时把另一个字段丢掉
const todayRecord = (bookId, word) => {
    const date = localDate();
    const book = state.books[bookId] ?? (state.books[bookId] = {});
    const day = book[date] ?? (book[date] = {});
    const record = day[word] ?? (day[word] = {});
    const latest = index[bookId]?.[word];
    if (latest?.date && latest.date !== date) {
        if (!record.status && latest.status) {
            record.status = latest.status;
        }
        if (!record.star && latest.star) {
            record.star = true;
        }
    }
    return { date, record };
};

// 记录变空时, 把这个单词从当天(以及空日期/空书)删除
const removeWordIfEmpty = (bookId, date, word) => {
    const day = state.books[bookId]?.[date];
    if (day && !hasState(day[word])) {
        delete day[word];
        if (!Object.keys(day).length) {
            delete state.books[bookId][date];
            if (!Object.keys(state.books[bookId]).length) {
                delete state.books[bookId];
            }
        }
    }
};

// 重建单个词的索引: 从最近的一天往前找
const reindexWord = (bookId, word) => {
    const dates = Object.keys(state.books[bookId] ?? {}).sort();
    for (let i = dates.length - 1; i >= 0; i -= 1) {
        const record = state.books[bookId][dates[i]][word];
        if (record) {
            index[bookId] ??= {};
            index[bookId][word] = { ...record, date: dates[i] };
            return;
        }
    }
    if (index[bookId]) {
        delete index[bookId][word];
        if (!Object.keys(index[bookId]).length) {
            delete index[bookId];
        }
    }
};

const rebuildIndex = () => {
    index = {};
    Object.entries(state.books).forEach(([bookId, days]) => {
        Object.keys(days)
            .sort()
            .forEach(date => {
                index[bookId] ??= {};
                Object.entries(days[date]).forEach(([word, record]) => {
                    index[bookId][word] = { ...record, date };
                });
            });
    });
};

export const getState = () => state;

export const getIndex = () => index;

export const isReady = () => ready;

// 单词当前状态(取最近一天): { status?, star?, date } | null
export const getWordProgress = (bookId, word) => index[bookId]?.[word] ?? null;

export const filterWordsByProgress = (words, filter) => {
    if (filter === 'all') {
        return words;
    }
    return words.filter(({ bookId, word }) => {
        const progress = getWordProgress(bookId, word);
        if (filter === 'star') {
            return Boolean(progress?.star);
        }
        if (filter === 'unread') {
            return !progress?.status;
        }
        return progress?.status === filter;
    });
};

export const whenReady = () => {
    if (!readyPromise) {
        readyPromise = (async () => {
            try {
                state = { books: await loadState() };
                rebuildIndex();
            } catch (error) {
                console.error('学习进度读取失败', error);
            }
            ready = true;
            notify();
        })();
    }
    return readyPromise;
};

export const subscribe = listener => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

// 设置认识/不认识; status 为 null 表示取消当前标记
export const setKnowledge = (bookId, word, status) => {
    if (!bookId || !word) {
        return;
    }
    const date = localDate();
    if (status === 'known' || status === 'unknown') {
        todayRecord(bookId, word).record.status = status;
    } else {
        const record = state.books[bookId]?.[date]?.[word];
        if (record) {
            delete record.status;
            removeWordIfEmpty(bookId, date, word);
        }
    }
    reindexWord(bookId, word);
    commit();
};

// 收藏/取消收藏
export const toggleStar = (bookId, word) => {
    if (!bookId || !word) {
        return;
    }
    const { date, record } = todayRecord(bookId, word);
    if (record.star) {
        delete record.star;
    } else {
        record.star = true;
    }
    removeWordIfEmpty(bookId, date, word);
    reindexWord(bookId, word);
    commit();
};

// 合并导入的进度: 同一天同一词以导入内容为准, 本地独有的记录保留
export const merge = imported => {
    const books = imported?.books;
    if (!books || typeof books !== 'object') {
        return;
    }
    Object.entries(books).forEach(([bookId, days]) => {
        Object.entries(days ?? {}).forEach(([date, words]) => {
            Object.entries(words ?? {}).forEach(([word, record]) => {
                const status = record?.status === 'known' || record?.status === 'unknown' ? record.status : null;
                const star = record?.star === true;
                if (!status && !star) {
                    return;
                }
                const book = state.books[bookId] ?? (state.books[bookId] = {});
                const day = book[date] ?? (book[date] = {});
                day[word] = {
                    ...(day[word] ?? {}),
                    ...(status ? { status } : {}),
                    ...(star ? { star: true } : {})
                };
            });
        });
    });
    rebuildIndex();
    commit();
};

// 汇总一本 books 树(每个词取最近一天): 已认识/不认识/收藏数量
export const summarizeProgress = books => {
    const latest = {};
    Object.entries(books ?? {}).forEach(([bookId, days]) => {
        Object.keys(days)
            .sort()
            .forEach(date => {
                Object.entries(days[date]).forEach(([word, record]) => {
                    (latest[bookId] ??= {})[word] = record;
                });
            });
    });
    const summary = { known: 0, unknown: 0, star: 0 };
    Object.values(latest).forEach(words => {
        Object.values(words).forEach(record => {
            if (record.status === 'known') {
                summary.known += 1;
            } else if (record.status === 'unknown') {
                summary.unknown += 1;
            }
            if (record.star) {
                summary.star += 1;
            }
        });
    });
    return summary;
};

export const reset = async () => {
    await clearState();
    state = { books: {} };
    index = {};
    notify();
};
