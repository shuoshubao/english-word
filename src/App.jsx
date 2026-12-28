import Book from '@/pages/Book';
import Camin from '@/pages/Camin';
import Collection from '@/pages/Collection';
import CollectionDetail from '@/pages/CollectionDetail';
import Collocations from '@/pages/Collocations';
import Essays70 from '@/pages/Essays70';
import Irregulars from '@/pages/Irregulars';
import Library from '@/pages/Library';
import Memory from '@/pages/Memory';
import PhrasesSentence from '@/pages/PhrasesSentence';
import Profile from '@/pages/Profile';
import Roots from '@/pages/Roots';
import Special from '@/pages/Special';
import Topic from '@/pages/Topic';
import Topics from '@/pages/Topics';
import { finishAuth } from '@/utils/baidu-pan';
import { isMobile } from '@/utils/device';
import topicList from '@/data/topic/index.json';
import specialList from '@/data/special/index.json';
import { useVocabularyCatalog } from '@/utils/useVocabularyCatalog';
import { AppstoreOutlined, BookOutlined, EditOutlined, FileTextOutlined, HeartOutlined, LeftOutlined, UserOutlined } from '@ant-design/icons';
import { App as AntApp, Button, Divider, Layout, Segmented, Space, Tooltip, Typography } from 'antd';
import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';

const { Header, Content } = Layout;
const { Title } = Typography;

const NAV = [
    { key: '/', label: '词库', icon: <BookOutlined /> },
    { key: '/unknowns', label: '生词', icon: <FileTextOutlined /> },
    { key: '/stars', label: '收藏', icon: <HeartOutlined /> },
    { key: '/memory', label: '默写', icon: <EditOutlined /> },
    { key: '/topics', label: '专题', icon: <AppstoreOutlined /> },
    { key: '/profile', label: '我的', icon: <UserOutlined /> }
];

const NAV_OPTIONS = NAV.map(({ key, label, icon }) => ({ value: key, label, icon }));

const TAB_PATHS = NAV.map(n => n.key);

// 根据路由推导页面标题
const titleOf = (pathname, vocabularyCatalog) => {
    const parts = pathname.split('/').filter(Boolean);
    const dec = text => decodeURIComponent(text ?? '');
    if (parts.length === 0) {
        return '词库';
    }
    switch (parts[0]) {
        case 'unknowns':
            return '生词';
        case 'stars':
            return '收藏';
        case 'profile':
            return '我的';
        case 'memory':
            return '默写';
        case 'book': {
            const book = vocabularyCatalog.find(b => b.id === parts.slice(1).join('/'));
            return book ? book.title : '词书';
        }
        case 'topics': {
            const titles = {
                topic: '主题分类',
                special: '特殊单词',
                roots: '词缀',
                collocations: '固定搭配',
                irregulars: '不规则动词',
                'phrases-sentence': '高中英语短语与句型',
                camin: '速记2000单词',
                essays70: '70篇短文核心词汇'
            };
            const section = parts[1];
            const raw = dec(parts[2]);
            if (!section) {
                return '专题';
            }
            // 主题分类/特殊单词的路由参数是 slug, 标题显示中文
            const name =
                section === 'topic'
                    ? (topicList.find(item => item.slug === raw)?.title ?? raw)
                    : section === 'special'
                      ? (specialList.find(item => item.slug === raw)?.title ?? raw)
                      : raw;
            return name ? `${titles[section]} · ${name}` : titles[section];
        }
        case 'unknown':
        case 'star': {
            const book = vocabularyCatalog.find(b => b.id === `${dec(parts[1])}/${dec(parts[2])}`);
            return `${book?.title ?? '词书'}${parts[0] === 'star' ? '收藏' : '生词'}`;
        }
        default:
            return '词库';
    }
};

