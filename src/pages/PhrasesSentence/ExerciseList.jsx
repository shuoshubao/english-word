import { SwapOutlined } from '@ant-design/icons';
import { Button, Empty, Progress, Segmented, Select } from 'antd';
import { useMemo, useState } from 'react';
import { ExerciseKindOptions } from './config.js';
import OptionList from './OptionList';
import { shuffleRows } from './shuffle.js';

const formatUnit = unit => `UNIT ${String(unit).padStart(2, '0')}`;

export default function ExerciseList({ phraseExercises, patternExercises }) {
    const [kind, setKind] = useState('phrase');
    const [unit, setUnit] = useState(1);
    const [answers, setAnswers] = useState({});
    const [shuffled, setShuffled] = useState(null);

    const exercises = kind === 'phrase' ? phraseExercises : patternExercises;

    const unitOptions = useMemo(() => {
        return exercises.map(item => ({ label: formatUnit(item.unit), value: item.unit }));
    }, [exercises]);

    const questions = useMemo(() => {
        return exercises.find(item => item.unit === unit)?.questions ?? [];
    }, [exercises, unit]);

    // 每个单元题量不大, 不分页, 乱序直接作用于当前单元; 切换单元/类型后失效
    const shuffleKey = `${kind}-${unit}`;
    const rows = shuffled?.key === shuffleKey ? shuffled.rows : questions;

    const handleChangeKind = value => {
        setKind(value);
        setUnit(1);
        setAnswers({});
    };

    const handleChangeUnit = value => {
        setUnit(value);
        setAnswers({});
    };

    const handleShuffle = () => {
        setShuffled({ key: shuffleKey, rows: shuffleRows(questions) });
    };

    // 单选: 点新选项替换旧选择, 再点已选中的选项则取消选择
    const handlePickOption = (no, value) => {
        setAnswers(prev => {
            if (prev[no] === value) {
                const next = { ...prev };
                delete next[no];
                return next;
            }
            return { ...prev, [no]: value };
        });
    };

    const handleReset = () => {
        setAnswers({});
    };

    const answered = questions.filter(item => answers[item.no]);
    const correct = answered.filter(item => answers[item.no] === item.answer);
    const percent = answered.length ? Math.round((correct.length / answered.length) * 100) : 0;

    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
                <Segmented options={ExerciseKindOptions} value={kind} onChange={handleChangeKind} />
                <Select className="w-36" options={unitOptions} value={unit} onChange={handleChangeUnit} />
                <span className="text-xs text-[#333]">
                    已答 {answered.length} / {questions.length} 题, 正确 {correct.length} 题
                </span>
                <Progress className="w-40" size="small" percent={percent} />
                <Button size="small" onClick={handleReset} disabled={!answered.length}>
                    重置
                </Button>
                <Button size="small" icon={<SwapOutlined />} onClick={handleShuffle} disabled={questions.length < 2}>
                    乱序
                </Button>
            </div>

            {rows.length ? (
                <div className="flex flex-col gap-4">
                    {rows.map(item => {
                        const picked = answers[item.no];
                        const handlePick = value => {
                            handlePickOption(item.no, value);
                        };
                        return (
                            <div key={item.no} className="border-b border-[#ededf3] pb-3 last:border-b-0">
                                <div className="flex gap-1 text-sm">
                                    <span className="shrink-0 font-semibold text-[#1f1a33]">{item.no}.</span>
                                    <div className="min-w-0 flex-1 whitespace-pre-line">{item.question}</div>
                                </div>
                                <OptionList options={item.options} picked={picked} answer={item.answer} onPick={handlePick} />
                                {picked ? <div className="mt-1.5 text-xs text-[#666]">正确答案 {item.answer}</div> : null}
                            </div>
                        );
                    })}
                </div>
            ) : (
                <Empty className="py-10" description="这个单元没有练习题" />
            )}
        </div>
    );
}
