import { createBackup } from '@/utils/backup-file';
import BaiduTtsCard from '@/pages/Profile/BaiduTtsCard';
import CloudRestoreModal from '@/pages/Profile/CloudRestoreModal';
import DebugZone from '@/pages/Profile/DebugZone';
import DoubaoTtsCard from '@/pages/Profile/DoubaoTtsCard';
import TtsSamplePanel from '@/pages/Profile/TtsSamplePanel';
import { checkAuthStatus, exchangeCode, isLocal, startOobAuth, startRedirectAuth, uploadBackup } from '@/utils/baidu-pan';
import { buildMemoryBackup, mergeMemory, parseMemoryBackup, summarizeMemory } from '@/utils/memory';
import { getSentenceTtsSource, setSentenceTtsSource } from '@/utils/sentence-tts';
import { VOICE_SOURCES, getVoiceSource, setVoiceSource } from '@/utils/settings';
import { merge, reset, summarizeProgress } from '@/utils/state';
import { buildBackupContent, parseBackup } from '@/utils/storage';
import { useLearningState } from '@/utils/useStore';
import { useMemoryState } from '@/utils/useMemoryStore';
import { CloudDownloadOutlined, CloudUploadOutlined, DeleteOutlined, ExportOutlined, ImportOutlined } from '@ant-design/icons';
import { App, Avatar, Button, Calendar, Card, Divider, Input, Modal, Segmented, Select, Space, Statistic, Typography } from 'antd';
import dayjs from 'dayjs';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const { Text } = Typography;

// 备份文件里可能出现的顶层阶段 key(含专题/词缀等本地分类)
const pad = v => String(v).padStart(2, '0');
const formatDate = date => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const backupSummary = backup => {
    const summary = summarizeProgress(backup?.books);
    return `生词 ${summary.unknown} · 收藏 ${summary.star} · 认识 ${summary.known}`;
};

const memoryBackupSummary = backup => {
    const summary = summarizeMemory(backup.words);
    const percent = summary.total ? Math.round((summary.ok / summary.total) * 100) : 0;
    return `单词 ${summary.words} · 默写 ${summary.total} 次 · 正确率 ${percent}%`;
};

// 读取用户选择的 JSON 文件; showOpenFilePicker 仅部分浏览器/安全上下文可用, 用 input 兜底
const readJsonFile = () => {
    if (typeof window.showOpenFilePicker === 'function') {
        return window
            .showOpenFilePicker({ types: [{ description: 'JSON', accept: { 'application/json': ['.json'] } }] })
            .then(([handle]) => handle.getFile())
            .then(file => file.text())
            .then(text => JSON.parse(text));
    }
    return new Promise((resolve, reject) => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/json,.json';
        input.onchange = () => {
            const file = input.files?.[0];
            if (!file) {
                reject(new Error('cancel'));
                return;
            }
            const reader = new FileReader();
            reader.onload = () => {
                try {
                    resolve(JSON.parse(String(reader.result)));
                } catch (error) {
                    reject(error);
                }
            };
            reader.onerror = () => reject(reader.error);
            reader.readAsText(file);
        };
        input.click();
    });
};

const buildActivity = state => {
    const activity = {};
    Object.values(state.books ?? {}).forEach(days => {
        Object.entries(days).forEach(([date, words]) => {
            const count = Object.values(words).filter(record => record.status).length;
            if (count) {
                activity[date] = (activity[date] ?? 0) + count;
            }
        });
    });
    return activity;
};

