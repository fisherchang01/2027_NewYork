// 旅程層級設定。建立新旅程時先修改此檔，不需要改動 js/ 核心程式。
const TRIP_CONFIG = window.TRIP_CONFIG = {
  tripName: '美东行程',
  siteTitle: '美东行程 2027',
  countries: ['美国'],
  dateRange: {
    start: '2027-02-05',
    end: '2027-02-10',
    display: 'February 5 – 10, 2027'
  },
  timezone: 'America/New_York',
  primaryCurrency: 'USD',
  currencies: ['USD', 'TWD', 'CNY'],
  theme: {
    primary: '#1c3f6e',
    accent: '#4a72a3',
    background: '#f5f5f0',
    header: '#faf3ea'
  },
  coverImage: 'images/banners/day1-card.jpg',
  bannerTitleHtml: '🗽 美东经典之旅（华盛顿DC · 费城 · 纽约）',
  badges: ['🏛️ DC 1天', '🔔 费城半日', '🗽 纽约 2天']
};
