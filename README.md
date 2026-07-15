# 旅行行程網站模板

這是一套可直接部署到 GitHub Pages 的手機旅行網站模板，使用 HTML、CSS 與原生 JavaScript，不需要建置工具或後端伺服器。

本 Repository 為「2027 美東行程（華盛頓DC／費城／紐約）」實際旅程網站，架構源自 [2026iceland](https://github.com/fisherchang01/2026iceland)。旅程內容集中在 `data/`、`images/`、`docs/` 與 `manifest.webmanifest`，`js/` 核心渲染程式維持不動。

## 模板結構

- `data/`：旅程設定、每日行程、景點、費用、文件與體驗內容
- `images/`：封面、路線圖、景點三尺寸圖片與分類圖片
- `docs/`：機票、住宿、租車、保險等旅行文件
- `js/`：共用顯示與互動邏輯，不需修改
- `css/`：共用版型與主題樣式
- `template/trip-data.example.js`：七大類資料的空白示範
- `manifest.webmanifest`、`sw.js`：加到手機主畫面與有限離線使用

## 目前狀態（待完成事項）

- [x] 去程／回程機票已確認（達美航空，2/4 台北→西雅圖→溫哥華，2/5 溫哥華→紐約，2/10 華盛頓杜勒斯→西雅圖→台北，2/11抵台）
- [ ] `data/trip-details.js`：2/5 溫哥華→紐約航班的**航空公司名稱**（截圖未顯示，需補上）
- [ ] `data/trip-details.js`：溫哥華、紐約、華盛頓的飯店/民宿名稱
- [ ] `data/trip-details.js`：Day4 租車提車／還車的確切地點
- [ ] `data/budget-config.js`：`people` 換成實際5位同行者姓名
- [ ] `data/firebase-settings.js`：新建獨立 Firebase 專案後填入 config，並將 `enabled` 改為 `true`
- [ ] `data/docs-content.js`：機票、住宿等 PDF 文件清單
- [ ] `data/travel-content.js`、`data/other-content.js`：體驗／工具頁籤內容
- [ ] `images/`：封面圖、路線圖、景點照片（目前皆為空）
- [ ] 各景點細節（`desc`、`tips`、`map` 等）視資料完整度陸續補齊

## 建立新旅程／參考文件

- [統一資料 Schema](docs/DATA-SCHEMA.md)
- [新旅程建立與部署 SOP](docs/NEW-TRIP-SOP.md)
- [圖片資料夾與命名規則](images/README.md)

Firebase 僅用於費用同步。本旅程使用獨立於冰島 `iceland-c65e1` 專案之外的新 Firebase 專案；建立前 `enabled` 維持 `false`，不影響網站其他功能與本機記帳。
