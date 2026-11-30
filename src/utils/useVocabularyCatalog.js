import { useEffect, useState } from 'react';
import { getVocabularyCatalog } from '@/data/catalog';

// 词书目录从 unpkg 异步加载; 加载完成前返回空数组(页面各自处理 loading)
export const useVocabularyCatalog = () => {
    const [catalog, setCatalog] = useState([]);
    useEffect(() => {
        let alive = true;
        getVocabularyCatalog()
            .then(list => {
                if (alive) {
                    setCatalog(list);
                }
            })
            .catch(error => console.error('词书目录加载失败', error));
        return () => {
            alive = false;
        };
    }, []);
    return catalog;
};
