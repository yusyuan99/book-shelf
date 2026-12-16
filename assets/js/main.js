/**
 * Julie 的閱讀書櫃 (Julie's Reading Bookshelf)
 * 互動核心腳本：書籍資料管理、標籤與關鍵字篩選、0-5星等拉軸、閱讀數據圓餅圖、待讀書單與抽書機
 */

const LIBRARY_SEARCH_URL = "https://webpac.typl.gov.tw/search?searchField=TI&searchInput=";

/* ==========================================================================
   1. 完讀書籍資料庫 (booksData)
   規範：新增或編輯書籍時，請同步維護此陣列以確保首頁篩選與統計自動更新
   ========================================================================== */
const booksData = [
  {
    id: "zekkyo",
    title: "絕叫",
    author: "葉真中顯",
    category: "文學小說",
    subcategory: "懸疑推理",
    tags: ["文學小說", "懸疑推理", "社會派推理", "人性探討"],
    hasSpoilers: true,
    rating: 4.6,
    date: "2026-12-16",
    quote: "所謂的絕叫，是發不出聲音的靈魂，在墜落深淵前最後一次拚盡全力的吶喊。",
    cover: "https://www.booklife.com.tw/upload_files/fonlego-rwd/prodpic/D_06600034_v.jpg",
    fallbackCover: "https://img.91app.com/webapi/imagesV3/Cropped/SalePage/11339723/0/639076249473170000?v=1",
    url: "content/lit-fiction/Zekkyo.html",
    tapeColor: "tape-yellow"
  },
  {
    id: "byakuyako",
    title: "白夜行",
    author: "東野圭吾",
    category: "文學小說",
    subcategory: "懸疑推理",
    tags: ["文學小說", "懸疑推理", "社會派推理", "人性探討"],
    hasSpoilers: true,
    rating: 4.6,
    date: "2026-12-07",
    quote: "「我的新年願望是在白天走路，因為我的生活就像在白夜裡行走。」— 亮司",
    cover: "assets/images/byakuyako.jpg",
    fallbackCover: "",
    url: "content/lit-fiction/Byakuyako.html",
    tapeColor: "tape-yellow"
  },
  {
    id: "the-surgeon",
    title: "外科醫生",
    author: "泰絲·格里森",
    category: "文學小說",
    subcategory: "懸疑推理",
    tags: ["文學小說", "懸疑推理", "醫學懸疑"],
    rating: 4.0,
    date: "2026-10-08",
    quote: "「他夜裡溜進她們的家，悄悄走進臥室，那些正在沉睡中的女人即將醒來，進入一個活生生的夢魘。」",
    cover: "assets/images/the-surgeon.jpg",
    fallbackCover: "https://covers.openlibrary.org/b/isbn/9789869507776-L.jpg",
    url: "content/lit-fiction/The-Surgeon.html",
    tapeColor: "tape-yellow"
  },
  {
    id: "end-procrastination",
    title: "一本書終結你的拖延症",
    author: "大平信孝",
    category: "心理勵志",
    subcategory: "",
    tags: ["心理勵志", "習慣養成"],
    rating: 4.3,
    date: "2023-09-07",
    quote: "「運用十秒微小行動與空間定錨，讓自己從容擺脫拖延。」",
    cover: "assets/images/end-procrastination.jpg",
    fallbackCover: "https://m.ylib.com/bookcovers/YL/YLH41/YLH41_02.jpg",
    url: "content/psych-selfhelp/End-Procrastination.html",
    tapeColor: "tape-green"
  },
  {
    id: "atomic-habits",
    title: "原子習慣",
    author: "詹姆斯‧克利爾",
    category: "心理勵志",
    subcategory: "",
    tags: ["心理勵志", "習慣養成", "自我成長", "時間管理"],
    rating: 5.0,
    date: "2022-05-31",
    quote: "「當一切努力看似無用，我會去看石匠敲打石頭，可能敲了一百下，連一條裂縫都沒有，但就在第一百零一下，石頭斷裂為兩半……」",
    cover: "assets/images/atomic-habits.png",
    fallbackCover: "",
    url: "content/psych-selfhelp/Atomic-Habits.html",
    tapeColor: "tape-green"
  },
  {
    id: "dallergut-dream-department-store",
    title: "歡迎光臨夢境百貨",
    author: "李美芮",
    category: "文學小說",
    subcategory: "奇幻科幻",
    tags: ["文學小說", "奇幻科幻", "奇幻療癒"],
    rating: 1.0,
    date: "2022-07-21",
    quote: "在睡著後才能造訪的神秘百貨公司，販售著各式各樣的夢境，也收集著做夢者的真實情緒。",
    cover: "https://cdn.cite.com.tw/images/a/A1750068.jpg",
    fallbackCover: "",
    url: "content/lit-fiction/Dallergut-Dream-Department-Store.html",
    tapeColor: "tape-yellow"
  },
  {
    id: "humankind",
    title: "人慈：橫跨二十萬年的人性旅程，用更好的視角看待自己",
    author: "羅格·布雷格曼（Rutger Bregman）",
    category: "人文社科",
    subcategory: "",
    tags: ["人文社科", "人性探討", "社會心理", "思維翻轉"],
    rating: 3.5,
    date: "2023-01-17",
    quote: "大多數人內心深處其實相當良善，當我們選擇信任彼此，就能創造出意想不到的正向改變。",
    cover: "https://img.91app.com/webapi/imagesV3/Cropped/SalePage/7369696/0/638492344450570000?v=1",
    fallbackCover: "",
    url: "content/hum-socsci/Humankind.html",
    tapeColor: "tape-green"
  }
];

