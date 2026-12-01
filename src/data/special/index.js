// 特殊单词: 从主词库剔除的专名类词条, 只在专题里单独学习
// 词条自带 id 与释义, 不依赖词书索引; id 保留原词书前缀
export default [
    {
        title: '国家语言',
        slug: 'countries',
        words: [
            {
                word: 'China',
                translation: '中国',
                phonetic: 'ˈtʃaɪnə',
                partOfSpeech: 'n',
                examples: [],
                id: 'primary__China'
            },
            {
                word: 'Chinese',
                translation: 'n. 汉语，中文；中国菜，中餐；中餐馆',
                phonetic: 'tʃaɪniːz',
                partOfSpeech: 'n',
                examples: [],
                id: 'junior__Chinese'
            },
            {
                word: 'America',
                translation: 'n. 美洲；美国',
                phonetic: 'əˈmɛrɪkə',
                partOfSpeech: 'n',
                examples: [],
                id: 'cet4__America'
            },
            {
                word: 'American',
                translation: '美国的',
                phonetic: 'əˈmɛrɪkən',
                partOfSpeech: 'adj / n',
                examples: [],
                id: 'primary__American'
            },
            {
                word: 'the United States',
                translation: 'n. 美国；美利坚合众国',
                phonetic: 'ði juˈnaɪtɪd stets',
                partOfSpeech: 'n',
                examples: [],
                id: 'junior__the United States'
            },
            {
                word: 'the UK',
                translation: 'n. 英国',
                phonetic: '',
                partOfSpeech: 'n',
                examples: [],
                id: 'junior__the UK'
            },
            {
                word: 'England',
                translation: 'n. 英格兰；英国',
                phonetic: "'iŋɡlənd",
                partOfSpeech: 'n',
                examples: [],
                id: 'junior__England'
            },
            {
                word: 'English',
                translation: 'n. 英语; adj. 英格兰的；英格兰人的；英语的',
                phonetic: "'ɪŋɡlɪʃ",
                partOfSpeech: 'n / adj',
                examples: [],
                id: 'junior__English'
            },
            {
                word: 'Englishman',
                translation: 'n. 英国男子',
                phonetic: "'iŋɡliʃmən",
                partOfSpeech: 'n',
                examples: [],
                id: 'cet4__Englishman'
            },
            {
                word: 'British',
                translation: 'adj. 英国的；英国人的',
                phonetic: "'brɪtɪʃ",
                partOfSpeech: 'adj',
                examples: [],
                id: 'junior__British'
            },
            {
                word: 'Scottish',
                translation: 'adj. 苏格兰的，苏格兰人的，苏格兰英语的',
                phonetic: "'skɔtiʃ",
                partOfSpeech: 'adj',
                examples: [],
                id: 'senior__Scottish'
            },
            {
                word: 'Japan',
                translation: 'n. 日本，日本国',
                phonetic: "dʒə'pæn",
                partOfSpeech: 'n',
                examples: [],
                id: 'cet4__Japan'
            },
            {
                word: 'Japanese',
                translation: 'adj. 日本的; n. 日本人；日语',
                phonetic: ",dʒæpə'niz",
                partOfSpeech: 'adj / n',
                examples: [],
                id: 'junior__Japanese'
            },
            {
                word: 'France',
                translation: '法国',
                phonetic: 'frɑːns',
                partOfSpeech: '',
                examples: [],
                id: 'junior__France'
            },
            {
                word: 'French',
                translation: 'n. 法语; adj. 法国人（的）',
                phonetic: 'frentʃ',
                partOfSpeech: 'n / adj',
                examples: [],
                id: 'junior__French'
            },
            {
                word: 'Germany',
                translation: '德国',
                phonetic: "'dʒɝməni",
                partOfSpeech: 'n',
                examples: [],
                id: 'primary__Germany'
            },
            {
                word: 'German',
                translation: 'n. 德语；德国人; adj. 德国的；德国人的；德语的',
                phonetic: "'dʒɜːmən",
                partOfSpeech: 'n / adj',
                examples: [],
                id: 'junior__German'
            },
            {
                word: 'Australia',
                translation: 'n. 澳大利亚',
                phonetic: "ɔ'streljə",
                partOfSpeech: 'n',
                examples: [],
                id: 'junior__Australia'
            },
            {
                word: 'Australian',
                translation: 'adj. 澳大利亚的；澳大利亚人的; n. 澳大利亚人',
                phonetic: "ɑ'strelɪən",
                partOfSpeech: 'adj / n',
                examples: [],
                id: 'junior__Australian'
            },
            {
                word: 'Canada',
                translation: '加拿大',
                phonetic: "'kænədə",
                partOfSpeech: 'n',
                examples: [],
                id: 'primary__Canada'
            },
            {
                word: 'Canadian',
                translation: '加拿大的',
                phonetic: "kə'nedɪən",
                partOfSpeech: 'adj / n',
                examples: [],
                id: 'primary__Canadian'
            },
            {
                word: 'India',
                translation: 'n. 印度',
                phonetic: "'ɪndɪə",
                partOfSpeech: 'n',
                examples: [],
                id: 'junior__India'
            },
            {
                word: 'Indian',
                translation: 'adj. 印度的，印度人的',
                phonetic: "'ɪndɪən",
                partOfSpeech: 'adj',
                examples: [],
                id: 'junior__Indian'
            },
            {
                word: 'Asia',
                translation: 'n. 亚洲',
                phonetic: 'ˈeɪʒn; eʒən',
                partOfSpeech: 'n',
                examples: [],
                id: 'junior__Asia'
            },
            {
                word: 'Asian',
                translation: 'adj. 亚洲的；亚洲人的; n. 亚洲人',
                phonetic: 'ˈeʒən, ˈeʃən',
                partOfSpeech: 'adj / n',
                examples: [],
                id: 'junior__Asian'
            },
            {
                word: 'Africa',
                translation: 'n. 非洲',
                phonetic: 'ˈæfrɪkə',
                partOfSpeech: 'n',
                examples: [],
                id: 'junior__Africa'
            },
            {
                word: 'African',
                translation: 'adj. 非洲的；非洲人的；非洲语言的',
                phonetic: "'æfrɪkən",
                partOfSpeech: 'adj',
                examples: [],
                id: 'senior__African'
            },
            {
                word: 'Europe',
                translation: 'n. 欧洲',
                phonetic: "'jʊrəp",
                partOfSpeech: 'n',
                examples: [],
                id: 'junior__Europe'
            },
            {
                word: 'European',
                translation: 'adj. 欧洲的；欧洲人的',
                phonetic: "'jʊrə'piən",
                partOfSpeech: 'adj',
                examples: [],
                id: 'junior__European'
            },
            {
                word: 'Oceania',
                translation: 'n. 大洋洲',
                phonetic: ",oʃɪ'ænɪə",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Oceania'
            },
            {
                word: 'Mediterranean',
                translation: 'n. 地中海; adj. 地中海的',
                phonetic: ",mɛdətə'renɪən",
                partOfSpeech: 'n / adj',
                examples: [],
                id: 'cet4__Mediterranean'
            },
            {
                word: 'Atlantic',
                translation: 'adj. 大西洋的; n. 大西洋',
                phonetic: "ət'læntɪk",
                partOfSpeech: 'adj / n',
                examples: [],
                id: 'cet4__Atlantic'
            },
            {
                word: 'Thailand',
                translation: 'n. 泰国',
                phonetic: "'taɪlænd; -lənd",
                partOfSpeech: 'n',
                examples: [],
                id: 'junior__Thailand'
            },
            {
                word: 'Thai',
                translation: 'n. 泰国（人的）；泰语（的)',
                phonetic: 'taɪ',
                partOfSpeech: 'n',
                examples: [],
                id: 'junior__Thai'
            },
            {
                word: 'Russian',
                translation: 'adj. 俄罗斯的；俄罗斯人的；俄语的',
                phonetic: "'rʌʃən",
                partOfSpeech: 'adj',
                examples: [],
                id: 'junior__Russian'
            },
            {
                word: 'Netherlands',
                translation: 'n. 荷兰（西欧国家）',
                phonetic: "'neðələndz",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Netherlands'
            },
            {
                word: 'Danish',
                translation: 'n. 丹麦语; adj. 丹麦的；丹麦人的；丹麦语的',
                phonetic: "'denɪʃ",
                partOfSpeech: 'n / adj',
                examples: [],
                id: 'senior__Danish'
            },
            {
                word: 'Singapore',
                translation: '新加坡城',
                phonetic: "ˌsɪŋgə'pɔ:",
                partOfSpeech: 'n',
                examples: [],
                id: 'primary__Singapore'
            },
            {
                word: 'Malaysia',
                translation: '马来西亚',
                phonetic: "mə'leʒə",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Malaysia'
            },
            {
                word: 'spanish',
                translation: '- adj. 西班牙的；西班牙人的；西班牙语的\n- n. 西班牙语；西班牙人',
                phonetic: 'ˈspænɪʃ',
                partOfSpeech: 'adj / n',
                examples: [],
                id: 'pte_senior__spanish'
            },
            {
                word: 'Laos',
                translation: 'n. 老挝（东南亚国家）',
                phonetic: 'laʊz',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Laos'
            },
            {
                word: 'Laotian',
                translation: 'n. 老挝人; adj. 老挝（人）的',
                phonetic: "lei'əuʃən",
                partOfSpeech: 'n / adj',
                examples: [],
                id: 'senior__Laotian'
            },
            {
                word: 'Transkei',
                translation: 'n. 特兰斯凯（南非东南部一地区）',
                phonetic: "træns'kei; -'kai",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Transkei'
            },
            {
                word: 'Czech Republic',
                translation: '捷克共和国（东欧国家）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Czech Republic'
            },
            {
                word: 'Greece',
                translation: 'n. 希腊',
                phonetic: 'ɡriːs',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Greece'
            },
            {
                word: 'Greek',
                translation: 'adj. 希腊（人）的；希腊语的; n. 希腊人；希腊语',
                phonetic: 'grik',
                partOfSpeech: 'adj / n',
                examples: [],
                id: 'senior__Greek'
            },
            {
                word: 'Zimbabwe',
                translation: 'n. 津巴布韦（非洲东南部国家）',
                phonetic: "zim'bɑ:bwei; -wi",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Zimbabwe'
            },
            {
                word: 'Indonesia',
                translation: 'n. 印度尼西亚（东南亚岛国）',
                phonetic: "'indəu'ni:zjə,-ʒə",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Indonesia'
            },
            {
                word: 'Mauritius',
                translation: 'n. 毛里求斯（非洲东部岛国）',
                phonetic: "mə'rɪʃɚs",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Mauritius'
            },
            {
                word: 'Mexico',
                translation: '墨西哥',
                phonetic: "'mɛksɪko",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Mexico'
            },
            {
                word: 'Vietnam',
                translation: 'n. 越南（东南亚国家）',
                phonetic: ",vjɛt'næm",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Vietnam'
            },
            {
                word: 'Switzerland',
                translation: '瑞士',
                phonetic: "'swɪtsələnd",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Switzerland'
            },
            {
                word: 'Colombia',
                translation: 'n. 哥伦比亚（南美洲国家）',
                phonetic: "kə'lʌmbiə",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Colombia'
            },
            {
                word: 'Colombia VmbI',
                translation: '哥伦比亚（南美洲国家）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Colombia VmbI'
            },
            {
                word: 'Jordan',
                translation: 'n. 约旦（西亚国家）',
                phonetic: "'dʒɔrdn",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Jordan'
            },
            {
                word: 'Spain',
                translation: '西班牙',
                phonetic: 'spen',
                partOfSpeech: 'n',
                examples: [],
                id: 'primary__Spain'
            },
            {
                word: 'Italy',
                translation: '意大利',
                phonetic: "'ɪtəlɪ",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Italy'
            },
            {
                word: 'Egypt',
                translation: 'n. 埃及（东北非国家）',
                phonetic: "'idʒɪpt",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Egypt'
            },
            {
                word: 'Egyptian',
                translation: 'adj. 埃及的；埃及人的',
                phonetic: "ɪ'dʒɪpʃ(ə)n",
                partOfSpeech: 'adj',
                examples: [],
                id: 'senior__Egyptian'
            },
            {
                word: 'Kenya',
                translation: 'n. 肯尼亚（非洲国家）',
                phonetic: 'ˈkiːnjə',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Kenya'
            },
            {
                word: 'Bangladesh',
                translation: 'n. 孟加拉国（亚洲国家）',
                phonetic: ",ba:ŋglə'deʃ",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Bangladesh'
            },
            {
                word: 'Tanzania',
                translation: 'n. 坦桑尼亚（东非国家）',
                phonetic: 'ˌtænzəˈniə',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Tanzania'
            },
            {
                word: 'Nepal',
                translation: 'n. 尼泊尔（亚洲国家）',
                phonetic: 'nɪˈpɔːl',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Nepal'
            },
            {
                word: 'Uganda',
                translation: 'n. 乌干达（东非国家）',
                phonetic: "ju:'ɡændə",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Uganda'
            },
            {
                word: 'Sudan',
                translation: 'n. 苏丹（非洲国家）',
                phonetic: "sʊ'dæn",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Sudan'
            },
            {
                word: 'Malawi',
                translation: 'n. 马拉维（非洲国家）',
                phonetic: "mɑ:'lɑ:wi",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Malawi'
            },
            {
                word: 'Peru',
                translation: 'n. 秘鲁（南美国家）',
                phonetic: "pə'rʊ",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Peru'
            },
            {
                word: 'Denmark',
                translation: 'n. 丹麦（北欧国家）',
                phonetic: "'denma:k",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Denmark'
            },
            {
                word: 'Korea',
                translation: '朝鲜；韩国',
                phonetic: "kə'rɪr",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Korea'
            },
            {
                word: 'Korean',
                translation: 'n. 韩国/朝鲜人；朝鲜/韩语; adj. 韩国（人/语）的；朝鲜（人/语）的',
                phonetic: "kə'riən",
                partOfSpeech: 'n / adj',
                examples: [],
                id: 'senior__Korean'
            },
            {
                word: 'New Zealand',
                translation: '新西兰',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'junior__New Zealand'
            },
            {
                word: 'Latin',
                translation: 'n. 拉丁文，拉丁语; adj. 拉丁文的，拉丁语的',
                phonetic: "'lætn",
                partOfSpeech: 'n / adj',
                examples: [],
                id: 'senior__Latin'
            },
            {
                word: 'Spanish',
                translation: '西班牙的',
                phonetic: "'spænɪʃ",
                partOfSpeech: 'adj / n',
                examples: [],
                id: 'primary__Spanish'
            },
            {
                word: 'Italian',
                translation: '意大利的',
                phonetic: 'ɪˈtæljən',
                partOfSpeech: 'adj / n',
                examples: [],
                id: 'primary__Italian'
            },
            {
                word: 'South Africa',
                translation: '南非',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'junior__South Africa'
            },
            {
                word: 'Alaska',
                translation: '阿拉斯加州',
                phonetic: "ə'læskə",
                partOfSpeech: 'n',
                examples: [],
                id: 'primary__Alaska'
            },
            {
                word: 'Macao',
                translation: '澳门',
                phonetic: "mə'kau",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Macao'
            },
            {
                word: 'Brazil',
                translation: '巴西',
                phonetic: "brə'zil",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Brazil'
            },
            {
                word: 'Norway',
                translation: '挪威',
                phonetic: "'nɔrweɪ",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Norway'
            },
            {
                word: 'Cantonese',
                translation: 'n & adj. 广东人（的）；广州人（的）; 广东话（的）',
                phonetic: ",kæntə'ni:z",
                partOfSpeech: 'n & adj',
                examples: [],
                id: 'senior__Cantonese'
            },
            {
                word: 'Wales',
                translation: '威尔士（英）',
                phonetic: 'weilz',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Wales'
            },
            {
                word: 'Northern Ireland',
                translation: '北爱尔兰（英）',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Northern Ireland',
                examples: []
            },
            {
                word: 'Midlands',
                translation: '英格兰中部地区（英）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Midlands'
            },
            {
                word: 'Papua',
                translation: '巴布亚新几内亚',
                phonetic: "'pæpjuə",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Papua'
            },
            {
                word: 'California',
                translation: '加利福尼亚（州）',
                phonetic: ",kælɪ'fɔnjə",
                partOfSpeech: '',
                examples: [],
                id: 'senior__California'
            },
            {
                word: 'Californian',
                translation: '加利福尼亚（州）人',
                phonetic: 'ˌkælɪˈfɔːnɪən',
                partOfSpeech: '',
                id: 'senior__Californian',
                examples: []
            },
            {
                word: 'Slovenia',
                translation: '斯洛文尼亚（国名）',
                phonetic: "sləu'vi:niə",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Slovenia'
            },
            {
                word: 'Alabama',
                translation: '阿拉巴马州（美国的一个州）',
                phonetic: ",ælə'bæmə",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Alabama'
            },
            {
                word: 'Inca',
                translation: '印加帝国',
                phonetic: "'iŋkə",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Inca'
            },
            {
                word: 'Scotland',
                translation: '苏格兰（英）',
                phonetic: "'skɔtlənd",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Scotland'
            }
        ]
    },
    {
        title: '城市',
        slug: 'cities',
        words: [
            {
                word: 'Chiang Mai',
                translation: '清迈（泰国城市）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Chiang Mai'
            },
            {
                word: 'San Francisco',
                translation: '圣弗朗西斯科（旧金山，美国城市）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'junior__San Francisco'
            },
            {
                word: 'Berlin',
                translation: '柏林（德国城市）',
                phonetic: "bɝ'lɪn",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Berlin'
            },
            {
                word: 'Cali',
                translation: '卡利（哥伦比亚城市）',
                phonetic: "'kɑ:li",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Cali'
            },
            {
                word: 'Lausanne',
                translation: '洛桑（瑞士城市）',
                phonetic: "lo'zæn",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Lausanne'
            },
            {
                word: 'Houston',
                translation: 'n. 休斯顿（美国城市）',
                phonetic: "'hju:stən",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Houston'
            },
            {
                word: 'Johannesburg',
                translation: 'n. 约翰内斯堡（南非城市）',
                phonetic: "dʒəu'hænisbə:ɡ",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Johannesburg'
            },
            {
                word: 'St Petersburg',
                translation: 'n. 圣彼得堡（俄罗斯城市）',
                phonetic: '',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__St Petersburg'
            },
            {
                word: 'Leningrad',
                translation: 'n. 列宁格勒（苏联城市）',
                phonetic: "'leninɡræd",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Leningrad'
            },
            {
                word: 'Atlanta',
                translation: 'n. 亚特兰大（女名；城市名）',
                phonetic: "æt'læntə",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Atlanta'
            },
            {
                word: 'Seattle',
                translation: 'n. 西雅图（美国城市）',
                phonetic: "si'ætl",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Seattle'
            },
            {
                word: 'Hannibal',
                translation: 'n. 汉尼拔（美国城市）',
                phonetic: "'hænibəl",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Hannibal'
            },
            {
                word: 'Vancouver',
                translation: 'n. 温哥华（加拿大城市）',
                phonetic: "væn'ku:və",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Vancouver'
            },
            {
                word: 'Toronto',
                translation: '多伦多',
                phonetic: "tə'rɑnto",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Toronto'
            },
            {
                word: 'Calgary',
                translation: 'n. 卡尔加里（加拿大城市）',
                phonetic: "'kælɡəri",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Calgary'
            },
            {
                word: 'Greenwich',
                translation: 'n. 格林尼治（英城市）',
                phonetic: "'ɡri:nidʒ",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Greenwich'
            },
            {
                word: 'Boston',
                translation: '波士顿',
                phonetic: "'bɔstən",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Boston'
            },
            {
                word: 'Cuzco',
                translation: 'n. 库斯科（秘鲁南部城市）',
                phonetic: "'ku:skəu",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Cuzco'
            },
            {
                word: 'Barcelona',
                translation: '巴塞罗那（西班牙东北部港口城市）',
                phonetic: ",ba:si'ləunə",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Barcelona'
            },
            {
                word: 'Perth',
                translation: '珀思（澳大利亚西南部港口城市）',
                phonetic: 'pɜrθ',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Perth'
            },
            {
                word: 'Montgommery',
                translation: '蒙哥马利（城市名）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Montgommery'
            },
            {
                word: 'Auckland',
                translation: 'n. 奥克兰（新西兰北岛西北岸港口城市）',
                phonetic: 'ˈɔːklənd',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Auckland'
            },
            {
                word: 'Christchurch',
                translation: '克莱斯特彻奇（新西兰南岛东岸港口城市）',
                phonetic: "'kraisttʃə:tʃ",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Christchurch'
            },
            {
                word: 'Napier',
                translation: '内皮尔（新西兰北岛东岸港口城市）；纳皮尔（人名）',
                phonetic: "'neipiə",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Napier'
            },
            {
                word: 'Hobart',
                translation: '奥巴特（澳大利亚塔斯马尼亚岛东南岸港市）',
                phonetic: "'həuba:t",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Hobart'
            },
            {
                word: 'London',
                translation: '伦敦',
                phonetic: 'ˈlʌndən',
                partOfSpeech: 'n',
                examples: [],
                id: 'primary__London'
            },
            {
                word: 'Tokyo',
                translation: 'n. 东京(日本首都)',
                phonetic: 'ˈtoʊkiˌoʊ',
                partOfSpeech: 'n',
                examples: [],
                id: 'pte_senior__Tokyo'
            },
            {
                word: 'Sydney',
                translation: '悉尼',
                phonetic: "'sɪdnɪ",
                partOfSpeech: '',
                examples: [],
                id: 'primary__Sydney'
            },
            {
                word: 'Moscow',
                translation: '莫斯科',
                phonetic: 'ˈmɑsˌkaʊ',
                partOfSpeech: '',
                examples: [],
                id: 'primary__Moscow'
            },
            {
                word: 'Munich',
                translation: '慕尼黑',
                phonetic: "'mju:nik",
                partOfSpeech: '',
                examples: [],
                id: 'primary__Munich'
            },
            {
                word: 'Canberra',
                translation: '堪培拉',
                phonetic: "'kænbərə",
                partOfSpeech: '',
                examples: [],
                id: 'primary__Canberra'
            },
            {
                word: 'Turpan',
                translation: '吐鲁番',
                phonetic: "'tuə'pɑ:n",
                partOfSpeech: '',
                examples: [],
                id: 'primary__Turpan'
            },
            {
                word: 'Georgetown',
                translation: '乔治城（圭亚那首都）',
                phonetic: "'dʒɔdʒtaun",
                partOfSpeech: '',
                id: 'junior__Georgetown',
                examples: []
            },
            {
                word: 'Cape Town',
                translation: '开普敦（南非立法首都）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Cape Town'
            },
            {
                word: 'Pompeii',
                translation: '庞培（意大利古都）',
                phonetic: "pɔm'peii:; -'pei",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Pompeii'
            },
            {
                word: 'Melbourne',
                translation: '墨尔本（澳大利亚东南部港市，维多利亚州首府）',
                phonetic: "'mɛlbən",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Melbourne'
            },
            {
                word: 'Adelaide',
                translation: '阿德莱德（澳大利亚东南部港市，南澳大利亚前首府）',
                phonetic: "'ædəleid",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Adelaide'
            }
        ]
    },
    {
        title: '岛屿 / 山川河湖',
        slug: 'geography',
        words: [
            {
                word: 'Niagara',
                translation: 'n. 尼亚加拉（河；瀑布）',
                phonetic: "naɪ'æɡrə",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Niagara'
            },
            {
                word: 'Mount Etna',
                translation: '埃特纳火山（意大利西西里岛东北部）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Mount Etna'
            },
            {
                word: 'the Parana River',
                translation: '巴拉那河(位于南美洲中南部，该州第二大河)',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__the Parana River'
            },
            {
                word: 'the Danube River',
                translation: '多瑙河（位于欧洲）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__the Danube River'
            },
            {
                word: 'Greenland',
                translation: '格林兰（位于北美洲东北部，世界第一大岛）',
                phonetic: "'grinlənd",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Greenland'
            },
            {
                word: 'Stewart Island',
                translation: '斯图尔特岛（新西兰一岛屿）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Stewart Island'
            },
            {
                word: 'Ithaca',
                translation: 'n. 伊萨卡岛（希腊西部爱奥尼海中亚群岛之一）',
                phonetic: "'iθəkə",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Ithaca'
            },
            {
                word: 'Crete',
                translation: '克里特岛（希腊位于地中海西部的一个岛屿）',
                phonetic: 'kri:t',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Crete'
            },
            {
                word: 'Lake Taupo',
                translation: '陶波湖（新西兰最大湖）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Lake Taupo'
            },
            {
                word: 'Himalaya',
                translation: 'n. 喜马拉雅山脉',
                phonetic: 'ˌhɪməˈlaɪə',
                partOfSpeech: 'n',
                examples: [],
                id: 'pte_senior__Himalaya'
            },
            {
                word: 'Mount Kilimanjaro',
                translation: 'n. 乞力马扎罗山（位于坦桑尼亚；非洲最高山）',
                phonetic: '',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Mount Kilimanjaro'
            },
            {
                word: 'Alps',
                translation: 'n. 阿尔卑斯山',
                phonetic: 'ælps',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Alps'
            },
            {
                word: 'Mount Kilauea',
                translation: '基拉韦厄火山',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Mount Kilauea'
            },
            {
                word: 'Papa Westray',
                translation: '帕帕韦斯特雷岛',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'primary__Papa Westray'
            },
            {
                word: 'Penang Hill',
                translation: '马来西亚槟榔山（升旗山）',
                phonetic: '',
                partOfSpeech: '',
                id: 'junior__Penang Hill',
                examples: []
            },
            {
                word: 'Thunder Bay',
                translation: '桑德湾',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Thunder Bay'
            },
            {
                word: 'Lake Superior',
                translation: '苏必利尔湖',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Lake Superior'
            },
            {
                word: 'St Lawrence River',
                translation: '圣劳伦斯河',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__St Lawrence River'
            },
            {
                word: 'River Avon',
                translation: '埃文河',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__River Avon',
                examples: []
            },
            {
                word: 'River Thames',
                translation: '泰晤士河',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__River Thames'
            },
            {
                word: 'River Severn',
                translation: '塞文河',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__River Severn'
            },
            {
                word: 'Sicily',
                translation: '西西里岛（意大利南部）',
                phonetic: "'sisili",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Sicily'
            },
            {
                word: 'Mount Vesuvius',
                translation: '维苏威火山',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Mount Vesuvius'
            },
            {
                word: 'Lake Titicaca',
                translation: '的的喀喀湖',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Lake Titicaca'
            },
            {
                word: 'Machu Picchu',
                translation: '马丘比丘（秘鲁）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Machu Picchu'
            },
            {
                word: 'Angel Island',
                translation: '天使岛',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Angel Island'
            },
            {
                word: 'Bering',
                translation: '白令海峡',
                phonetic: "'bɛriŋ",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Bering'
            },
            {
                word: 'Tahiti',
                translation: '塔西提岛（位于太平洋）',
                phonetic: "tɑ:'hi:ti; tə-",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Tahiti'
            },
            {
                word: 'Timor',
                translation: '帝汶岛（位于东南亚）',
                phonetic: "'ti:mɔ:; 'tai-; ti'mɔ:",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Timor'
            },
            {
                word: 'Shetland Islands',
                translation: '设得兰群岛（位于英国苏格兰北部）',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Shetland Islands',
                examples: []
            },
            {
                word: 'Kakadu',
                translation: '卡卡杜湾',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Kakadu'
            },
            {
                word: 'Uluru',
                translation: '乌卢鲁，埃尔斯岩（Ayres Rock）的土著名',
                phonetic: "'u:ləru:",
                partOfSpeech: '',
                id: 'senior__Uluru',
                examples: []
            },
            {
                word: 'Great Barrier Reef',
                translation: '大堡礁',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Great Barrier Reef',
                examples: []
            },
            {
                word: 'Kosciuszko',
                translation: '科西阿斯科山（位于澳大利亚东南部）',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Kosciuszko',
                examples: []
            },
            {
                word: 'Nullarbor',
                translation: '纳拉伯平原（位于澳大利亚西南部，火箭制造基地和试验场）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Nullarbor'
            }
        ]
    },
    {
        title: '书名 / 电影名 / 公园名',
        slug: 'works',
        words: [
            {
                word: 'Titanic',
                translation: '泰坦尼克号（轮船名）；《泰坦尼克号》（电影名）',
                phonetic: "taɪ'tænɪk",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Titanic'
            },
            {
                word: 'Dollywood',
                translation: 'n. 多莱坞（公园名，位于美国）',
                phonetic: '',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Dollywood'
            },
            {
                word: 'Futuroscope',
                translation: 'n. 观测未来（公园名，位于法国）',
                phonetic: '',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Futuroscope'
            },
            {
                word: 'Jurassic Park',
                translation: '侏罗纪公园（美国电影名）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Jurassic Park'
            },
            {
                word: 'Agnes Grey',
                translation: '艾格妮斯.格雷（人名，书名）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Agnes Grey'
            },
            {
                word: 'Tess of d’Urbevilles',
                translation: '德伯家的苔丝（书名）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Tess of d’Urbevilles'
            },
            {
                word: 'Wuthering Heights',
                translation: '呼啸山庄（书名）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Wuthering Heights'
            },
            {
                word: 'Central Park',
                translation: 'n. 中央公园',
                phonetic: '',
                partOfSpeech: 'n',
                examples: [],
                id: 'junior__Central Park'
            },
            {
                word: 'Mona Lisa',
                translation: '蒙娜•丽莎（达•芬奇所作的一幅著名肖像画）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Mona Lisa'
            },
            {
                word: 'Guiness Book of World Records',
                translation: '《吉尼斯世界纪录大全》',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Guiness Book of World Records',
                examples: []
            },
            {
                word: 'King Lear',
                translation: '李尔王',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__King Lear'
            }
        ]
    },
    {
        title: '人名',
        slug: 'names',
        words: [
            {
                word: 'Julie',
                translation: '朱莉（女名）',
                phonetic: "'dʒu:li",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Julie'
            },
            {
                word: 'Becky',
                translation: '贝姬（女名）',
                phonetic: "'beki",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Becky'
            },
            {
                word: 'Annie',
                translation: '安妮（女名）',
                phonetic: "'æni",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Annie'
            },
            {
                word: 'Clara',
                translation: '克拉拉（女名）',
                phonetic: "'klærə",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Clara'
            },
            {
                word: 'Charles Dickens',
                translation: '查尔斯 • 狄更斯（英国作家）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Charles Dickens'
            },
            {
                word: 'Kevin',
                translation: '凯文（男名）',
                phonetic: "'kevin",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Kevin'
            },
            {
                word: 'Tim',
                translation: '蒂姆（男名）',
                phonetic: 'tim',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Tim'
            },
            {
                word: 'Paula',
                translation: '葆拉 （女名）',
                phonetic: "'pɔ:lə",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Paula'
            },
            {
                word: 'Alfred',
                translation: '艾尔弗雷德（男名）',
                phonetic: "'ælfrɪd",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Alfred'
            },
            {
                word: 'Billy',
                translation: '比利（男名）',
                phonetic: "'bili",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Billy'
            },
            {
                word: 'Candy',
                translation: '坎迪（女名）',
                phonetic: "'kændi:",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Candy'
            },
            {
                word: 'Jerry',
                translation: '杰里（男名）；杰丽（女名）',
                phonetic: "'dʒeri",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Jerry'
            },
            {
                word: 'Emily',
                translation: '埃米莉（女名）',
                phonetic: "'emili",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Emily'
            },
            {
                word: 'Pam',
                translation: '帕姆（女名）',
                phonetic: 'pæm',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Pam'
            },
            {
                word: 'Picasso',
                translation: '毕加索（西班牙画家）',
                phonetic: "pi'kæsəu",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Picasso'
            },
            {
                word: 'Carla',
                translation: '卡拉（女名）',
                phonetic: "'kɑ:lə",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Carla'
            },
            {
                word: 'J. K. Rowling',
                translation: 'J. K. 罗琳（英国作家）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'junior__J. K. Rowling'
            },
            {
                word: 'Victor',
                translation: '维克托（男名）',
                phonetic: "'vɪktɚ",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Victor'
            },
            {
                word: 'Jean',
                translation: '琼（女名）',
                phonetic: 'dʒiːn',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Jean'
            },
            {
                word: 'Carmen',
                translation: '卡门（女名）',
                phonetic: "'kɑ:mən",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Carmen'
            },
            {
                word: 'Maria',
                translation: '玛丽亚（女名）',
                phonetic: "'mɛərɪr",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Maria'
            },
            {
                word: 'Katie',
                translation: '凯蒂（女名）',
                phonetic: "'keiti",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Katie'
            },
            {
                word: 'Sato',
                translation: '佐藤（日本姓氏）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Sato'
            },
            {
                word: 'Marie',
                translation: '玛丽（女名）；马里（男名）',
                phonetic: "'mɑ:ri",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Marie'
            },
            {
                word: 'Teresa Lopez Upez',
                translation: '特蕾莎 • 洛佩斯（人名）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Teresa Lopez Upez'
            },
            {
                word: 'Marc LeBlanc',
                translation: '马克 • 勒布朗（人名）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Marc LeBlanc'
            },
            {
                word: 'Bert',
                translation: '伯特（男名）',
                phonetic: 'bə:t',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Bert'
            },
            {
                word: 'Holly',
                translation: '霍莉（女名）',
                phonetic: "'hɑli",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Holly'
            },
            {
                word: 'Carl',
                translation: '卡尔（男名）',
                phonetic: 'kɑ:l',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Carl'
            },
            {
                word: 'Mark',
                translation: '马克（男名）',
                phonetic: 'mɑːk',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Mark'
            },
            {
                word: 'Jason',
                translation: '杰森（男名）',
                phonetic: "'dʒesən",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Jason'
            },
            {
                word: 'Ken',
                translation: '肯（男名）',
                phonetic: 'ken',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Ken'
            },
            {
                word: 'Hayes',
                translation: '海斯（姓）',
                phonetic: 'heiz',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Hayes'
            },
            {
                word: 'Jessica',
                translation: '杰茜卡（女名）',
                phonetic: "'dʒesikə",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Jessica'
            },
            {
                word: 'Brian',
                translation: '布莱恩（男名）',
                phonetic: "'braɪən",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Brian'
            },
            {
                word: 'Luke',
                translation: '卢克（男名）',
                phonetic: 'luk',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Luke'
            },
            {
                word: 'Griffin',
                translation: '格里芬（姓）',
                phonetic: "'ɡrifin",
                partOfSpeech: '',
                examples: [],
                id: 'junior__Griffin'
            },
            {
                word: 'Trent',
                translation: '特伦特（姓）',
                phonetic: 'trent',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Trent'
            },
            {
                word: 'Kitty',
                translation: 'n. 基蒂（女名）',
                phonetic: "'kɪti",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Kitty'
            },
            {
                word: 'Margot',
                translation: 'n. 玛戈（女名）',
                phonetic: "'mɑɡo",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Margot'
            },
            {
                word: 'Amy',
                translation: 'n. 艾米（女名）',
                phonetic: "'emɪ",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Amy'
            },
            {
                word: 'Shakespeare',
                translation: '莎士比亚（英国剧作家，诗人）',
                phonetic: "'ʃekspɪr",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Shakespeare'
            },
            {
                word: 'Samuel Johnson',
                translation: '塞缪尔•约翰逊（英国作家，批评家）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Samuel Johnson'
            },
            {
                word: 'Lori',
                translation: 'n. 罗丽（女名）',
                phonetic: 'lɔri',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Lori'
            },
            {
                word: 'Buford',
                translation: 'n. 布福德（姓氏；男名）',
                phonetic: '',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Buford'
            },
            {
                word: 'Lester',
                translation: 'n. 莱斯特（姓错；男名）',
                phonetic: "'lestə",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Lester'
            },
            {
                word: 'Nelson Mandela',
                translation: '纳尔逊•曼德拉（前南非共和国总统）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Nelson Mandela'
            },
            {
                word: 'Elias',
                translation: 'n. 伊莱亚斯（男名）',
                phonetic: "ɪ'laɪəs",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Elias'
            },
            {
                word: 'Frederick William I',
                translation: '腓特烈•威廉一世（普鲁士国王）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Frederick William I'
            },
            {
                word: 'Peter the Great',
                translation: '彼得大帝（俄国皇帝）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Peter the Great'
            },
            {
                word: 'Jan Hasek',
                translation: '简•哈兹克（男名）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Jan Hasek'
            },
            {
                word: 'Hans Braun',
                translation: '汉斯•布朗（男名）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Hans Braun'
            },
            {
                word: 'Anna Petrov',
                translation: '安娜•帕特罗夫（女名）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Anna Petrov'
            },
            {
                word: 'Johann Webber',
                translation: '约翰•韦伯（男名）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Johann Webber'
            },
            {
                word: 'Pausanias',
                translation: '帕萨尼亚斯（男名；古希腊人名）',
                phonetic: "pɔ:'seiniæs",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Pausanias'
            },
            {
                word: 'Hippomenes',
                translation: 'n. 希波墨涅斯（男名；古希腊人名）',
                phonetic: "hi'pɔməni:z",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Hippomenes'
            },
            {
                word: 'Daisy',
                translation: 'n. 戴茜（女名）',
                phonetic: "'deɪzɪ",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Daisy'
            },
            {
                word: 'Freddy',
                translation: 'n. 弗雷迪（男名）',
                phonetic: '',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Freddy'
            },
            {
                word: 'Christopher Columbus',
                translation: '克利斯朵夫•哥伦布（意大利航海家）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Christopher Columbus'
            },
            {
                word: 'Hari',
                translation: 'n. 哈利（男名）',
                phonetic: '',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Hari'
            },
            {
                word: 'Mark Twain',
                translation: '马克•吐温(美国作家)',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Mark Twain'
            },
            {
                word: 'Tom Sawyer',
                translation: 'n. 汤姆•索亚（人名）',
                phonetic: '',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Tom Sawyer'
            },
            {
                word: 'Huckleberry Finn',
                translation: '哈克贝利•费恩（人名）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Huckleberry Finn'
            },
            {
                word: 'Samuel Langhorne Clemens',
                translation: '塞缪尔•兰霍恩•克莱门斯（人名）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Samuel Langhorne Clemens'
            },
            {
                word: 'Roderick',
                translation: 'n. 罗德里克（男名）',
                phonetic: "'rɔdərik",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Roderick'
            },
            {
                word: 'Oliver',
                translation: 'n. 奥利弗（男名）',
                phonetic: "'ɑləvɚ",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Oliver'
            },
            {
                word: 'Horace',
                translation: 'n. 霍勒斯（男名）',
                phonetic: "'hɔrəs",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Horace'
            },
            {
                word: 'Isaac Newton',
                translation: '艾萨克•牛顿（英国科学家）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Isaac Newton'
            },
            {
                word: 'Albert Einstein',
                translation: '阿尔伯特•爱因斯坦（德裔美国科学家）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Albert Einstein'
            },
            {
                word: 'Stephen Hawking',
                translation: '斯蒂芬•霍金（英国科学家）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Stephen Hawking'
            },
            {
                word: 'Joan of Arc',
                translation: '圣女贞德（法国民族女英雄）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Joan of Arc'
            },
            {
                word: 'Edward Lear',
                translation: '爱德华•李尔（英国作家、画家）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Edward Lear'
            },
            {
                word: 'Garcia',
                translation: '加西亚（姓）',
                phonetic: "'ga:ʃjə",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Garcia'
            },
            {
                word: 'Casey',
                translation: '凯西（姓）',
                phonetic: "'keisi:",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Casey'
            },
            {
                word: 'Janson',
                translation: '詹森（姓）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Janson'
            },
            {
                word: 'Slade',
                translation: '斯莱德（姓）',
                phonetic: 'sleid',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Slade'
            },
            {
                word: 'Southerton',
                translation: '萨瑟顿（姓）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Southerton'
            },
            {
                word: 'Giotto di Bondone',
                translation: '乔托（意大利画家、雕刻家、建筑师）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Giotto di Bondone'
            },
            {
                word: 'Masaccio',
                translation: '马萨乔（意大利画家）',
                phonetic: "mɑ:'sɑ:ttʃɔ:",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Masaccio'
            },
            {
                word: 'Leonardo da Vinci',
                translation: '列奥纳多•达•芬奇（意大利著名画家）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Leonardo da Vinci'
            },
            {
                word: 'Michelangelo',
                translation: '米开朗基罗（意大利文艺复兴雕刻家、画家、建筑师和诗人）',
                phonetic: 'ˌmaɪkəlˈændʒəˌlo',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Michelangelo'
            },
            {
                word: 'Matisse',
                translation: '马蒂斯（法国画家）',
                phonetic: "mə'ti:s",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Matisse'
            },
            {
                word: 'Monet',
                translation: '莫奈（法国画家）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Monet'
            },
            {
                word: 'Sophie',
                translation: '索菲（女名）',
                phonetic: "'səufi",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Sophie'
            },
            {
                word: 'Armstrong',
                translation: '阿姆斯特朗（姓）',
                phonetic: "'ɑ:mstrɔŋ",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Armstrong'
            },
            {
                word: 'Janice',
                translation: '贾尼丝（女名）',
                phonetic: "'dʒænis",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Janice'
            },
            {
                word: 'Rosalyn',
                translation: 'n. 罗莎琳（女名）',
                phonetic: '',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Rosalyn'
            },
            {
                word: 'Sally',
                translation: 'n. 萨利（女名）',
                phonetic: "'sæli",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Sally'
            },
            {
                word: 'Sanders',
                translation: 'n. 桑德斯（姓）',
                phonetic: "'sændəz",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Sanders'
            },
            {
                word: 'Claire',
                translation: 'n. 克莱尔（女名）',
                phonetic: 'klεə',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Claire'
            },
            {
                word: 'Marion',
                translation: 'n. 玛丽安（女名）',
                phonetic: "'mɛəriən",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Marion'
            },
            {
                word: 'Clancy',
                translation: 'n. 克兰西（男名）',
                phonetic: '',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Clancy'
            },
            {
                word: 'Abigail',
                translation: 'n. 阿比盖尔（女名）',
                phonetic: "'æbɪ,gel",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Abigail'
            },
            {
                word: 'Jamie',
                translation: 'n. 杰米（男名）',
                phonetic: '',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Jamie'
            },
            {
                word: 'Sam',
                translation: 'n. 萨姆（男名）',
                phonetic: 'sæm',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Sam'
            },
            {
                word: 'Lia',
                translation: 'n. 莉亚（女名）',
                phonetic: "æ'fi:ljə",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Lia'
            },
            {
                word: 'George Bernard Shaw',
                translation: '乔治•伯纳德•萧 （也译萧伯纳，英国剧作家）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__George Bernard Shaw'
            },
            {
                word: 'Higgins',
                translation: '希金斯 （姓）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Higgins'
            },
            {
                word: 'Pickering',
                translation: '皮克林（姓）',
                phonetic: "'pikəriŋ",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Pickering'
            },
            {
                word: 'Pearce',
                translation: '皮尔斯（姓）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Pearce'
            },
            {
                word: 'Bahmad',
                translation: '巴姆德（姓）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Bahmad'
            },
            {
                word: 'Dempsey',
                translation: '登普西（姓）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Dempsey'
            },
            {
                word: 'Shipley',
                translation: '希普利（姓）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Shipley'
            },
            {
                word: 'Arthur Conan Doyle',
                translation: '亚瑟.柯南道尔（1859-1930，英国医师、小说家、推理小说家，创造了私人侦探福尔摩斯的形象）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Arthur Conan Doyle'
            },
            {
                word: 'Sherlock Holmes',
                translation: 'n. 夏洛克•福尔摩斯',
                phonetic: '',
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Sherlock Holmes'
            },
            {
                word: 'Theseus',
                translation: '忒修斯（希腊神话雅典王子）',
                phonetic: "'θi:sju:s; -siəs",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Theseus'
            },
            {
                word: 'Grace',
                translation: '- n. 优雅；恩惠；慈悲；魅力\n- vt. 使优美\n\nGracen. 格雷斯（女子名）\n\n时 态:  \ngraced, gracing, graces',
                phonetic: 'ɡreɪs',
                partOfSpeech: 'n / vt',
                examples: [],
                id: 'pte_junior__Grace'
            },
            {
                word: 'Bishop',
                translation: 'n. 主教\n\nBishop毕晓普, 伊丽莎白((1911-1979) 美国诗人, 以其大量的, 描述性的著作闻名, 如“加油站”(1965年))',
                phonetic: 'ˈbɪʃəp',
                partOfSpeech: 'n',
                examples: [],
                id: 'pte_fib_r_senior__Bishop'
            },
            {
                word: 'Christ',
                translation: 'n. 基督， 救世主',
                phonetic: 'kraɪst',
                partOfSpeech: 'n',
                examples: [],
                id: 'cet4__Christ'
            },
            {
                word: 'Jesus',
                translation: 'n. 耶稣',
                phonetic: "'dʒizəs",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Jesus'
            },
            {
                word: 'Cyclops',
                translation: '塞克罗伯斯（希腊神话独眼巨人）',
                phonetic: "'saɪklɑps",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Cyclops'
            },
            {
                word: 'Circe',
                translation: '瑟茜（希腊神话女巫，有把人变成猪的法术）',
                phonetic: "'sə:si",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Circe'
            },
            {
                word: 'Sinis',
                translation: '西尼斯（古希腊神话中的一个强盗）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Sinis'
            },
            {
                word: 'Procrustes',
                translation: '普罗克拉斯提斯（古希腊神话传说中 Attica 的一个强盗）',
                phonetic: "prəu'krʌsti:z",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Procrustes'
            },
            {
                word: 'Pygmalion',
                translation: 'n. 皮格马利翁（希腊神话）',
                phonetic: "piɡ'meiljən",
                partOfSpeech: 'n',
                examples: [],
                id: 'senior__Pygmalion'
            },
            {
                word: 'Jacob Marley',
                translation: '雅各布 • 马利',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Jacob Marley'
            },
            {
                word: 'Jayce Coziar',
                translation: '杰斯 • 克里亚',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Jayce Coziar'
            },
            {
                word: 'Julie Thompson',
                translation: '朱莉 • 汤普森',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Julie Thompson'
            },
            {
                word: 'Whitcomb Judson',
                translation: '惠特科姆 • 贾德森',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Whitcomb Judson'
            },
            {
                word: 'Thomas Watson',
                translation: '托马斯 • 沃森',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Thomas Watson'
            },
            {
                word: 'George Crum',
                translation: '乔治 • 克拉姆',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'junior__George Crum'
            },
            {
                word: 'James Naismith',
                translation: '詹姆斯 • 奈史密斯',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'junior__James Naismith'
            },
            {
                word: 'Alexander Graham Bell',
                translation: '亚历山大 • 格雷厄姆 • 贝尔',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'junior__Alexander Graham Bell'
            },
            {
                word: 'Chelsea Lanmon',
                translation: '切尔西 • 兰曼',
                phonetic: '',
                partOfSpeech: '',
                id: 'junior__Chelsea Lanmon',
                examples: []
            },
            {
                word: 'Jamie Ellsworth',
                translation: '杰米 • 埃尔斯沃恩',
                phonetic: '',
                partOfSpeech: '',
                id: 'junior__Jamie Ellsworth',
                examples: []
            },
            {
                word: 'Paul Stoker',
                translation: '保罗 • 斯托克',
                phonetic: '',
                partOfSpeech: '',
                id: 'junior__Paul Stoker',
                examples: []
            },
            {
                word: 'Dan',
                translation: '丹 • 德维什',
                phonetic: 'dæn',
                partOfSpeech: '',
                id: 'junior__Dan',
                examples: []
            },
            {
                word: 'Orson',
                translation: '奥森',
                phonetic: "'ɔ:sən",
                partOfSpeech: '',
                id: 'junior__Orson',
                examples: []
            },
            {
                word: 'Noah Webster',
                translation: '诺厄•韦伯斯特（美国词典编纂家）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Noah Webster'
            },
            {
                word: 'William Tyndale',
                translation: '威廉•廷代尔（英国早期新教改革者）',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__William Tyndale',
                examples: []
            },
            {
                word: 'Norman Bethune',
                translation: '诺曼•白求恩（加拿大胸外科医师）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Norman Bethune'
            },
            {
                word: 'Mohandas Gandhi',
                translation: '莫罕达斯•甘地（印度国民大会党领袖）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Mohandas Gandhi'
            },
            {
                word: 'Charles Babbage',
                translation: '查尔斯•巴比奇（英国数学教授）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Charles Babbage'
            },
            {
                word: 'Alan Turing',
                translation: '艾伦•图灵（英国数学家）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Alan Turing'
            },
            {
                word: 'CatherineⅡ',
                translation: '叶卡捷琳娜二世（俄国女皇）',
                phonetic: "'kæθərin",
                partOfSpeech: '',
                id: 'senior__CatherineⅡ',
                examples: []
            },
            {
                word: 'Elizabeth Fry',
                translation: '伊丽莎白•弗赖伊（英国慈善家）',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Elizabeth Fry',
                examples: []
            },
            {
                word: 'Jane Goodall',
                translation: '简•古道尔(英国动物学家)',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Jane Goodall',
                examples: []
            },
            {
                word: 'Jody Williams',
                translation: '乔迪•威廉斯（美国诺贝尔和平奖得者）',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Jody Williams',
                examples: []
            },
            {
                word: 'Charlie Chaplin',
                translation: '查理•卓别林（英国喜剧大师）',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Charlie Chaplin',
                examples: []
            },
            {
                word: 'Victor Hugo',
                translation: '维克多•雨果（法国文学家）',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Victor Hugo',
                examples: []
            },
            {
                word: 'Ahmed Aziz',
                translation: '艾哈迈德•阿齐兹',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Ahmed Aziz'
            },
            {
                word: 'Darlene Coulon',
                translation: '达琳•库隆',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Darlene Coulon'
            },
            {
                word: 'Akira Nagata',
                translation: '永田明',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Akira Nagata'
            },
            {
                word: 'Merlin the Wizard',
                translation: '魔术师梅林',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Merlin the Wizard'
            },
            {
                word: 'Nicolaus Copernicus',
                translation: '尼古拉•哥白尼（波兰天文学家）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Nicolaus Copernicus'
            },
            {
                word: 'Whitney',
                translation: '惠特尼',
                phonetic: "'hwɪtni",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Whitney'
            },
            {
                word: 'Foster',
                translation: '福斯特（姓或男名）',
                phonetic: "'fɔstɚ",
                partOfSpeech: '',
                id: 'senior__Foster',
                examples: []
            },
            {
                word: 'Charles Keeling',
                translation: '查尔斯•基林',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Charles Keeling'
            },
            {
                word: 'George Hambley',
                translation: '乔治•汗布利',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__George Hambley'
            },
            {
                word: 'Marty',
                translation: '马蒂•菲尔丁',
                phonetic: "'mɑ:ti",
                partOfSpeech: '',
                id: 'senior__Marty',
                examples: []
            },
            {
                word: 'Barry Minto',
                translation: '巴里•明托',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Barry Minto',
                examples: []
            },
            {
                word: 'Isaac Asimov',
                translation: '艾萨克•阿西莫夫',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Isaac Asimov'
            },
            {
                word: 'Larry Belmont',
                translation: '拉里•贝尔蒙特',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Larry Belmont'
            },
            {
                word: 'Gladys Claffern',
                translation: '格拉迪斯•克拉芬',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Gladys Claffern'
            },
            {
                word: 'Andrew Hallidie',
                translation: '安德鲁•海利迪',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Andrew Hallidie'
            },
            {
                word: 'George Stephenson',
                translation: '乔治•斯蒂芬森（英国发明家，蒸汽机的发明人）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__George Stephenson'
            },
            {
                word: 'Alexander Graham',
                translation: '亚历山大•格雷厄姆•贝尔',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Alexander Graham'
            },
            {
                word: 'James Dyson',
                translation: '詹姆斯•戴森（英国发明家）',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__James Dyson'
            },
            {
                word: 'Ashrita Furman',
                translation: '阿什里塔.弗曼',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Ashrita Furman',
                examples: []
            },
            {
                word: 'Sri chinmoy',
                translation: '斯里琴摩',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Sri chinmoy',
                examples: []
            },
            {
                word: 'Marco Polo',
                translation: '马可.波罗',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Marco Polo'
            },
            {
                word: 'Samuel',
                translation: '塞缪尔',
                phonetic: 'ˈsæmjuəl',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Samuel'
            },
            {
                word: 'Captain Bligh',
                translation: '布莱船长',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Captain Bligh'
            },
            {
                word: 'Joseph',
                translation: '约瑟夫',
                phonetic: 'ˈdʒozəf, -səf',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Joseph'
            },
            {
                word: 'Nathaniel Ward',
                translation: '纳撒尼尔.沃德',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Nathaniel Ward',
                examples: []
            },
            {
                word: 'Father Farges',
                translation: '法尔热神父（法）',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Father Farges',
                examples: []
            },
            {
                word: 'Perce Blackborrow',
                translation: '珀斯.布莱克鲍罗',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Perce Blackborrow',
                examples: []
            },
            {
                word: 'Sir Ernest Shackleton',
                translation: '欧内斯特.沙克尔顿爵士',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Sir Ernest Shackleton'
            },
            {
                word: 'Tom Orde-Lees',
                translation: '汤姆.奥德.利兹',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Tom Orde-Lees'
            },
            {
                word: 'Hussey',
                translation: '赫西',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Hussey'
            },
            {
                word: 'Frank Worsley',
                translation: '弗兰克.沃斯利',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Frank Worsley',
                examples: []
            },
            {
                word: 'Hubert Hudson',
                translation: '休伯特.哈德逊',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Hubert Hudson',
                examples: []
            },
            {
                word: 'Lionel Greenstreet',
                translation: '莱昂内尔.格林斯特里特',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Lionel Greenstreet',
                examples: []
            },
            {
                word: 'Regan',
                translation: '里根',
                phonetic: "'ri:gən",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Regan'
            },
            {
                word: 'Goneril',
                translation: '贡纳莉',
                phonetic: "'ɡɔnəril",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Goneril'
            },
            {
                word: 'Cordelia',
                translation: '科迪莉亚',
                phonetic: "kɔ:'di:ljə",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Cordelia'
            },
            {
                word: 'Albany',
                translation: '奥尔巴尼',
                phonetic: "'ɔ:bəni",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Albany'
            },
            {
                word: 'Cornwall',
                translation: '康沃尔',
                phonetic: "'kɔ:nwɔ:l",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Cornwall'
            },
            {
                word: 'Burgundy',
                translation: '勃艮第',
                phonetic: "'bɝɡəndi",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Burgundy'
            },
            {
                word: 'Oswald',
                translation: '奥斯瓦尔德',
                phonetic: "'ɔzwəld",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Oswald'
            },
            {
                word: 'Caius',
                translation: '凯厄斯',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Caius'
            },
            {
                word: 'Maryann Jines',
                translation: '玛丽安.琼斯',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Maryann Jines',
                examples: []
            },
            {
                word: 'Martin Luther King Jr.',
                translation: '马丁.路德.金',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Martin Luther King Jr.'
            },
            {
                word: 'Serena',
                translation: '赛丽娜',
                phonetic: "sə'reinə",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Serena'
            },
            {
                word: 'Scout',
                translation: '斯考特',
                phonetic: 'skaʊt',
                partOfSpeech: '',
                id: 'senior__Scout',
                examples: []
            },
            {
                word: 'Atticus',
                translation: '阿提斯库',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Atticus'
            },
            {
                word: 'Jem',
                translation: '杰姆',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Jem',
                examples: []
            },
            {
                word: 'Arthur',
                translation: '亚瑟',
                phonetic: 'ˈɑːθə',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Arthur'
            },
            {
                word: 'Walter Cunningham',
                translation: '沃尔特.坎宁安',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Walter Cunningham',
                examples: []
            },
            {
                word: 'Caroline',
                translation: '卡罗琳',
                phonetic: "'kærə,laɪn",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Caroline'
            },
            {
                word: 'Ewell',
                translation: '尤厄尔',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Ewell',
                examples: []
            },
            {
                word: 'Mayella',
                translation: '梅耶拉',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Mayella',
                examples: []
            },
            {
                word: 'Jane Austin',
                translation: '简.奥斯丁',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Jane Austin'
            },
            {
                word: 'Charlotte Bronte',
                translation: '夏洛蒂.勃朗特',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Charlotte Bronte'
            },
            {
                word: 'Margaret Mitchell',
                translation: '玛格丽特.米切尔',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__Margaret Mitchell'
            },
            {
                word: 'Rudyard Kipling',
                translation: '拉迪亚德.吉普林',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Rudyard Kipling',
                examples: []
            },
            {
                word: 'George Eliot',
                translation: '乔治.艾略特',
                phonetic: '',
                partOfSpeech: '',
                examples: [],
                id: 'senior__George Eliot'
            },
            {
                word: 'Betsy Trotwood',
                translation: '贝特西.特洛特伍德',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Betsy Trotwood',
                examples: []
            },
            {
                word: 'Jaez Wilson',
                translation: '杰贝兹.威尔逊',
                phonetic: '',
                partOfSpeech: '',
                id: 'senior__Jaez Wilson',
                examples: []
            },
            {
                word: 'Odysseus',
                translation: '奥德修斯',
                phonetic: "əu'disju:s",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Odysseus'
            },
            {
                word: 'Telemachus',
                translation: '忒勒玛科斯（Odysseus 和 Penelope 之子）',
                phonetic: "ti'leməkəs; tə-",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Telemachus'
            },
            {
                word: 'Penelope',
                translation: '珀涅罗珀（Odysseus 的忠实妻子）',
                phonetic: "pə'nɛləpi",
                partOfSpeech: '',
                id: 'senior__Penelope',
                examples: []
            },
            {
                word: 'Perseus',
                translation: '珀尔休斯（希腊主神宙斯之女，杀死怪 Medusa 的英雄）',
                phonetic: "'pə:sju:s; -siəs",
                partOfSpeech: '',
                examples: [],
                id: 'senior__Perseus'
            }
        ]
    }
];
