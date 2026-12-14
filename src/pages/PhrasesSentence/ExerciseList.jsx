import { Button, Empty, Progress, Segmented, Select } from 'antd';
import { useMemo, useState } from 'react';
import { ExerciseKindOptions } from './config.js';

const formatUnit = unit => `UNIT ${String(unit).padStart(2, '0')}`;

const optionValue = option => option.slice(0, 1);

export default function ExerciseList({ phraseExercises, patternExercises }) {
    const [kind, setKind] = useState('phrase');
    const [unit, setUnit] = useState(1);
    const [answers, setAnswers] = useState({});

    const exercises = kind === 'phrase' ? phraseExercises : patternExercises;

    const unitOptions = useMemo(() => {
        return exercises.map(item => ({ label: formatUnit(item.unit), value: item.unit }));
    }, [exercises]);

    const questions = useMemo(() => {
        return exercises.find(item => item.unit === unit)?.questions ?? [];
    }, [exercises, unit]);

    const handleChangeKind = value => {
        setKind(value);
        setUnit(1);
        setAnswers({});
    };

    const handleChangeUnit = value => {
        setUnit(value);
        setAnswers({});
    };

    const handlePickOption = (no, value) => {
        setAnswers(prev => ({ ...prev, [no]: value }));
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
            </div>

            {questions.length ? (
                <div className="flex flex-col gap-4">
                    {questions.map(item => {
                        const picked = answers[item.no];
                        return (
                            <div key={item.no} className="border-b border-[#ededf3] pb-3 last:border-b-0">
                                <div className="text-sm whitespace-pre-line">
                                    <span className="font-semibold text-[#1f1a33]">{item.no}. </span>
                                    {item.question}
                                </div>
                                <div className="flex flex-col gap-1.5 mt-2">
                                    {item.options.map(option => {
                                        const value = optionValue(option);
                                        const isPicked = picked === value;
                                        const isAnswer = item.answer === value;
                                        let tone = 'border-[#ededf3] hover:border-[#6652d1]';
                                        if (picked) {
                                            if (isAnswer) {
                                                tone = 'border-green-500 bg-green-50 text-green-700';
                                            } else if (isPicked) {
                                                tone = 'border-red-500 bg-red-50 text-red-700';
                                            }
                                        }
                                        const handleClick = () => {
                                            handlePickOption(item.no, value);
                                        };
                                        return (
                                            <button
                                                key={value}
                                                type="button"
                                                className={`text-left text-sm px-3 py-1.5 rounded-lg border cursor-pointer transition-colors ${tone}`}
                                                onClick={handleClick}
                                            >
                                                {option}
                                            </button>
                                        );
                                    })}
                                </div>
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
