import { Button } from 'antd';
import { useState } from 'react';
import OptionList from './OptionList';

// 单选题: 选中后才展示答案和解析, 再点一次已选中的选项则取消选择
export default function QuestionCard({ item }) {
    const [picked, setPicked] = useState(null);
    const [showAnswer, setShowAnswer] = useState(false);
    const hasOptions = Boolean(item.options?.length);

    const handlePick = value => {
        setPicked(prev => (prev === value ? null : value));
    };

    const handleToggleAnswer = () => {
        setShowAnswer(prev => !prev);
    };

    const revealed = hasOptions ? Boolean(picked) : showAnswer;

    return (
        <div className="flex flex-col gap-1">
            <div className="whitespace-pre-line">{item.question}</div>
            {hasOptions ? (
                <OptionList options={item.options} picked={picked} answer={item.answer} onPick={handlePick} />
            ) : (
                <div className="mt-1">
                    <Button size="small" onClick={handleToggleAnswer}>
                        {showAnswer ? '隐藏答案' : '显示答案'}
                    </Button>
                </div>
            )}
            {revealed ? (
                <>
                    <div className="text-[#666]">
                        答案 {item.answer}
                        {item.source ? ` (${item.source})` : null}
                    </div>
                    {item.explanation ? <div className="text-[#666] whitespace-pre-line">{item.explanation}</div> : null}
                </>
            ) : null}
        </div>
    );
}
