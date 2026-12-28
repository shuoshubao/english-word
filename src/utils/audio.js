// 发音: 统一经 vercel 代理(fetch+blob 播放), 规避第三方域无 CORS 头与媒体 Range 请求问题.
// 单词按设置走有道 dictvoice 或百度 gettts; 例句按设置走百度智能云或豆包 TTS
import { Modal } from 'antd';
import { DEFAULT_VOICE, DEFAULT_VOICE_UK } from '@/utils/doubao-tts';
import { getSentenceTtsSource, hasSentenceTtsConfig, readSentenceTtsInfo, synthesizeSentence } from '@/utils/sentence-tts';
import { getVoiceSource } from '@/utils/settings';

const PROXY = 'https://truethy.vercel.app';
// 词典音源原生区分英美音: 有道 type=1 英 / type=2 美, 百度翻译 lan=uk / lan=en
const youdaoUrl = (word, accent) => `${PROXY}/youdao/dictvoice?audio=${encodeURIComponent(word)}&type=${accent === 'uk' ? 1 : 2}`;
const baiduTranslateUrl = (word, accent) => `${PROXY}/fanyi/gettts?lan=${accent === 'uk' ? 'uk' : 'en'}&text=${encodeURIComponent(word)}&spd=3&source=web`;

let current = null; // 当前播放中的 Audio
let generation = 0; // 播放代次, 停止后递增以丢弃仍在下载中的旧音频
const blobCache = new Map(); // url -> objectURL(同一 URL 复用, 不重复请求; 会话内保留, 不 revoke)
const inflight = new Set(); // 正在下载的去重, 连点同一句只发一次

const stopCurrent = () => {
    if (current) {
        try {
            current.pause();
        } catch {
            // ignore
        }
        current = null;
    }
};

// 停止当前播放, 并作废尚未返回的下发请求
export const stopAudio = () => {
    generation += 1;
    stopCurrent();
};

// 统一播放: key 命中缓存直接播; load() 负责产出音频 blob
const playByKey = async (key, load, onEnd, onError) => {
    try {
        stopCurrent();
        const token = generation;
        let objectUrl = blobCache.get(key);
        if (!objectUrl) {
            if (inflight.has(key)) {
                return; // 正在下载同一句, 忽略连点
            }
            inflight.add(key);
            let blob;
            try {
                blob = await load();
                // 空音频 blob 会让浏览器对 blob: 发起的 Range 请求返回 416 (ERR_REQUEST_RANGE_NOT_SATISFIABLE)
                if (!blob || !blob.size) {
                    throw new Error('音频内容为空');
                }
            } catch (error) {
                inflight.delete(key);
                console.warn('音频加载失败', error);
                if (onError) {
                    onError(error);
                }
                if (onEnd) {
                    onEnd();
                }
                return;
            }
            objectUrl = URL.createObjectURL(new Blob([blob], { type: 'audio/mpeg' }));
            blobCache.set(key, objectUrl);
            inflight.delete(key);
        }
        if (token !== generation) {
            return;
        }
        const audio = new Audio(objectUrl);
        current = audio;
        const finish = () => {
            if (current === audio) {
                current = null;
            }
            if (onEnd) {
                onEnd();
            }
        };
        audio.onended = finish;
        audio.onerror = finish;
        await audio.play();
    } catch (error) {
        console.warn('发音播放失败', error);
        if (onError) {
            onError(error);
        }
        if (onEnd) {
            onEnd();
        }
    }
};

const play = (url, onEnd) =>
    playByKey(
        url,
        async () => {
            const res = await fetch(url);
            if (!res.ok) {
                throw new Error(`HTTP ${res.status}`);
            }
            return res.blob();
        },
        onEnd
    );

// 播放已缓存的 objectURL, 复用同一套播放状态管理(供组件级缓存命中时直接播放)
export const playBuffer = (objectUrl, onEnd) => {
    stopCurrent();
    const audio = new Audio(objectUrl);
    current = audio;
    const finish = () => {
        if (current === audio) {
            current = null;
        }
        if (onEnd) {
            onEnd();
        }
    };
    audio.onended = finish;
    audio.onerror = finish;
    audio.play().catch(finish);
};

// 单词发音设置里的 TTS 来源 -> 句子 TTS 的音源
const WORD_TTS_SOURCES = {
    'baidu-tts': 'baidu',
    'doubao-tts': 'doubao'
};

const ttsCredentials = (source, info) =>
    source === 'doubao' ? `${info.apiKey}|${info.voice || ''}|${info.speed ?? 0}` : `${info.apiKey}|${info.secretKey}|${info.voice || 0}|${info.speed ?? 5}`;

