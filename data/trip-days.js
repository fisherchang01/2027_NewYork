// 總覽頁「橫幅」與「每日卡片列表」資料
// 修改行程天數、標題、日期徽章，或新增/刪除某一天的卡片，都只需要編輯這個檔案。
// 每張卡片的詳細內容（景點、飯店等）在 trip-details.js 裡用相同的 id 對應。

// 相容舊版欄位；旅程層級設定統一在 trip-config.js 維護。
const TRIP_META = TRIP_CONFIG;

const TRIP_DAYS = [
  { id:'day0', color:'c0', month:'FEB', date:'4', isoDate:'2027-02-04', bannerImage:'images/banners/day0-card.jpg', title:'去程 + 温哥华休息', summary:'台北飞西雅图转机，再接驳班机飞抵温哥华，当天不安排行程，入住温哥华休息调时差。', sectionLabel:'🍁 温哥华' },

  { id:'day1', color:'c1', month:'FEB', date:'5', isoDate:'2027-02-05', bannerImage:'images/banners/day1-card.jpg', title:'温哥华飞纽约 + 修整', summary:'上午温哥华飞抵纽约纽华克机场，办理入住后简单修整，晚间自理晚餐，不安排远行。', sectionLabel:'🗽 纽约' },
  { id:'day2', color:'c2', month:'FEB', date:'6', isoDate:'2027-02-06', bannerImage:'images/banners/day2-card.jpg', title:'纽约第一日', summary:'自由女神像、华尔街，第六号码头直升机观光行程，傍晚漫步布鲁克林高地长廊。', sectionLabel:null },
  { id:'day3', color:'c3', month:'FEB', date:'7', isoDate:'2027-02-07', bannerImage:'images/banners/day3-card.jpg', title:'纽约第二日', summary:'中央车站、纽约公共图书馆、布莱恩公园、圣派翠克大教堂、洛克菲勒中心Top of the Rock，晚上百老汇。', sectionLabel:null },
  { id:'day4', color:'c4', month:'FEB', date:'8', isoDate:'2027-02-08', bannerImage:'images/banners/day4-card.jpg', title:'纽约自驾前往华盛顿，途经费城', summary:'提车后南下，途经费城游览独立宫、自由钟、洛基阶梯与瑞丁车站市场，傍晚抵达华盛顿特区。', sectionLabel:'🔔 费城 · 🏛️ 华盛顿DC' },

  { id:'day5', color:'c5', month:'FEB', date:'9', isoDate:'2027-02-09', bannerImage:'images/banners/day5-card.jpg', title:'华盛顿特区', summary:'开车游览国家广场周边纪念碑，参观白宫导览行程，下午参观国立自然历史博物馆。', sectionLabel:null },
  { id:'day6', color:'c6', month:'FEB', date:'10', isoDate:'2027-02-10', bannerImage:'images/banners/day6-card.jpg', title:'回程', summary:'华盛顿杜勒斯出发，经西雅图转机，2/11晚间抵达台北，结束美东行程。', sectionLabel:null }
];
