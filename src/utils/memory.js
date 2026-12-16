// 默写记录: { version: 1, words: { [单词]: { logs, stat } } }
// - logs: 每次默写一条, 最多保留最近 10 条
// - stat: 永久累计 { en2cn: [总次数, 正确数], cn2en: [总次数, 正确数], last: 末次时间戳 }
// - 单词 key 归一化为小写, 跨词书共享同一份记录; 释义不落库, 判分时从当前词条取
const StorageKey = 'EnglishWord:memory';
const MaxLogs = 10;
const DayMs = 24 * 60 * 60 * 1000;

// 选词优先级: 错误率占 0.7, 久未默写占 0.3; 没有记录的词固定排中间
const ErrorWeight = 0.7;
const StaleWeight = 0.3;
const StaleDays = 30;
const NewWordPriority = 0.5;

export const MemoryVersion = 1;

let memory = null;
const listeners = new Set();

export const normalizeKey = word => word.trim().toLowerCase();

const emptyStat = () => ({ en2cn: [0, 0], cn2en: [0, 0], last: 0 });

// 产生新的引用以触发 useSyncExternalStore 重新渲染
const commit = () => {
    memory = { ...memory, words: { ...memory.words } };
    localStorage.setItem(StorageKey, JSON.stringify({ version: MemoryVersion, words: memory.words }));
    listeners.forEach(listener => listener(memory));
};

export const getMemory = () => {
    memory ??= JSON.parse(localStorage.getItem(StorageKey)) ?? { words: {} };
    return memory;
};

export const subscribeMemory = listener => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

// 记录一次默写, attempt 形如 { m, a, r: { s, ok, by }, h? }
export const recordAttempt = (word, attempt) => {
    const key = normalizeKey(word);
    const existing = getMemory().words[key] ?? { logs: [], stat: emptyStat() };
    const log = { t: Date.now(), ...attempt };
    const [total, ok] = existing.stat[log.m];
    memory.words[key] = {
        logs: [...existing.logs, log].slice(-MaxLogs),
        stat: {
            ...existing.stat,
            last: log.t,
            [log.m]: [total + 1, ok + (log.r.ok ? 1 : 0)]
        }
    };
    commit();
};

// 选词优先级 0~1, 越大越该先练; mode 传 mix 时按两种模式合计
export const priorityOf = (word, mode) => {
    const record = getMemory().words[normalizeKey(word)];
    if (!record) {
        return NewWordPriority;
    }
    const { en2cn, cn2en, last } = record.stat;
    const [total, ok] = mode === 'mix' ? [en2cn[0] + cn2en[0], en2cn[1] + cn2en[1]] : record.stat[mode];
    const errorRate = total ? 1 - ok / total : 0;
    const stale = last ? Math.min(1, (Date.now() - last) / (StaleDays * DayMs)) : 1;
    return errorRate * ErrorWeight + stale * StaleWeight;
};

// 合并导入的记录: logs 拼接后按时间取最近 10 条, stat 累加
export const mergeMemory = imported => {
    const merged = { ...getMemory().words };
    Object.entries(imported.words).forEach(([key, record]) => {
        const existing = merged[key];
        if (!existing) {
            merged[key] = record;
            return;
        }
        const { en2cn, cn2en, last } = existing.stat;
        merged[key] = {
            logs: [...existing.logs, ...record.logs].sort((first, second) => first.t - second.t).slice(-MaxLogs),
            stat: {
                en2cn: [en2cn[0] + record.stat.en2cn[0], en2cn[1] + record.stat.en2cn[1]],
                cn2en: [cn2en[0] + record.stat.cn2en[0], cn2en[1] + record.stat.cn2en[1]],
                last: Math.max(last, record.stat.last)
            }
        };
    });
    memory.words = merged;
    commit();
};

export const summarizeMemory = words => {
    let total = 0;
    let ok = 0;
    Object.values(words).forEach(item => {
        total += item.stat.en2cn[0] + item.stat.cn2en[0];
        ok += item.stat.en2cn[1] + item.stat.cn2en[1];
    });
    return { words: Object.keys(words).length, total, ok };
};

export const buildMemoryBackup = () => {
    return JSON.stringify({
        app: '背单词',
        kind: 'memory',
        version: MemoryVersion,
        exportedAt: Math.floor(Date.now() / 1000),
        words: getMemory().words
    });
};

export const parseMemoryBackup = content => {
    return typeof content === 'string' ? JSON.parse(content) : content;
};
