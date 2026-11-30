import { Empty, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import WordListView from '@/components/WordListView';
import { getVocabularyCatalog } from '@/data/catalog';
import { getWordProgress, whenReady } from '@/utils/state';
import { ensureStages, getBookWords } from '@/utils/words';

// 生词本 / 收藏 的阶段详情: 展示该阶段中当前状态匹配的词(冻结列表), 之后标记变化只改状态不移除卡片
export default function CollectionDetail() {
    const { collection, stage: rawStage } = useParams();
    const stage = decodeURIComponent(rawStage);
    const [words, setWords] = useState(null);

    useEffect(() => {
        let alive = true;
        const load = async () => {
            await whenReady();
            const catalog = await getVocabularyCatalog();
            const bookIds = catalog.filter(book => book.stage === stage).map(book => book.id);
            await ensureStages([stage]);
            if (!alive) {
                return;
            }
            const items = [];
            bookIds.forEach(bookId => {
                getBookWords(bookId).forEach(word => {
                    const progress = getWordProgress(bookId, word.word);
                    const matched = collection === 'favorites' ? Boolean(progress?.star) : progress?.status === collection;
                    if (matched) {
                        items.push(word);
                    }
                });
            });
            setWords(items);
        };
        load();
        return () => {
            alive = false;
        };
    }, [collection, stage]);

    if (!words) {
        return (
            <div className="py-20 flex justify-center">
                <Spin />
            </div>
        );
    }
    if (!words.length) {
        return <Empty className="py-20" description={`这个阶段还没有${collection === 'favorites' ? '收藏' : '生词'}`} />;
    }
    return <WordListView words={words} filterable={false} />;
}
