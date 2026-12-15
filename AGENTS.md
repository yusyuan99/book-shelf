# AGENTS.md - Julie 的閱讀書櫃 (Julie's Reading Bookshelf) 專案協同開發規範

## 1. 專案概述與目標
本專案為個人閱讀知識庫與心得展示網站「Julie 的閱讀書櫃 (Julie's Reading Bookshelf)」。旨在透過分類目錄整理書籍，展示書籍封面圖、元資料、重點摘要、閱讀筆記、待讀書單與個人真實心得。全站以語意化 HTML、CSS 與輕量化原生 JavaScript（`assets/js/main.js`）構建互動體驗。

## 2. 視覺與 UI 風格規範
- **風格定位**：溫暖的獨立書店閱讀誌。採用手寫字、留白與細分隔線，讓書封成為畫面重點。
- **字型規範**：
  - 中文主字型：Google Fonts 文青手寫字體「LXGW WenKai TC」（霞鶩文楷）。
  - 英文手寫字型：Google Fonts「Caveat」。
  - 預設後備字型：`'LXGW WenKai TC', 'Caveat', cursive, system-ui, -apple-system, sans-serif`。
- **色彩與背景計畫**：
  - 背景：全站使用純暖米色（#F7F4EE），不使用浮水印、背景插圖或方格紋。
  - 卡片底色：米白手帳紙張色（#FFFDF9）。
  - 主文字與線條：墨棕色（#3D352E）文字與暖灰色細線（#C4B7A8、#D9CFC0）。
  - 強調色：灰橄欖綠（#656E56）用於主要操作，陶土棕（#965C48）和淡麥色（#EEE5CF）用於少量點綴。
- **字型與元件**：
  - 區塊採用細邊框、簡潔的可點擊標籤與輕陰影書卡。封面沿用原本的書籍圖片，依原比例呈現。
  - **標題下方金句樣式**：若書籍頁面或卡片包含精選金句，必須置於主標題正下方，採用比主標題較小的字體與斜體/次要顏色（例如：`font-size: 0.9em; opacity: 0.85; font-style: italic;`）呈現。不得單獨設立額外的金句區塊。
- **卡片必備標籤元件**：
  - 1-5 星評分（如：★★★★☆）。
  - **可點擊手繪標籤貼紙**：所有分類、子分類與風格標籤貼紙皆須設計為可點擊的超連結（`cursor: pointer`，hover 時具備微浮起與微傾斜動效），統一連結至首頁帶入 `?tag=標籤名稱`（例：`../../index.html?tag=社會派推理`）。

## 3. 目錄與檔案結構
專案依據 5 大主分類建立資料夾結構（其中「文學小說」下設 4 個子分類），單頁皆為純 HTML（`.html`）：

```text
my-reading-bookshelf/
├── AGENTS.md                 # Agent 協同開發與內容擴充規範
├── index.html                # 網站首頁（最新閱讀心得、📊閱讀數據、站內搜尋與星等拉軸、5大分類、📕待讀書單與抽書）
├── assets/
│   ├── css/
│   │   └── style.css         # 全站樣式表（Google Fonts、暖米色背景與響應式排版）
│   ├── js/
│   │   └── main.js           # 互動腳本（booksData、wishlistData、標籤篩選、搜尋、星等拉軸、閱讀數據圓餅圖、抽書彈窗）
│   └── images/               # 靜態圖片資源（書籍封面、吉伊卡哇與手帳裝飾圖檔）
└── content/                  # 書籍類別資料夾（共 5 大主分類）
    ├── lit-fiction/          # 文學小說（下設 4 個子分類：懸疑推理、情感治癒、奇幻科幻、恐怖靈異）
    ├── bus-finance/          # 商業理財（Bus/Finance）
    ├── psych-selfhelp/       # 心理勵志（Psych/Self-Help）
    ├── hum-socsci/           # 人文社科（Hum/SocSci）
    └── comp-info/            # 電腦資訊（Comp/Info）
```

## 4. 新增書籍與待讀書單協同規範
日後新增書籍心得或待讀書單時，必須嚴格遵守以下同步規範：
1. **標籤跳轉標準格式**：書籍內頁（`content/<category>/<Book>.html`）與分類頁卡片上的所有分類、子分類、風格與狀態標籤貼紙，都必須使用可點擊連結格式：
   - 內頁與分類頁：`href="../../index.html?tag=標籤名稱"`
   - 首頁卡片：`href="index.html?tag=標籤名稱"`
   - 點擊「最新心得」標籤則導向首頁 `#latest` 區塊並依完成日期由新到舊排序展示。
2. **同步更新 `booksData`（完讀書籍資料）**：每當新增或修改一本已完讀書籍時，必須同步更新 `assets/js/main.js` 中的 `booksData` 陣列（包含 `id`、`title`、`author`、`category`、`subcategory`、`tags` 陣列、`rating`、`date`、`quote`、`cover`、`url` 等欄位），以確保首頁的標籤篩選、關鍵字搜尋、0～5 星等拉軸篩選與右上角「📊 閱讀數據（總本數與分類圓餅圖）」能自動正確更新。
3. **同步更新 `wishlistData`（待讀書單資料）**：新增待讀書單至 `assets/js/main.js` 的 `wishlistData` 時，若使用者有提供封面圖片則存至 `assets/images/` 並寫入路徑；若未提供圖片，須自動搜尋官方書籍封面 URL 並寫入 `wishlistData`，確保每張待讀書卡與「🔖 下一本讀什麼」抽書彈窗皆能正確顯示封面圖。