/* ==========================================================================
   2. 待讀書單資料庫 (wishlistData)
   規範：待讀書目皆須包含封面圖片路徑或官方封面 URL
   ========================================================================== */
const wishlistData = [
  {
    id: "lions-snack",
    title: "獅子的點心",
    author: "小川糸",
    category: "文學小說",
    subcategory: "情感治癒",
    tags: ["文學小說", "情感治癒", "溫柔告別"],
    note: "期待跟著小川糸溫暖細膩的筆觸，體會生命最後時光的溫柔告別。",
    cover: "assets/images/lions-snack.jpg",
    fallbackCover: ""
  },
  {
    id: "harvest",
    title: "貝納德的墮落",
    author: "泰絲·格里森",
    category: "文學小說",
    subcategory: "懸疑推理",
    tags: ["文學小說", "懸疑推理", "醫學懸疑"],
    note: "《外科醫生》同系列作品。",
    cover: "assets/images/harvest.jpg",
    fallbackCover: ""
  },
  {
    id: "nineteen-eighty-four",
    title: "1984",
    author: "喬治·歐威爾 (George Orwell)",
    category: "文學小說",
    subcategory: "奇幻科幻",
    tags: ["文學小說", "奇幻科幻", "反烏托邦"],
    note: "反烏托邦文學必讀神作，想深入了解老大哥與極權監控的經典隱喻。",
    cover: "https://im2.book.com.tw/image/getImage?h=348&i=https%3A%2F%2Fwww.books.com.tw%2Fimg%2F001%2F103%2F75%2F0011037551.jpg&v=6915ab06k&w=348",
    fallbackCover: ""
  },
  {
    id: "the-alchemist",
    title: "牧羊少年奇幻之旅",
    author: "保羅·科爾賀 (Paulo Coelho)",
    category: "文學小說",
    subcategory: "情感治癒",
    tags: ["文學小說", "情感治癒", "心靈寓言"],
    note: "追尋天命與自我對話的經典寓言故事，適合在迷惘時汲取勇氣。",
    cover: "https://im2.book.com.tw/image/getImage?h=348&i=https%3A%2F%2Fwww.books.com.tw%2Fimg%2F001%2F106%2F76%2F0011067603.jpg&v=6ae9a1a3k&w=348",
    fallbackCover: ""
  },
  {
    id: "never-split-the-difference",
    title: "FBI談判協商術",
    author: "克里斯·佛斯 (Chris Voss)、塔爾·拉茲 (Tahl Raz)",
    category: "商業理財",
    subcategory: "",
    tags: ["商業理財", "溝通談判"],
    note: "前 FBI 首席人質談判專家的實戰心理技巧，想學會在職場與日常溝通中掌握主導權。",
    cover: "https://kinokuniya.com.tw/cdn/shop/files/9786267118641-1.jpg?v=1781838779&width=200",
    fallbackCover: "https://img.pchome.com.tw/cs/items/DJBP1GA900F98Q0/000001_1656975285.jpg"
  },
  {
    id: "rich-dad-poor-dad",
    title: "富爸爸，窮爸爸",
    librarySearchTitle: "富爸爸窮爸爸",
    author: "羅勃特·T·清崎 (Robert T. Kiyosaki)、莎朗·L·萊希特 (Sharon L. Lechter)",
    category: "商業理財",
    subcategory: "",
    tags: ["商業理財", "投資理財"],
    note: "建立資產與負債思維的理財入門經典，重新檢視自己的金錢觀念。",
    cover: "assets/images/rich dad.jpg",
    fallbackCover: ""
  },
  {
    id: "the-kite-runner",
    title: "追風箏的孩子",
    author: "卡勒德·胡賽尼 (Khaled Hosseini)",
    category: "文學小說",
    subcategory: "情感治癒",
    tags: ["文學小說", "情感治癒", "人性救贖"],
    note: "「為你，千千萬萬遍。」橫跨戰火、友誼與背叛的動人故事，備好衛生紙再翻開。",
    cover: "https://www.bookrepclub.com.tw/webroot/file/book/pic_1707999071_65637_s2.jpg",
    fallbackCover: ""
  },
  {
    id: "think-again",
    title: "逆思維：華頓商學院最具影響力的教授，突破人生盲點的全局思考",
    librarySearchTitle: "逆思維",
    author: "亞當·格蘭特 (Adam Grant)",
    category: "心理勵志",
    subcategory: "",
    tags: ["心理勵志", "思維升級"],
    note: "學習「重新思考」與保持開放心態，打破既定偏見與思維盲點。",
    cover: "https://imgcdn.cna.com.tw/Www/WebPhotos/BookItem/2022/1169x1645_281124250740.jpg",
    fallbackCover: ""
  },
  {
    id: "effective-expression",
    title: "99%的人輸在不會表達：話說對了，事就成了。公司裡該怎麼說話？麻煩就沒了。",
    librarySearchTitle: "99%的人輸在不會表達",
    author: "李勁",
    category: "心理勵志",
    subcategory: "",
    tags: ["心理勵志", "職場溝通"],
    note: "把話說到心坎裡的實用溝通術，讓日常應對與職場合作更順暢。",
    cover: "https://cdn.cite.com.tw/images/a/A9400169.jpg",
    fallbackCover: ""
  },
  {
    id: "thinking-fast-and-slow",
    title: "快思慢想",
    author: "丹尼爾·康納曼 (Daniel Kahneman)",
    category: "人文社科",
    subcategory: "",
    tags: ["人文社科", "行為經濟學"],
    note: "諾貝爾經濟學獎得主經典之作，拆解大腦系統一與系統二的決策偏誤。",
    cover: "https://imgs.cwgv.com.tw/books/BCB/BCB490D/cover/thumb/BCB490D.png",
    fallbackCover: ""
  },
  {
    id: "ghost-town",
    title: "鬼地方",
    author: "陳思宏",
    category: "文學小說",
    subcategory: "恐怖靈異",
    tags: ["文學小說", "恐怖靈異", "台灣家族文學"],
    note: "以彰化永靖與中元節為背景的家族群像故事，窺見故鄉與親情背後的秘密。",
    cover: "https://im2.book.com.tw/image/getImage?h=348&i=https%3A%2F%2Fwww.books.com.tw%2Fimg%2F001%2F084%2F14%2F0010841455.jpg&v=5fbf91c3k&w=348",
    fallbackCover: "https://diz36nn4q02zr.cloudfront.net/webapi/imagesV3/Original/SalePage/8360163/0/638464139341000000?v=1"
  },
  {
    id: "kinki",
    title: "發生在近畿某處的那些事",
    author: "背筋",
    category: "文學小說",
    subcategory: "恐怖靈異",
    tags: ["文學小說", "恐怖靈異", "日式怪談"],
    note: "日本話題偽紀實恐怖小說，層層拼湊的地方怪談線索，聽說後勁超毛！",
    cover: "https://cdn.kingstone.com.tw/book/images/product/20186/2018612364302/2018612364302b.jpg?v=a7fdd",
    fallbackCover: ""
  },
  {
    id: "kitchen",
    title: "廚房 Kitchen",
    author: "吉本芭娜娜",
    category: "文學小說",
    subcategory: "情感治癒",
    tags: ["文學小說", "情感治癒", "溫柔告別"],
    note: "吉本芭娜娜成名代表作，在失去親人的孤寂中，透過料理與深夜廚房找回溫暖。",
    cover: "https://img.readingtimes.com.tw/images/8f5df6bd-8c43-4776-99c0-28d7fbd072be/conversions/d2a6f4cfa1e13418911a468a46ac1ae3-500x500.jpg",
    fallbackCover: ""
  },
  {
    id: "the-almanack-of-naval-ravikant",
    title: "納瓦爾寶典：從白手起家到財務自由，矽谷傳奇創投家的投資哲學與人生智慧",
    librarySearchTitle: "納瓦爾寶典",
    author: "艾瑞克·喬根森 (Eric Jorgenson)",
    category: "商業理財",
    subcategory: "",
    tags: ["商業理財", "財富與人生哲學"],
    note: "結合創造財富與追求內心平靜的智慧結晶，打造屬於自己的槓桿與幸福觀。",
    cover: "https://im1.book.com.tw/image/getImage?h=348&i=https%3A%2F%2Fwww.books.com.tw%2Fimg%2F001%2F101%2F24%2F0011012422.jpg&v=6789502ck&w=348",
    fallbackCover: "https://cdn.kingstone.com.tw/book/images/product/20117/2011771554706/2011771554706b.jpg?v=eb921"
  },
  {
    id: "the-alienist",
    title: "精神病學家",
    author: "凱勒柏·卡爾 (Caleb Carr)",
    category: "文學小說",
    subcategory: "懸疑推理",
    tags: ["文學小說", "懸疑推理", "社會派推理", "歷史犯罪推理"],
    note: "19 世紀末紐約連環殺手追緝戰，結合早期犯罪心理學剖繪的硬派推理大作。",
    cover: "https://cdn.cite.com.tw/images/a/A1880298.jpg",
    fallbackCover: "https://res3.pubu.tw/docs/300378/55331/GpaxNv_xl.jpg"
  },
  {
    id: "the-seven-husbands-of-evelyn-hugo",
    title: "銀幕女神的七個新郎",
    author: "泰勒·詹金斯·芮德 (Taylor Jenkins Reid)",
    category: "文學小說",
    subcategory: "情感治癒",
    tags: ["文學小說", "情感治癒", "好萊塢傳奇"],
    note: "揭開好萊塢傳奇女星七段婚姻背後的祕密與真愛，節奏流暢又充滿戲劇張力。",
    cover: "https://im2.book.com.tw/image/getImage?h=348&i=https%3A%2F%2Fwww.books.com.tw%2Fimg%2F001%2F096%2F54%2F0010965463.jpg&v=64e980d9k&w=348",
    fallbackCover: ""
  },
  {
    id: "summer-fireworks-and-my-corpse",
    title: "夏天·煙火·我的屍體",
    librarySearchTitle: "夏天煙火我的屍體",
    author: "乙一",
    category: "文學小說",
    subcategory: "懸疑推理",
    tags: ["文學小說", "懸疑推理", "暗黑推理"],
    note: "乙一 16 歲驚豔文壇之作！以九歲女孩屍體為第一人稱視角的獨特暗黑推理。",
    cover: "https://cdn.kingstone.com.tw/prodassets/55562_f94d73b23d394b260c1f2bdf4d131fb.jpg",
    fallbackCover: ""
  },
  {
    id: "a-little-life",
    title: "渺小一生",
    author: "柳原漢雅 (Hanya Yanagihara)",
    category: "文學小說",
    subcategory: "情感治癒",
    tags: ["文學小說", "情感治癒", "深度人性群像"],
    note: "描繪四位大學摯友在紐約長達數十年的羈絆與傷痛，口碑極高的震撼長篇。",
    cover: "https://www.locuspublishing.com/webroot/file/books/1000/A010TT099-1000.png",
    fallbackCover: "https://im2.book.com.tw/image/getImage?h=348&i=https%3A%2F%2Fwww.books.com.tw%2Fimg%2F001%2F076%2F87%2F0010768783.jpg&v=59edd2bbk&w=348"
  },
  {
    id: "do-it-tomorrow",
    title: "重要事，明天做：凝聚時間、能量與創意的人生管理原則",
    librarySearchTitle: "重要事, 明天做",
    author: "馬克·佛斯特 (Mark Forster)",
    category: "心理勵志",
    subcategory: "",
    tags: ["心理勵志", "時間管理"],
    note: "打破傳統待辦清單迷思，學會專注當下真正重要的事，告別忙碌焦慮。",
    cover: "https://www.bookrepclub.com.tw/webroot/file/book/pic_1737509341_86222_1.jpg",
    fallbackCover: ""
  },
  {
    id: "brave-new-world",
    title: "美麗新世界",
    author: "阿道斯·赫胥黎 (Aldous Huxley)",
    category: "文學小說",
    subcategory: "奇幻科幻",
    tags: ["文學小說", "奇幻科幻", "反烏托邦"],
    note: "反烏托邦三部曲之一，與《1984》對照閱讀，思考娛樂至死與科技控制的未來。",
    cover: "https://im1.book.com.tw/image/getImage?h=348&i=https%3A%2F%2Fwww.books.com.tw%2Fimg%2F001%2F105%2F00%2F0011050072.jpg&v=69dda149k&w=348",
    fallbackCover: "https://s.eslite.com/b2b/vendor/vendor177615207657020260414153437/mainCoverImage1_1630893.jpg"
  },
  {
    id: "newcomer",
    title: "新參者",
    author: "東野圭吾",
    category: "文學小說",
    subcategory: "懸疑推理",
    tags: ["文學小說", "懸疑推理", "社會派推理", "加賀恭一郎系列"],
    note: "看完《白夜行》後繼續追東野圭吾！從人形町商店街的日常人情中抽絲剝繭找出真兇。",
    cover: "https://im2.book.com.tw/image/getImage?h=348&i=https%3A%2F%2Fwww.books.com.tw%2Fimg%2F001%2F099%2F83%2F0010998331.jpg&v=66bc33a7k&w=348",
    fallbackCover: ""
  }
];

