export const ModeOptions = [
    { label: '中译英', value: 'cn2en' },
    { label: '英译中', value: 'en2cn' },
    { label: '混合', value: 'mix' }
];

export const ScopeOptions = [
    { label: '生词', value: 'unknown' },
    { label: '收藏', value: 'star' },
    { label: '未读', value: 'unread' },
    { label: '全部', value: 'all' }
];

export const ModeLabels = { en2cn: '英译中', cn2en: '中译英' };

export const ModeHints = {
    en2cn: '看英文单词写中文释义, 释义由大模型判分',
    cn2en: '看中文释义和发音默写英文单词, 严格比对拼写',
    mix: '两种模式交替出现'
};

// value 为 0 表示当前范围的全部词
export const CountOptions = [
    { label: '10 词', value: 10 },
    { label: '20 词', value: 20 },
    { label: '50 词', value: 50 },
    { label: '全部', value: 0 }
];
