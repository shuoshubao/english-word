import { Empty, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import WordListView from '@/components/WordListView';
import { getWordProgress, whenReady } from '@/utils/state';
import { ensureBookWords, getBookWords } from '@/utils/words';

// 生词本 / 收藏 的详情: /unknown/:stageId/:path 与 /star/:stageId/:path
// 展示该词书中当前状态匹配的词(冻结列表), 之后标记变化只改状态不移除卡片
export default function CollectionDetail() {
    const { stageId, path } = useParams();
    const { pathname } = useLocation();
    const collection = pathname.startsWith('/star') ? 'favorites' : 'unknown';
    const bookId = `${stageId}/${path}`;
    const [words, setWords] = useState(null);

    useEffect(() => {
        let alive = true;
        const load = async () => {
            await whenReady();
            await ensureBookWords(bookId);
            if (!alive) {
                return;
            }
            const items = getBookWords(bookId).filter(word => {
                const progress = getWordProgress(bookId, word.word);
                return collection === 'favorites' ? Boolean(progress?.star) : progress?.status === collection;
            });
            setWords(items);
        };
        load();
        return () => {
            alive = false;
        };
    }, [bookId, collection]);

    if (!words) {
        return (
            <div className="py-20 flex justify-center">
                <Spin />
            </div>
        );
    }
    if (!words.length) {
        return <Empty className="py-20" description={`这本书还没有${collection === 'favorites' ? '收藏' : '生词'}`} />;
    }
    return <WordListView words={words} filterable={false} />;
}
