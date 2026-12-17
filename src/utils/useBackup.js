import { exportBackupFile, pickBackupFile } from '@/utils/backup-file';
import { uploadBackup } from '@/utils/baidu-pan';
import { App } from 'antd';
import { useState } from 'react';

export const useBackup = ({ kind, label, build, restore, summarize }) => {
    const { message } = App.useApp();
    const [uploading, setUploading] = useState(false);
    const [restoreOpen, setRestoreOpen] = useState(false);

    const handleExport = () => {
        exportBackupFile(build());
        message.success('已导出');
    };

    const handleImport = async () => {
        try {
            const file = await pickBackupFile();
            if (!file) {
                return;
            }
            restore(await file.text());
            message.success(`${label}已合并`);
        } catch (error) {
            if (error.name !== 'AbortError') {
                message.error(`请导入${label}文件`);
            }
        }
    };

    const handleUpload = async () => {
        setUploading(true);
        try {
            const name = await uploadBackup(build(), kind);
            message.success(`已备份为 ${name}`);
        } catch (error) {
            if (error.message === 'AUTH_REQUIRED') {
                message.warning('请先在"我的"完成百度网盘授权');
            } else {
                message.error(`备份失败: ${error.message}`);
            }
        } finally {
            setUploading(false);
        }
    };

    const handleOpenRestore = () => {
        setRestoreOpen(true);
    };

    return {
        handleExport,
        handleImport,
        handleUpload,
        uploading,
        handleOpenRestore,
        restoreProps: {
            kind,
            summarize,
            open: restoreOpen,
            onCancel() {
                setRestoreOpen(false);
            },
            onRestore(payload, { name }) {
                restore(payload);
                setRestoreOpen(false);
                message.success(`已恢复 ${name}`);
            }
        }
    };
};
