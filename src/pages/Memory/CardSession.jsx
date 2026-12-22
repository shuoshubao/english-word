import { speak } from '@/utils/audio';
import { recordAttempt } from '@/utils/memory';
import { judgeAnswer, referenceOf } from '@/utils/memory-score';
import { CheckCircleFilled, CloseCircleFilled, EyeOutlined, SoundOutlined } from '@ant-design/icons';
import { Button, Input, Progress, Tag, Tooltip } from 'antd';
import { useEffect, useState } from 'react';

const SourceLabels = { exact: '精确匹配', rule: '规则判分', llm: '大模型判分' };

// 提示时把例句里的目标词遮住, 不直接给答案
const maskWord = (text, word) => {
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return text.replace(new RegExp(escaped, 'gi'), '____');
};

const phoneticText = record => {
    return [record.ph_en ? `英 ${record.ph_en}` : '', record.ph_am ? `美 ${record.ph_am}` : ''].filter(Boolean).join('   ');
};

const renderMeanings = record => {
    return referenceOf(record).map((item, index1) => {
        return (
            <div key={index1}>
                <span className="mr-2 text-sm text-[#6652d1]">{item.pos}</span>
                {item.means.join('；')}
            </div>
        );
    });
};

const renderPlayButton = record => {
    return (
        <Tooltip title="播放发音">
            <Button type="text" icon={<SoundOutlined />} onClick={() => speak(record.word, 'us')} />
        </Tooltip>
    );
};

