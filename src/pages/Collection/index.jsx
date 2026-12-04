import { Card, Empty, Segmented } from 'antd';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { stages } from '@/data/catalog';
import { getIndex } from '@/utils/state';
import { useLearningState } from '@/utils/useStore';
import { useVocabularyCatalog } from '@/utils/useVocabularyCatalog';

const stageKeyOf = collection => `EnglishWord:collection-stage:${collection}`;

const countInBook = (words, collection) => {
    let count = 0;
    Object.values(words).forEach(({ status, star }) => {
        const matched = collection === 'favorites' ? star : status === collection;
        if (matched) {
            count += 1;
        }
    });
    return count;
};

// 生词本 / 收藏 概览页: 结构对齐词库页(阶段分段控件 + 词书卡片), 只展示有数据的阶段与词书
export default function Collection({ collection, emptyText }) {
    const state = useLearningState();
    const navigate = useNavigate();
    const vocabularyCatalog = useVocabularyCatalog();
    const label = collection === 'favorites' ? '收藏' : '生词';
    const [stage, setStage] = useState(() => localStorage.getItem(stageKeyOf(collection)) ?? '');

    const { stageList, currentStage, books } = useMemo(() => {
        const index = getIndex();
        const counts = {};
        Object.entries(index).forEach(([bookId, words]) => {
            counts[bookId] = countInBook(words, collection);
        });
        const stageList = stages.filter(item => vocabularyCatalog.some(book => book.stage === item && counts[book.id] > 0));
        const currentStage = stageList.includes(stage) ? stage : (stageList[0] ?? '');
        const books = vocabularyCatalog
            .filter(book => book.stage === currentStage && counts[book.id] > 0)
            .map(book => {
                return { id: book.id, title: book.title, stage: book.stage, stageId: book.stageId, path: book.path, total: book.count, count: counts[book.id] };
            });
        return { stageList, currentStage, books };
    }, [collection, stage, state, vocabularyCatalog]);

    const selectStage = value => {
        localStorage.setItem(stageKeyOf(collection), value);
        setStage(value);
    };

    const openBook = book => {
        const root = collection === 'favorites' ? 'star' : 'unknown';
        navigate(`/${root}/${book.stageId}/${book.path}`);
    };

    if (!stageList.length) {
        return <Empty className="py-20" description={emptyText} />;
    }

    return (
        <div>
            <Segmented size="large" value={currentStage} options={stageList} onChange={selectStage} />

            <div className="mt-4 grid gap-4 grid-cols-[repeat(auto-fill,minmax(240px,1fr))]">
                {books.map(book => (
                    <Card
                        key={book.id}
                        hoverable
                        onClick={() => openBook(book)}
                        className="cursor-pointer"
                        title={book.title}
                        extra={<span className="text-xs text-[#333]">共 {book.total} 词</span>}
                    >
                        <div className="flex flex-col items-center">
                            <span className="text-3xl font-semibold text-[#6652d1]">{book.count}</span>
                            <span className="text-[11px] text-[#333]">{label}</span>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
