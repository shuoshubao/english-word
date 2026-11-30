import { Card, Empty } from 'antd';
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { stages } from '@/data/catalog';
import { getIndex } from '@/utils/state';
import { useLearningState } from '@/utils/useStore';
import { useVocabularyCatalog } from '@/utils/useVocabularyCatalog';

// 生词本 / 收藏 概览页: 按词书所属阶段统计当前状态
export default function Collection({ collection, emptyText }) {
    useLearningState();
    const index = getIndex();
    const navigate = useNavigate();
    const vocabularyCatalog = useVocabularyCatalog();

    const { stageOfBook, stageTotal } = useMemo(() => {
        const stageOfBook = {};
        const stageTotal = {};
        vocabularyCatalog.forEach(book => {
            stageOfBook[book.id] = book.stage;
            stageTotal[book.stage] = (stageTotal[book.stage] ?? 0) + book.wordCount;
        });
        return { stageOfBook, stageTotal };
    }, [vocabularyCatalog]);

    // 每个阶段当前的认识/不认识/收藏数量(按词的最新状态, 专题/固定搭配等伪书不计入)
    const countBy = useMemo(() => {
        const countBy = {};
        Object.entries(index).forEach(([bookId, words]) => {
            const stage = stageOfBook[bookId];
            if (!stage) {
                return;
            }
            const bucket = (countBy[stage] ??= { known: 0, unknown: 0, favorites: 0 });
            Object.values(words).forEach(({ status, star }) => {
                if (status === 'known') {
                    bucket.known += 1;
                } else if (status === 'unknown') {
                    bucket.unknown += 1;
                }
                if (star) {
                    bucket.favorites += 1;
                }
            });
        });
        return countBy;
    }, [index, stageOfBook]);

    const overview = stages
        .map(stage => {
            return { stage, count: countBy[stage]?.[collection] ?? 0, total: stageTotal[stage] ?? 0 };
        })
        .filter(item => item.count);

    if (!overview.length) {
        return <Empty className="py-20" description={emptyText} />;
    }

    return (
        <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(240px,1fr))]">
            {overview.map(item => (
                <Card
                    key={item.stage}
                    hoverable
                    onClick={() => navigate(`/collection/${collection}/${encodeURIComponent(item.stage)}`)}
                    className="cursor-pointer"
                >
                    <div className="text-base font-semibold text-[#1f1a33]">{item.stage}</div>
                    <div className="mt-2 text-xs text-[#333]">
                        <span className="text-[#6652d1] text-3xl font-semibold mr-1.5">{item.count}</span>/ {item.total} 词
                    </div>
                </Card>
            ))}
        </div>
    );
}
