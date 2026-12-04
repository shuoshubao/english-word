// 学习进度持久化与导入导出
// 结构: { version: 1, exportedAt: 秒级时间戳, books: { [bookId]: { [日期]: { [单词]: { status?, star? } } } } }
// - status: 'known'(认识) | 'unknown'(不认识), 二者互斥
// - star: true 表示收藏
// - 同一天一个词只保留一条记录; status 和 star 都不存在时该词的当日记录删除
const STORAGE_KEY = 'EnglishWord:progress';

export const PROGRESS_VERSION = 1;

const isValidStatus = status => status === 'known' || status === 'unknown';

// 清洗一条记录: 只保留合法的 status/star; 两者都没有返回 null
const sanitizeRecord = record => {
    const status = isValidStatus(record?.status) ? record.status : null;
    const star = record?.star === true;
    if (!status && !star) {
        return null;
    }
    return {
        ...(status ? { status } : {}),
        ...(star ? { star } : {})
    };
};

// 清洗整棵 books 树, 丢弃非法/空记录
const cleanBooks = books => {
    if (!books || typeof books !== 'object' || Array.isArray(books)) {
        return {};
    }
    const cleaned = {};
    Object.entries(books).forEach(([bookId, days]) => {
        Object.entries(days ?? {}).forEach(([date, words]) => {
            Object.entries(words ?? {}).forEach(([word, record]) => {
                const sanitized = sanitizeRecord(record);
                if (!sanitized) {
                    return;
                }
                const target = ((cleaned[bookId] ??= {})[date] ??= {});
                target[word] = { ...target[word], ...sanitized };
            });
        });
    });
    return cleaned;
};

const readLocal = () => {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    } catch {
        return null;
    }
};

// 读取本地进度
export const loadState = () => cleanBooks(readLocal()?.books);

export const saveState = books => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: PROGRESS_VERSION, books }));
    } catch (error) {
        console.error('本地进度保存失败', error);
    }
};

export const clearState = async () => {
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch {
        // ignore
    }
};

export const buildBackupContent = state => {
    return JSON.stringify({
        app: '背单词',
        version: PROGRESS_VERSION,
        exportedAt: Math.floor(Date.now() / 1000),
        books: state.books
    });
};

// 校验并清洗导入内容(本地文件或云端备份), 无效时抛错
export const parseBackup = content => {
    const data = typeof content === 'string' ? JSON.parse(content) : content;
    if (!data || typeof data !== 'object' || !data.books) {
        throw new Error('invalid');
    }
    return {
        version: PROGRESS_VERSION,
        exportedAt: Number.isFinite(data.exportedAt) ? data.exportedAt : Math.floor(Date.now() / 1000),
        books: cleanBooks(data.books)
    };
};
