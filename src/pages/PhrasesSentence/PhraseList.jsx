import { speak } from '@/utils/audio';
import { DownOutlined, SoundOutlined, SwapOutlined } from '@ant-design/icons';
import { Button, Dropdown, Empty, Input, Pagination, Select, Table } from 'antd';
import { useMemo, useState } from 'react';
import CardDetail from './CardDetail';
import { PageSize, ShuffleMenuItems } from './config.js';
import { shuffleRows } from './shuffle.js';

const formatUnit = unit => `UNIT ${String(unit).padStart(2, '0')}`;

export default function PhraseList({ phrases }) {
    const [keyword, setKeyword] = useState('');
    const [unit, setUnit] = useState('all');
    const [page, setPage] = useState(1);
    const [shuffle, setShuffle] = useState(null);
    const [shuffledAll, setShuffledAll] = useState(null);

    const unitOptions = useMemo(() => {
        const units = [...new Set(phrases.map(item => item.unit))].sort((item1, item2) => item1 - item2);
        return [{ label: '全部单元', value: 'all' }, ...units.map(item => ({ label: formatUnit(item), value: item }))];
    }, [phrases]);

    const filtered = useMemo(() => {
        const text = keyword.trim().toLowerCase();
        return phrases.filter(item => {
            if (unit !== 'all' && item.unit !== unit) {
                return false;
            }
            if (!text) {
                return true;
            }
            return item.term?.toLowerCase().includes(text) || item.meaning?.toLowerCase().includes(text);
        });
    }, [phrases, keyword, unit]);

    // 乱序全部: 打乱筛选后的整个列表再分页, 翻页保持乱序; 改筛选条件后失效
    const filterKey = `${unit}-${keyword}`;
    const isAllShuffled = shuffledAll?.key === filterKey;
    const base = isAllShuffled ? shuffledAll.list : filtered;

    const paged = useMemo(() => {
        const start = (page - 1) * PageSize;
        return base.slice(start, start + PageSize);
    }, [base, page]);

    // 乱序本页: 只打乱当前页, 换页或改筛选条件后失效
    const shuffleKey = `${filterKey}-${page}`;
    const isPageShuffled = shuffle?.key === shuffleKey;
    const rows = isPageShuffled ? shuffle.rows : paged;

    const handleChangeKeyword = event => {
        setKeyword(event.target.value);
        setPage(1);
    };

    const handleChangeUnit = value => {
        setUnit(value);
        setPage(1);
    };

    const handleShufflePage = () => {
        setShuffle({ key: shuffleKey, rows: shuffleRows(paged) });
    };

    const handleShuffleAll = () => {
        setShuffledAll({ key: filterKey, list: shuffleRows(filtered) });
        setShuffle(null);
        setPage(1);
    };

    const handleShuffleMenu = ({ key }) => {
        if (key === 'all') {
            handleShuffleAll();
            return;
        }
        handleShufflePage();
    };

    const columns = [
        {
            title: '短语',
            dataIndex: 'term',
            width: 280,
            render: (text, item) => {
                const handleSpeak = () => {
                    speak(item.term);
                };
                return (
                    <div className="flex items-center gap-1">
                        <Button type="text" size="small" icon={<SoundOutlined />} onClick={handleSpeak} />
                        <span className="font-semibold text-[#1f1a33]">{text}</span>
                    </div>
                );
            }
        },
        { title: '释义', dataIndex: 'meaning' },
        {
            title: '单元',
            dataIndex: 'unit',
            width: 96,
            render: value => <span className="text-xs text-[#333]">{formatUnit(value)}</span>
        }
    ];

    return (
        <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
                <Input.Search
                    className="max-w-sm"
                    placeholder="搜索短语或释义"
                    allowClear
                    value={keyword}
                    onChange={handleChangeKeyword}
                />
                <Select className="w-36" options={unitOptions} value={unit} onChange={handleChangeUnit} />
                <Dropdown menu={{ items: ShuffleMenuItems, onClick: handleShuffleMenu }} trigger={['click']}>
                    <Button size="small" icon={<SwapOutlined />}>
                        乱序 <DownOutlined />
                    </Button>
                </Dropdown>
                <span className="text-xs text-[#333]">共 {filtered.length} 条</span>
            </div>

            {filtered.length ? (
                <>
                    <Table
                        size="small"
                        rowKey={item => item.term}
                        columns={columns}
                        dataSource={rows}
                        pagination={false}
                        expandable={{
                            expandedRowRender: item => (
                                <div className="pl-4">
                                    <CardDetail record={item} />
                                </div>
                            ),
                            rowExpandable: item => Boolean(item.usage || item.examples?.length || item.extension?.length || item.distinction || item.exam)
                        }}
                    />
                    <div className="flex justify-end">
                        <Pagination
                            size="small"
                            current={page}
                            pageSize={PageSize}
                            total={filtered.length}
                            showSizeChanger={false}
                            onChange={setPage}
                        />
                    </div>
                </>
            ) : (
                <Empty className="py-10" description="没有匹配的短语" />
            )}
        </div>
    );
}