export default function Profile() {
    const state = useLearningState();
    const memory = useMemoryState();
    const navigate = useNavigate();
    const { message, modal } = App.useApp();
    const [monthDate, setMonthDate] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
    const [mode, setMode] = useState('month');
    const [voice, setVoice] = useState(getVoiceSource);
    const [baiduBusy, setBaiduBusy] = useState('');
    const [authModalOpen, setAuthModalOpen] = useState(false);
    const [authCode, setAuthCode] = useState('');
    const [authLoading, setAuthLoading] = useState(false);
    const [auth, setAuth] = useState({ status: '', name: '', avatar: '' });
    const [restoreOpen, setRestoreOpen] = useState(false);
    const [memoryRestoreOpen, setMemoryRestoreOpen] = useState(false);
    const [ttsSource, setTtsSource] = useState(getSentenceTtsSource);
    const [ttsVersion, setTtsVersion] = useState(0);

    useEffect(() => {
        const checkAuth = async () => {
            const { authorized, name, avatar } = await checkAuthStatus();
            setAuth({ status: authorized ? 'ok' : 'fail', name, avatar });
        };
        checkAuth();
    }, []);

    const activity = useMemo(() => buildActivity(state), [state]);
    const summary = useMemo(() => summarizeProgress(state.books), [state]);
    const memorySummary = useMemo(() => summarizeMemory(memory.words), [memory]);
    const memoryPercent = memorySummary.total ? Math.round((memorySummary.ok / memorySummary.total) * 100) : 0;
    const todayCount = activity[formatDate(new Date())] || 0;

    const exportProgress = () => {
        const { name, bytes } = createBackup(buildBackupContent(state));
        const url = URL.createObjectURL(new Blob([bytes], { type: 'application/json' }));
        const link = document.createElement('a');
        link.href = url;
        link.download = name;
        link.click();
        URL.revokeObjectURL(url);
        message.success('已导出');
    };

    const importProgress = async () => {
        try {
            const value = await readJsonFile();
            merge(parseBackup(value));
            message.success('学习进度已合并');
        } catch (error) {
            // 用户主动取消选择不算错误
            if (error?.name === 'AbortError' || error?.message === 'cancel') {
                return;
            }
            message.error('请导入学习进度文件');
        }
    };

    const confirmReset = () => {
        modal.confirm({
            title: '清除用户数据?',
            content: '将删除本机保存的收藏, 认识/不认识标记; 此操作不可恢复. 词库数据不会受影响.',
            okText: '确认清除',
            cancelText: '取消',
            okButtonProps: { danger: true },
            onOk: async () => {
                await reset();
                message.success('已清除');
            }
        });
    };

    const openOobAuth = async () => {
        try {
            await startOobAuth();
            setAuthCode('');
            setAuthModalOpen(true);
        } catch (error) {
            message.error(error.message);
        }
    };

    const openRedirectAuth = async () => {
        try {
            await startRedirectAuth();
        } catch (error) {
            message.error(error.message);
        }
    };

    const submitAuthCode = async () => {
        setAuthLoading(true);
        try {
            await exchangeCode(authCode);
            setAuthModalOpen(false);
            setAuthCode('');
            const { name, avatar } = await checkAuthStatus();
            setAuth({ status: 'ok', name, avatar });
            message.success('百度网盘已授权');
        } catch (error) {
            message.error(`授权失败: ${error.message}`);
        } finally {
            setAuthLoading(false);
        }
    };

    const runBaidu = async (action, key) => {
        setBaiduBusy(key);
        try {
            await action();
        } catch (error) {
            if (error.message === 'AUTH_REQUIRED') {
                message.warning('请先完成百度网盘授权');
            } else {
                message.error(`${key === 'sync' ? '同步' : '备份'}失败: ${error.message}`);
            }
        } finally {
            setBaiduBusy('');
        }
    };

    const backupToCloud = () =>
        runBaidu(async () => {
            const name = await uploadBackup(buildBackupContent(state));
            message.success(`已备份为 ${name}`);
        }, 'progress-backup');

    const backupMemoryToCloud = () =>
        runBaidu(async () => {
            const name = await uploadBackup(buildMemoryBackup(), 'memory');
            message.success(`已备份为 ${name}`);
        }, 'memory-backup');

    const exportMemory = () => {
        const { name, bytes } = createBackup(buildMemoryBackup());
        const url = URL.createObjectURL(new Blob([bytes], { type: 'application/json' }));
        const link = document.createElement('a');
        link.href = url;
        link.download = name;
        link.click();
        URL.revokeObjectURL(url);
        message.success('已导出');
    };

    const importMemory = async () => {
        try {
            const value = await readJsonFile();
            mergeMemory(parseMemoryBackup(value));
            message.success('默写记录已合并');
        } catch (error) {
            // 用户主动取消选择不算错误
            if (error?.name === 'AbortError' || error?.message === 'cancel') {
                return;
            }
            message.error('请导入默写记录文件');
        }
    };

    const restoreProgress = async (payload, chosen) => {
        merge(parseBackup(payload));
        setRestoreOpen(false);
        message.success(`已恢复 ${chosen.name}`);
    };

    const restoreMemory = async (payload, chosen) => {
        mergeMemory(parseMemoryBackup(payload));
        setMemoryRestoreOpen(false);
        message.success(`已恢复 ${chosen.name}`);
    };

    return (
        <div className="flex flex-col gap-3">
            <Card
                title="数据概览"
                extra={
                    <Space>
                        <Text type="secondary">单词发音</Text>
                        <Select
                            value={voice}
                            options={VOICE_SOURCES}
                            style={{ width: 140 }}
                            onChange={v => {
                                setVoiceSource(v);
                                setVoice(v);
                            }}
                        />
                    </Space>
                }
            >
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-5">
                    <div className="flex flex-col gap-5 justify-center">
                        <div className="grid grid-cols-4 gap-3">
                            <Statistic className="text-center" title="今日学习" value={todayCount} styles={{ content: { color: '#6652d1' } }} />
                            <Statistic className="text-center" title="已认识" value={summary.known} styles={{ content: { color: '#52c41a' } }} />
                            <Statistic className="text-center" title="不认识" value={summary.unknown} styles={{ content: { color: '#ff4d4f' } }} />
                            <Statistic className="text-center" title="收藏" value={summary.star} styles={{ content: { color: '#faad14' } }} />
                        </div>
                        <Divider className="!my-0" />
                        <div className="grid grid-cols-3 gap-3">
                            <Button icon={<ExportOutlined />} onClick={exportProgress}>
                                导出进度
                            </Button>
                            <Button icon={<ImportOutlined />} onClick={importProgress}>
                                导入进度
                            </Button>
                            <Button danger icon={<DeleteOutlined />} onClick={confirmReset}>
                                清除数据
                            </Button>
                        </div>
                    </div>
                    <Divider orientation="vertical" className="hidden lg:block !h-full !m-0" />
                    <Calendar
                        fullscreen={false}
                        value={dayjs(monthDate)}
                        mode={mode}
                        fullCellRender={(current, info) => {
                            if (info.type !== 'date') {
                                return info.originNode;
                            }
                            const inMonth = current.isSame(dayjs(monthDate), 'month');
                            if (!inMonth) {
                                return <div className="h-full w-full" />;
                            }
                            const count = activity[current.format('YYYY-MM-DD')] || 0;
                            return (
                                <div
                                    className={`flex h-full w-full flex-col items-center justify-center gap-0.5 border-t ${
                                        count ? 'border-t-[#6652d1]' : 'border-t-[#e2e2e2]'
                                    }`}
                                    style={{
                                        background: count ? '#f7f5fc' : '#fff',
                                        color: count ? '#6652d1' : '#555'
                                    }}
                                    title={count ? `标记 ${count} 词` : undefined}
                                >
                                    <span className="text-sm leading-tight">{current.date()}</span>
                                    {count ? <span className="text-[11px] font-semibold leading-tight">{count}</span> : null}
                                </div>
                            );
                        }}
                        onPanelChange={(value, nextMode) => {
                            setMonthDate(value.toDate());
                            setMode(nextMode);
                        }}
                        onChange={value => {
                            setMonthDate(value.toDate());
                            setMode('month');
                        }}
                    />
                </div>
            </Card>

            <Card
                title="默写记录"
                extra={
                    <Space>
                        <Button icon={<CloudDownloadOutlined />} onClick={() => setMemoryRestoreOpen(true)}>
                            从云端恢复
                        </Button>
                        <Button icon={<CloudUploadOutlined />} loading={baiduBusy === 'memory-backup'} onClick={backupMemoryToCloud}>
                            备份到云端
                        </Button>
                    </Space>
                }
            >
                <div className="flex flex-col gap-5">
                    <div className="grid grid-cols-3 gap-3">
                        <Statistic className="text-center" title="默写单词" value={memorySummary.words} styles={{ content: { color: '#6652d1' } }} />
                        <Statistic className="text-center" title="总次数" value={memorySummary.total} />
                        <Statistic className="text-center" title="正确率" value={memoryPercent} suffix="%" styles={{ content: { color: '#52c41a' } }} />
                    </div>
                    <Divider className="!my-0" />
                    <div className="grid grid-cols-3 gap-3">
                        <Button icon={<ExportOutlined />} onClick={exportMemory}>
                            导出记录
                        </Button>
                        <Button icon={<ImportOutlined />} onClick={importMemory}>
                            导入记录
                        </Button>
                        <Button type="primary" onClick={() => navigate('/memory')}>
                            开始默写
                        </Button>
                    </div>
                </div>
            </Card>

            <Card
                title="句子发音"
                extra={
                    <Segmented
                        value={ttsSource}
                        options={[
                            { label: '百度TTS', value: 'baidu' },
                            { label: '豆包TTS', value: 'doubao' }
                        ]}
                        onChange={value => {
                            setSentenceTtsSource(value);
                            setTtsSource(value);
                        }}
                    />
                }
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <BaiduTtsCard active={ttsSource === 'baidu'} onSaved={() => setTtsVersion(v => v + 1)} />
                    <DoubaoTtsCard active={ttsSource === 'doubao'} onSaved={() => setTtsVersion(v => v + 1)} />
                </div>

                <TtsSamplePanel source={ttsSource} version={ttsVersion} />
            </Card>

            <Card
                title={
                    <Space align="center">
                        <span>百度网盘</span>
                        {auth.status === 'ok' ? (
                            <Space size={6} align="center">
                                {auth.avatar ? <Avatar src={auth.avatar} size={24} /> : null}
                                {auth.name ? (
                                    <Text type="secondary" className="text-sm font-normal">
                                        {auth.name}
                                    </Text>
                                ) : null}
                            </Space>
                        ) : null}
                    </Space>
                }
                extra={
                    <Space>
                        <Button icon={<CloudDownloadOutlined />} onClick={() => setRestoreOpen(true)}>
                            同步到本地
                        </Button>
                        <Button icon={<CloudUploadOutlined />} loading={baiduBusy === 'progress-backup'} onClick={backupToCloud}>
                            备份到云端
                        </Button>
                    </Space>
                }
            >
                <div className="flex flex-col gap-3">
                    <Space>
                        <Text type="secondary" className="text-xs">
                            授权状态:
                        </Text>
                        {auth.status === 'ok' ? (
                            <Text type="success" className="text-xs">
                                已授权
                            </Text>
                        ) : auth.status === 'fail' ? (
                            <Text type="danger" className="text-xs">
                                未授权
                            </Text>
                        ) : (
                            <Text type="secondary" className="text-xs">
                                校验中...
                            </Text>
                        )}
                    </Space>
                    <div className="border-t border-[#eee] pt-3">
                        <Text type="secondary" className="text-xs block mb-2">
                            {isLocal ? '' : '方式一: '}点 [获取授权码] 在新窗口登录百度并同意授权, 复制页面显示的授权码, 在弹窗中完成授权
                        </Text>
                        <Button onClick={openOobAuth}>获取授权码</Button>
                    </div>
                    {!isLocal ? (
                        <div className="border-t border-[#eee] pt-3">
                            <Text type="secondary" className="text-xs block mb-2">
                                方式二: 点 [跳转授权] 跳转到百度登录并同意, 完成后自动返回本页.
                            </Text>
                            <Button onClick={openRedirectAuth}>跳转授权</Button>
                        </div>
                    ) : null}
                </div>
            </Card>

            <DebugZone />

            <Modal
                title="百度网盘授权"
                open={authModalOpen}
                onCancel={() => setAuthModalOpen(false)}
                footer={
                    <div className="flex justify-end gap-2">
                        <Button onClick={() => setAuthModalOpen(false)}>取消</Button>
                        <Button type="primary" loading={authLoading} onClick={submitAuthCode}>
                            完成授权
                        </Button>
                    </div>
                }
            >
                <Text type="secondary" className="text-xs block mb-2">
                    复制百度页面显示的授权码粘贴到下方.
                </Text>
                <Input value={authCode} onChange={e => setAuthCode(e.target.value)} placeholder="粘贴百度授权码" />
            </Modal>

            <CloudRestoreModal
                open={restoreOpen}
                kind="progress"
                summarize={backupSummary}
                onCancel={() => setRestoreOpen(false)}
                onRestore={restoreProgress}
            />

            <CloudRestoreModal
                open={memoryRestoreOpen}
                kind="memory"
                summarize={memoryBackupSummary}
                onCancel={() => setMemoryRestoreOpen(false)}
                onRestore={restoreMemory}
            />
        </div>
    );
}
