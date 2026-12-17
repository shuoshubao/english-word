import { downloadBackup, listBackups } from '@/utils/baidu-pan';
import { Modal, Progress, Select, Skeleton, Typography } from 'antd';
import pLimit from 'p-limit';
import { useEffect, useState } from 'react';

const { Text } = Typography;
const SummaryLimit = pLimit(5);
const MaxFiles = 20;

// 备份文件按时间戳命名、写完不改, 同一 fsId 的内容固定, 下载结果可复用
const BackupCache = new Map();
const getBackup = fsId => {
    const key = String(fsId);
    if (!BackupCache.has(key)) {
        BackupCache.set(key, downloadBackup(fsId));
    }
    return BackupCache.get(key);
};

// 云端备份选择弹窗: 列出指定目录下的备份并读取摘要, 选中后把原始内容交给 onRestore
export default function CloudRestoreModal({ open, kind, summarize, onCancel, onRestore }) {
    const [loading, setLoading] = useState(false);
    const [loadError, setLoadError] = useState(null);
    const [restoring, setRestoring] = useState(false);
    const [loaded, setLoaded] = useState(0);
    const [total, setTotal] = useState(0);
    const [files, setFiles] = useState([]);
    const [fsId, setFsId] = useState('');

    useEffect(() => {
        if (!open) {
            return;
        }
        let alive = true;
        setLoading(true);
        setLoadError(null);
        setLoaded(0);
        setTotal(0);
        setFiles([]);
        setFsId('');
        const load = async () => {
            const list = (await listBackups(kind)).slice(0, MaxFiles);
            setTotal(list.length);
            const enriched = await Promise.all(
                list.map(item => {
                    return SummaryLimit(async () => {
                        const summary = summarize(await getBackup(item.fsId));
                        setLoaded(count => count + 1);
                        return { ...item, summary };
                    });
                })
            );
            if (alive) {
                setFiles(enriched);
                setFsId(String(enriched.at(0)?.fsId ?? ''));
                setLoading(false);
            }
        };
        load().catch(error => {
            if (alive) {
                setLoadError(error.message === 'AUTH_REQUIRED' ? '请先在"我的"完成百度网盘授权' : `读取备份失败: ${error.message}`);
                setLoading(false);
            }
        });
        return () => {
            alive = false;
        };
    }, [open, kind, summarize]);

    const handleRestore = async () => {
        const chosen = files.find(item => String(item.fsId) === fsId);
        setRestoring(true);
        await onRestore(await getBackup(chosen.fsId), chosen);
        setRestoring(false);
    };

    return (
        <Modal
            title="选择要恢复的备份"
            open={open}
            onCancel={onCancel}
            onOk={handleRestore}
            okText="恢复"
            cancelText="取消"
            okButtonProps={{ disabled: loading || !files.length, loading: restoring }}
            destroyOnHidden
        >
            {loading && (
                <div className="flex flex-col gap-4 py-1">
                    <div className="flex items-center justify-between">
                        <Text type="secondary" className="text-xs">
                            正在读取备份摘要...
                        </Text>
                        <Text type="secondary" className="text-xs">
                            {loaded} / {total}
                        </Text>
                    </div>
                    <Progress percent={total ? Math.round((loaded / total) * 100) : 0} status="active" showInfo={false} size="small" />
                    <Skeleton active title={false} paragraph={{ rows: 2 }} />
                </div>
            )}
            {!loading && !files.length && <Text type="secondary">{loadError ?? '云端还没有备份文件'}</Text>}
            {!loading && files.length > 0 && (
                <Select
                    className="w-full"
                    popupMatchSelectWidth={false}
                    value={fsId}
                    onChange={setFsId}
                    options={files.map(item => {
                        return { value: String(item.fsId), label: new Date(item.timestamp).toLocaleString('zh-CN', { hour12: false }) };
                    })}
                    optionRender={option => {
                        const chosen = files.find(item => String(item.fsId) === option.value);
                        return (
                            <div className="flex flex-col gap-0.5 py-1">
                                <span>{option.label}</span>
                                <span className="text-xs text-[#999]">{chosen?.summary}</span>
                            </div>
                        );
                    }}
                />
            )}
        </Modal>
    );
}
