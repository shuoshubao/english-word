import CloudRestoreModal from '@/components/CloudRestoreModal';
import { buildMemoryBackup, mergeMemory, parseMemoryBackup, summarizeMemory } from '@/utils/memory';
import { useBackup } from '@/utils/useBackup';
import { useMemoryState } from '@/utils/useMemoryStore';
import { CloudDownloadOutlined, CloudUploadOutlined, ExportOutlined, ImportOutlined } from '@ant-design/icons';
import { Button, Card, Divider, Statistic } from 'antd';
import { useMemo } from 'react';

const getSummary = memory => {
    const { words, total, ok } = summarizeMemory(memory.words);
    const percent = total ? Math.round((ok / total) * 100) : 0;
    return { words, total, percent };
};

const memoryBackupSummary = backup => {
    const { words, total, percent } = getSummary(backup);
    return `单词 ${words} · 默写 ${total} 次 · 正确率 ${percent}%`;
};

export const MemoryRecordCard = () => {
    const memory = useMemoryState();
    const { words, total, percent } = useMemo(() => getSummary(memory), [memory]);
    const backup = useBackup({
        kind: 'memory',
        label: '默写记录',
        build: buildMemoryBackup,
        summarize: memoryBackupSummary,
        restore(payload) {
            mergeMemory(parseMemoryBackup(payload));
        }
    });

    return (
        <>
            <Card title="默写记录" classNames={{ body: 'max-sm:px-3!' }}>
                <div className="flex flex-col gap-5">
                    <div className="grid grid-cols-3 gap-3">
                        <Statistic className="text-center" title="默写单词" value={words} styles={{ content: { color: '#6652d1' } }} />
                        <Statistic className="text-center" title="总次数" value={total} />
                        <Statistic className="text-center" title="正确率" value={percent} suffix="%" styles={{ content: { color: '#52c41a' } }} />
                    </div>
                    <Divider className="!my-0" />
                    <div className="grid grid-cols-2 gap-3">
                        <Button icon={<CloudDownloadOutlined />} onClick={backup.handleOpenRestore}>
                            从云端恢复
                        </Button>
                        <Button icon={<CloudUploadOutlined />} loading={backup.uploading} onClick={backup.handleUpload}>
                            备份到云端
                        </Button>
                        <Button icon={<ExportOutlined />} onClick={backup.handleExport}>
                            导出记录
                        </Button>
                        <Button icon={<ImportOutlined />} onClick={backup.handleImport}>
                            导入记录
                        </Button>
                    </div>
                </div>
            </Card>
            <CloudRestoreModal {...backup.restoreProps} />
        </>
    );
};