/* ==========================================================================
   3. 共用樣式與輔助函式
   ========================================================================== */
const TAG_COLOR_MAP = {
  "文學小說": "tag-pink",
  "心理勵志": "tag-green",
  "商業理財": "tag-orange",
  "人文社科": "tag-blue",
  "人性探討": "tag-green",
  "社會心理": "tag-blue",
  "思維翻轉": "tag-orange",
  "電腦資訊": "tag-purple",
  "懸疑推理": "tag-blue",
  "社會派推理": "tag-blue",
  "情感治癒": "tag-green",
  "溫柔告別": "tag-green",
  "奇幻科幻": "tag-purple",
  "奇幻療癒": "tag-green",
  "恐怖靈異": "tag-pink",
  "醫學懸疑": "tag-orange",
  "最新心得": "tag-orange",
  "習慣養成": "",
  "自我成長": "tag-blue",
  "時間管理": "tag-orange"
};

const CATEGORY_CHART_COLORS = {
  "文學小說": "#BF927E",
  "心理勵志": "#7D8767",
  "商業理財": "#BFAB7D",
  "人文社科": "#83949A",
  "電腦資訊": "#A193A5"
};

function getTagClass(tag) {
  return TAG_COLOR_MAP[tag] !== undefined ? TAG_COLOR_MAP[tag] : "";
}

