import { Collapse, Empty, Input } from 'antd';
import { useMemo, useState } from 'react';
import CardDetail from './CardDetail';

export default function PatternList({ patterns }) {
    const [keyword, setKeyword] = useState('');

    const groups = useMemo(() => {
        const text = keyword.trim().toLowerCase();
        const map = new Map();
        patterns.forEach(item => {
            const hit =
                !text || item.title?.toLowerCase().includes(text) || item.category?.toLowerCase().includes(text);
            if (!hit) {
                return;
            }
            const list = map.get(item.category) ?? [];
            list.push(item);
            map.set(item.category, list);
        });
        return [...map.entries()];
    }, [patterns, keyword]);

    const handleChangeKeyword = event => {
        setKeyword(event.target.value);
    };

    const items = groups.map(([category, list]) => {
        return {
            key: category,
            label: `${category} (${list.length})`,
            children: (
                <div className="flex flex-col gap-4">
                    {list.map(item => {
                        return (
                            <div key={item.title} className="flex flex-col gap-2 border-b border-[#ededf3] pb-3 last:border-b-0 last:pb-0">
                                <div className="font-semibold text-[#1f1a33]">{item.title}</div>
                                <CardDetail record={item} />
                            </div>
                        );
                    })}
                </div>
            )
        };
    });

    return (
        <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
                <Input.Search className="max-w-sm" placeholder="搜索句型或专题" allowClear value={keyword} onChange={handleChangeKeyword} />
                <span className="text-xs text-[#333]">共 {patterns.length} 个句型</span>
            </div>

            {items.length ? <Collapse items={items} /> : <Empty className="py-10" description="没有匹配的句型" />}
        </div>
    );
}