export default function App() {
    const location = useLocation();
    const navigate = useNavigate();
    const { message } = AntApp.useApp();
    const vocabularyCatalog = useVocabularyCatalog();

    // 百度网盘 OAuth 回调: 回调会整页重载到根路径, 需在顶层检测 code 换取 token
    useEffect(() => {
        const handleAuthCallback = async () => {
            try {
                const path = await finishAuth();
                if (path) {
                    message.success('百度网盘已授权');
                    navigate(path, { replace: true });
                }
            } catch (error) {
                message.error(`百度网盘授权失败: ${error.message}`);
            }
        };
        handleAuthCallback();
    }, [message]);

    const isTab = TAB_PATHS.includes(location.pathname);
    // 顶层菜单高亮: tab 用自身路径; 子路由按归属推导
    //   /unknown/:stageId/:path -> /unknowns, /star/:stageId/:path -> /stars
    const segs = location.pathname.split('/').filter(Boolean);
    let selectedKey = '/';
    if (segs[0] === 'unknown') {
        selectedKey = '/unknowns';
    } else if (segs[0] === 'star') {
        selectedKey = '/stars';
    } else {
        const firstSeg = `/${segs[0] || ''}`;
        selectedKey = TAB_PATHS.includes(firstSeg) ? firstSeg : '/';
    }
    const title = titleOf(location.pathname, vocabularyCatalog);

    const content = (
        <>
            {!isTab ? (
                <>
                    <Space>
                        <Tooltip title="返回">
                            <Button type="text" shape="circle" icon={<LeftOutlined />} onClick={() => navigate(-1)} />
                        </Tooltip>
                        <Title level={4} style={{ margin: 0 }}>
                            {title}
                        </Title>
                    </Space>
                    <Divider size="small" />
                </>
            ) : null}

            <Routes>
                <Route path="/" element={<Library />} />
                <Route path="/unknowns" element={<Collection collection="unknown" emptyText='在词库里把单词标记为"不认识", 就会集中出现在这里复习' />} />
                <Route path="/stars" element={<Collection collection="star" emptyText='点单词的"收藏", 随时回来复习你的词汇本' />} />
                <Route path="/memory" element={<Memory />} />
                <Route path="/topics" element={<Topics />} />
                <Route path="/topics/topic" element={<Topic />} />
                <Route path="/topics/topic/:slug" element={<Book mode="topic" />} />
                <Route path="/topics/special" element={<Special />} />
                <Route path="/topics/special/:slug" element={<Book mode="special" />} />
                <Route path="/topics/roots" element={<Roots />} />
                <Route path="/topics/roots/:title" element={<Book mode="root" />} />
                <Route path="/topics/collocations" element={<Collocations />} />
                <Route path="/topics/collocations/:level" element={<Book mode="collocation" />} />
                <Route path="/topics/phrases-sentence" element={<PhrasesSentence />} />
                <Route path="/topics/camin" element={<Camin />} />
                <Route path="/topics/essays70" element={<Essays70 />} />
                <Route path="/topics/irregulars" element={<Irregulars />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/book/:stage/:name" element={<Book mode="book" />} />
                <Route path="/unknown/:stageId/:path" element={<CollectionDetail />} />
                <Route path="/star/:stageId/:path" element={<CollectionDetail />} />
            </Routes>
        </>
    );

    return (
        <Layout className="bg-white!" style={{ minHeight: '100vh' }}>
            <Header
                className={`sticky top-0 z-50 h-auto! flex items-center border-b border-[#ededf3] shadow-[0_1px_8px_rgba(102,82,209,0.04)] ${isMobile ? 'px-1! py-2!' : 'px-6! py-2!'}`}
                style={{ background: '#fff' }}
            >
                <Segmented
                    block
                    className="w-full sm:w-fit"
                    classNames={{ icon: 'max-sm:hidden!', label: 'max-sm:px-1!' }}
                    options={NAV_OPTIONS}
                    value={selectedKey}
                    onChange={navigate}
                />
            </Header>
            <Content className={`w-full mx-auto p-1 ${isMobile ? '' : 'sm:p-6'}`} style={{ background: '#fff' }}>
                {content}
            </Content>
        </Layout>
    );
}
