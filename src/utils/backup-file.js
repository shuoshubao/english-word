// 备份文件为未压缩的 JSON 文本, 文件名 <毫秒时间戳>.json
import { backupFileName } from './config';

export const createBackup = content => {
    return { name: backupFileName(), bytes: new TextEncoder().encode(content) };
};

export const exportBackupFile = content => {
    const { name, bytes } = createBackup(content);
    const url = URL.createObjectURL(new Blob([bytes], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.click();
    URL.revokeObjectURL(url);
};

export const pickBackupFile = async () => {
    if (typeof window.showOpenFilePicker === 'function') {
        const [handle] = await window.showOpenFilePicker({ types: [{ description: 'JSON', accept: { 'application/json': ['.json'] } }] });
        return handle.getFile();
    }
    return new Promise(resolve => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/json,.json';
        input.onchange = () => {
            resolve(input.files?.[0] ?? null);
        };
        input.oncancel = () => {
            resolve(null);
        };
        input.click();
    });
};
