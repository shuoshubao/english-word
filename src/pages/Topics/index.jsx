import { Card } from 'antd';
import { useNavigate } from 'react-router-dom';

// 专题入口: 对应小程序的 pages/topics, 从词库页独立出来作为一级 tab
const ENTRIES = [
    { title: '特殊单词', sub: '人名 / 国家语言 / 城市等专名', to: '/topics/special', background: 'linear-gradient(135deg, #e05a8a, #f39ab8)' },
    { title: '主题分类', sub: '按场景批量记忆', to: '/topics/topic', background: 'linear-gradient(135deg, #6652d1, #8b7ae8)' },
    { title: '不规则动词', sub: '原形/过去式/过去分词时态表', to: '/topics/irregulars', background: 'linear-gradient(135deg, #2f80ed, #6aa9f0)' },
    { title: '词缀', sub: '按前缀/后缀批量记忆', to: '/topics/roots', background: 'linear-gradient(135deg, #4caf8a, #7fd4b5)' },
    { title: '固定搭配', sub: 'be good at / look forward to 等短语', to: '/topics/collocations', background: 'linear-gradient(135deg, #f0a04b, #f5c089)' },
    {
        title: '高中英语短语与句型',
        sub: '1169 条短语 / 58 个句型 / 346 道练习',
        to: '/topics/phrases-sentence',
        background: 'linear-gradient(135deg, #e85d75, #f59aa8)'
    },
    { title: '速记2000单词', sub: '初阶+高阶 · 359 组 / 3012 词', to: '/topics/camin', background: 'linear-gradient(135deg, #d4762b, #edab6b)' },
    { title: '70篇短文核心词汇', sub: '短文语境记忆 · 1600 核心词分级词表', to: '/topics/essays70', background: 'linear-gradient(135deg, #4b8de3, #8ab6f5)' }
];

export default function Topics() {
    const navigate = useNavigate();

    return (
        <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(240px,1fr))]">
            {ENTRIES.map(entry => (
                <Card
                    key={entry.to}
                    hoverable
                    onClick={() => navigate(entry.to)}
                    className="cursor-pointer"
                    styles={{ body: { padding: '24px 22px' } }}
                    style={{ background: entry.background, border: 'none', borderRadius: 16, color: '#fff' }}
                >
                    <div className="text-lg font-bold mb-2">{entry.title}</div>
                    <div className="text-xs opacity-85">{entry.sub}</div>
                </Card>
            ))}
        </div>
    );
}
