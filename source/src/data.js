import SHOPS from './shops.json';
export {SHOPS};
const HOTEL=[23.48826,120.45418];
export const DAYS=[
{id:'1231',date:'12/31',wd:'四',iso:'2026-12-31',name:'進城吃喝',sum:'花磚、咖啡、文化路夜市',map:'city',stops:[
 {id:'hsr',t:'11:54',kind:'交通',ic:'train-front',title:'抵達高鐵嘉義站',line:'高鐵 817 車次',facts:[['出站','下到 1 樓，走 2 號出口，公車約 12:00 到'],['留著','高鐵票先別丟，搭快捷公車要用']],ticket:'hsr1'},
 {id:'brt',t:'12:00',kind:'交通',ic:'bus',title:'搭高鐵快捷公車（BRT）進市區',line:'2 號出口上車，在「嘉義市轉運中心」下車',nav:'高鐵嘉義站 2號出口',facts:[['在哪上車','出 2 號出口右手邊的公車亭，站「往嘉義」那一側。「往朴子」是反方向'],['搭哪一班','7212，約 12:00 到高鐵站。下高鐵只有 6 分鐘，直接去等車'],['沒趕上','7211 約 12:17，或 7212 約 12:20，兩條都可以搭'],['在哪下車','「嘉義市轉運中心」，就是火車站後站。車上也可能叫「台鐵嘉義後站」'],['車程','約 30 分鐘，12:00 那班約 12:30 到'],['到前站拿車','進後站拿免費的「後站通行券」，走天橋到前站，出站對面就是兜風'],['車資','上車給司機看當天高鐵票就免費。刷悠遊卡搭高鐵自由座不能免費']],live:1,ticket:'brt'},
 {id:'bike',t:'12:45',kind:'租車',ic:'motorbike',shop:'doufeng',ticket:'bike',tbd:true,tip:'建議租 2 天（12/31 中午到 1/2 中午）。行李先寄放在店裡，直接騎去郭家吃飯。'},
 {id:'lunch',t:'13:05',kind:'午餐',ic:'soup',shop:'guojiamei',alts:['minzhu','jiandan','heping','ahongshi','dongmen','huangji','abo','annan']},
 {id:'tile',t:'14:00',kind:'景點',ic:'camera',shop:'huazhuan',alts:['dongshi'],ticket:'tile'},
 {id:'cafe',t:'14:50',kind:'下午點心',ic:'coffee',shop:'qianhua',alts:['wangqian','anke','baron'],tip:'離花磚博物館約 300 公尺，走路就到。'},
 {id:'drink',t:'15:25',kind:'飲料',ic:'cup-soda',shop:'duoduo',alts:['zhigeng','rongxing'],tip:'離兜風機車約 300 公尺，買完飲料順路去拿行李。'},
 {id:'checkin',t:'15:45',kind:'飯店',ic:'bed-double',title:'拿行李、入住，休息一下',line:'煙波北門館，躺一下再出門',ll:HOTEL,facts:[['入住','15:00 後'],['地址','嘉義市東區忠孝路 306 號'],['電話','05-275-3333'],['順便','跟櫃檯說好 00:20 拿早餐餐盒']],ticket:'hotel'},
 {id:'night',t:'16:45',at:'17:00',kind:'夜市',ic:'moon',title:'文化夜市吃吃喝喝',line:'晚餐、小吃、甜點都在這裡解決',ll:[23.4785,120.4494],map:'嘉義文化路夜市',facts:[['怎麼去','騎車約 5 分、走路約 15–20 分，跨年夜車位難找']],groups:[['夜市小吃',['liulizhang','diguaqiu','guojia','lin','shanyue','ran','paigusu','migao','mitaimu','yarougeng','chunjuan','chayedan']],['甜點 飲料',['taocheng','pinan','yiliang','ae','dounai','yuxiang','guyi']]]},
 {id:'sleep',t:'20:00',kind:'休息',ic:'bed-double',title:'回飯店洗澡、休息',line:'睡一下，鬧鐘設 23:30',ll:HOTEL,facts:[['睡前','手機、行動電源、頭燈都充飽'],['機車','停在飯店，1/1 整天都不會用到']]},
 {id:'pack',t:'23:45',kind:'檢查',ic:'list-checks',title:'檢查上山背包',line:'打開清單，一項一項打勾',go:['bag','up','打開上山清單']},
]},
{id:'0101',date:'1/1',wd:'五',iso:'2027-01-01',name:'阿里山日出',sum:'祝山日出、神木、奮起湖',map:'park',stops:[
 {id:'box',t:'00:20',kind:'飯店',ic:'package',title:'拿煙波的早餐餐盒',line:'一樓櫃檯，拿完在門口等車',ll:HOTEL,facts:[['電話','05-275-3333'],['記得','房卡帶著，保溫瓶順便裝熱水']],ticket:'hotel'},
 {id:'charter',t:'00:30',kind:'交通',ic:'car-taxi-front',title:'包車上阿里山',line:'山海樂，單程約 2–2.5 小時',ll:null,facts:[['上車地點','照山海樂的通知'],['車上','山路彎，容易暈的先吃藥，能睡就睡']],ticket:'charter'},
 {id:'gate',t:'02:50',kind:'抵達',ic:'ticket',title:'到阿里山，準備入園',line:'穿好衣服、上廁所、戴頭燈',ll:[23.50903,120.80213],map:'阿里山國家森林遊樂區 入口售票處',facts:[['熱食','商店區 7-ELEVEN 是 24 小時'],['入園','出示園區門票']],ticket:'park',spot:'gate'},
 {id:'hike',t:'03:15',kind:'走路',ic:'footprints',title:'走祝山林道上祝山',line:'全程柏油車道，約 4.8 公里，抓 1.5–2 小時',phase:'up',steps:[['大門到第一管制哨','約 500 公尺。進大門後穿過商店區，往阿里山車站的方向走'],['第一管制哨到第二管制哨','約 1 公里。沿著車道往沼平方向'],['第二管制哨到祝山','約 3.3 公里。過哨口後沿著祝山林道走，車道會先往南繞一個大彎，再慢慢往上，這是對的'],['到祝山','走到底就是祝山車站和觀日平台']],no:'不要走沼平旁邊的「祝山觀日步道」。那是石階，從 2026/11/1 封到 2027/10/31。看到往上的石階就停，回到車道。',facts:[['會遇到','遊園車和接駁車，靠邊走'],['照明','沒查到有沒有路燈，一定要帶頭燈']],tip:'Google 地圖可能會帶你走觀日步道，請看我們自己的地圖。'},
 {id:'music',t:'05:30',kind:'活動',ic:'music',title:'日出印象音樂會',line:'祝山觀日平台，到 07:30',ll:[23.51036,120.82366],spot:'sun',facts:[['地點','祝山觀日平台停機坪'],['保暖','坐著會很冷，坐墊和暖暖包拿出來']]},
 {id:'sun',t:'07:05',kind:'日出',ic:'sunrise',title:'2027 年第一道曙光',line:'日出約 07:05',ll:[23.51036,120.82366],spot:'sun',facts:[['提醒','日出後人潮會往車站移動，先拍完再慢慢走']]},
 {id:'bfast',t:'07:30',kind:'早餐',ic:'coffee',shop:'zhushan',tip:'08:00 一到，先打電話訂百年檜木甜甜圈：0921-030-959，約 14:45 取。'},
 {id:'train',t:'08:00',kind:'交通',ic:'tram-front',title:'觀日列車到沼平',line:'票是祝山 → 阿里山，在沼平提早下車',ll:[23.51018,120.823],spot:'train',facts:[['班次','以你的車票時間為準'],['票','只有紙本票，要先在 ibon 取好']],ticket:'sunrise'},
 {id:'zp',t:'08:40',kind:'景點',ic:'trees',shop:'zhaoping',spot:'zp'},
 {id:'pond',t:'08:55',kind:'景點',ic:'trees',shop:'jiemei',alts:['ogasawara','shuishan'],spot:'pond'},
 {id:'temple',t:'09:35',kind:'景點',ic:'camera',shop:'shouzhen',spot:'temple'},
 {id:'xl',t:'09:55',kind:'點心',ic:'utensils',shop:'xianglin',spot:'xl'},
 {id:'big1',t:'10:20',kind:'神木',ic:'tree-pine',shop:'jumu',spot:'big1'},
 {id:'big2',t:'11:10',kind:'神木',ic:'tree-pine',shop:'shenmu',spot:'big2',tip:'走累了可以跳過這段，從神木車站搭 11:30 或 12:00 的小火車回阿里山車站（$100，約 7 分，班次看現場）。'},
 {id:'three',t:'11:55',kind:'走路',ic:'footprints',title:'三代木 → 森之道 → 商店區',line:'慢慢走回大門附近，約 1.3 公里、35 分',ll:[23.51649,120.80913],spot:'three',facts:[['提醒','不要走出大門，午餐和集合點都在門內']]},
 {id:'lunch',t:'12:30',kind:'午餐',ic:'soup',shop:'zhuanjiao',spot:'lunch',tbd:true,alts:['xinxin','shanbin','shanzhi','meishiguan','seven'],tip:'只有 40 分鐘，麵和水餃比合菜快。'},
 {id:'bus',t:'13:20',kind:'集合',ic:'bus',title:'大巴迴車處報到',line:'FunTOUR 巴士，13:30 準時開',ll:[23.50988,120.80325],spot:'bus',facts:[['地點','大門內的「阿里山遊覽車迴車處」，不是轉運站'],['認車','車身有 FunTOUR 標示'],['注意','遲到不等，也不退款']],ticket:'funtour',map:'阿里山遊覽車迴車處'},
 {id:'fqh',t:'14:30',kind:'老街點心',ic:'donut',shop:'hinokidonut',alts:['laojie','yangyang','fenaiyu','caozai','fenqihubento'],tip:'車票送的甜甜圈是「老街第一家」，不是這家要排隊的百年檜木，所以想吃還是要先訂。先拿預訂的，再去老街第一家換送的那顆。停到 15:50，共 80 分鐘。'},
 {id:'chukou',t:'16:50',kind:'休息站',ic:'bus',title:'觸口遊客中心',line:'停到 17:20，上廁所、休息',facts:[['提醒','有人反映 17:00 商店就關了，要買東西先去']]},
 {id:'off',t:'18:50',kind:'下車',ic:'car-taxi-front',title:'嘉義女中下車',line:'FunTOUR 停在文化路夜市附近',ll:[23.4737,120.4497],map:'國立嘉義女子高級中學',facts:[['直接去吃','叫計程車到餐廳；多力雞陶鍋走路約 5 分'],['先回飯店','計程車約 10 分'],['也可以','18:40 先在市立美術館（火車站前）下車']]},
 {id:'dinner',t:'19:30',kind:'晚餐',ic:'soup',shop:'yitong',alts:['duoli','jiashan','jinyuan','tiyuguan','aloushi','chaoshou','rouyuan','caoyu'],tip:'今晚不逛夜市，坐下來吃。元旦想吃「要先訂位」的店，最晚 12/31 就打電話。'},
 {id:'spa',t:'21:00',kind:'休息',ic:'bath',title:'飯店放鬆',line:'走了一整天，早點睡',ll:HOTEL},
]},
{id:'0102',date:'1/2',wd:'六',iso:'2027-01-02',name:'慢慢回家',sum:'伴手禮、木屋散步、火車站前午餐',map:'city',stops:[
 {id:'bfast',t:'08:30',kind:'早餐',ic:'coffee',title:'飯店早餐',line:'睡飽再下樓',ll:HOTEL,facts:[['提醒','供應時間入住時問一下']]},
 {id:'gift',t:'09:30',kind:'伴手禮',ic:'gift',shop:'haonong2',alts:['fuyi','baixue'],tip:'騎車約 6 分。這家 09:00 就開，不用等文化店中午開門。'},
 {id:'puff',t:'10:00',kind:'伴手禮',ic:'gift',shop:'maoweiba',tip:'離垂楊店騎車約 2 分。泡芙常提早賣完，一開門就去。'},
 {id:'out',t:'10:35',kind:'退房',ic:'luggage',title:'收行李、退房',line:'11:00 前退房，行李先寄放櫃檯',ll:HOTEL,go:['bag','home','打開回家清單'],facts:[['地址','嘉義市東區忠孝路 306 號'],['電話','05-275-3333']],ticket:'hotel'},
 {id:'walk',t:'10:50',kind:'散步',ic:'camera',shop:'hinoki',alts:['beimen'],tip:'走路約 5 分。北門車站就在飯店隔壁，一起逛剛好。'},
 {id:'bag',t:'11:30',kind:'飯店',ic:'luggage',title:'拿行李，騎去火車站',line:'騎車約 7 分，路上加油',ll:HOTEL,facts:[['再看一眼','證件、充電器、伴手禮都在不在']]},
 {id:'bike',t:'11:45',kind:'還車',ic:'motorbike',shop:'doufeng',ticket:'bike',tip:'加好油、清空置物箱，安全帽和鑰匙一起還。行李可以先放店裡，去對面吃飯。'},
 {id:'lunch',t:'11:55',kind:'午餐',ic:'soup',shop:'chetou',tbd:true,alts:['sanya','gezailai','gongyuan','shuijing','liangwan','sanhe','toujia','bagu','xinyi','juzi'],tip:'就在還車的旁邊，不用再跑一趟。想吃別家，要在還車前先吃完。'},
 {id:'brt',t:'12:40',kind:'交通',ic:'bus',title:'搭高鐵快捷公車（BRT）去高鐵站',line:'火車站後站上車，在「高鐵嘉義站」下車',nav:'嘉義市轉運中心',facts:[['在哪上車','火車站後站 1 樓的「嘉義市轉運中心」，看「往高鐵」的站牌'],['怎麼過去','從前站拿免費的「後站通行券」進站，走天橋到後站，下 1 樓'],['搭哪一班','7211，約 12:45–12:50 到站，約 13:20 到高鐵站'],['最晚這班','7212，13:00 發車，約 13:30 到高鐵站。再晚就改搭計程車'],['在哪下車','「高鐵嘉義站」，下車就是 2 號出口'],['車資','給司機看當天高鐵票就免費'],['計程車','約 25–35 分、$415–500']],live:1,ticket:'brt'},
 {id:'hsrshop',t:'13:25',kind:'高鐵站',ic:'store',shop:'sanmulin',alts:['jiuzhennan','sunnyhill','ardour'],tip:'高鐵站裡就能買吃的和伴手禮，早到可以慢慢挑。'},
 {id:'hsr',t:'14:00',kind:'交通',ic:'train-front',title:'高鐵 830 回家',line:'高鐵嘉義站發車',facts:[['提醒','13:45 前進月台比較從容']],ticket:'hsr2'},
]}];
export const HOTEL_LL=HOTEL;
export const TICKETS=[
 {id:'hsr1',day:0,t:'11:54',ic:'train-front',name:'高鐵 817 車次',from:'出發站',to:'嘉義',when:'11:54 到嘉義',place:'月台照車票',map:'高鐵嘉義站',bring:'高鐵票，搭 BRT 也要用',links:[['高鐵官網','https://www.thsrc.com.tw/']]},
 {id:'brt',day:0,t:'12:00',ic:'bus',name:'高鐵快捷公車（BRT）',from:'高鐵嘉義站',to:'嘉義市轉運中心',when:'12/31 約 12:00 搭 7212；1/2 約 12:45 搭 7211',place:'高鐵站 2 號出口，「往嘉義」那一側',map:'高鐵嘉義站 2號出口',bring:'當天高鐵票，免費搭'},
 {id:'bike',day:0,t:'12:45',ic:'motorbike',name:'機車',from:'取車',to:'1/2 還車',when:'12/31 12:45 取，1/2 11:45 還',place:'兜風機車，中正路 713 號',map:'兜風機車出租店 嘉義市西區中正路713號',bring:'身分證、駕照',tel:'05-227-2345',line:'@q052272345',msg:1,todo:'用 LINE 預約 2 天，問清楚跨年總價'},
 {id:'tile',day:0,t:'14:00',ic:'camera',name:'花磚博物館',from:'現場買票',to:'約 $100',when:'10:00–17:00',place:'林森西路 282 號',map:'台灣花磚博物館',bring:'門票可抵 $50 消費，票根留著'},
 {id:'hotel',day:0,t:'15:00',ic:'bed-double',name:'煙波城行 阿里山北門館',from:'12/31 入住',to:'1/2 退房',when:'15:00 後入住，11:00 前退房',place:'忠孝路 306 號',map:'煙波城行 阿里山北門館 嘉義市東區忠孝路306號',tel:'05-275-3333',bring:'身分證、訂房資料',todo:'入住時跟櫃檯說好，1/1 00:20 拿早餐餐盒'},
 {id:'charter',day:1,t:'00:30',ic:'car-taxi-front',name:'包車上阿里山',from:'嘉義市區',to:'阿里山',when:'00:30 上車',place:'照山海樂的通知',bring:'司機電話先存好',todo:'前一天跟山海樂確認上車地點'},
 {id:'park',day:1,t:'02:50',ic:'trees',name:'阿里山園區門票',from:'大門',to:'園區',when:'入園時出示',place:'阿里山國家森林遊樂區大門',map:'阿里山國家森林遊樂區 入口售票處',bring:'門票 QR code 或票券'},
 {id:'sunrise',day:1,t:'08:00',ic:'tram-front',name:'觀日列車',from:'祝山',to:'沼平下車',when:'08:00 左右，看車票',place:'祝山車站',map:'祝山車站',tel:'05-267-9200',bring:'紙本票，沒有電子票',todo:'上山前到 7-ELEVEN ibon 取票，每張手續費 $10',links:[['林鐵訂票網','https://afrts.forest.gov.tw/']]},
 {id:'funtour',day:1,t:'13:20',ic:'bus',name:'FunTOUR 郵輪式巴士',from:'阿里山',to:'嘉義',when:'13:20 報到，13:30 開車',place:'大門內，阿里山遊覽車迴車處',mapUrl:'https://maps.app.goo.gl/zTiPFckNPU35JWAX9',tel:'03-5910052',bring:'乘車 QR code、身分證件；同一個 QR code 可換甜甜圈',todo:'把 QR code 放進這一頁；有問題 12/31 前先問客服（元旦沒上班）',links:[['行程說明','https://funtour.funpass.app/tour/6Mpw']]},
 {id:'hsr2',day:2,t:'14:00',ic:'train-front',name:'高鐵 830 車次',from:'嘉義',to:'回家',when:'14:00 發車',place:'高鐵嘉義站',map:'高鐵嘉義站',bring:'高鐵票，搭 BRT 也要用',links:[['高鐵官網','https://www.thsrc.com.tw/']]},
];
export const SPECIAL=[
 {g:'已經排進行程',list:[
  {s:'doufeng',d:0,stop:'bike',act:'現在就用 LINE 訂 2 天，跨年車會被訂完'},
  {s:'hinokidonut',d:1,stop:'fqh',act:'1/1 早上 08:00 後打電話訂，約 14:45 取'},
  {s:'yitong',d:1,stop:'dinner',act:'1/1 是元旦，先打電話問有沒有開、有沒有位子'},
  {s:'taocheng',d:0,stop:'night',act:'不接受訂位，人多就先逛夜市再回來'}]},
 {g:'想改吃這家，要先訂',list:[
  {s:'duoli',d:1,stop:'dinner',act:'店面小要先訂；離 1/1 下車的地方走路約 5 分'},
  {s:'jinyuan',d:1,stop:'dinner',act:'建議先訂，1/1 只有晚上開'},
  {s:'tiyuguan',d:1,stop:'dinner',act:'可以訂位，到了仍可能要等'},
  {s:'juzi',d:2,stop:'lunch',act:'一定要先訂，沒訂幾乎沒位子'},
  {s:'xinyi',d:2,stop:'lunch',act:'假日務必先訂，部分菜色要提前說'}]},
 {g:'先打電話，可以少排隊',list:[
  {s:'yuxiang',d:0,stop:'night',act:'先打電話點好，到了直接拿'}]},
];
export const BIKE_MSG='你好，想預約機車：\n12/31（四）中午 12:45 取車\n1/2（六）中午 11:45 還車\n125cc 一台，兩個人騎，安全帽兩頂\n\n想請問：\n1. 跨年兩天的總價\n2. 行李可以寄放嗎（12/31 到下午 3 點半、1/2 中午吃飯時）\n3. 要帶哪些證件\n4. 有沒有手機架和雨衣\n謝謝！';
const base={
 out:[['證件票券',['身分證','健保卡','高鐵票','觀日列車紙本票','阿里山門票','FunTOUR 乘車 QR code','現金（很多小吃只收現金）','信用卡']],
  ['電子',['手機','充電器、充電線','行動電源','耳機']],
  ['衣物',['換洗衣物兩套','睡衣','厚外套','發熱衣','毛帽、手套、圍巾','好走的鞋','雨衣或折傘']],
  ['盥洗藥品',['牙刷、盥洗用品','保養品','隱形眼鏡、眼鏡','暈車藥、常備藥','口罩、衛生紙']],
  ['小東西',['頭燈或手電筒','暖暖包','保溫瓶','上山用小背包','裝伴手禮的袋子']]],
 up:[['票券',['身分證','阿里山門票','觀日列車紙本票','FunTOUR 乘車 QR code','現金']],
  ['穿戴',['發熱衣','保暖中層','防風厚外套','毛帽、手套、圍巾','厚襪子','好走的鞋']],
  ['照明電力',['頭燈（試亮一次）','手機充飽','行動電源、充電線']],
  ['吃喝',['飯店早餐餐盒（00:20 拿）','保溫瓶裝熱水','巧克力、餅乾']],
  ['其他',['暈車藥（上車前吃）','暖暖包','坐墊','雨衣','衛生紙、垃圾袋','飯店房卡']]],
 home:[['房間裡',['插座上的充電器','浴室的盥洗用品','衣櫃和抽屜','冰箱','床上和枕頭下','保險箱']],
  ['隨身',['手機','錢包、身分證','高鐵票','鑰匙']],
  ['還東西',['房卡還櫃檯','機車加油','機車鑰匙、安全帽','置物箱清空']],
  ['伴手禮',['貓尾巴泡芙','日日好農蛋捲']]]};
