// 費用資料設定。Firebase 僅用於費用同步，其連線資料在 firebase-settings.js。
// TODO：people 請換成實際同行者姓名（目前為5位佔位）
const BUDGET_CONFIG = window.BUDGET_CONFIG = {
  people: ['旅伴1', '旅伴2', '旅伴3', '旅伴4', '旅伴5'],
  defaultDate: '2027-02-06',
  baseCurrency: 'USD',
  baseCurrencySymbol: '$',
  storageKey: 'trip_expenses_eastcoast',
  currencies: [
    { code: 'USD', rate: 1, step: 0.01 },
    { code: 'TWD', rate: 0.031, step: 1 },
    { code: 'CNY', rate: 0.14, step: 0.01 }
  ],
  categories: [
    { id: 'food', name: '餐饮', icon: '🍽️', color: '#e8f4f8' },
    { id: 'activity', name: '景点活动', shortName: '景点', icon: '🎫', color: '#f0e8f4' },
    { id: 'transport', name: '交通', icon: '🚗', color: '#f8f0e8' },
    { id: 'stay', name: '住宿', icon: '🏨', color: '#e8f8f0' },
    { id: 'shopping', name: '购物', icon: '🛍️', color: '#f4e8f0' },
    { id: 'other', name: '其他', icon: '📦', color: '#f0f4e8' }
  ]
};
