/* 園區地圖的點；座標來自 OpenStreetMap，照片來自 Wikimedia Commons */
export const CREDIT={sunrise:'raisin bun，CC BY-SA 2.0',zhushan:'阿里山林業鐵路及文化資產管理處',night:'阿里山林業鐵路及文化資產管理處',zhaoping:'Zhaoping Station c. 2024 06，Wikimedia Commons',pond:'Rybloo，CC BY-SA 3.0',temple:'Outlookxp，CC BY-SA 4.0',xianglin:'Outlookxp，CC BY-SA 4.0',trail:'Rybloo，CC BY-SA 3.0',station:'Shenmu station 02，Wikimedia Commons',relic:'rheins，CC BY 3.0',shenmu:'Nyx Ning，CC BY-SA 3.0',ciyun:'女王，CC BY-SA 2.0',three:'Nyx Ning，CC BY-SA 3.0',elephant:'Juen，CC BY 2.0',bridge:'阿道，CC BY-SA 4.0'};
export const SPOTS=[
 {id:'gate',stop:'gate',name:'入口大門',ic:'ticket',ll:[23.50903,120.80213],ph1:['up'],see:'售票口和收費站，包車大多停在這附近。',how:'從這裡走進商店區，往阿里山車站方向。',tip:'先上廁所，7-ELEVEN 在商店區，24 小時。'},
 {id:'ck1',go:'hike',name:'第一管制哨',ic:'flag',ll:[23.51169,120.80559],ph1:['up'],mz:.3,see:'阿里山車站附近的哨口，過了就是林道。',how:'從大門走約 500 公尺。',tip:'過哨口後沿車道往沼平方向。'},
 {id:'ck2',go:'hike',name:'第二管制哨',ic:'flag',ll:[23.51318,120.81267],ph1:['up'],mz:.18,see:'上祝山的關鍵路口，官方公告要從這裡進祝山林道。',how:'從第一管制哨走約 1 公里。',tip:'過哨口走車道，不要走沼平旁的石階。車道會先往南繞大彎，再往上。'},
 {id:'sun',stop:'music',name:'祝山觀日平台',ic:'sunrise',ph:['sunrise'],ll:[23.51036,120.82366],ph1:['up'],see:'看日出、聽音樂會的地方，日出約 07:05。',how:'從第二管制哨沿車道走約 3.3 公里。',tip:'05:30 音樂會開始，早點到比較有好位子。'},
 {id:'train',stop:'train',name:'祝山車站',ic:'tram-front',ph:['zhushan','night'],ll:[23.51018,120.823],ph1:['up','train'],see:'搭觀日列車下山，旁邊有熱食和廁所。',how:'從觀日平台走約 1–2 分。',tip:'紙本票先拿在手上，在沼平就下車。'},
 {id:'zp',stop:'zp',name:'沼平車站、公園',ic:'trees',ph:['zhaoping'],ll:[23.51445,120.81394],ph1:['train','walk'],see:'木造車站、老火車，可以遠看塔山。',how:'小火車在這裡下車。',tip:'拍照約 15 分，再往北走去姊妹潭。'},
 {id:'pond',stop:'pond',name:'姊妹潭',ic:'trees',ph:['pond'],ll:[23.51893,120.81415],ph1:['walk'],see:'森林裡的兩個水潭，中間有木棧道和涼亭。',how:'從沼平走約 620 公尺，約 12 分。',tip:'繞一圈約 20 分。'},
 {id:'temple',stop:'temple',name:'受鎮宮',ic:'camera',ph:['temple'],ll:[23.51764,120.81063],ph1:['walk'],see:'阿里山上的大廟，拜玄天上帝。',how:'從姊妹潭經過木蘭園往下走約 470 公尺，約 10 分。',tip:'開放 06:00–18:00。'},
 {id:'xl',stop:'xl',name:'香林服務區',ic:'utensils',ph:['xianglin'],ll:[23.51795,120.81011],ph1:['walk'],see:'吃點心的地方，有竹筒飯、愛玉、烤豬肉。',how:'就在受鎮宮旁邊，約 80 公尺。',tip:'這裡有廁所，進神木區前先去。'},
 {id:'big1',stop:'big1',name:'巨木群棧道二',ic:'tree-pine',ph:['trail'],ll:[23.51915,120.80935],ph1:['walk'],see:'16 棵千年巨木，最大的 28 號約 2000 歲。',how:'入口在香林服務區旁，一路往下走約 400 公尺到神木車站。',tip:'樹上有編號，慢慢看約 50 分。'},
 {id:'st',go:'big2',name:'神木車站',ic:'tram-front',ph:['station','relic'],ll:[23.51874,120.80795],ph1:['walk'],mz:.3,see:'棧道的終點，旁邊是倒下的老神木遺跡。',how:'走完棧道二就到。',tip:'走累了可以在這裡搭小火車回阿里山車站，$100、約 7 分。'},
 {id:'big2',stop:'big2',name:'香林神木、慈雲寺',ic:'tree-pine',ph:['shenmu','ciyun'],ll:[23.51728,120.80775],ph1:['walk'],see:'站著的千年紅檜；慈雲寺前可以看雲海。',how:'從神木車站走慈雲寺下方的步道，約 600 公尺，是上坡。',tip:'巨木群棧道一封閉中，不要走。'},
 {id:'three',stop:'three',name:'三代木、象鼻木',ic:'trees',ph:['three','elephant'],ll:[23.51649,120.80913],ph1:['walk'],see:'同一個樹根長出三代樹；隔壁的樹頭像大象。',how:'從慈雲寺走約 250 公尺，約 5 分。',tip:'看完沿森之道走回商店區，約 1.3 公里。'},
 {id:'lunch',stop:'lunch',name:'商店區（午餐）',ic:'soup',ll:[23.51087,120.80313],ph1:['walk'],see:'餐廳、伴手禮、7-ELEVEN 都在這裡。',how:'從三代木走約 1.3 公里，約 35 分。',tip:'午餐只有 40 分鐘，13:20 前要到集合點。'},
 {id:'bus',stop:'bus',name:'大巴迴車處',ic:'bus',ll:[23.50988,120.80325],ph1:['walk'],see:'FunTOUR 巴士集合的地方，13:20 報到、13:30 開。',how:'從商店區往下走約 100 公尺。',tip:'在大門裡面，不是大門外的轉運站。'},
 {id:'xx1',go:'hike',ex:1,x:1,name:'封閉，走車道',ic:'octagon-x',ll:[23.51360,120.81305],mz:.16,see:'祝山觀日步道的下方入口，石階。',how:'封到 2027/10/31，請走祝山林道。'},
 {id:'xx2',ex:1,x:1,name:'封閉',ic:'octagon-x',ll:[23.51755,120.80850],mz:.55,see:'巨木群棧道（一）。',how:'封到 2027/5/31，改走慈雲寺下方的步道。'},
 {id:'bridge',ex:1,name:'香林拱橋',ic:'camera',ph:['bridge'],ll:[23.51662,120.81098],mz:.5,see:'森林裡的木拱橋，阿里山新八景之一。',how:'從受鎮宮往南走約 120 公尺。'},
 {id:'oga',ex:1,name:'小笠原山觀景台',ic:'camera',ll:[23.50619,120.82387],mz:.16,see:'360 度看玉山和雲海。',how:'從祝山車站往南走 15–20 分，來回加停留抓 45 分。',tip:'想去的話，就跳過姊妹潭。'},
];