function renderStarsString(rating) {
  const fullStars = Math.floor(rating);
  const emptyStars = 5 - fullStars;
  return "★".repeat(fullStars) + "☆".repeat(emptyStars);
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * 產生可點擊手繪標籤貼紙 HTML
 * @param {string} tag 標籤文字
 * @param {string} rootPrefix 相對根目錄前綴 (首頁為 ""，分類頁為 "../../")
 */
function createTagLinkHTML(tag, rootPrefix = "") {
  const colorClass = getTagClass(tag);
  const hash = tag === "最新心得" ? "#latest" : "";
  const href = `${rootPrefix}index.html?tag=${encodeURIComponent(tag)}${hash}`;
  return `<a href="${href}" class="sticker-tag ${colorClass}" data-tag="${escapeHTML(tag)}">${escapeHTML(tag)}</a>`;
}

/**
 * 產生拍立得書籍卡片 HTML
 */
function createBookCardHTML(book, rootPrefix = "") {
  const coverSrc = /^https?:\/\//i.test(book.cover) ? book.cover : `${rootPrefix}${book.cover}`;
  const onErrorAttr = book.fallbackCover
    ? `onerror="this.onerror=null; this.src='${escapeHTML(book.fallbackCover)}'"`
    : "";
  const bookUrl = rootPrefix ? book.url.replace(/^content\/[^/]+\//, "") : book.url;

  const tagsHTML = book.tags
    .map((tag) => createTagLinkHTML(tag, rootPrefix))
    .join("");

  return `
    <article class="polaroid-card">
      <div class="washi-tape ${escapeHTML(book.tapeColor || "tape-yellow")}"></div>
      <div class="polaroid-photo">
        <a href="${escapeHTML(bookUrl)}" style="width: 100%; height: 100%; display: block;">
          <img src="${escapeHTML(coverSrc)}" alt="${escapeHTML(book.title)} 書籍封面" ${onErrorAttr}>
        </a>
      </div>
      <div class="polaroid-caption">
        <div style="display: flex; gap: 0.35rem; flex-wrap: wrap; margin-bottom: 0.2rem;">
          ${tagsHTML}
          ${book.hasSpoilers ? '<span class="sticker-tag tag-spoiler">⚠️ 含劇透</span>' : ""}
        </div>
        <div class="title-group">
          <h3 class="book-title">
            <a href="${escapeHTML(bookUrl)}">${escapeHTML(book.title)}</a>
          </h3>
          <p class="book-quote">${escapeHTML(book.quote)}</p>
        </div>
        <p class="book-author">作者：${escapeHTML(book.author)} · 完讀 ${escapeHTML(book.date)}</p>
        <div class="star-rating">
          <span class="star-fill">${renderStarsString(book.rating)}</span>
          <span class="rating-number">${book.rating.toFixed(1)}</span>
        </div>
        <div style="margin-top: 0.6rem;">
          <a href="${escapeHTML(bookUrl)}" class="btn-handdrawn" style="padding: 0.35rem 0.8rem; width: 100%;">完整心得筆記 →</a>
        </div>
      </div>
    </article>
  `;
}

/* ==========================================================================
   4. 首頁邏輯：統計圓餅圖、搜尋/星等/標籤篩選、待讀書單與抽書機
   ========================================================================== */
function initHomePage() {
  const bookGridEl = document.getElementById("latest-book-grid");
  if (!bookGridEl) return;

  const searchInput = document.getElementById("book-search-input");
  const ratingSlider = document.getElementById("rating-slider");
  const ratingThresholdText = document.getElementById("rating-threshold-text");
  const ratingMode = document.getElementById("rating-mode");
  const minimumRatingMode = document.getElementById("rating-mode-minimum");
  const activeFilterBar = document.getElementById("active-filter-bar");
  const activeFilterText = document.getElementById("active-filter-text");
  const clearFilterBtn = document.getElementById("clear-filter-btn");

  const state = {
    tag: "",
    query: "",
    rating: 0,
    ratingMode: "minimum"
  };
  const usesStarRanges = Number(ratingSlider?.step || 1) === 1;

  // 從網址讀取 ?tag=... 參數
  const urlParams = new URLSearchParams(window.location.search);
  const initialTag = urlParams.get("tag");
  if (initialTag) {
    state.tag = initialTag.trim();
  }

  function updateURLParam(tag) {
    const url = new URL(window.location.href);
    if (tag) {
      url.searchParams.set("tag", tag);
    } else {
      url.searchParams.delete("tag");
    }
    window.history.replaceState({}, "", url.toString());
  }

  function renderStatsDashboard() {
    const totalEl = document.getElementById("stats-total-count");
    const pieEl = document.getElementById("stats-pie-chart");
    const legendEl = document.getElementById("stats-legend");
    if (!totalEl || !pieEl || !legendEl) return;

    const total = booksData.length;
    totalEl.innerHTML = `${total}<small>本</small>`;

    // 計算各分類本數
    const counts = {};
    booksData.forEach((b) => {
      counts[b.category] = (counts[b.category] || 0) + 1;
    });

    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    let currentPercent = 0;
    const gradientSegments = [];
    const legendItems = [];

    entries.forEach(([cat, count]) => {
      const pct = total > 0 ? (count / total) * 100 : 0;
      const start = currentPercent.toFixed(2);
      currentPercent += pct;
      const end = currentPercent.toFixed(2);
      const color = CATEGORY_CHART_COLORS[cat] || "#D6CCC2";

      gradientSegments.push(`${color} ${start}% ${end}%`);
      legendItems.push(`
        <li>
          <span class="legend-left">
            <span class="legend-dot" style="background-color: ${color};"></span>
            <span>${escapeHTML(cat)}</span>
          </span>
          <span class="legend-count">${count} 本 (${Math.round(pct)}%)</span>
        </li>
      `);
    });

    pieEl.style.background = gradientSegments.length
      ? `conic-gradient(${gradientSegments.join(", ")})`
      : "#EDE8DE";
    legendEl.innerHTML = legendItems.join("");

    // 同步更新首頁分類卡片的收錄本數提示
    document.querySelectorAll("[data-category-count]").forEach((el) => {
      const catName = el.getAttribute("data-category-count");
      const n = counts[catName] || 0;
      const baseDesc = el.getAttribute("data-base-desc") || "";
      el.textContent = n > 0 ? `${baseDesc} · 已收錄 ${n} 本` : `${baseDesc} · 籌備中`;
    });
  }

  function applyFilters({ latestOnly = false } = {}) {
    const { rating, ratingMode } = state;
    const exact = ratingMode === "exact";
    const atMost = ratingMode === "maximum";
    const starLabel = `${rating.toFixed(1)}★`;
    let ratingLabel = "全部星等";
    if (rating > 0) {
      if (exact) {
        ratingLabel = usesStarRanges && rating < 5
          ? `僅限 ${rating.toFixed(1)}～${(rating + 0.9).toFixed(1)}★`
          : `僅限 ${starLabel}`;
      } else {
        ratingLabel = `${starLabel} ${atMost ? "含以下" : "含以上"}`;
      }
    }
    if (ratingThresholdText && ratingThresholdText.textContent !== ratingLabel) {
      ratingThresholdText.textContent = ratingLabel;
    }

    const sorted = [...booksData].sort((a, b) => new Date(b.date) - new Date(a.date));
    const q = state.query.toLowerCase();

    const filtered = sorted.filter((book) => {
      const matchTag =
        !state.tag ||
        state.tag === "最新心得" ||
        book.tags.includes(state.tag) ||
        book.category === state.tag ||
        book.subcategory === state.tag;
      const matchQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.category.toLowerCase().includes(q) ||
        (book.subcategory && book.subcategory.toLowerCase().includes(q)) ||
        book.tags.some((t) => t.toLowerCase().includes(q));
      const matchRating = rating === 0 || (exact
        ? (usesStarRanges ? Math.floor(book.rating) === rating : book.rating === rating)
        : (atMost ? book.rating <= rating : book.rating >= rating));
      return matchTag && matchQuery && matchRating;
    });

    const hasAnyFilter = Boolean(state.tag || state.query || rating > 0);
    const displayList = latestOnly && !hasAnyFilter ? filtered.slice(0, 3) : filtered;
    if (displayList.length === 0) {
      bookGridEl.innerHTML = `
        <div class="empty-state-box">
          <p style="font-size: 2rem; margin-bottom: 0.4rem;">🔍</p>
          <p style="font-weight: 700; margin-bottom: 0.3rem;">找不到符合條件的書籍心得</p>
          <p style="font-size: 0.9rem; margin-bottom: 0.9rem;">試試看調整星等、切換篩選模式，或清除篩選條件。</p>
          <button type="button" class="btn-handdrawn" onclick="document.getElementById('clear-filter-btn').click()">顯示全部書籍</button>
        </div>
      `;
    } else {
      bookGridEl.innerHTML = displayList.map((book) => createBookCardHTML(book, "")).join("");
    }

    // 更新篩選提示列
    if (hasAnyFilter && activeFilterBar && activeFilterText) {
      const parts = [];
      if (state.tag) parts.push(`🏷️ 目前篩選標籤：#${escapeHTML(state.tag)}`);
      if (state.query) parts.push(`🔍 關鍵字：「${escapeHTML(state.query)}」`);
      if (rating > 0) parts.push(`⭐ ${ratingLabel}`);

      activeFilterText.innerHTML = `${parts.join(" ｜ ")}（共 ${filtered.length} 本）`;
      activeFilterBar.classList.add("is-visible");
    } else if (activeFilterBar) {
      activeFilterBar.classList.remove("is-visible");
    }
  }

  // 事件綁定：搜尋框
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.query = e.target.value.trim();
      applyFilters();
    });
  }

  // 事件綁定：0～5 水平星等拉軸
  if (ratingSlider) {
    ratingSlider.addEventListener("input", (e) => {
      state.rating = Number(e.target.value);
      applyFilters();
    });
  }
  if (ratingMode) {
    ratingMode.addEventListener("change", (e) => {
      state.ratingMode = e.target.value;
      applyFilters();
    });
  }

  // 事件綁定：點擊卡片上的標籤貼紙 (使用事件委派攔截首頁內的標籤點擊，流暢無跳轉篩選)
  bookGridEl.addEventListener("click", (e) => {
    const tagLink = e.target.closest(".sticker-tag[data-tag]");
    if (!tagLink) return;
    e.preventDefault();
    const clickedTag = tagLink.getAttribute("data-tag");
    state.tag = clickedTag;
    updateURLParam(clickedTag);
    applyFilters();

    const latestSec = document.getElementById("latest");
    if (latestSec) {
      latestSec.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  // 事件綁定：清除篩選按鈕
  if (clearFilterBtn) {
    clearFilterBtn.addEventListener("click", () => {
      state.tag = "";
      state.query = "";
      state.rating = 0;
      state.ratingMode = "minimum";
      if (searchInput) searchInput.value = "";
      if (ratingSlider) ratingSlider.value = "0";
      if (minimumRatingMode) minimumRatingMode.checked = true;
      updateURLParam("");
      applyFilters();
    });
  }

  renderStatsDashboard();
  applyFilters({ latestOnly: true });

  // 若透過外部 ?tag=... 進入首頁，自動平滑捲動至結果區塊
  if (state.tag) {
    const latestSec = document.getElementById("latest");
    if (latestSec) {
      setTimeout(() => {
        latestSec.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    }
  }
}

/* ==========================================================================
   5. 待讀書單專區與「🔖 下一本讀什麼」風格抽書機
   ========================================================================== */
function initWishlistAndPicker() {
  const wishlistGridEl = document.getElementById("wishlist-grid");
  if (!wishlistGridEl) return;

  const categoryFilters = document.getElementById("wishlist-category-filters");
  const subcategoryFilters = document.getElementById("wishlist-subcategory-filters");
  const countEl = document.getElementById("wishlist-count");
  const styleSelect = document.getElementById("wishlist-style-select");
  const pickBtn = document.getElementById("pick-next-book-btn");
  const modalOverlay = document.getElementById("pick-modal");
  const modalBody = document.getElementById("pick-modal-body");
  const modalLibraryAction = document.getElementById("pick-modal-library-action");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalRerollBtn = document.getElementById("modal-reroll-btn");

  const categories = [...new Set(wishlistData.map((item) => item.category))];
  let category = "";
  let subcategory = "";

  function createLibrarySearchLinkHTML(book) {
    const href = `${LIBRARY_SEARCH_URL}${encodeURIComponent(book.librarySearchTitle ?? book.title)}`;
    return `<a class="btn-handdrawn library-search-link" href="${escapeHTML(href)}"
      target="_blank" rel="noopener noreferrer"
      aria-label="查圖書館：${escapeHTML(book.title)}（另開新分頁）">🔍 查圖書館</a>`;
  }

  function createWishlistCoverHTML(item) {
    const fallback = item.fallbackCover
      ? ` data-fallback-cover="${escapeHTML(item.fallbackCover)}"`
      : "";
    return `<img src="${escapeHTML(item.cover)}" alt="${escapeHTML(item.title)} 書籍封面" data-wishlist-cover${fallback}>`;
  }

  function handleWishlistCoverError(event) {
    const img = event.target;
    if (!img.matches("img[data-wishlist-cover]")) return;

    if (img.dataset.fallbackCover) {
      const fallback = img.dataset.fallbackCover;
      delete img.dataset.fallbackCover;
      img.src = fallback;
      return;
    }

    const placeholder = document.createElement("span");
    placeholder.className = "wishlist-cover-placeholder";
    placeholder.textContent = "封面暫無法載入";
    img.replaceWith(placeholder);
  }

  wishlistGridEl.addEventListener("error", handleWishlistCoverError, true);
  if (modalBody) modalBody.addEventListener("error", handleWishlistCoverError, true);

  function renderWishlist() {
    const visibleBooks = wishlistData.filter((item) =>
      (!category || item.category === category) &&
      (!subcategory || item.subcategory === subcategory)
    );
    countEl.textContent = `共 ${visibleBooks.length} 本待讀`;
    wishlistGridEl.innerHTML = visibleBooks.map((item) => {
      const tagsHTML = item.tags.map((tag) => createTagLinkHTML(tag, "")).join("");
      return `
        <article class="wishlist-card">
          <div class="washi-tape tape-yellow" style="width: 64px; height: 18px;"></div>
          <div class="wishlist-cover">
            ${createWishlistCoverHTML(item)}
          </div>
          <div class="wishlist-info">
            <h2 class="wishlist-title">${escapeHTML(item.title)}</h2>
            <p class="wishlist-author">作者：${escapeHTML(item.author)}</p>
            <div class="sticker-tags-row" style="display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.15rem 0;">
              ${tagsHTML}
            </div>
            <p class="wishlist-note">${escapeHTML(item.note || "準備好翻開下一段閱讀故事。")}</p>
            ${createLibrarySearchLinkHTML(item)}
          </div>
        </article>
      `;
    }).join("");
  }

  function renderFilterButtons(group, options, allLabel) {
    group.innerHTML = ["", ...options].map((value) => `
      <button type="button" class="subtab-btn${value ? "" : " active"}"
        data-wishlist-filter="${escapeHTML(value)}" aria-pressed="${!value}">
        ${escapeHTML(value || allLabel)}
      </button>
    `).join("");
  }

  function selectFilterButton(group, selected) {
    const previous = group.querySelector('[aria-pressed="true"]');
    previous.classList.remove("active");
    previous.setAttribute("aria-pressed", "false");
    selected.classList.add("active");
    selected.setAttribute("aria-pressed", "true");
  }

  renderFilterButtons(categoryFilters, categories, "全部書籍");
  categoryFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-wishlist-filter]");
    if (!button || button.dataset.wishlistFilter === category) return;

    category = button.dataset.wishlistFilter;
    subcategory = "";
    selectFilterButton(categoryFilters, button);

    const subcategories = [...new Set(wishlistData
      .filter((item) => item.category === category && item.subcategory)
      .map((item) => item.subcategory))];
    subcategoryFilters.hidden = subcategories.length === 0;
    renderFilterButtons(subcategoryFilters, subcategories, "全部子分類");
    renderWishlist();
  });

  subcategoryFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-wishlist-filter]");
    if (!button || button.dataset.wishlistFilter === subcategory) return;

    subcategory = button.dataset.wishlistFilter;
    selectFilterButton(subcategoryFilters, button);
    renderWishlist();
  });
  renderWishlist();

  // 依待讀書目加入分類與子分類，另挑選適合抽書的通用風格。
  if (styleSelect) {
    const filters = new Set(categories);
    wishlistData.forEach((item) => {
      if (item.subcategory) filters.add(item.subcategory);
    });

    const pickerStyles = ["社會派推理", "反烏托邦", "投資理財", "時間管理"];
    pickerStyles.forEach((tag) => {
      if (wishlistData.some((item) => item.tags.includes(tag))) filters.add(tag);
    });

    const optionsHTML = ['<option value="ALL">不限風格（全部待讀）</option>'];
    filters.forEach((filter) => {
      optionsHTML.push(`<option value="${escapeHTML(filter)}">${escapeHTML(filter)}</option>`);
    });
    styleSelect.innerHTML = optionsHTML.join("");
  }

  let lastPickedId = null;

  function drawAndShowBook() {
    if (!modalOverlay || !modalBody) return;
    const selectedStyle = styleSelect ? styleSelect.value : "ALL";

    const pool =
      selectedStyle === "ALL"
        ? wishlistData
        : wishlistData.filter(
            (item) =>
              item.subcategory === selectedStyle ||
              item.category === selectedStyle ||
              item.tags.includes(selectedStyle)
          );

    if (pool.length === 0) {
      modalLibraryAction.innerHTML = "";
      modalBody.innerHTML = `
        <p style="font-size: 2rem; margin-bottom: 0.5rem;">📭</p>
        <h3 style="margin-bottom: 0.4rem;">找不到符合該風格的待讀書籍</h3>
        <p style="color: var(--text-secondary); font-size: 0.92rem;">請嘗試選擇「不限風格」再抽一次！</p>
      `;
      modalOverlay.classList.add("is-open");
      return;
    }

    // 盡量避免連續抽到同一本
    let candidates = pool.length > 1 ? pool.filter((b) => b.id !== lastPickedId) : pool;
    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    lastPickedId = picked.id;
    modalLibraryAction.innerHTML = createLibrarySearchLinkHTML(picked);

    const tagsHTML = picked.tags.map((tag) => createTagLinkHTML(tag)).join("");

    modalBody.innerHTML = `
      <span class="sticker-tag tag-orange" style="margin-bottom: 0.4rem;">✨ 為你推薦下一本</span>
      <div class="modal-cover-frame">
        ${createWishlistCoverHTML(picked)}
      </div>
      <h3 style="font-size: 1.35rem; font-weight: 800; margin-bottom: 0.2rem;">${escapeHTML(picked.title)}</h3>
      <p style="font-size: 0.92rem; color: var(--text-secondary); margin-bottom: 0.6rem;">作者：${escapeHTML(picked.author)}</p>
      <div style="display: flex; gap: 0.35rem; justify-content: center; flex-wrap: wrap; margin-bottom: 0.85rem;">
        ${tagsHTML}
      </div>
      <p class="wishlist-note" style="text-align: left; margin-bottom: 0.5rem;">
        <strong>想讀備註：</strong>${escapeHTML(picked.note || "準備好隨時展開閱讀旅程！")}
      </p>
    `;

    modalOverlay.classList.add("is-open");
  }

  if (pickBtn) {
    pickBtn.addEventListener("click", drawAndShowBook);
  }
  if (modalRerollBtn) {
    modalRerollBtn.addEventListener("click", drawAndShowBook);
  }
  if (modalCloseBtn && modalOverlay) {
    modalCloseBtn.addEventListener("click", () => modalOverlay.classList.remove("is-open"));
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove("is-open");
      }
    });
  }
}

