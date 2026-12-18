// 每日收集資料：每天在 days 最前面新增一天，updated 改為當天日期。
// 欄位：cat（好吃/好玩/活動）、title、area、source（Facebook/Threads）、why、when、price、
// transport、fit、note、url（原貼文）、tabelog（{score, count, url}，餐廳才填）。
// 內容公開存放，只寫公開資訊，不寫家人私人資料。
window.PICKS = {
  updated: "2026-12-18",
  days: [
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
