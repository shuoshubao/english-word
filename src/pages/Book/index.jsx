import { Button, Empty, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import WordListView from '@/components/WordListView';
import { loadCollocationLevel } from '@/utils/collocations';
import { whenReady } from '@/utils/state';
import { loadTopicCategory } from '@/utils/topic';
import { loadRootCategory } from '@/utils/word-roots';
import { loadSpecialCategory } from '@/utils/special';
import { useVocabularyCatalog } from '@/utils/useVocabularyCatalog';
import { ensureBookWords } from '@/utils/words';
import { EditOutlined } from '@ant-design/icons';

// 词书详情 / 主题 / 特殊单词 / 词缀 / 固定搭配 共用: 根据 mode 加载词表, 交给 WordListView 渲染
export default function Book({ mode = 'book' }) {
    const params = useParams();
    const navigate = useNavigate();
    const [words, setWords] = useState(null);
    const [notFound, setNotFound] = useState(false);
    const vocabularyCatalog = useVocabularyCatalog();

    // 路由 /book/:stage/:name -> 书 id 与 meta.json 路径一致, 如 primary/3-1
    const bookId = params.stage && params.name ? `${params.stage}/${params.name}` : null;
    const key = bookId || params.title || params.level;

    useEffect(() => {
        let alive = true;
        const resolve = async () => {
            if (mode === 'book') {
                // 目录还在加载时不做判断, 等下一次 effect
                if (!vocabularyCatalog.length) {
                    return null;
                }
                const book = vocabularyCatalog.find(item => item.id === bookId);
                if (!book) {
                    setNotFound(true);
                    return [];
                }
                return ensureBookWords(book.id);
            }
            if (mode === 'topic') {
                return (await loadTopicCategory(params.slug)).words;
            }
            if (mode === 'special') {
                return loadSpecialCategory(params.slug).words;
            }
            if (mode === 'root') {
                return (await loadRootCategory(decodeURIComponent(params.title))).words;
            }
            if (mode === 'collocation') {
                return loadCollocationLevel(decodeURIComponent(params.level));
            }
            return [];
        };
        setWords(null);
        setNotFound(false);
        const load = async () => {
            await whenReady();
            const list = await resolve();
            if (alive) {
                setWords(list);
            }
        };
        load();
        return () => {
            alive = false;
        };
    }, [mode, key, vocabularyCatalog, bookId]); // eslint-disable-line react-hooks/exhaustive-deps

    if (notFound) {
        return <Empty className="py-20" description="找不到这个词库" />;
    }
    if (!words) {
        return (
            <div className="py-20 flex justify-center">
                <Spin />
            </div>
        );
    }
    if (!words.length) {
        return <Empty className="py-20" description="暂无单词" />;
    }

    const special = mode !== 'book';
    return (
        <>
            {special ? null : (
                <div className="mb-3 flex justify-end">
                    <Button icon={<EditOutlined />} onClick={() => navigate(`/memory?book=${encodeURIComponent(bookId)}`)}>
                        默写
                    </Button>
                </div>
            )}
            <WordListView
                words={words}
                filterable={!special}
                showMeaningToggle={special}
                meaningKey={special ? `EnglishWord:show-meaning:${mode}:${key}` : undefined}
            />
        </>
    );
}
