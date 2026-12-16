import { DownOutlined, SwapOutlined } from '@ant-design/icons';
import { Button, Dropdown, Empty, Pagination, Progress } from 'antd';
import { useMemo, useState } from 'react';
import { ExamPageSize, ShuffleMenuItems } from './config.js';
import OptionList from './OptionList';
import { shuffleRows } from './shuffle.js';

// 把短语和句型里的「考」抽出来单独练, 避免看到词条就知道答案
export default function ExamList({ phrases, patterns }) {
    const [answers, setAnswers] = useState({});
    const [page, setPage] = useState(1);
    const [shuffledAll, setShuffledAll] = useState(null);
    const [shuffledPage, setShuffledPage] = useState(null);

    // id 固定为原始顺序, 乱序/翻页后作答记录不会错位
    const questions = useMemo(() => {
        return [...phrases, ...patterns]
            .flatMap(item => item.exam?.questions ?? [])
            .map((item, index) => ({ ...item, id: index }));
    }, [phrases, patterns]);

    // 乱序全部: 打乱整个题库再分页, 翻页保持乱序
    const base = shuffledAll ?? questions;

    const paged = useMemo(() => {
        const start = (page - 1) * ExamPageSize;
        return base.slice(start, start + ExamPageSize);
    }, [base, page]);

    // 乱序本页: 只打乱当前页, 换页后失效
    const rows = shuffledPage?.key === page ? shuffledPage.rows : paged;

    // 单选: 点新选项替换旧选择, 再点已选中的选项则取消选择
    const handlePickOption = (id, value) => {
        setAnswers(prev => {
            if (prev[id] === value) {
                const next = { ...prev };
                delete next[id];
                return next;
            }
            return { ...prev, [id]: value };
        });
    };

    const handleReset = () => {
        setAnswers({});
    };

    const handleShufflePage = () => {
        setShuffledPage({ key: page, rows: shuffleRows(paged) });
    };

    const handleShuffleAll = () => {
        setShuffledAll(shuffleRows(questions));
        setShuffledPage(null);
        setPage(1);
    };

    const handleShuffleMenu = ({ key }) => {
        if (key === 'all') {
            handleShuffleAll();
            return;
        }
        handleShufflePage();
    };

    const handleChangePage = value => {
        setPage(value);
    };

    // 只统计选择题, 填空题(无选项)只是自测对答案
    const answered = questions.filter(item => item.options?.length && answers[item.id]);
    const correctCount = answered.filter(item => item.answer === answers[item.id]).length;
    const percent = answered.length ? Math.round((correctCount / answered.length) * 100) : 0;

    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs text-[#333]">
                    共 {questions.length} 题, 已答 {answered.length} 题, 正确 {correctCount} 题
                </span>
                <Progress className="w-40" size="small" percent={percent} />
                <Button size="small" onClick={handleReset} disabled={!answered.length}>
                    重置
                </Button>
                <Dropdown menu={{ items: ShuffleMenuItems, onClick: handleShuffleMenu }} trigger={['click']}>
                    <Button size="small" icon={<SwapOutlined />}>
                        乱序 <DownOutlined />
                    </Button>
                </Dropdown>
            </div>

            {rows.length ? (
                <>
                    <div className="flex flex-col gap-4">
                        {rows.map(item => {
                            const hasOptions = Boolean(item.options?.length);
                            const picked = answers[item.id];
                            const revealed = hasOptions ? Boolean(picked) : picked === 'revealed';
                            const handlePick = value => {
                                handlePickOption(item.id, value);
                            };
                            const handleToggleAnswer = () => {
                                handlePickOption(item.id, 'revealed');
                            };
                            return (
                                <div key={item.id} className="border-b border-[#ededf3] pb-3 last:border-b-0">
                                    <div className="flex gap-1 text-sm">
                                        <span className="shrink-0 font-semibold text-[#1f1a33]">{base.indexOf(item) + 1}.</span>
                                        <div className="min-w-0 flex-1 whitespace-pre-line">{item.question}</div>
                                    </div>
                                    {hasOptions ? (
                                        <OptionList options={item.options} picked={picked} answer={item.answer} onPick={handlePick} />
                                    ) : (
                                        <div className="mt-2">
                                            <Button size="small" onClick={handleToggleAnswer}>
                                                {revealed ? '隐藏答案' : '显示答案'}
                                            </Button>
                                        </div>
                                    )}
                                    {revealed ? (
                                        <div className="mt-1.5 flex flex-col gap-1 text-xs text-[#666]">
                                            <div>
                                                答案 {item.answer}
                                                {item.source ? ` (${item.source})` : null}
                                            </div>
                                            {item.explanation ? <div className="whitespace-pre-line">{item.explanation}</div> : null}
                                        </div>
                                    ) : null}
                                </div>
                            );
                        })}
                    </div>
                    <div className="flex justify-end">
                        <Pagination
                            size="small"
                            current={page}
                            pageSize={ExamPageSize}
                            total={base.length}
                            showSizeChanger={false}
                            onChange={handleChangePage}
                        />
                    </div>
                </>
            ) : (
                <Empty className="py-10" description="没有考题" />
            )}
        </div>
    );
}
