// 每趟旅程專屬的 Firebase 費用同步設定；不要把 Firebase 用於其他功能。
// TODO：目前尚未建立獨立的 Firebase 專案，enabled 先設為 false。
// 等你在 Firebase Console 建立新專案（獨立於冰島 iceland-c65e1 專案）後，
// 把下方 config 換成新專案的資訊，並將 enabled 改為 true。
window.FIREBASE_SETTINGS = {
  enabled: false,
  config: {
    apiKey: '',
    authDomain: '',
    databaseURL: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: ''
  },
  expensesPath: 'trips/eastcoast2027/expenses'
};
