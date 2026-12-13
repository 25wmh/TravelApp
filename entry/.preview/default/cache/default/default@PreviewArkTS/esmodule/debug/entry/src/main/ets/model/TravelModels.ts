export interface Destination {
    id: number;
    name: string;
    city: string;
    province: string;
    image: Resource;
    rating: number;
    price: number;
    tags: string[];
    description: string;
    category: string;
    duration: string;
    bestSeason: string;
}
export interface Category {
    name: string;
    icon: string;
    image: Resource;
}
export interface TravelNote {
    id: number;
    title: string;
    author: string;
    avatar: string;
    image: Resource;
    likes: number;
    destinationId: number;
}
export interface Trip {
    id: number;
    title: string;
    date: string;
    image: Resource;
    status: string;
    people: number;
}
export class TravelRepository {
    static readonly destinations: Destination[] = [
        {
            id: 1,
            name: '三亚亚龙湾',
            city: '三亚',
            province: '海南',
            image: { "id": 16777226, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            rating: 4.9,
            price: 2680,
            tags: ['海岛', '沙滩', '度假'],
            description: '亚龙湾拥有清澈的海水和绵长的白沙滩，是海南最受欢迎的海滨度假胜地之一。在这里可以潜水、帆船、日光浴，也可以只是沿着海岸线慢慢散步，享受海风与阳光。',
            category: '海岛',
            duration: '3-5 天',
            bestSeason: '10 月至次年 4 月'
        },
        {
            id: 2,
            name: '丽江古城',
            city: '丽江',
            province: '云南',
            image: { "id": 16777227, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            rating: 4.8,
            price: 1980,
            tags: ['古城', '古镇', '摄影'],
            description: '丽江古城依山而建，街巷交错，小桥流水穿城而过。纳西族的传统木质建筑与红灯笼相映成趣，远处玉龙雪山终年积雪，是感受滇西北风情与慢生活的理想之地。',
            category: '古城',
            duration: '3-4 天',
            bestSeason: '3-5 月、9-11 月'
        },
        {
            id: 3,
            name: '九寨沟',
            city: '阿坝',
            province: '四川',
            image: { "id": 16777225, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            rating: 4.9,
            price: 2380,
            tags: ['山水', '湖泊', '秋色'],
            description: '九寨沟以翠海、叠瀑、彩林、雪峰闻名于世。五花海、长海、诺日朗瀑布等景点层层叠叠，湖水色彩随季节与光线变幻，被誉为"童话世界"。',
            category: '山水',
            duration: '3-4 天',
            bestSeason: '9-10 月'
        },
        {
            id: 4,
            name: '鼓浪屿',
            city: '厦门',
            province: '福建',
            image: { "id": 16777232, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            rating: 4.7,
            price: 1580,
            tags: ['海岛', '文艺', '建筑'],
            description: '鼓浪屿是一座没有机动车的小岛，红砖洋楼与百年榕树掩映成趣。漫步环岛路，听海浪拍岸，穿梭于小巷之间，处处都是文艺与历史的痕迹。',
            category: '海岛',
            duration: '2-3 天',
            bestSeason: '4-6 月、9-11 月'
        },
        {
            id: 5,
            name: '张家界国家森林公园',
            city: '张家界',
            province: '湖南',
            image: { "id": 16777233, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            rating: 4.8,
            price: 2180,
            tags: ['山岳', '奇观', '徒步'],
            description: '张家界以奇特的石英砂岩峰林地貌闻名，数千座石峰拔地而起，云雾缭绕时宛如仙境。这里是《阿凡达》取景灵感之地，也是徒步与摄影爱好者的天堂。',
            category: '山岳',
            duration: '3-5 天',
            bestSeason: '4-10 月'
        },
        {
            id: 6,
            name: '大理洱海',
            city: '大理',
            province: '云南',
            image: { "id": 16777224, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            rating: 4.7,
            price: 1780,
            tags: ['湖泊', '骑行', '度假'],
            description: '洱海如一面明镜镶嵌在苍山脚下，白族村落点缀湖畔。租一辆自行车环湖骑行，看日出日落，吹温柔的风，是大理最浪漫的打开方式。',
            category: '湖泊',
            duration: '3-4 天',
            bestSeason: '3-6 月、9-11 月'
        },
        {
            id: 7,
            name: '桂林漓江',
            city: '桂林',
            province: '广西',
            image: { "id": 16777237, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            rating: 4.8,
            price: 1880,
            tags: ['山水', '喀斯特', '游船'],
            description: '漓江两岸群峰挺拔、形态万千，江水清澈蜿蜒。乘一叶竹筏顺流而下，九马画山、黄布倒影等景致徐徐展开，正如课本里那句"桂林山水甲天下"。',
            category: '山水',
            duration: '3-4 天',
            bestSeason: '4-10 月'
        },
        {
            id: 8,
            name: '西安古城墙',
            city: '西安',
            province: '陕西',
            image: { "id": 16777234, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            rating: 4.8,
            price: 1680,
            tags: ['古城', '历史', '美食'],
            description: '西安城墙是中国现存规模最大、保存最完整的古城墙。骑行在宽阔的城墙上俯瞰老城，钟鼓楼、大雁塔与回民街的烟火气交织，千年古都的厚重扑面而来。',
            category: '古城',
            duration: '3-4 天',
            bestSeason: '4-6 月、9-10 月'
        },
        {
            id: 9,
            name: '成都宽窄巷子',
            city: '成都',
            province: '四川',
            image: { "id": 16777236, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            rating: 4.7,
            price: 1480,
            tags: ['美食', '熊猫', '休闲'],
            description: '成都是一座来了就不想走的城市。宽窄巷子的青砖黛瓦、盖碗茶与川剧变脸，配上火锅、串串和憨态可掬的大熊猫，把慢生活演绎得淋漓尽致。',
            category: '美食',
            duration: '3-4 天',
            bestSeason: '全年皆宜'
        },
        {
            id: 10,
            name: '杭州西湖',
            city: '杭州',
            province: '浙江',
            image: { "id": 16777235, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            rating: 4.8,
            price: 1580,
            tags: ['湖泊', '园林', '人文'],
            description: '西湖以"淡妆浓抹总相宜"的湖光山色闻名。苏堤春晓、断桥残雪、雷峰夕照十景如诗如画，湖畔的龙井茶香与灵隐寺的禅意，让江南韵味愈发悠长。',
            category: '湖泊',
            duration: '2-3 天',
            bestSeason: '3-5 月、9-11 月'
        },
        {
            id: 11,
            name: '黄山',
            city: '黄山',
            province: '安徽',
            image: { "id": 16777239, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            rating: 4.9,
            price: 2280,
            tags: ['山岳', '云海', '摄影'],
            description: '黄山以奇松、怪石、云海、温泉、冬雪"五绝"著称。迎客松扎根峭壁，云海翻涌时群峰若隐若现，登顶光明顶看日出，是无数摄影人心中的圣地。',
            category: '山岳',
            duration: '2-3 天',
            bestSeason: '4-6 月、9-11 月'
        },
        {
            id: 12,
            name: '拉萨布达拉宫',
            city: '拉萨',
            province: '西藏',
            image: { "id": 16777238, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            rating: 4.9,
            price: 2980,
            tags: ['高原', '人文', '雪山'],
            description: '布达拉宫屹立在拉萨的红山之上，红白相间的宫殿在湛蓝天空下格外庄严。转经筒、经幡与远处连绵的雪山，构成这片雪域高原最动人的风景。',
            category: '人文',
            duration: '5-7 天',
            bestSeason: '5-10 月'
        },
        {
            id: 13,
            name: '重庆洪崖洞',
            city: '重庆',
            province: '重庆',
            image: { "id": 16777241, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            rating: 4.8,
            price: 1580,
            tags: ['山城', '夜景', '美食'],
            description: '洪崖洞依山而建、沿江而立，层层叠叠的吊脚楼在夜色中亮起金黄灯火，倒映在嘉陵江面上，宛如现实版的千与千寻。逛完山城步道，再来一顿热辣的火锅，是重庆最地道的体验。',
            category: '山城',
            duration: '2-3 天',
            bestSeason: '3-5 月、9-11 月'
        },
        {
            id: 14,
            name: '苏州拙政园',
            city: '苏州',
            province: '江苏',
            image: { "id": 16777242, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            rating: 4.9,
            price: 1380,
            tags: ['园林', '江南', '人文'],
            description: '拙政园是江南古典园林的代表之作，亭台楼榭临水而建，曲桥回廊移步换景。夏日荷风送香，春日柳影婆娑，漫步其间，仿佛走进一幅流动的水墨画，尽显姑苏的雅致与从容。',
            category: '园林',
            duration: '2-3 天',
            bestSeason: '3-6 月、9-11 月'
        },
        {
            id: 15,
            name: '敦煌鸣沙山月牙泉',
            city: '敦煌',
            province: '甘肃',
            image: { "id": 16777240, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            rating: 4.8,
            price: 2480,
            tags: ['沙漠', '丝路', '奇观'],
            description: '鸣沙山连绵起伏，月牙泉如一弯新月静卧沙海之中，千年不涸。骑骆驼穿越金色沙丘，看大漠落日染红天际，夜晚还有璀璨星河，让人真切感受到古丝绸之路的苍茫与浪漫。',
            category: '大漠',
            duration: '3-4 天',
            bestSeason: '5-10 月'
        },
        {
            id: 16,
            name: '香格里拉',
            city: '香格里拉',
            province: '云南',
            image: { "id": 16777243, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            rating: 4.9,
            price: 2880,
            tags: ['高原', '雪山', '藏区'],
            description: '香格里拉是藏区的高原净土，金顶寺庙在阳光下熠熠生辉，五彩经幡随风飘扬，远处雪山连绵、草甸辽阔。普达措的湖光山色与浓郁的藏地风情，让这里成为洗涤心灵的人间仙境。',
            category: '高原',
            duration: '4-6 天',
            bestSeason: '5-10 月'
        }
    ];
    static readonly categories: Category[] = [
        { name: '海岛', icon: '🏖️', image: { "id": 16777226, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" } },
        { name: '古城', icon: '🏯', image: { "id": 16777227, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" } },
        { name: '山水', icon: '🏞️', image: { "id": 16777225, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" } },
        { name: '文艺', icon: '🎨', image: { "id": 16777232, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" } },
        { name: '山岳', icon: '⛰️', image: { "id": 16777233, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" } },
        { name: '湖泊', icon: '🚣', image: { "id": 16777224, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" } },
        { name: '美食', icon: '🍜', image: { "id": 16777236, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" } },
        { name: '人文', icon: '🏛️', image: { "id": 16777238, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" } },
        { name: '园林', icon: '🏞️', image: { "id": 16777242, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" } },
        { name: '高原', icon: '🏔️', image: { "id": 16777243, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" } },
        { name: '山城', icon: '🌃', image: { "id": 16777241, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" } },
        { name: '大漠', icon: '🐫', image: { "id": 16777240, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" } }
    ];
    static readonly notes: TravelNote[] = [
        {
            id: 1,
            title: '在亚龙湾，把时间交给海浪',
            author: '海边的阿柚',
            avatar: '🌊',
            image: { "id": 16777226, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            likes: 1280,
            destinationId: 1
        },
        {
            id: 2,
            title: '丽江的清晨，是被阳光叫醒的',
            author: '慢半拍的小鹿',
            avatar: '🦌',
            image: { "id": 16777227, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            likes: 986,
            destinationId: 2
        },
        {
            id: 3,
            title: '秋天的九寨沟，像打翻了调色盘',
            author: '爱旅行的猫',
            avatar: '🐱',
            image: { "id": 16777225, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            likes: 2103,
            destinationId: 3
        },
        {
            id: 4,
            title: '在漓江上，住进一幅水墨画里',
            author: '山水之间',
            avatar: '🎋',
            image: { "id": 16777237, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            likes: 1654,
            destinationId: 7
        },
        {
            id: 5,
            title: '西安城墙骑行，穿越十三朝古都',
            author: '长安漫游者',
            avatar: '🏯',
            image: { "id": 16777234, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            likes: 1420,
            destinationId: 8
        },
        {
            id: 6,
            title: '黄山云海，一场不期而遇的仙境',
            author: '追云的人',
            avatar: '☁️',
            image: { "id": 16777239, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            likes: 2380,
            destinationId: 11
        },
        {
            id: 7,
            title: '洪崖洞的夜，是重庆写给山城的情书',
            author: '山城小面',
            avatar: '🌶️',
            image: { "id": 16777241, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            likes: 3120,
            destinationId: 13
        },
        {
            id: 8,
            title: '在拙政园，遇见最温柔的江南',
            author: '姑苏慢游',
            avatar: '🪷',
            image: { "id": 16777242, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            likes: 1890,
            destinationId: 14
        },
        {
            id: 9,
            title: '敦煌沙漠里，藏着一弯千年月牙',
            author: '丝路旅人',
            avatar: '🐫',
            image: { "id": 16777240, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            likes: 2540,
            destinationId: 15
        },
        {
            id: 10,
            title: '香格里拉，离天空最近的地方',
            author: '追光的卓玛',
            avatar: '🏔️',
            image: { "id": 16777243, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            likes: 2760,
            destinationId: 16
        }
    ];
    static readonly trips: Trip[] = [
        {
            id: 1,
            title: '三亚 · 海岛假日',
            date: '2026-08-12 至 2026-08-16',
            image: { "id": 16777226, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            status: '已完成',
            people: 2
        },
        {
            id: 2,
            title: '丽江 · 雪山与古城',
            date: '2026-10-01 至 2026-10-05',
            image: { "id": 16777227, "type": 20000, params: [], "bundleName": "com.example.travelapp", "moduleName": "entry" },
            status: '待出行',
            people: 3
        }
    ];
    static getById(id: number): Destination | undefined {
        for (let i = 0; i < TravelRepository.destinations.length; i++) {
            if (TravelRepository.destinations[i].id === id) {
                return TravelRepository.destinations[i];
            }
        }
        return undefined;
    }
}
