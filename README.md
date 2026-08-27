# 需求分診問卷

給朋友填的單檔問卷。用途：公司說想「優化 Notion 和專案管理」，有人報價 9 萬要外包，
先用這份問卷把需求問清楚，再判斷要不要花那筆錢。

題目來自 [dev-diagnosis](https://github.com/mseatingtpe/dev-diagnosis-skill) 的四階段
（診斷 → 選解法層級 → 分級管理 → 落地），版型來自 `pitch-a-friend`。

## 特性

- 純前端單檔，沒有後台、沒有資料庫、沒有追蹤
- 答案存在填寫者自己的瀏覽器 localStorage，可以填一半關掉再回來
- 三個出口：一鍵複製 / 下載 .txt / mailto
- 手機優先，`prefers-reduced-motion` 有處理

## 改題目

改 `index.html` 裡的 `SECTIONS` 陣列就好，不用碰下面的邏輯。題型：

| type | 說明 |
|------|------|
| `text` | 單行 |
| `textarea` | 多行，自動長高 |
| `choice` | 單選，`options` 陣列 |
| `multi` | 複選，`options` 陣列 |
| `rank` | 排序，點選順序就是名次 |
| `swipe` | 左右滑卡，可用 `yesLabel` / `noLabel` 改按鈕字 |

收件人在 `RECIPIENT_EMAIL` / `RECIPIENT_NAME`。開場白在 `#screen-intro` 那段 HTML。
色票全在 `:root`。

## 測試

```
node test-opts.js
```

只涵蓋 `choice` / `multi` 的存取邏輯（選項文字含頓號時曾經會壞）。其餘靠瀏覽器實測。

**上線前記得在 iOS Safari 實機測「一鍵複製」。**

## 答案

填回來的答案放 `answers/`，已 gitignore，不會進這個 public repo。
