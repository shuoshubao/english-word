export const LevelOptions = [
    { label: '全部', value: 'all' },
    { label: '高频词', value: 'high' },
    { label: '中频词', value: 'medium' },
    { label: '基础词', value: 'basic' }
];

export const LevelMeta = {
    high: { label: '高频', color: '#d94f6a', bg: '#fde8ec' },
    medium: { label: '中频', color: '#3b73d6', bg: '#e8f0fe' },
    basic: { label: '基础', color: '#2f9e67', bg: '#e8f7ef' }
};

export const SentenceAbbreviations = new Set(['mr', 'mrs', 'ms', 'dr', 'st', 'jr', 'sr', 'etc', 'u.s', 'u.k', 'a.m', 'p.m', 'vs', 'no']);
