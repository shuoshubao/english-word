import { stages } from '@/data/catalog';
import { normalizeKey, priorityOf } from '@/utils/memory';
import { filterWordsByProgress } from '@/utils/state';
import { useLearningState } from '@/utils/useStore';
import { useMemoryState } from '@/utils/useMemoryStore';
import { useVocabularyCatalog } from '@/utils/useVocabularyCatalog';
import { ensureStages, getBookWords } from '@/utils/words';
import { Button, Card, Empty, Segmented, Select, Spin, Statistic, Tag } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import CardSession from './CardSession';
import { MemoryRecordCard } from './MemoryRecordCard';
import { CountOptions, ModeHints, ModeLabels, ModeOptions, ScopeOptions } from './config';
import { loadScopeWords, uniqueWords } from './words';

const formatDuration = ms => {
    const seconds = Math.round(ms / 1000);
    return seconds >= 60 ? `${Math.floor(seconds / 60)} 分 ${seconds % 60} 秒` : `${seconds} 秒`;
};

export default function Memory() {
    const vocabularyCatalog = useVocabularyCatalog();
    const state = useLearningState();
    const memory = useMemoryState();
    const [stage, setStage] = useState('');
    const [bookId, setBookId] = useState(null);
    const [scope, setScope] = useState('');
    const [wordsByScope, setWordsByScope] = useState(null);
    const [stageBookIds, setStageBookIds] = useState(null);
    const [mode, setMode] = useState('cn2en');
    const [count, setCount] = useState(20);
    const [session, setSession] = useState(null);
    const [sessionKey, setSessionKey] = useState(0);
    const [summary, setSummary] = useState(null);

    const words = wordsByScope?.[scope];

    // 下拉里要直接看到每本书的进度, 所以把当前阶段的书全部加载(有内存缓存)
    useEffect(() => {
        if (!stage) {
            setStageBookIds(null);
            return;
        }
        let alive = true;
        setStageBookIds(null);
        ensureStages([stage]).then(() => {
            if (alive) {
                setStageBookIds(vocabularyCatalog.filter(item => item.stage === stage).map(item => item.id));
            }
        });
        return () => {
            alive = false;
        };
    }, [stage, vocabularyCatalog]);

    // 每本书的进度: 默写记录按单词归一化, 跨词书共享
    const bookStats = useMemo(() => {
        const stats = {};
        (stageBookIds ?? []).forEach(id => {
            const list = uniqueWords(getBookWords(id));
            stats[id] = {
                total: list.length,
                practiced: list.filter(item => memory.words?.[normalizeKey(item.word)]).length,
                unknown: filterWordsByProgress(list, 'unknown').length,
                star: filterWordsByProgress(list, 'star').length,
                unread: filterWordsByProgress(list, 'unread').length,
                known: filterWordsByProgress(list, 'known').length
            };
        });
        return stats;
    }, [stageBookIds, memory, state]);

    const handleChangeBook = value => {
        setBookId(value);
        setScope('');
        setWordsByScope(null);
    };

    const handleChangeStage = value => {
        setStage(value);
        handleChangeBook(null);
    };

    useEffect(() => {
        if (!bookId) {
            return;
        }
        let alive = true;
        const load = async () => {
            const groups = await loadScopeWords(bookId);
            if (alive) {
                setWordsByScope(groups);
            }
        };
        load();
        return () => {
            alive = false;
        };
    }, [bookId]);

    const startSession = (queue, sessionMode) => {
        setSummary(null);
        setSessionKey(key => key + 1);
        setSession({ queue, mode: sessionMode });
    };

    const handleStart = () => {
        if (!words?.length) {
            return;
        }
        const sorted = [...words].sort((first, second) => priorityOf(second.word, mode) - priorityOf(first.word, mode));
        startSession(count ? sorted.slice(0, count) : sorted, mode);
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
                        {wrong.length > 0 && (
                            <Button type="primary" onClick={handleRetryWrong}>
                                错词再练一遍
                            </Button>
                        )}
                        <Button onClick={handleBackToConfig}>返回</Button>
                    </div>
                </Card>
            );
        }
        return <CardSession key={sessionKey} queue={session.queue} mode={session.mode} onBack={handleBackToConfig} onFinish={setSummary} />;
    }

    const bookOptions = vocabularyCatalog
        .filter(item => item.stage === stage)
        .map(item => {
            return { value: item.id, label: item.title, stats: bookStats[item.id] ?? null };
        });
    const scopeOptions = ScopeOptions.map(({ label, value }) => {
        return { value, label: wordsByScope ? `${label} (${wordsByScope[value].length})` : label };
    });

    const settings = (
        <Card title="默写" classNames={{ body: 'max-sm:px-3!' }}>
            <div className="flex flex-col gap-5">
                <div>
                    <div className="mb-2">阶段</div>
                    <Segmented
                        block
                        aria-label="阶段"
                        classNames={{ label: 'px-1!' }}
                        options={stages}
                        value={stage}
                        onChange={handleChangeStage}
                    />
                </div>

                <div>
                    <label className="mb-2 block" htmlFor="memory-book">
                        书籍
                    </label>
                    <Select
                        id="memory-book"
                        showSearch={{ optionFilterProp: 'label' }}
                        className="w-full"
                        placeholder={stage ? '请选择书籍' : '请先选择阶段'}
                        disabled={!stage}
                        loading={!vocabularyCatalog.length || (Boolean(stage) && !stageBookIds)}
                        value={bookId}
                        options={bookOptions}
                        onChange={handleChangeBook}
                        optionRender={option => {
                            const { stats } = option.data;
                            return (
                                <div className="flex flex-col">
                                    <span>{option.data.label}</span>
                                    {stats ? (
                                        <span className="text-xs text-[#666]">
                                            已默写 {stats.practiced}/{stats.total} · 生词 {stats.unknown} · 收藏 {stats.star} · 未读 {stats.unread} · 认识{' '}
                                            {stats.known}
                                        </span>
                                    ) : null}
                                </div>
                            );
                        }}
                    />
                </div>

                <div>
                    <div className="mb-2 flex items-center gap-2">
                        范围
                        {bookId && !wordsByScope && <Spin size="small" />}
                    </div>
                    <Segmented
                        block
                        aria-label="范围"
                        className="max-sm:text-xs!"
                        classNames={{ item: 'max-sm:flex-auto!', label: 'max-sm:px-0.5!' }}
                        disabled={!wordsByScope}
                        value={scope}
                        options={scopeOptions}
                        onChange={setScope}
                    />
                </div>

                {words?.length === 0 && <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="这个范围里没有单词, 请选择其他范围或书籍" />}
                {words?.length > 0 && (
                    <>
                        <div>
                            <div className="mb-2">模式</div>
                            <Segmented block aria-label="模式" value={mode} options={ModeOptions} onChange={setMode} />
                            <div className="mt-2 text-sm text-[#666]">{ModeHints[mode]}</div>
                        </div>

                        <div>
                            <div className="mb-2">数量</div>
                            <Segmented block aria-label="数量" value={count} options={CountOptions} onChange={setCount} />
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <Button type="primary" size="large" onClick={handleStart}>
                                开始默写
                            </Button>
                            <span className="text-sm text-[#666]">本次 {count ? Math.min(count, words.length) : words.length} 词, 优先练习易错和久未默写的词</span>
                        </div>
                    </>
                )}
            </div>
        </Card>
    );

    return (
        <div className="mx-auto flex w-full max-w-xl flex-col gap-3">
            {settings}
            <MemoryRecordCard />
        </div>
    );
}
