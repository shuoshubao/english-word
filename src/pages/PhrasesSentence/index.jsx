import { fetchDictData } from '@/utils/request';
import { Empty, Segmented, Spin } from 'antd';
import { useEffect, useState } from 'react';
import ExamList from './ExamList';
import ExerciseList from './ExerciseList';
import PatternList from './PatternList';
import PhraseList from './PhraseList';
import { DataPath, SectionOptions } from './config.js';

export default function PhrasesSentence() {
    const [data, setData] = useState(null);
    const [failed, setFailed] = useState(false);
    const [section, setSection] = useState('phrase');

    useEffect(() => {
        let alive = true;
        const load = async () => {
            try {
                const result = await fetchDictData(DataPath);
                if (alive) {
                    setData(result);
                }
            } catch {
                if (alive) {
                    setFailed(true);
                }
            }
        };
        load();
        return () => {
            alive = false;
        };
    }, []);

    if (failed) {
        return <Empty className="py-20" description="数据加载失败, 请检查网络后重试" />;
    }

    if (!data) {
        return (
            <div className="py-20 flex justify-center">
                <Spin />
            </div>
        );
    }

    const { phrases = [], patterns = [], phraseExercises = [], patternExercises = [] } = data;
    const examCount = [...phrases, ...patterns].reduce((total, item) => total + (item.exam?.questions?.length ?? 0), 0);

    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
                <Segmented options={SectionOptions} value={section} onChange={setSection} />
                <span className="text-xs text-[#333]">
                    短语 {phrases.length} 条 / 句型 {patterns.length} 个 / 练习 {phraseExercises.length + patternExercises.length} 组 / 考题 {examCount} 道
                </span>
            </div>

            {section === 'phrase' ? <PhraseList phrases={phrases} /> : null}
            {section === 'pattern' ? <PatternList patterns={patterns} /> : null}
            {section === 'exercise' ? <ExerciseList phraseExercises={phraseExercises} patternExercises={patternExercises} /> : null}
            {section === 'exam' ? <ExamList phrases={phrases} patterns={patterns} /> : null}
        </div>
    );
}