const plus=(b,add)=>Object.fromEntries(Object.entries(b).map(([k,g])=>[k,g.map(([n,l])=>[n,[...l,...((add[k]||{})[n]||[])]])]));
/* 兩個人的清單各自獨立 */
const swap=(p,sg,at,...gs)=>{p[sg]=p[sg].flatMap(g=>g[0]===at?gs:[g]);return p};
const qin=plus(base,{out:{'證件票券':['機車駕照']},up:{'其他':['護唇膏','司機電話']}});
swap(qin,'out','盥洗藥品',['盥洗（飯店沒有牙刷）',['小頭牙刷','牙膏','舌苔刷','漱口水','保養品','護唇膏','隱形眼鏡','眼鏡','刮鬍刀']],['香氛藥品',['小瓶香水','嗅覺訓練瓶','暈車藥、常備藥','口罩、衛生紙']]);
swap(qin,'home','房間裡',['房間裡',['插座上的充電器','牙刷、舌苔刷、漱口水','隱形眼鏡、眼鏡','衣櫃和抽屜','冰箱','床上和枕頭下','保險箱']]);
export const PACK={qin,
 pan:plus(base,{out:{'盥洗藥品':['化妝包、卸妝用品','髮圈、梳子','生理用品'],'衣物':['拍照想穿的那套']},up:{'其他':['護唇膏','髮圈']},home:{'房間裡':['化妝包、飾品']}})};
export const STAGES=[['out','出發前','12/31 出門前'],['up','上山前','12/31 晚上 23:45'],['home','回家前','1/2 退房前']];