export default function CardSession({ queue, mode, onBack, onFinish }) {
    const [index, setIndex] = useState(0);
    const [answer, setAnswer] = useState('');
    const [result, setResult] = useState(null);
    const [judging, setJudging] = useState(false);
    const [hintUsed, setHintUsed] = useState(false);
    const [showHint, setShowHint] = useState(false);
    const [records, setRecords] = useState([]);
    const [startedAt] = useState(() => Date.now());

    const record = queue[index];
    const cardMode = mode === 'mix' ? (index % 2 === 0 ? 'en2cn' : 'cn2en') : mode;
    const phonetic = phoneticText(record);
    const percent = Math.round(((index + (result ? 1 : 0)) / queue.length) * 100);

    // 中译英靠发音提示拼写, 换卡时自动播一次
    useEffect(() => {
        if (cardMode === 'cn2en') {
            speak(record.word, 'us');
        }
    }, [cardMode, record]);

    const submit = async value => {
        if (judging || result) {
            return;
        }
        setJudging(true);
        const judged = await judgeAnswer(cardMode, value, record);
        recordAttempt(record.word, {
            m: cardMode,
            a: value,
            r: { s: judged.s, ok: judged.ok, by: judged.by },
            ...(hintUsed ? { h: true } : {})
        });
        setResult(judged);
        setRecords(prev => [...prev, { record, mode: cardMode, answer: value, hintUsed, ...judged }]);
        setJudging(false);
    };

    const handleSubmit = () => {
        submit(answer);
    };

    const handleSkip = () => {
        submit('');
    };

    const handleHint = () => {
        setHintUsed(true);
        setShowHint(true);
    };

    const handleNext = () => {
        if (index + 1 >= queue.length) {
            onFinish({ records, duration: Date.now() - startedAt });
            return;
        }
        setIndex(index + 1);
        setAnswer('');
        setResult(null);
        setHintUsed(false);
        setShowHint(false);
    };

    return (
        <div className="mx-auto max-w-xl">
            <div className="mb-3 flex items-center gap-3">
                <span className="shrink-0 text-sm text-[#333]">
                    {index + 1} / {queue.length}
                </span>
                <Progress className="flex-1" percent={percent} showInfo={false} strokeColor="#6652d1" />
                <Button type="link" size="small" disabled={judging} onClick={onBack}>
                    返回设置
                </Button>
            </div>

            <div className="rounded-lg border border-[#ededf3] p-6">
                {cardMode === 'en2cn' ? (
                    <div className="flex flex-col items-center gap-2">
                        <div className="flex items-center gap-1">
                            <span className="text-3xl font-semibold text-[#1f1a33]">{record.word}</span>
                            {renderPlayButton(record)}
                        </div>
                        <div className="text-sm text-[#6652d1]">{phonetic}</div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center gap-2">
                        <div className="text-center text-lg leading-relaxed text-[#1f1a33]">{renderMeanings(record)}</div>
                        {renderPlayButton(record)}
                    </div>
                )}

                {showHint ? (
                    <div className="mt-3 rounded-lg bg-[#f7f6fc] p-3 text-sm">
                        {cardMode === 'cn2en' ? <div className="text-[#6652d1]">{phonetic}</div> : <div>{maskWord(record.examples[0].src, record.word)}</div>}
                    </div>
                ) : null}

                <Input
                    key={index}
                    autoFocus
                    size="large"
                    className="mt-4"
                    placeholder={cardMode === 'en2cn' ? '输入中文释义' : '输入英文单词'}
                    value={answer}
                    disabled={judging || Boolean(result)}
                    onChange={event => setAnswer(event.target.value)}
                    onPressEnter={handleSubmit}
                />

                {result ? (
                    <div className="mt-4 border-t border-[#ededf3] pt-4">
                        <div className="flex flex-wrap items-center gap-2">
                            {result.ok ? <CheckCircleFilled style={{ color: '#52c41a' }} /> : <CloseCircleFilled style={{ color: '#ff4d4f' }} />}
                            <span className="text-lg font-semibold text-[#1f1a33]">{result.s} 分</span>
                            <Tag color={result.by === 'llm' ? 'purple' : 'default'}>{SourceLabels[result.by]}</Tag>
                            {hintUsed ? <Tag color="orange">用过提示</Tag> : null}
                        </div>

                        <div className="mt-2 text-sm text-[#333]">点评：{result.reason}</div>

                        {result.matched.length ? (
                            <div className="mt-2 flex flex-wrap items-center gap-1">
                                <span className="text-sm text-[#333]">命中</span>
                                {result.matched.map((item, index1) => {
                                    return (
                                        <Tag key={index1} color="green">
                                            {item}
                                        </Tag>
                                    );
                                })}
                            </div>
                        ) : null}

                        {result.missed.length ? (
                            <div className="mt-2 flex flex-wrap items-center gap-1">
                                <span className="text-sm text-[#333]">遗漏</span>
                                {result.missed.map((item, index1) => {
                                    return <Tag key={index1}>{item}</Tag>;
                                })}
                            </div>
                        ) : null}

                        <div className="mt-3">
                            <div className="text-sm text-[#333]">标准答案</div>
                            <div className="mt-1 flex flex-wrap items-baseline gap-x-2.5">
                                <span className="text-xl font-semibold text-[#1f1a33]">{record.word}</span>
                                <span className="text-sm text-[#6652d1]">{phonetic}</span>
                                {renderPlayButton(record)}
                            </div>
                            <div className="mt-1 leading-relaxed text-[#1f1a33]">{renderMeanings(record)}</div>
                        </div>

                        <div className="mt-3 flex flex-col gap-1">
                            {record.examples.map((item, index1) => {
                                return (
                                    <div key={index1} className="text-sm">
                                        <div className="text-[#1f1a33]">{item.src}</div>
                                        <div className="text-[#666]">{item.dst}</div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="mt-4 flex justify-end">
                            <Button type="primary" autoFocus onClick={handleNext}>
                                {index + 1 >= queue.length ? '查看小结' : '下一张'}
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="mt-4 flex items-center gap-2">
                        <Button icon={<EyeOutlined />} disabled={showHint} onClick={handleHint}>
                            提示
                        </Button>
                        <Button disabled={judging} onClick={handleSkip}>
                            不会
                        </Button>
                        <Button type="primary" className="ml-auto" loading={judging} onClick={handleSubmit}>
                            提交
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
