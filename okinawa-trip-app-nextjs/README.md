
# 沖繩 6D5N • 自駕行程系統（Next.js 版）

功能：
- `/itinerary` 行程規劃：拖拉排序、即時新增/修改/刪除、LocalStorage 儲存、D4 可切換「自然線 / JUNGLIA 線」、匯入/匯出 JSON
- `/stay` 住宿卡片：讀取 `/public/data/okinawa_hotels_cards.json`，可依「區域 / 預算」篩選、連到地圖/評價/訂房

## 本機開發
```bash
npm i
npm run dev
# 打開 http://localhost:5173
```

## 部署到 Vercel
1. 將此專案上傳到 GitHub / GitLab / Bitbucket
2. 登入 Vercel，Import Project → 選此 repo
3. Framework 選 Next.js（自動偵測），其他保持預設
4. Deploy 完成後即可取得網址

## 換資料來源（Notion / Google Sheets）
- 先用目前的 JSON 版本跑通
- 之後可在 `/pages/stay.tsx` 將 `fetch('/data/okinawa_hotels_cards.json')` 換成你的 API（例如 Notion DB Query 或 Google Apps Script 產出的 JSON）
- 欄位保持相同 key，即可無痛替換
