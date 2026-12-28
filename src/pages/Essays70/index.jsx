import essays from '@/data/essays70/index.json';
import { speak } from '@/utils/audio';
import { LeftOutlined, RightOutlined, SoundOutlined } from '@ant-design/icons';
import { Button, Card, Empty, Segmented, Select, Space, Switch, Tag, Typography } from 'antd';
import { useState } from 'react';
import { LevelMeta, LevelOptions } from './config.js';

const { Text, Title } = Typography;

const renderHighlighted = (text, levelMap, enabled) => {
    if (!enabled) {
        return text;
    }
    const parts = text.split(/([A-Za-z]+(?:'[A-Za-z]+)?)/g);
    return parts.map((part, index) => {
        const level = levelMap[part.toLowerCase()];
        if (!level) {
            return part;
        }
        const meta = LevelMeta[level];
        return (
            <span key={index} style={{ color: meta.color, background: meta.bg, borderRadius: 4, padding: '0 2px' }}>
                {part}
            </span>
        );
    });
};

export default function Essays70() {
    const [currentId, setCurrentId] = useState(1);
    const [level, setLevel] = useState('all');
    const [showChinese, setShowChinese] = useState(true);
    const [showHighlight, setShowHighlight] = useState(true);

    const current = essays.find(essay => essay.id === currentId) ?? essays[0];
    const currentIndex = essays.findIndex(essay => essay.id === current.id);

    const options = essays.map(essay => ({ value: essay.id, label: `${String(essay.id).padStart(2, '0')}. ${essay.title}` }));
    const filterOption = (input, option) => {
        const essay = essays.find(item => item.id === option.value);
        const text = input.trim().toLowerCase();
        return essay?.title.toLowerCase().includes(text) || essay?.titleZh.includes(text) || String(essay.id) === text;
    };
    const levelMap = Object.fromEntries((current?.words ?? []).map(item => [item.word.toLowerCase(), item.level]));
    const words = (current?.words ?? []).filter(item => level === 'all' || item.level === level);
    const counts = {
        high: (current?.words ?? []).filter(item => item.level === 'high').length,
        medium: (current?.words ?? []).filter(item => item.level === 'medium').length,
        basic: (current?.words ?? []).filter(item => item.level === 'basic').length
    };

    const handleSelect = id => {
        setCurrentId(id);
    };

    const handlePrev = () => {
        setCurrentId(essays[(currentIndex - 1 + essays.length) % essays.length].id);
    };

    const handleNext = () => {
        setCurrentId(essays[(currentIndex + 1) % essays.length].id);
    };

    if (!current) {
        return <Empty className="py-20" description="暂无短文数据" />;
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
                <Select
                    className="min-w-72 max-w-full"
                    showSearch
                    filterOption={filterOption}
                    placeholder="搜索或选择短文"
                    value={current.id}
                    options={options}
                    onChange={handleSelect}
                />
                <Space>
                    <Text className="text-xs">译文</Text>
                    <Switch size="small" checked={showChinese} onChange={setShowChinese} />
                    <Text className="text-xs">词汇高亮</Text>
                    <Switch size="small" checked={showHighlight} onChange={setShowHighlight} />
                </Space>
                <Text type="secondary" className="text-xs ml-auto">
                    第 {current.id} / {essays.length} 篇 · {current.wordCount} 词
                </Text>
            </div>

            <Card styles={{ body: { padding: '20px 24px' } }}>
                <div className="text-sm text-[#6652d1] font-semibold mb-1">C{current.id}</div>
                <Title level={4} style={{ margin: 0 }}>
                    {current.title}
                </Title>
                {showChinese ? <div className="text-sm text-[#666] mt-1">{current.titleZh}</div> : null}
                <div className="flex flex-wrap gap-2 mt-2">
                    <Tag color="error" bordered={false}>
                        高频 {counts.high}
                    </Tag>
                    <Tag color="processing" bordered={false}>
                        中频 {counts.medium}
                    </Tag>
                    <Tag color="success" bordered={false}>
                        基础 {counts.basic}
                    </Tag>
                </div>
                <div className="my-4 border-t border-[#f0f0f5]" />
                <div className="text-base leading-8 text-[#262238] whitespace-pre-line">{renderHighlighted(current.english, levelMap, showHighlight)}</div>
                {showChinese ? (
                    <div className="mt-5 pt-4 border-t border-[#f0f0f5] text-sm leading-7 text-[#555] whitespace-pre-line">{current.chinese}</div>
                ) : null}
            </Card>

            <Card size="small" title={`核心词汇 (${words.length})`} extra={<Segmented size="small" options={LevelOptions} value={level} onChange={setLevel} />}>
                <div className="grid gap-2 grid-cols-[repeat(auto-fill,minmax(280px,1fr))]">
                    {words.map((item, index) => (
                        <div key={`${item.word}-${index}`} className="flex items-start gap-2 p-2 rounded-lg" style={{ background: LevelMeta[item.level]?.bg }}>
                            <Button type="text" size="small" icon={<SoundOutlined />} onClick={() => speak(item.word)} />
                            <div className="min-w-0 flex-1">
                                <div className="flex items-baseline gap-2 flex-wrap">
                                    <span className="font-semibold" style={{ color: LevelMeta[item.level]?.color }}>
                                        {item.word}
                                    </span>
                                    <Text type="secondary" className="text-xs">
                                        {item.phonetic}
                                    </Text>
                                </div>
                                <div className="text-xs text-[#444] leading-5 mt-0.5">{item.meaning}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

            <div className="flex items-center justify-between">
                <Button icon={<LeftOutlined />} onClick={handlePrev}>
                    上一篇
                </Button>
                <Text type="secondary" className="text-xs">
                    {current.titleZh}
                </Text>
                <Button onClick={handleNext}>
                    下一篇
                    <RightOutlined />
                </Button>
            </div>
        </div>
    );
}