/* ==========================================================================
   6. 文學小說館：4 大子分類頁籤篩選 (懸疑推理、情感治癒、奇幻科幻、恐怖靈異)
   ========================================================================== */
function initLitFictionPage() {
  const litGridEl = document.getElementById("lit-book-grid");
  const tabsWrap = document.getElementById("lit-subcategory-tabs");
  const countEl = document.getElementById("lit-book-count");
  if (!litGridEl || !tabsWrap) return;

  const litBooks = booksData
    .filter((b) => b.category === "文學小說")
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  let activeSubcat = "ALL";

  function renderLitBooks() {
    const list =
      activeSubcat === "ALL"
        ? litBooks
        : litBooks.filter((b) => b.subcategory === activeSubcat);

    if (countEl) {
      countEl.textContent =
        activeSubcat === "ALL"
          ? `共收錄 ${list.length} 本筆記`
          : `「${activeSubcat}」共收錄 ${list.length} 本筆記`;
    }

    if (list.length === 0) {
      litGridEl.innerHTML = `
        <div class="empty-state-box">
          <p style="font-size: 2rem; margin-bottom: 0.4rem;">📖</p>
          <p style="font-weight: 700; margin-bottom: 0.3rem;">「${escapeHTML(activeSubcat)}」子分類尚無完讀筆記</p>
          <p style="font-size: 0.9rem;">Julie 正準備將更多精彩故事加入這個分類書櫃中！</p>
        </div>
      `;
      return;
    }

    litGridEl.innerHTML = list.map((book) => createBookCardHTML(book, "../../")).join("");
  }

  tabsWrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".subtab-btn[data-subcat]");
    if (!btn) return;
    tabsWrap.querySelectorAll(".subtab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeSubcat = btn.getAttribute("data-subcat");
    renderLitBooks();
  });

  renderLitBooks();
}

function initHumanitiesPage() {
  const grid = document.getElementById("hum-book-grid");
  if (!grid) return;

  const books = booksData
    .filter((book) => book.category === "人文社科")
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  document.getElementById("hum-book-count").textContent = `共收錄 ${books.length} 本筆記`;
  grid.innerHTML = books.map((book) => createBookCardHTML(book, "../../")).join("");
}

/* ==========================================================================
   7. 全站啟動入口
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initHomePage();
  initLitFictionPage();
  initHumanitiesPage();
  initWishlistAndPicker();
});
