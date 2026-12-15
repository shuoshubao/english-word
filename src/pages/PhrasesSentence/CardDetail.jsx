import { speakSentence } from '@/utils/audio';
import { SoundOutlined } from '@ant-design/icons';
import { Tag } from 'antd';
import QuestionCard from './QuestionCard';

// 与电子书一致: 灰底白字小方块 (原书 span.juli { background: gray; color: white })
const LabelText = ({ children }) => {
    return (
        <span className="shrink-0 inline-flex items-center justify-center w-[1.6em] h-[1.6em] rounded-[4px] bg-[#8c8c8c] text-white text-xs leading-none select-none">
            {children}
        </span>
    );
};

const Section = ({ label, children }) => {
    return (
        <div className="flex items-start gap-2">
            <LabelText>{label}</LabelText>
            <div className="flex-1 min-w-0">{children}</div>
        </div>
    );
};

// 短语与句型的栏目结构一致: 用 / 例 / 拓 / 辨 / 考
export default function CardDetail({ record }) {
    const { usage, examples, extension, distinction, exam } = record;

    return (
        <div className="flex flex-col gap-2 text-sm">
            {usage ? (
                <Section label="用">
                    <div className="whitespace-pre-line">{usage}</div>
                </Section>
            ) : null}

            {examples?.length ? (
                <Section label="例">
                    <div className="flex flex-col gap-1.5">
                        {examples.map((item, index) => {
                            const handleSpeak = () => {
                                speakSentence(item.en.replace(/\n/g, ' '));
                            };
                            return (
                                <div key={index}>
                                    <span className="cursor-pointer hover:text-[#6652d1] whitespace-pre-line" onClick={handleSpeak}>
                                        {item.en}
                                        <SoundOutlined className="ml-1" />
                                    </span>
                                    {item.zh ? <div className="text-[#666] whitespace-pre-line">{item.zh}</div> : null}
                                </div>
                            );
                        })}
                    </div>
                </Section>
            ) : null}

            {extension?.length ? (
                <Section label="拓">
                    <div className="flex flex-wrap gap-1">
                        {extension.map(item => {
                            return <Tag key={item}>{item}</Tag>;
                        })}
                    </div>
                </Section>
            ) : null}

            {distinction ? (
                <Section label="辨">
                    <div className="whitespace-pre-line">{distinction}</div>
                </Section>
            ) : null}

            {exam?.questions?.length ? (
                <Section label="考">
                    <div className="flex flex-col gap-3">
                        {exam.questions.map((item, index) => {
                            return <QuestionCard key={index} item={item} />;
                        })}
                    </div>
                </Section>
            ) : null}
        </div>
    );
}