// 百度 TTS 音色不标注口音, 未单独配置时用两个默认英文音色区分英/美
const BAIDU_WORD_VOICES = { uk: 3, us: 5 };

// 单词发音音色: 优先取按口音单独配置的 voiceUk / voiceUs, 未配置时回退
const wordVoiceOf = (source, info, accent) => {
    const saved = accent === 'uk' ? info.voiceUk : info.voiceUs;
    if (saved !== undefined && saved !== null && saved !== '') {
        return saved;
    }
    if (source === 'doubao') {
        return accent === 'uk' ? DEFAULT_VOICE_UK : info.voice || DEFAULT_VOICE;
    }
    return BAIDU_WORD_VOICES[accent] ?? BAIDU_WORD_VOICES.us;
};

const ttsWordKey = (source, accent, info, word) => `word-${source}-${accent}-${ttsCredentials(source, info)}-${word}`;

// 校验句子 TTS 配置, 未配置时提示并返回空
export const checkSentenceTtsConfig = (sourceOverride) => {
    const source = sourceOverride || getSentenceTtsSource();
    const info = readSentenceTtsInfo(source);
    if (!hasSentenceTtsConfig(source, info)) {
        Modal.error({
            title: '未配置TTS',
            content: `请先到「我的 - 句子发音」配置${source === 'baidu' ? '百度TTS' : '豆包TTS'}的必填项`
        });
        return null;
    }
    return { source, info };
};

// 英文句子(例句/调试句)朗读: 按当前音源走百度或豆包, 失败不回退
// 缓存由 playByKey 统一处理, key 含音源+凭证+音色+语速+文本, 命中不再请求接口.
export const speakSentence = (text, onEnd, onError, sourceOverride) => {
    if (!text) {
        if (onEnd) {
            onEnd();
        }
        return;
    }
    const config = checkSentenceTtsConfig(sourceOverride);
    if (!config) {
        if (onEnd) {
            onEnd();
        }
        return;
    }
    const { source, info } = config;
    const key = `tts-${source}-${ttsCredentials(source, info)}-${text}`;
    playByKey(key, () => synthesizeSentence(text, source, info), onEnd, onError);
};

// SSML 朗读(逐字母等): 复用句子 TTS 的凭证校验和缓存, 但单独标记缓存避免与纯文本混淆
export const speakSsml = (ssml, onEnd, onError, sourceOverride) => {
    if (!ssml) {
        if (onEnd) {
            onEnd();
        }
        return;
    }
    const config = checkSentenceTtsConfig(sourceOverride);
    if (!config) {
        if (onEnd) {
            onEnd();
        }
        return;
    }
    const { source, info } = config;
    // 百度 SSML 语速固定为 0, 缓存 key 用标记与其他语速隔离
    const speedMark = source === 'baidu' ? 'spd0' : 'default';
    const key = `ssml-${source}-${speedMark}-${ttsCredentials(source, info)}-${ssml}`;
    playByKey(key, () => synthesizeSentence(ssml, source, info, { ssml: true }), onEnd, onError);
};

// 四种音源都区分英美音: 词典音源在 URL 上区分, TTS 音源按口音取对应音色
const speakWordByTts = (word, accent, source, onEnd, onError) => {
    const info = readSentenceTtsInfo(source);
    if (!hasSentenceTtsConfig(source, info)) {
        Modal.error({
            title: '未配置TTS',
            content: `请先到「我的 - 单词发音」配置${source === 'baidu' ? '百度TTS' : '豆包TTS'}的必填项`
        });
        if (onEnd) {
            onEnd();
        }
        return;
    }
    const voiceInfo = { ...info, voice: wordVoiceOf(source, info, accent) };
    playByKey(ttsWordKey(source, accent, voiceInfo, word), () => synthesizeSentence(word, source, voiceInfo, { lang: 'en' }), onEnd, onError);
};

// 英文单词发音: accent 为 uk 英音 / us 美音
export const speak = (word, accent = 'us', onEnd, onError) => {
    if (!word) {
        if (onEnd) {
            onEnd();
        }
        return;
    }
    const source = getVoiceSource();
    const ttsSource = WORD_TTS_SOURCES[source];
    if (ttsSource) {
        speakWordByTts(word, accent, ttsSource, onEnd, onError);
        return;
    }
    play(source === 'baidu' ? baiduTranslateUrl(word, accent) : youdaoUrl(word, accent), onEnd);
};
