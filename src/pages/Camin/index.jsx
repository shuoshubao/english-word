import { speak } from '@/utils/audio';
import { fetchDictData } from '@/utils/request';
import { SoundOutlined } from '@ant-design/icons';
import { Button, Collapse, Empty, Input, Spin, Tag, Typography } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { DataPath } from './config.js';

const { Text } = Typography;

// 速记2000单词: 词根分组 -> 单词, 数据来自 dict-data 包的 books/camin.json
export default function Camin() {
    const [groups, setGroups] = useState(null);
    const [failed, setFailed] = useState(false);
    const [keyword, setKeyword] = useState('');

    useEffect(() => {
        let alive = true;
        const load = async () => {
            try {
                const result = await fetchDictData(DataPath);
                if (alive) {
                    setGroups(Array.isArray(result) ? result : []);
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

    const indexed = useMemo(() => (groups ?? []).map((group, index) => ({ ...group, index })), [groups]);

    const filtered = useMemo(() => {
        const text = keyword.trim().toLowerCase();
        if (!text) {
            return indexed;
        }
        return indexed
            .map(group => {
                const groupHit = group.name?.toLowerCase().includes(text) || group.desc?.toLowerCase().includes(text);
                const children = groupHit
                    ? group.children
                    : group.children?.filter(child => child.name?.toLowerCase().includes(text) || child.desc?.toLowerCase().includes(text));
                return children?.length ? { ...group, children } : null;
            })
            .filter(Boolean);
    }, [indexed, keyword]);

    if (failed) {
        return <Empty className="py-20" description="数据加载失败, 请检查网络后重试" />;
    }

    if (!groups) {
        return (
            <div className="py-20 flex justify-center">
                <Spin />
            </div>
        );
    }

    const wordCount = groups.reduce((total, group) => total + (group.children?.length ?? 0), 0);

    const items = filtered.map(group => ({
        key: String(group.index),
        label: (
            <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[#1f1a33]">{group.name}</span>
                <Text type="secondary" className="text-xs">
                    {group.desc}
                </Text>
                <Tag bordered={false} className="text-xs">
                    {group.children?.length ?? 0}
                </Tag>
            </div>
        ),
        children: (
            <div className="flex flex-col gap-1">
                {group.children?.map(child => (
                    <div key={child.name} className="flex items-start gap-2 py-1 border-b border-[#f0f0f0] last:border-b-0">
                        <Button type="text" size="small" icon={<SoundOutlined />} onClick={() => speak(child.name)} />
                        <span className="font-medium text-[#1f1a33] shrink-0 min-w-20">{child.name}</span>
                        <span className="text-sm text-[#555]">{child.desc}</span>
                    </div>
                ))}
            </div>
        )
    }));

    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
                <Input.Search className="max-w-sm" placeholder="搜索词根或单词" allowClear value={keyword} onChange={event => setKeyword(event.target.value)} />
                <span className="text-xs text-[#333]">
                    共 {groups.length} 组词根 / {wordCount} 个单词{keyword ? ` · 命中 ${filtered.length} 组` : ''}
                </span>
            </div>

            {items.length ? <Collapse ghost items={items} /> : <Empty className="py-10" description="没有匹配的词根或单词" />}
        </div>
    );
}
