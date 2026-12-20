// 每日收集資料：每天在 days 最前面新增一天，updated 改為當天日期。
// 欄位：cat（好吃/好玩/活動）、title、area、source（Facebook/Threads）、why、when、price、
// transport、fit、note、url（原貼文）、tabelog（{score, count, url}，餐廳才填）。
// 內容公開存放，只寫公開資訊，不寫家人私人資料。
window.PICKS = {
  updated: "2026-12-20",
  days: [
    {
      date: "2026-12-20",
      items: [
        {
          cat: "活動",
          title: "「好きにすなおに生きている展 WITH MY MELODY」免費體驗展",
          area: "銀座・Ginza Sony Park 3F",
          source: "Threads",
          why: "美樂蒂主題免費體驗展，有拍照點與選 30 種「生き方カード」做自己的生活日誌體驗，學生與大人都能玩；只展到 1/24，剛好涵蓋行程前半。",
          when: "2027/1/14–1/24，11:00–20:00（最後入場 19:30），官方查證、與行程重疊",
          price: "免費；原創周邊先行販售（官方查證）",
          transport: "上野出發約 15–20 分鐘到銀座站，Ginza Sony Park 步行即達",
          fit: "1/22 有樂町一帶順路（展期最後幾天）；也可與 small MUJI 展同一趟銀座",
          note: "免預約、開場前不可排隊等候；混雜時可能發整理券或提早截止入場，建議平日去。",
          url: "https://www.threads.com/@letsgojp_official/post/Dg8_YUyk0SP"
        },
        {
          cat: "活動",
          title: "small MUJI 展「日用品のたのしみ方」（田中達也微型展）",
          area: "銀座・MUJI GINZA 6F ATELIER MUJI GINZA",
          source: "Threads（日文貼文）",
          why: "用 1,600 件以上 MUJI 日用品拼出微型東京的新作首展，免費、室內、慢慢看不累，適合全家與雨天備案。",
          when: "2027/1/18–5/9，11:00–21:00（官方查證、與行程重疊）",
          price: "免費；同樓餐廳有限定套餐 ¥2,800（11:30–15:00，數量限定）",
          transport: "上野出發約 15–20 分鐘到銀座站 B4 出口，步行約 3 分鐘",
          fit: "1/22 有樂町一帶順路，與美樂蒂展同一趟銀座；或任一雨天備案",
          note: "混雜時可能發號碼牌，官方說 2027 年 1 月上旬公布細節，出發前再查；休館跟隨 MUJI GINZA。",
          url: "https://www.threads.com/@tanaka_tatsuya/post/DgzrnngoC8t"
        },
        {
          cat: "好吃",
          title: "茶寮 甘紋の香（宇治抹茶和風可麗餅）",
          area: "淺草・西參道商店街（淺草 2-7-13）",
          source: "Threads",
          why: "宇治抹茶可麗餅做成枯山水、家紋圖案，好看又好吃，抹茶控會中；有內用座位可坐著分食。",
          when: "10:00–17:00、無定休（查證來源，出發前再核對）",
          price: "抹茶可麗餅約 ¥1,300、焙茶款約 ¥1,400（查證價）",
          transport: "上野搭銀座線到淺草約 10 分鐘，淺草寺西側步行即達",
          fit: "1/20 淺草日下午順路加站（與已排抹茶擇一或分食）",
          note: "Tabelog 店家頁未查到；現點現做、尖峰要等，17:00 就關門不要太晚去。",
          url: "https://www.threads.com/@fattsai/post/Dg2dI_yGL9l"
        },
        {
          cat: "好吃",
          title: "ESPRESSO D WORKS 池袋（麵包吃到飽午餐）",
          area: "池袋・東池袋 1-30-3 Q Plaza 2F",
          source: "Facebook",
          why: "招牌 One Hundred 吐司現烤麵包吃到飽，配松露歐姆蛋或義大利麵；98 席、家庭友善，非牛選擇多，適合 5 人與長輩坐下來吃。",
          when: "11:00–23:00（週日到 22:00，查證來源）",
          price: "平日特餐約 ¥2,400（含湯、前菜、松露歐姆蛋、麵包吃到飽，貼文價）；一般午餐約 ¥2,000 上下",
          transport: "上野出發約 20 分鐘到池袋站東口，步行約 5 分鐘",
          fit: "1/23 池袋日午餐候選",
          note: "1/23 是週六，平日特餐不適用；假日尖峰可能等 60–90 分鐘，午餐時段多半不能訂位，建議抽整理券後先逛；不收現金說法，出發前核對。",
          url: "https://www.facebook.com/reel/1529137042276467/",
          tabelog: { score: "3.35", count: "1,386 則評分（2026-12-20 查）", url: "http://tabelog.com/en/tokyo/A1305/A130501/13235737/party/" }
        },
        {
          cat: "好吃",
          title: "Pelican Cafe ペリカンカフェ（炭烤厚切吐司）",
          area: "淺草・壽 3-9-11（田原町站旁）",
          source: "Facebook",
          why: "1942 年淺草吐司名店直營咖啡廳，3 公分厚炭烤吐司與水果三明治是招牌，Tabelog 咖啡百名店；非牛、長輩也好入口。",
          when: "9:00–17:00；官方寫週三、週日休，Tabelog 寫週日休，來源不一致、出發前核對",
          price: "炭烤吐司套餐約 ¥750、水果三明治約 ¥1,000（查證價，出發前再核對）",
          transport: "上野出發約 10 分鐘到田原町站，步行約 5 分鐘",
          fit: "注意 1/20 週三可能定休、1/24 週日定休；適合 1/22 或 1/23 上午（平日吐司菜單 11:00 起、週六全天）",
          note: "只有 18 席、不可訂位，尖峰要抽號碼牌等；5 人同桌較吃力，適合分組或開店去。",
          url: "https://www.facebook.com/reel/35823799390598954/",
          tabelog: { score: "3.70", count: "1,392 則評分（2026-12-20 查）", url: "https://tabelog.com/tw/tokyo/A1311/A131103/13212182/" }
        }
      ]
    },
    {
      date: "2026-12-19",
      items: [
        {
          cat: "活動",
          title: "奧賽美術館展「いまを生きる歓び」（東京都美術館）",
          area: "上野公園",
          source: "Facebook（日文貼文）",
          why: "梵谷《星空》（羅納河上的星空）與米勒《拾穗》難得來日，約 110 件作品；就在上野，18 歲以下免費、65 歲以上有優待，適合全家慢慢看。",
          when: "2026/11/14–2027/3/28，9:30–17:30（週五到 20:00），週一休（查證，與行程重疊）",
          price: "一般 ¥2,400、65 歲以上 ¥1,600、18 歲以下／高中生以下免費（查證價）",
          transport: "住宿一帶步行或一站到上野，進上野公園步行約 10 分鐘",
          fit: "1/24 上野日順路，或任一上午備案；1/25 週一休館不要排",
          note: "目前免預約，1/30 後週末才需預約，行程期間不用；熱門展可能排隊，避開週末上午。",
          url: "https://www.facebook.com/tokyoartmuseum/posts/pfbid0BN6SryrgtsvRTjiaLM3CPyYbHS1iEitvTmPvLwVCWTnjDyETkA8gLWYFD6b1YK7ml"
        },
        {
          cat: "好吃",
          title: "らーめん 鴨to葱 上野御徒町本店",
          area: "上野・御徒町",
          source: "Facebook",
          why: "只用鴨、蔥、水熬湯的清爽鴨肉拉麵，低溫鴨肉嫩，非牛全家可吃；24 小時營業（貼文說法），住宿附近宵夜首選。",
          when: "貼文稱 24 小時營業；部分來源寫 10:00–22:30，出發前再核對",
          price: "人均約 ¥1,000–1,999（查證價）",
          transport: "住宿一帶步行約 5–8 分鐘；JR 御徒町站步行約 2 分鐘",
          fit: "任一晚宵夜或輕晚餐；1/24 阿美橫町後順路",
          note: "吧台約 11 席、不可訂位，尖峰排 40 分鐘以上；5 人同桌吃力，適合分組或非尖峰去；只收現金說法，出發前核對。",
          url: "https://www.facebook.com/reel/1843815040298359/",
          tabelog: { score: "約 3.74（第三方彙整，未直接查證）", count: "評論數未查證", url: "https://www.lavietaste.com/en/restaurant/808" }
        },
        {
          cat: "好吃",
          title: "一寸亭（谷中銀座町中華）",
          area: "谷中銀座",
          source: "Facebook（日文貼文）",
          why: "1973 年創業的町中華，被稱為東京五大炒飯之一；招牌炒飯、豆芽湯麵、餃子便宜大份，非牛選擇沒問題。",
          when: "週一至週五 11:00–15:00，週六日定休（Tabelog 查證）",
          price: "炒飯約 ¥850、豆芽湯麵約 ¥900、餃子約 ¥600（Tabelog 評論價）",
          transport: "上野出發約 15 分鐘到日暮里站，步行 8 分鐘進谷中銀座",
          fit: "平日午餐備案，如 1/22 或 1/29；1/24 週日定休不要排",
          note: "19 席、不可訂位、只收現金；午餐尖峰要排隊，開店或 14:00 後較順。",
          url: "https://www.facebook.com/reel/1680313636521811/",
          tabelog: { score: "3.49", count: "800 則評分（2026-12-19 查）", url: "https://tabelog.com/tokyo/A1311/A131106/13008492/" }
        },
        {
          cat: "好玩",
          title: "志村商店（阿美橫町巧克力叩き売り）",
          area: "上野・阿美橫町",
          source: "Facebook",
          why: "老闆邊喊邊往袋裡塞巧克力與零食的傳統叫賣表演，¥1,000 一大袋，買伴手禮兼看秀，學生會喜歡。",
          when: "約 9:30–18:30（來源略有出入，出發前再核對）",
          price: "¥1,000／袋（內容隨機，查證說法定價約 2 倍）",
          transport: "住宿一帶步行約 7 分鐘；JR 上野站步行約 2 分鐘",
          fit: "1/24 阿美橫町下午順路",
          note: "內容不能挑、賞味期限多為 1–3 個月，買回分食較適合；備好 ¥1,000 現金，早點去貨較齊。",
          url: "https://www.facebook.com/reel/1135730325918043/"
        },
        {
          cat: "活動",
          title: "東京巨蛋城冬季點燈 TOKYO SNOW DOME CITY",
          area: "水道橋・後樂園",
          source: "Threads",
          why: "百萬顆燈泡的雪白燈海加三麗鷗大耳狗聯名，免費、園區平坦好走，夜景記憶點強。",
          when: "2026/11/19–2027/2/28，每日 17:00–24:00（官方查證，與行程重疊）",
          price: "免費",
          transport: "上野出發約 15–20 分鐘到水道橋／後樂園站",
          fit: "任一晚飯後散步；可接 1/23 池袋回程順路",
          note: "同篇貼文提的向島百花園梅祭是 2027/2/6–28，這趟看不到，不要排；戶外夜間注意保暖。",
          url: "https://www.threads.com/@steven.wang1224/post/DhHy-u5CUTI"
        }
      ]
    },
    {
      date: "2026-12-18",
      items: [
        {
          cat: "好吃",
          title: "上野 れんこん（蓮藕專門居酒屋）",
          area: "上野",
          source: "Facebook",
          why: "茨城直送蓮藕做 20 種以上料理（可樂餅、蝦蓮藕夾揚等），古民家風、111 席可訂位、非牛選擇多，離住宿近，適合 5 人與長輩坐下來慢慢吃。",
          when: "平日 17:00–23:00、週六 16:00–23:30、週日 16:00–23:00（Tabelog 查證）",
          price: "人均約 ¥4,000–4,999；蓮藕可樂餅約 ¥800（查證價，出發前再核對）",
          transport: "住宿一帶步行約 10 分鐘；京成上野站步行 2 分鐘",
          fit: "1/24 上野日晚上，或任一晚回住宿附近的晚餐備案",
          note: "熱門店建議先訂位；有桌費 ¥430／人；菜單也有肉類，點餐時避開牛肉即可。",
          url: "https://www.facebook.com/reel/1161034803555739/",
          tabelog: { score: "總分未查證", count: "1,206 則評論", url: "https://s.tabelog.com/en/tokyo/A1311/A131101/13016705/dtlrvwlst/" }
        },
        {
          cat: "好吃",
          title: "龍昇亭 西むら（1854 年創業和菓子）",
          area: "淺草・雷門",
          source: "Facebook",
          why: "雷門對面的百年和菓子老店，招牌栗蒸羊羹與銅鑼燒，適合當伴手禮也適合現場分食，全家都能吃。",
          when: "約 9:30–18:30（來源略有出入，出發前再核對）",
          price: "栗蒸羊羹包裝約 ¥1,400；銅鑼燒 6 入約 ¥2,020、9 入約 ¥2,830（貼文照片價）",
          transport: "上野搭銀座線到淺草約 10 分鐘，雷門旁步行 1 分鐘",
          fit: "1/20 淺草日順路",
          note: "Tabelog 店家頁未查到；部分來源寫只收現金，備好現金。",
          url: "https://www.facebook.com/ericlovetokyou/posts/pfbid02ftkHaVaX1uzkhokniyJm8YhpKMsiYLTMzCLDq7JLTDo5dVjtFW1dcubrdnTW4FXEl"
        },
        {
          cat: "好吃",
          title: "やきとり 上野文楽（高架下燒鳥老店）",
          area: "上野・阿美橫町",
          source: "Threads",
          why: "1958 年創業的炭火燒鳥，雞肉串與內臟串便宜有氣氛，離住宿近，適合當宵夜或輕晚餐；雞肉為主，非牛選擇沒問題。",
          when: "平日 12:00–23:00、週末 12:00–22:00（Tabelog 查證）",
          price: "人均約 ¥2,000–3,000；招牌牛內臟煮 ¥490（不吃牛者跳過）",
          transport: "住宿一帶步行約 7 分鐘；JR 上野站步行 2 分鐘",
          fit: "1/24 阿美橫町下午後，或任一晚宵夜",
          note: "不可訂位、只收現金；座位有路邊凳與煙味，長輩久坐與 5 人同桌較吃力，適合分組或短暫體驗。",
          url: "https://www.threads.com/@simonkok2468/post/Dg2QX5ejLtb",
          tabelog: { score: "約 3.49（第三方彙整，未直接查證）", count: "評論數未查證", url: "https://tabelog.com/en/tokyo/A1311/A131101/13026650/dtlrvwlst/B433843222/" }
        },
        {
          cat: "好吃",
          title: "nib Cacao Lab（可可甜點實驗室）",
          area: "日本橋兜町",
          source: "Facebook",
          why: "8 席吧台的可可體驗：現場烘豆研磨、8 道可可甜點配可可茶，約 2 小時，記憶點強，適合喜歡甜點的家人分組去。",
          when: "12:00–20:00、週三休（查證來源略有出入，出發前再核對）；熱門時段建議預約",
          price: "套餐約 ¥6,800／¥12,000，單點約 ¥4,500（查證價，出發前再核對）",
          transport: "上野出發約 20–25 分鐘到茅場町站，步行 5 分鐘",
          fit: "1/22 原神 SHOP 日前後（有樂町、日本橋一帶順路），或 1/24 下午分組",
          note: "只有 8 席，5 人同場要早訂；價格不低，適合當特別體驗而非正餐。",
          url: "https://www.facebook.com/reel/1720868326423251/",
          tabelog: { score: "3.52", count: "125 人（約兩個月前資料）", url: "https://tabelog.com/sitemap/tokyo/A1302-A130202/ni/" }
        },
        {
          cat: "好玩",
          title: "Asakusa Sumo Club（相撲秀＋力士鍋）",
          area: "淺草",
          source: "Facebook",
          why: "邊吃雞肉力士鍋邊看退役力士示範與對戰，還有藝妓舞與觀眾挑戰，英文進行，第一次來東京很有記憶點；雞肉鍋非牛可吃。",
          when: "每日 12:00／15:00／18:00／20:30，每場約 2 小時，需預約",
          price: "一般席 ¥16,000／人（5 人約 ¥80,000），VIP ¥20,000／人（查證價）",
          transport: "上野到淺草約 10–15 分鐘，店在淺草 2-10-12",
          fit: "1/20 淺草日 18:00 場（會取代當晚晚餐安排）",
          note: "價格是最大門檻；這是表演秀不是正式比賽；觀眾挑戰可自由參加，長輩看秀即可。",
          url: "https://www.facebook.com/funtime.com.tw/posts/pfbid0SPhZbEktNYfzkSAzTnnd6KRzLvwBZENY8DXPjFMo8ZmeU68Et3MypbTnkkxACh8Gl"
        },
        {
          cat: "活動",
          title: "東京下町回遊竹燈（竹燈籠點燈）",
          area: "淺草・晴空塔・牛嶋神社",
          source: "Threads",
          why: "冬季限定竹燈籠沿北十間川、牛嶋神社、隅田川步道與晴空塔周邊點燈，免費、步行量可自己控制，夜景和白天淺草完全不同。",
          when: "2026/11/7–2027/1/31，每日 17:00–22:00（與行程重疊）",
          price: "免費（貼文未提門票）",
          transport: "上野到淺草／押上約 10–20 分鐘",
          fit: "1/20 淺草日傍晚順路，或任一晚散步",
          note: "戶外夜間較冷，長輩注意保暖；只挑牛嶋神社＋河岸一段走就好，不必全程走完。",
          url: "https://www.threads.com/@linshibi/post/DhElc8RCHO9"
        },
        {
          cat: "活動",
          title: "丸之內仲通香檳金點燈",
          area: "東京車站・丸之內",
          source: "Facebook",
          why: "東京車站旁 1.2 公里香檳金燈海，免費、平坦好走，順路吃晚餐或看東京車站夜景，長輩負擔小。",
          when: "2026/11/12–2027/2/14，16:00–23:00（與行程重疊）",
          price: "免費",
          transport: "JR 上野到東京站約 5 分鐘，丸之內出口步行即達",
          fit: "任一晚回住宿前順路；也可接 1/22 有樂町一帶",
          note: "同篇指南中多數聖誕點燈 12/25 就結束，這個到 2/14 才看得到；週末人多。",
          url: "https://www.facebook.com/permalink.php?story_fbid=pfbid02yMEhc5CnopgWzoQMrpsf9PsUkvKyPffc2BzvJa3Z8ZqZYyFyk2FnN7KY2pfYrFABl&id=61583539357111"
        }
      ]
    }
  ]
};
