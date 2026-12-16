import { priorityOf } from '@/utils/memory';
import { useVocabularyCatalog } from '@/utils/useVocabularyCatalog';
import { Button, Card, Empty, Segmented, Spin, Statistic, Tag } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CardSession from './CardSession';
import { CountOptions, ModeOptions, ScopeOptions } from './config';
import { loadScopeWords } from './words';

const ModeLabels = { en2cn: '英译中', cn2en: '中译英' };

const ModeHints = {
    en2cn: '看英文单词写中文释义, 释义由大模型判分',
    cn2en: '看中文释义和发音默写英文单词, 严格比对拼写',
    mix: '两种模式交替出现'
};

const formatDuration = ms => {
    const seconds = Math.round(ms / 1000);
    return seconds >= 60 ? `${Math.floor(seconds / 60)} 分 ${seconds % 60} 秒` : `${seconds} 秒`;
};

export default function Memory() {
    const [searchParams] = useSearchParams();
    const bookId = searchParams.get('book');
    const vocabularyCatalog = useVocabularyCatalog();
    const [scope, setScope] = useState(bookId ? 'book' : 'unknown');
    const [mode, setMode] = useState('en2cn');
    const [count, setCount] = useState(20);
    const [words, setWords] = useState(null);
    const [session, setSession] = useState(null);
    const [sessionKey, setSessionKey] = useState(0);
    const [summary, setSummary] = useState(null);

    const effectiveScope = scope === 'book' && !bookId ? 'unknown' : scope;
    const scopeOptions = useMemo(() => ScopeOptions.filter(item => item.value !== 'book' || bookId), [bookId]);
    const book = vocabularyCatalog.find(item => item.id === bookId);

    useEffect(() => {
        let alive = true;
        setWords(null);
        const load = async () => {
            const list = await loadScopeWords(effectiveScope, bookId);
            if (alive) {
                setWords(list);
            }
        };
        load();
        return () => {
            alive = false;
        };
    }, [effectiveScope, bookId]);

    const startSession = (queue, sessionMode) => {
        setSummary(null);
        setSessionKey(key => key + 1);
        setSession({ queue, mode: sessionMode });
    };

    const handleStart = () => {
        const sorted = [...words].sort((first, second) => priorityOf(second.word, mode) - priorityOf(first.word, mode));
        startSession(sorted.slice(0, count), mode);
    };

    const handleRetryWrong = () => {
        startSession(
            summary.records.filter(item => !item.ok).map(item => item.record),
            mode
        );
    };

    const handleBackToConfig = () => {
        setSession(null);
        setSummary(null);
    };

    if (session) {
        if (summary) {
            const wrong = summary.records.filter(item => !item.ok);
            const okCount = summary.records.length - wrong.length;
            const percent = summary.records.length ? Math.round((okCount / summary.records.length) * 100) : 0;
            return (
                <Card title="本次小结">
                    <div className="grid grid-cols-3 gap-3">
                        <Statistic className="text-center" title="正确率" value={percent} suffix="%" styles={{ content: { color: '#6652d1' } }} />
                        <Statistic className="text-center" title="答对" value={okCount} styles={{ content: { color: '#52c41a' } }} />
                        <Statistic className="text-center" title="用时" value={formatDuration(summary.duration)} />
                    </div>

                    <div className="mt-4 flex flex-col gap-2">
                        {summary.records.map((item, index) => {
                            return (
                                <div key={index} className="flex flex-wrap items-baseline gap-x-2 text-sm">
                                    <span className="w-6 shrink-0 text-[#666]">{index + 1}</span>
                                    <span className="font-semibold text-[#1f1a33]">{item.record.word}</span>
                                    <Tag>{ModeLabels[item.mode]}</Tag>
                                    <span className={item.ok ? 'text-[#52c41a]' : 'text-[#ff4d4f]'}>{item.s} 分</span>
                                    {!item.ok && item.answer ? <span className="text-[#666]">你写了 {item.answer}</span> : null}
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                        {wrong.length ? (
                            <Button type="primary" onClick={handleRetryWrong}>
                                错词再练一遍
                            </Button>
                        ) : null}
                        <Button onClick={handleBackToConfig}>返回</Button>
                    </div>
                </Card>
            );
        }
        return <CardSession key={sessionKey} queue={session.queue} mode={session.mode} onFinish={setSummary} />;
    }

    return (
        <Card title="默写">
            {words === null ? (
                <div className="py-20 flex justify-center">
                    <Spin />
                </div>
            ) : (
                <div className="flex flex-col gap-5">
                    <div>
                        <div className="mb-2 text-sm text-[#333]">范围</div>
                        <Segmented value={effectiveScope} options={scopeOptions} onChange={setScope} />
                        {effectiveScope === 'book' && book ? (
                            <div className="mt-2 text-sm text-[#666]">
                                {book.stage} · {book.title}
                            </div>
                        ) : null}
                    </div>

                    <div>
                        <div className="mb-2 text-sm text-[#333]">模式</div>
                        <Segmented value={mode} options={ModeOptions} onChange={setMode} />
                        <div className="mt-2 text-sm text-[#666]">{ModeHints[mode]}</div>
                    </div>

                    <div>
                        <div className="mb-2 text-sm text-[#333]">数量</div>
                        <Segmented value={count} options={CountOptions} onChange={setCount} />
                    </div>

                    {words.length ? (
                        <div className="flex flex-wrap items-center gap-3">
                            <Button type="primary" size="large" onClick={handleStart}>
                                开始默写
                            </Button>
                            <span className="text-sm text-[#666]">
                                可用 {words.length} 词, 按错误率和久未默写排序取前 {Math.min(count, words.length)} 个
                            </span>
                        </div>
                    ) : (
                        <Empty description="这个范围里还没有单词" />
                    )}
                </div>
            )}
        </Card>
    );
}
