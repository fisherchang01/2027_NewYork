// 每日詳細行程資料（景點、飯店、航班等）。此為主要維護檔案：
// 新增/修改/刪除景點或某一天的細節，只需編輯這裡的 TRIP 物件，不必動 index.html 或其他檔案。
//
// ★ 景點照片：
// 一張照片：img: 'xxx.webp'
// 多張照片：images: ['xxx.webp', 'xxx-alt-1.webp']
// 圖片檔案都要放在 images/spots/ 這個資料夾裡，檔名要跟欄位寫的完全一樣（含副檔名）。
// 沒有照片時網站會自動顯示插畫代替，之後有照片再慢慢補上即可。
// ===== TRIP DATA =====
const TRIP = {
  day0: {
    num:'0', dateLabel:'2月4日（周四）', title:'去程 + 温哥华休息', transit:true,
    flights:[
      { airline:'达美航空 Delta', flightNo:'DELTA 68', cabin:'Delta Premium Select Classic (P)', from:'台北 TPE', to:'西雅图 SEA', dep:'10:55', arr:'06:00', duration:'', date:'2月4日' },
      { airline:'达美航空 Delta', flightNo:'DELTA 4081', cabin:'Delta Comfort Classic (W)', from:'西雅图 SEA', to:'温哥华 YVR', dep:'07:20', arr:'09:37', duration:'', date:'2月4日' }
    ],
    hotel:{ name:'', note:'温哥华（住一晚）', map:'' },
    note:'台北出发经西雅图转机飞抵温哥华，当天不安排景点，主要用于调时差休息，晚餐自理。'
  },
  day1: {
    num:'1', dateLabel:'2月5日（周五）', title:'温哥华飞纽约 + 修整', transit:true,
    flights:[
      // TODO(航班)：截图未显示航空公司名称，请补上
      { airline:'', flightNo:'', cabin:'Economy Basic', from:'温哥华 YVR（Terminal M）', to:'纽约纽华克 EWR（Terminal A）', dep:'09:45', arr:'16:49', duration:'', date:'2月5日' }
    ],
    hotel:{ name:'', note:'纽约（住宿，共3晚）', map:'' },
    note:'温哥华飞抵纽约纽华克机场，下午入住后简单修整，不安排远行景点，晚餐自理。'
  },
  day2: {
    num:'2', dateLabel:'2月6日（周六）', title:'纽约第一日',
    routeMapImg:'',
    spots: [
      { icon:'🗽', name:'自由女神像', tags:['地标','渡轮'],
        desc:'纽约地标自由女神像，可安排渡轮或从岸边远眺拍照。',
        tips:'依长辈体力评估是否登岛，也可选择岸边观景点远眺。',
        map:'Statue of Liberty' },
      { icon:'💰', name:'华尔街', tags:['金融区','地标'],
        desc:'纽约证券交易所、铜牛雕像所在的金融区街道。',
        map:'Wall Street New York' },
      { icon:'🚁', name:'直升机观光（六号码头出发）', tags:['体验活动','预约'],
        desc:'从Pier 6出发的纽约直升机观光行程，空中俯瞰曼哈顿天际线与自由女神像。',
        tips:'需事先预约，注意体重限制与天候是否影响起飞。',
        booking:'', map:'Pier 6 Helicopter Tours New York' },
      { icon:'🌉', name:'布鲁克林高地长廊', tags:['观景','散步'],
        desc:'眺望曼哈顿天际线与布鲁克林大桥的知名观景步道，适合傍晚时段散步拍照。',
        map:'Brooklyn Heights Promenade' }
    ]
  },
  day3: {
    num:'3', dateLabel:'2月7日（周日）', title:'纽约第二日',
    routeMapImg:'',
    spots: [
      { icon:'🚉', name:'中央车站', tags:['地标','室内'],
        desc:'纽约地标建筑，挑高大厅与星空天顶为经典打卡点。',
        map:'Grand Central Terminal' },
      { icon:'📚', name:'纽约公共图书馆', tags:['地标','室内'],
        desc:'知名石狮门口与挑高阅览室，紧邻布莱恩公园。',
        map:'New York Public Library' },
      { icon:'🌳', name:'布莱恩公园', tags:['公园','散步'],
        desc:'紧邻图书馆的都会公园，可稍作休息。',
        map:'Bryant Park' },
      { icon:'⛪', name:'圣派翠克大教堂', tags:['教堂','地标'],
        desc:'第五大道上的哥德式地标教堂。',
        map:"St. Patrick's Cathedral New York" },
      { icon:'🏙️', name:'洛克菲勒中心 Top of the Rock', tags:['观景台','预约'],
        desc:'俯瞰中央公园与曼哈顿天际线的知名观景台，可远眺帝国大厦。',
        booking:'', map:'Top of the Rock Observation Deck' },
      { icon:'🎭', name:'百老汇音乐剧', tags:['夜间活动','预约'],
        desc:'晚间安排百老汇音乐剧，为纽约行程画下句点。',
        tips:'建议提前订票，并确认剧院地址与散场后交通方式。',
        booking:'', map:'Broadway Theatre District' }
    ]
  },
  day4: {
    num:'4', dateLabel:'2月8日（周一）', title:'纽约自驾前往华盛顿，途经费城',
    routeMapImg:'',
    driveSummary: { total:'', time:'' },
    hotel:{ name:'', note:'华盛顿特区（住2晚）', map:'' },
    spots: [
      { icon:'🚗', name:'提车', tags:['租车'],
        desc:'于纽约／纽华克机场附近提车，展开南下自驾行程。',
        tips:'请提前确认还车地点是否可安排在华盛顿特区或杜勒斯机场。',
        booking:'', map:'',
        nextStop:{ type:'drive', text:'🚗 前往费城', detail:'' } },
      { icon:'🔔', name:'独立宫', tags:['世界遗产','历史建筑'],
        desc:'美国独立宣言与宪法签署地，费城历史城区核心景点。',
        map:'Independence Hall Philadelphia',
        nextStop:{ type:'walk', text:'步行前往自由钟', detail:'' } },
      { icon:'🔔', name:'自由钟', tags:['地标'],
        desc:'美国独立精神象征，与独立宫步行可达。',
        map:'Liberty Bell Center' },
      { icon:'🏃', name:'洛基阶梯（费城艺术博物馆）', tags:['电影场景','地标'],
        desc:'电影《洛基》经典取景地，可在阶梯前拍照留念。',
        tips:'阶梯数量不少，长辈可在阶梯下方拍照，不必勉强爬完全程。',
        map:'Rocky Steps Philadelphia Museum of Art' },
      { icon:'🥪', name:'瑞丁车站市场', tags:['市集','用餐','室内'],
        desc:'费城知名室内市集，可购买熟食与点心作为午餐。',
        map:'Reading Terminal Market',
        nextStop:{ type:'drive', text:'🚗 前往华盛顿特区', detail:'' } }
    ],
    note:'上午于纽约提车南下，午间在费城游览（独立宫、自由钟、洛基阶梯、瑞丁车站市场），午后继续驱车前往华盛顿特区，入住后晚餐自理。'
  },
  day5: {
    num:'5', dateLabel:'2月9日（周二）', title:'华盛顿特区',
    routeMapImg:'',
    spots: [
      { icon:'🏛️', name:'国家广场纪念碑群', tags:['纪念碑','开车游览'],
        desc:'开车游览林肯纪念堂、华盛顿纪念碑、二战纪念碑、韩战／越战纪念碑等国家广场周边地标，长辈同行以车代步为主。',
        tips:'年长同行者不便久走，建议以车绕行、下车拍照为主，减少步行距离。',
        map:'National Mall Washington DC',
        nextStop:{ type:'drive', text:'🚗 前往白宫', detail:'' } },
      { icon:'🏛️', name:'白宫导览', tags:['预约参观','政府建筑'],
        desc:'白宫内部导览行程（需事先透过管道预约申请）。',
        tips:'白宫导览需提前数周至数月申请，请务必确认预约状态与集合时间。',
        booking:'', map:'The White House',
        nextStop:{ type:'drive', text:'🚗 前往国立自然历史博物馆', detail:'' } },
      { icon:'🦕', name:'国立自然历史博物馆', tags:['博物馆','免费','室内','适合长辈'],
        desc:'史密森尼学会旗下的国立自然历史博物馆，展品丰富、室内平坦好走，适合年长同行者。',
        tips:'免费入场，室内动线平缓，可作为长辈休息、避寒的行程安排。',
        map:'Smithsonian National Museum of Natural History' }
    ]
  },
  day6: {
    num:'6', dateLabel:'2月10日（周三）→ 2月11日（周四）', title:'回程', transit:true,
    flights:[
      { airline:'达美航空 Delta', flightNo:'DELTA 1015', cabin:'Delta Comfort Refundable (W)', from:'华盛顿杜勒斯 Washington-Dulles', to:'西雅图 SEA', dep:'07:05', arr:'10:05', duration:'', date:'2月10日' },
      { airline:'达美航空 Delta', flightNo:'DELTA 69', cabin:'Delta Premium Select Refundable (G)', from:'西雅图 SEA', to:'台北 TPE', dep:'15:20', arr:'20:30', duration:'', date:'2月10日→2月11日', note:'当地2月11日抵达台北' }
    ],
    note:'华盛顿杜勒斯出发，经西雅图转机，2月11日晚间抵达台北，结束美东行程。'
  }
};
