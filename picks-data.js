// 每日收集資料：每天在 days 最前面新增一天，updated 改為當天日期。
// 欄位：cat（好吃/好玩/活動）、title、area、source（Facebook/Threads）、why、when、price、
// transport、fit、note、url（原貼文）、imgs（1~2 張真實照片，img/picks/ 下 SVG）、tabelog（{score, count, url}，餐廳才填）。
// 內容公開存放，只寫公開資訊，不寫家人私人資料。
window.PICKS = {
  updated: "2027-01-02",
  days: [
    {
      "date": "2027-01-02",
      "items": [
        {
                "cat": "活動",
                "title": "ブルーロック × THEキャラCAFE 池袋（1/13–1/26，グランドスケープ池袋2F）",
                "area": "池袋 グランドスケープ池袋2F",
                "source": "Facebook",
                "why": "藍色監獄期間限定聯名咖啡廳，茶杯造型新周邊：收藏卡¥440／套¥4,400、徽章¥550、壓克力吊飾¥880、立牌¥1,100、大立牌¥2,200。日期涵蓋池袋日，學生正喜歡藍色監獄，坐著喝下午茶不耗步行量。",
                "when": "2027/1/13–1/26；每日5場90分鐘（11:00／12:50／14:40／16:30／18:20），另有外帶窗口",
                "price": "周邊¥440起（見上）；餐飲價格未查證",
                "transport": "住宿上野御徒町搭山手線至池袋約25分鐘",
                "fit": "1/20池袋日順路（建議選14:40或16:30場，避開午餐與無敵家晚餐）",
                "note": "官方入場／預約方式目前標示Coming Soon（2027-01-02查），出發前須再確認是否抽選預約、是否需要日本電話；全店無現金、只收電子支付；周邊僅限內用／外帶客人購買。",
                "url": "https://www.facebook.com/groups/267827515572324/permalink/1237818548573211/",
                "imgs": [
                        "img/picks/20270102-bluelock-1.svg"
                ]
        },
        {
                "cat": "好吃",
                "title": "淺草仲見世三樣小吃約¥1,070（吉備糰子＋炸肉餅＋炸饅頭）",
                "area": "淺草仲見世通（雷門至寶藏門）",
                "source": "Facebook",
                "why": "從雷門走到寶藏門順路吃完三樣：あづま吉備糰子5串裹黃豆粉、浅草メンチ炸肉餅、浅草九重炸饅頭，邊逛邊分食、長輩步行距離短。",
                "when": "多數店9:00–19:00前後，售完為止",
                "price": "吉備糰子5串¥450、炸肉餅¥400、炸饅頭¥220，合計¥1,070（貼文價，店頭再確認）",
                "transport": "住宿搭銀座線至浅草約10分鐘",
                "fit": "淺草日（日期待定）參拜順路；也可當1/20採買日下午加站",
                "note": "炸肉餅含黑毛和牛＋高座豬，不吃牛的兩位跳過這一樣、改吃糰子與炸饅頭；糰子小串偏貴、兩人分一份剛好；炸饅頭趁熱吃、放涼偏油；在店前吃完再走、不要邊走邊吃。Tabelog未逐家查證。",
                "url": "https://www.facebook.com/reel/1840238463924338/",
                "imgs": [
                        "img/picks/20270102-asakusa-snacks-1.svg"
                ]
        },
        {
                "cat": "好吃",
                "title": "昔ながらの喫茶店 友路有 浅草店（昭和風喫茶，早餐6:30開）",
                "area": "淺草1-29-3 2F（新仲見世通）",
                "source": "Facebook",
                "why": "昭和復古喫茶店，早上6:30就開，早餐有日式魚定食與西式吐司、法式吐司、手作布丁；非牛選擇多，適合淺草日早餐或下午休息，坐著不耗步行量。",
                "when": "6:30–20:00，早餐至11:30",
                "price": "早餐套餐約¥880起（店門口看板）；布丁約¥580（評論紀錄）",
                "transport": "住宿搭銀座線至浅草約10分鐘再步行約5分",
                "fit": "淺草日（日期待定）早餐或下午茶",
                "note": "Tabelog店家頁未查證（不列分數）；店在2樓、空間不大，假日早上可能排隊，5人建議平日或早到；QR點餐、自助結帳。",
                "url": "https://www.facebook.com/wen3016/posts/pfbid036cgo7dszLizrQJRjeBRJexFvu3C79p79kw3m2JX7PmrNWBBANVwz9mT6gLNyennLl",
                "imgs": [
                        "img/picks/20270102-tomorrow-asakusa-1.svg"
                ]
        },
        {
                "cat": "好吃",
                "title": "サーティワン 31 Winter Sweets Collection（冬季限定5口味，至1/31）",
                "area": "Baskin-Robbins各分店（池袋／上野一帶順路）",
                "source": "Threads",
                "why": "冬季限定5種口味含KitKat聯名新作，單球¥460；日期涵蓋整趟行程，逛街累了坐下吃一球，學生與長輩都適合。日文貼文。",
                "when": "2027/1/1–1/31（新年特別套裝只到1/6，這趟買不到）",
                "price": "限定口味單球¥460（含稅）",
                "transport": "任一順路分店，住宿周邊步行可達範圍先找",
                "fit": "1/20池袋日或1/24上野日下午休息點",
                "note": "售完即結束；冬季吃冰注意保暖，長輩可選小杯分食。",
                "url": "https://www.threads.com/@shiga2.jp_f/post/Dhj1GhcmEyB",
                "imgs": [
                        "img/picks/20270102-baskin-winter-1.svg"
                ]
        }
]
    },
    {
              "date": "2027-01-01",
              "items": [
                        {
                                  "cat": "活動",
                                  "title": "大相撲初場所（両国国技館，1/10–1/24）— 全日完售，僅官方定價轉售",
                                  "area": "両国国技館（JR両国站步行約2分）",
                                  "source": "Facebook",
                                  "why": "一年六場所之一的初場所正好涵蓋行程前半，坐著看、不用走路，長輩與學生都難得的日本傳統體驗；但查證後全15日已完售、當日券也不賣，只剩官方「定價リセール」原價轉售，5人連座機會低。",
                                  "when": "2027/1/10–1/24，幕內比賽約15:00後至18:00（開場8:45起，1/22–23為10:30、千秋樂1/24為10:00）",
                                  "price": "椅子席C平日¥5,000／B¥6,000／A¥10,000／S¥11,000，週末與最後兩日較高；最便宜イスD大人¥3,000",
                                  "transport": "住宿上野御徒町搭大江戶線至両国約15分鐘",
                                  "fit": "若官方轉售刷到票：1/20採買日下午或1/24上野日（千秋樂最熱門也最難）；1/25後已結束",
                                  "note": "不要去現場排當日券（不販售）；只用官方定價轉售、勿買黃牛。5人同行建議先決定可接受分開坐與預算上限再刷票。",
                                  "url": "https://facebook.com/61598195286797/posts/pfbid0gaHxwCKiM9iEyqooDwPrqdQ2G63h3LFa8QcgCqAN7Q94jVDGFqMWcyC1MkvSrX1yl/",
                                  "imgs": [
                                            "img/picks/20270101-sumo-1.svg"
                                  ]
                        },
                        {
                                  "cat": "活動",
                                  "title": "新春浅草歌舞伎（浅草公会堂，至1/26）",
                                  "area": "浅草公会堂 浅草1-38-6（TX浅草站A1出口步行3分、銀座線浅草站步行5分）",
                                  "source": "Facebook",
                                  "why": "年輕歌舞伎演員的新春公演，淺草順路、坐著看不耗步行量；3等席¥3,500門檻低，學生另有學割。缺點是全日文、每部約3小時10分，學生可能坐不住。",
                                  "when": "2027/1/2–1/26，第1部11:00–14:15／第2部15:00–18:10；休演1/11、1/18，1/22貸切無一般票",
                                  "price": "1等席¥10,000／2等席¥6,500／3等席¥3,500；學割1等¥7,000、2等¥4,500（需學生證）；耳機導覽各部¥800",
                                  "transport": "住宿搭銀座線至浅草約10分鐘再步行5分",
                                  "fit": "淺草日 1/22 貸切無一般票不可排；改 1/24 上野日下午第2部（15:00–18:10，取票須上午先辦）",
                                  "note": "票已開賣，熱門日先上チケットWeb松竹查餘票；當日券10:00起窗口先到先得、每人每部限1張，5人要一起排。訪日外國客窗口當日券另有折扣（細節未查證）。",
                                  "url": "https://facebook.com/61598195286797/posts/pfbid0gaHxwCKiM9iEyqooDwPrqdQ2G63h3LFa8QcgCqAN7Q94jVDGFqMWcyC1MkvSrX1yl/",
                                  "imgs": [
                                            "img/picks/20270101-kabuki-1.svg"
                                  ]
                        },
                        {
                                  "cat": "好吃",
                                  "title": "LUPI COFFEE 北上野（季節水果千層可麗餅，僅6席）",
                                  "area": "北上野1-1-1（JR上野站步行6–8分、稲荷町站步行約7分）",
                                  "source": "Threads",
                                  "why": "橫切面超美的季節水果ミルクレープ，離住宿近、草莓季正對時；但全店僅6席、早上店頭記帳、甜點常即完售，5人全員入座等於包店，不適合全家行程，適合2–3人分組早餐。",
                                  "when": "8:30–15:00（L.O.14:00），不定休；當日品項前一晚官方Instagram公布",
                                  "price": "蛋糕＋咖啡約¥2,000–2,500／人（部落格實訪¥2,430）",
                                  "transport": "住宿步行約12分鐘或銀座線至稲荷町",
                                  "fit": "1/20採買日或1/24上野日，分組2–3人早去記帳；其餘人在飯店休息或先逛",
                                  "note": "Tabelog未查到店家頁（2027-01-01查）；原貼文為重複轉貼的優惠券文、疑似推廣，店本身評價以實訪部落格為準。7:05到店才搶到第一輪的紀錄有之，勿全家一起排。",
                                  "url": "https://www.threads.com/@liubai154/post/DhmN1GbmNAe",
                                  "imgs": [
                                            "img/picks/20270101-lupi-1.svg"
                                  ]
                        },
                        {
                                  "cat": "活動",
                                  "title": "2027日本刷卡權益更新：uniopen降至6%、富邦J不變、Richart Pay+日本LAWSON/BicCamera 3.8%免手續費",
                                  "area": "全行程適用（LAWSON、BicCamera等台新Pay+通路）",
                                  "source": "Facebook",
                                  "why": "12/31公布：中信uniopen海外最高11%降至6%（至2027/6/30），不用再惦記辦這張；留言補充富邦J權益不變延長（加碼至2027/3/31）。更重要的是Richart切「Pay著刷」用台新Pay+在日本LAWSON、BicCamera最高3.8%且日韓交易免1.5%國外手續費，比玩旅刷3.3%還要扣手續費划算。",
                                  "when": "Richart 7大刷權益至2027/12/31；uniopen新權益至2027/6/30",
                                  "price": "—",
                                  "transport": "—",
                                  "fit": "每天可用：LAWSON買必吃焙茶霜淇淋、1/20池袋ヨドバシ以外的BicCamera採買時切Pay著刷＋台新Pay+；其餘消費維持玩旅刷",
                                  "note": "切換方案生效時點與台新Pay+在日本的實際可用店鋪，出發前查台新官網確認；切換來回是否影響玩旅刷回饋認列未查證。留言另提醒永豐JCB宣傳10%實際約8.5%且需季末搶登錄。",
                                  "url": "https://facebook.com/100044456585391/posts/pfbid0gpAP7hXzQjtwSJQJeNCow8bfoR7fisWrxj4RXwGPTDw2YeWxcaBVkcGP4ExHsfDbl/",
                                  "imgs": [
                                            "img/picks/20270101-richart-1.svg"
                                  ]
                        }
              ]
    },
    {
          "date": "2026-12-31",
          "items": [
                {
                      "cat": "活動",
                      "title": "円山応挙 リアルの先へ 空間革命（江戸東京博物館，至1/24）",
                      "area": "両国 江戸東京博物館1F特別展示室（JR両国站西口步行3分）",
                      "source": "Facebook",
                      "why": "博物館整修紀念特展，120件以上作品、大乗寺障壁画再現；高校生以下免費，65歲以上¥1,600，5人合計約¥5,800（一般2×¥2,100＋長輩¥1,600＋學生2免費），室內雨備、長輩可慢慢看。",
                      "when": "2026/11/28–2027/1/24 9:30–17:30（週六至19:30），週一休館",
                      "price": "一般¥2,100／65歲以上¥1,600／高校生以下免費；常設展另計",
                      "transport": "住宿上野御徒町搭大江戶線至両国約15分鐘",
                      "fit": "1/24上野日下午（最終日，週日人多）或1/20採買日順路；1/25後已結束",
                      "note": "最終日1/24恰為週日，建議上午先去或改1/20；不需預約、可現場買票，擁擠時可能等候。",
                      "url": "https://www.facebook.com/tokyoartmuseum/posts/pfbid0AV1DABhtsqL8CoBNwrvUiU5AxtydBBQSRsHA7ohy5zwiVbph7Xegn7LG59j3752fl",
                      "imgs": [
                            "img/picks/20261231-okyo-exhibition-1.svg"
                      ]
                },
                {
                      "cat": "好吃",
                      "title": "肉の大山 上野店（精肉批發直營，名物メンチカツ）",
                      "area": "上野6-13-2（JR上野站廣小路口步行2分、御徒町站北口步行5分）",
                      "source": "Facebook",
                      "why": "1932年創業精肉直營，店頭站飲＋店內73席可訂位；名物炸肉餅、可樂餅、火腿排便宜熱乎，非牛選擇有豬排、炸雞、火腿排（メンチ含牛肉成分未查證，不吃牛者先問店員或避開）。貼文12/31午餐點拼盤與牛排定食、店內幾乎都是日本人。",
                      "when": "週二–六11:00–23:00、週日祝11:00–22:00、週一休",
                      "price": "午餐預算¥1,000–1,999／人（Tabelog），店頭小吃百圓級",
                      "transport": "住宿步行約7分鐘",
                      "fit": "1/20採買日或1/24上野日午餐；任一晚回飯店前小吃",
                      "note": "油煙味較重（貼文）；店頭外帶只收現金、店內可刷卡。Tabelog 3.49（2,511則，2026-12-31查）。",
                      "url": "https://www.facebook.com/happycloud0108/posts/pfbid0FtDjM9CpxVC5MRY24VaX4juAiqyekjneD9bjKb8JX8eXShMKJhWACNb8AHNjDRt1l",
                      "imgs": [
                            "img/picks/20261231-niku-ohyama-1.svg"
                      ],
                      "tabelog": {
                            "score": 3.49,
                            "count": 2511,
                            "url": "https://tabelog.com/tokyo/A1311/A131101/13016728/"
                      }
                },
                {
                      "cat": "好吃",
                      "title": "鰻 駒形 前川 浅草本店（220年鰻魚老店，隅田川景）",
                      "area": "台東区駒形2-1-29（淺草站步行約5分，隅田川畔）",
                      "source": "Facebook",
                      "why": "江戶時代創業約220年，秘傳醬汁代代添補，品牌鰻坂東太郎；全員非牛可吃，窗邊看隅田川與晴空塔，適合長輩慢慢吃的一餐。貼文兩人午餐¥14,100。",
                      "when": "每日11:30–21:00（L.O.20:30）",
                      "price": "うな重¥6,300／坂東太郎うな重¥7,800；16:00後加10%服務費，午餐較划算",
                      "transport": "住宿搭銀座線至淺草約10分鐘再步行",
                      "fit": "淺草日（日期待定）午餐正選或備案；與原淺草壽喜燒二選一",
                      "note": "價格高、5人午餐約¥31,500起，屬紀念餐等級；建議訂位並確認窗邊席。Tabelog約3.5（約375則，2026-12-31查）。",
                      "url": "https://www.facebook.com/happycloud0108/posts/pfbid02EGBryiZQgUFGnY5spAu6GbWPw66dTfrP9gHygUqs6mRhiQvarPjMk5x1aoJGNiVUl",
                      "imgs": [
                            "img/picks/20261231-komagata-maekawa-1.svg"
                      ],
                      "tabelog": {
                            "score": 3.5,
                            "count": 375,
                            "url": "https://tabelog.com/en/tokyo/A1311/A131102/13003666/dtlrvwlst/"
                      }
                },
                {
                      "cat": "活動",
                      "title": "太陽藥妝 SUNDRUG 上野阿美橫町中央口店折扣券（未稅滿額最高7%）",
                      "area": "上野阿美橫町中央口店（住宿步行約8分鐘）",
                      "source": "Threads",
                      "why": "已知LikeJapan券清單外的新券：未稅滿¥10,000折3%、¥30,000折5%、¥50,000折7%，先折扣再退稅（貼文說法）；保健、常備藥、美妝一站買齊。與杉藥局最高8%、松本清MAX7%同級，適合比價後湊滿額。",
                      "when": "有效期限未查證（貼文未註明），出發前再核對",
                      "price": "門檻為未稅金額；是否限外國旅客、適用分店範圍未查證",
                      "transport": "住宿步行約8分鐘",
                      "fit": "1/24上野阿美橫町主力採買可用；1/20熟悉環境日先比價。這天可用：SUNDRUG券與多慶屋MAX7%二選一比總價",
                      "note": "貼文為推廣性質，券面圖在原貼文第3張，結帳前出示手機畫面；條款以店家為準，勿只存截圖先確認可用方式。照片為上野另一分店店面。",
                      "url": "https://www.threads.com/@hindu166877/post/DhfjAIUGH5L",
                      "imgs": [
                            "img/picks/20261231-sundrug-coupon-1.svg"
                      ]
                }
          ]
    },
    {
      "date": "2026-12-30",
      "items": [
        {
          "cat": "活動",
          "title": "第62回 元祖有名駅弁と全国うまいもの大会（京王百貨新宿店）",
          "area": "新宿 京王百貨店 7F 大催場（JR新宿站西口旁）",
          "source": "Facebook",
          "why": "一年一度駅弁大會，全國350款以上駅弁與地方美食一次集結，有名偵探柯南有田燒陶碗螃蟹飯、鳥獸人物戲畫章魚飯等限定款；非牛選擇很多（海鮮、雞、豬、素食便當），5人各挑一款分食很有記憶點。",
          "when": "2027/1/6–1/24 10:00–20:00（1/17與1/24至17:00閉場）；網路事前預約至1/22",
          "price": "駅弁多在¥1,000–3,000級距（貼文海報例）",
          "transport": "住宿上野御徒町搭山手線至新宿約25分鐘",
          "fit": "1/20 採買熟悉環境日順路新宿；或1/24上野日後下午（最終日17:00閉場、週日人多，較不推薦）",
          "note": "人潮多、熱門款售完為止；長輩步行與排隊要顧，建議平日上午去、買完帶回飯店或找休息區吃。便當類不適合當早餐主力，當午餐分食較好。",
          "url": "https://www.facebook.com/harikyoko/posts/pfbid0RMKwnT6MHL9SHaaXUWGSSjtDg9TTd3kupo2wi47vmBTFw5V7s4RqiJ4z2d68iBCtl",
          "imgs": [
            "img/picks/20261230-keio-ekiben-1.svg"
          ]
        },
        {
          "cat": "好吃",
          "title": "串カツ田中 上野6丁目店（大阪串炸＋桌邊自製章魚燒）",
          "area": "上野6-7-3 1F（御徒町站北口步行約3分鐘）",
          "source": "Facebook",
          "why": "Tabelog 3.06（98則，2026-12-30查）https://tabelog.com/tokyo/A1311/A131101/13203020/ 。大阪串炸單點約¥100–260，非牛選擇多（豬、蝦、蓮藕、鵪鶉蛋、紅薑、起司），桌邊自己做章魚燒（9顆¥430／20顆¥680）學生會喜歡；57席、全席禁煙、可訂位、兒童可。",
          "when": "平日17:00起、週六12:00–01:00、週日12:00–00:00",
          "price": "晚餐預算¥2,000–2,999／人，另お通し¥319",
          "transport": "住宿步行約5分鐘",
          "fit": "任一晚回飯店前宵夜／晚餐備案；1/20或1/24上野日最順",
          "note": "居酒屋型態晚間較吵；牛肉串避開即可。貼文為訂位平台推廣性質，價格以店家菜單為準。",
          "url": "https://www.facebook.com/reel/1744636683710585/",
          "imgs": [
            "img/picks/20261230-kushikatsu-tanaka-1.svg",
            "img/picks/20261230-kushikatsu-tanaka-2.svg"
          ],
          "tabelog": {
            "score": 3.06,
            "count": 98,
            "url": "https://tabelog.com/tokyo/A1311/A131101/13203020/"
          }
        },
        {
          "cat": "好吃",
          "title": "伊豆榮 梅川亭（上野公園內約300年鰻魚老店）",
          "area": "上野公園4-34（JR上野站公園口步行約5分鐘，近上野東照宮）",
          "source": "Threads（日文貼文）",
          "why": "Tabelog約3.5（280則，經Apple Maps標示、2026-12-30查；店家頁直連未查證）。江戶時代創業的鰻割烹，公園綠意中的數寄屋造建築，うな重松¥3,960／竹¥5,060／梅¥6,160（本店菜單價，梅川亭以現場為準），無牛肉問題、適合長輩慢慢吃。",
          "when": "11:00–15:00／17:00–21:00，週一休",
          "price": "うな重約¥3,960–6,160，個室另加服務費",
          "transport": "住宿步行約15分鐘或搭車至上野站",
          "fit": "1/24 上野東照宮＋冬牡丹日午餐（週日有開）",
          "note": "有評論提到樓梯較陡長，訂位時先問1樓席位；週日午餐建議先訂位。",
          "url": "https://www.threads.com/@kimii55555/post/DhiBBMPEnGO",
          "imgs": [
            "img/picks/20261230-izuei-umekawatei-1.svg",
            "img/picks/20261230-izuei-umekawatei-2.svg"
          ]
        },
        {
          "cat": "好玩",
          "title": "巣鴨地蔵通商店街（奶奶的原宿，淺草仲見世的平日備案）",
          "area": "巣鴨（都營三田線巣鴨站步行約2分鐘）",
          "source": "Facebook",
          "why": "約780公尺、約200間店的老商店街：鹽大福、漬物、鰻魚、開運紅內褲，平日比淺草仲見世悠閒，適合長輩慢慢逛吃。",
          "when": "商店街各店時間不一；每月4／14／24日為緣日擺露店",
          "price": "逛街免費，小吃邊走邊買",
          "transport": "住宿上野搭山手線至巣鴨約10分鐘",
          "fit": "平日備案（1/20或淺草日人太多時）；不要排1/24——當天是緣日又逢週日，會擠爆",
          "note": "第一次東京仍以淺草優先；巣鴨當雨備／人潮備案收藏即可。",
          "url": "https://www.facebook.com/reel/1866064277945448/",
          "imgs": [
            "img/picks/20261230-sugamo-jizodori-1.svg"
          ]
        }
      ]
    },

    {
          "date": "2026-12-29",
          "items": [
                {
                      "cat": "活動",
                      "title": "MAMIDORI 濃厚抹茶快閃（日本橋三越「あんこ博覧会」內，關東首出店）",
                      "area": "日本橋三越本店 本館7F 催物會場（日本橋站直結）",
                      "source": "Threads（日文貼文）",
                      "why": "京都和束町抹茶100%的線上抹茶甜點品牌關東首度實體快閃，現場可單顆買：抹茶大福¥681、抹茶瑪德蓮¥651、抹茶馬卡龍¥551（瑕疵品¥451）、抹茶巧克力盒¥4,001（每日100盒、每人限1盒）。抹茶控必看，長輩可坐百貨慢慢逛。",
                      "when": "2027/1/27–2/4（あんこ博覧会至2/14）",
                      "price": "大福¥681／瑪德蓮¥651／馬卡龍¥551起（稅込，查證）",
                      "transport": "住宿上野御徒町搭銀座線至日本橋約15分鐘",
                      "fit": "1/28 哈利波特後下午順路（1/27川越日不適合）；或1/29出發前",
                      "note": "解凍品販售、買了儘快吃；巧克力盒限量。百貨免稅門檻與退稅方式現場確認。",
                      "url": "https://www.threads.com/@fashionpressjp/post/Dhe7zoeILN-",
                      "imgs": [
                            "img/picks/20261229-mamidori-1.svg"
                      ]
                },
                {
                      "cat": "好吃",
                      "title": "上野 榮（江戶前壽司 omakase，吧台＋包廂）",
                      "area": "上野4-4-5 c-roadビル12F（上野御徒町站步行約1分鐘）",
                      "source": "Facebook",
                      "why": "Tabelog約3.6（707則評論，評分2026-11查、評論數2026-12-29查）。全套餐制、無牛肉問題，午餐16品¥7,700／17品¥11,000，晚餐¥13,200起另加10%服務費；有2–8人包廂適合5人與長輩，離住宿近。貼文為訂位平台推廣文（PR性質）。",
                      "when": "午餐12:00–14:30／晚餐17:00–23:00（最後入座21:00），不定休",
                      "price": "午餐¥7,700–11,000、晚餐¥13,200–22,000，另加服務費10%",
                      "transport": "住宿步行約5分鐘",
                      "fit": "1/20 上野午餐候選（吃好喝好日）；或1/24上野日",
                      "note": "套餐約2小時、需訂位，當日取消收100%；小孩須吃同套餐（學生可）；生食為主，長輩生食接受度先確認；只有一台電梯上12F，提早到。",
                      "url": "https://www.facebook.com/reel/2272808866638093/",
                      "imgs": [
                            "img/picks/20261229-ueno-sakae-1.svg",
                            "img/picks/20261229-ueno-sakae-2.svg"
                      ],
                      "tabelog": {
                            "score": 3.6,
                            "count": 707,
                            "url": "https://tabelog.com/en/tokyo/A1311/A131101/13237693/dtlrvwlst/?PG=4&lc=0&rvw_part=all&sby&smp=1&srt&use_type=0"
                      }
                },
                {
                      "cat": "活動",
                      "title": "2027旅日刷卡比較：台新Richart「玩旅刷」3.3% vs 國泰CUBE「趣旅行」3%",
                      "area": "台灣發卡（日本全程可用）",
                      "source": "Facebook",
                      "why": "台新設自扣切玩旅刷3.3%至2027/12/31、海外實體＋網購通吃、每期上限永久額度+30萬；國泰一般卡友3%（3.3%需財管Level3資產300萬）、只認海外實體、2027/3/1起上限降為額度+20萬、移除Booking/Airbnb。貼文結論：新辦選台新、國泰舊戶續用。兩張定位大額保底，小額指定店仍以吉鶴等高回饋優先。",
                      "when": "2027全年（台新至12/31；國泰公告至6/30）",
                      "price": "回饋3.3% vs 3%（條件見why）",
                      "transport": "—",
                      "fit": "全程大額消費保底：1/20–1/24購物、1/29機場免稅；與永豐JCB方案一起在1/2查證時比較",
                      "note": "以銀行2027官方公告為準；是否已持有兩卡未確認，不要為幾百元差距多辦卡。台新點數逐筆捨去、效期2年；國泰小樹點四捨五入、效期3年但換哩縮水。",
                      "url": "https://www.facebook.com/japantravel/posts/pfbid0nf3BuvzxGMMcojdVQq5nkKafjBGX89XVhpEHzWprfUEPZboZFQegnG83bNVwrJDFl",
                      "imgs": []
                }
          ]
    },
    {
      "date": "2026-12-28",
      "items": [
        {
          "cat": "好吃",
          "title": "洋食 黒船亭（上野・1902年創業洋食老店）",
          "area": "上野2-13-13 キクヤビル4F（JR上野站不忍口步行約4分鐘）",
          "source": "Facebook（日文貼文）",
          "why": "Tabelog 3.65（1,417人，洋食EAST百名店2025；店家頁連結未查證）。招牌多蜜醬燉牛肉與牛肉燴飯，醬汁熬煮一週以上；不吃牛的成員可點蝦雞蛋包飯（約¥2,200–2,700，價格說法不一）、炸蝦或海鮮焗烤，多數菜可半份，適合5人分食、長輩坐著慢慢吃。",
          "when": "週二–五11:30–15:30／17:00–21:45，週六日11:30–21:45，週一休（查證）",
          "price": "午餐約¥3,000–3,999、晚餐約¥5,000–5,999（Tabelog）；蛋包飯約¥2,200起",
          "transport": "住宿步行約10分鐘",
          "fit": "1/24 上野日午餐或晚餐候選；或任一晚回上野後",
          "note": "40席左右、熱門，建議先訂位；午餐90分鐘制。牛肉招牌與非牛菜分開點，蛋包飯內餡為蝦與雞（查證）。",
          "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid02WKrnFSZem8eAbHaVfihjotYWeZ8xLqnH2ehMgA1UzSx9BxHKLJq7ekgayoouXeHpl&id=61586487786648",
          "imgs": [
            "img/picks/20261228-kurofune-tei-1.svg"
          ]
        },
        {
          "cat": "好吃",
          "title": "珍々軒（上野阿美橫町高架下・町中華炒飯餃子）",
          "area": "上野6-12-2（京成上野站步行約2分鐘）",
          "source": "Threads（日文貼文）",
          "why": "1948年町中華，名物黃金炒飯¥850（附湯）與大顆餃子¥600（原貼文價），另有湯麵；Tabelog約3.49（第三方鏡像查證，評論數與店家頁連結未查證）。豬肉餃子炒飯、無牛肉，離住宿近、便宜快速。",
          "when": "約10:00–23:00，週一休（說法不一，去前核對）",
          "price": "炒飯¥850、餃子¥600（原貼文）；人均約¥1,000–1,999",
          "transport": "住宿步行約10分鐘",
          "fit": "1/24 上野／阿美橫町日輕食，或任一晚宵夜備案",
          "note": "不能訂位、開店不久就排隊，5人可能分桌；全席可吸菸、只收現金（查證），帶長輩學生建議避開尖峰、介意菸味就跳過。",
          "url": "https://www.threads.com/@chozetuinuwanko/post/Dhc5Ilao3XH",
          "imgs": [
            "img/picks/20261228-chinchinken-1.svg",
            "img/picks/20261228-chinchinken-2.svg"
          ]
        },
        {
          "cat": "好吃",
          "title": "金箔屋 卯兵衛（淺草・金銀箔霜淇淋）",
          "area": "淺草1-31-8（淺草寺旁）",
          "source": "Facebook",
          "why": "金箔專門店的記憶點甜點：金銀よくばりそふと金箔銀箔各整片覆上¥1,000，另有金箔糰子¥700、冬天熱金箔紅豆湯與可可各¥600（查證）。拍照效果強，5人分食1–2支試味道剛好；Tabelog評分未查證到。",
          "when": "10:00–18:00，週二休（查證）",
          "price": "金銀霜淇淋¥1,000、金箔糰子¥700、熱紅豆湯／可可¥600",
          "transport": "上野搭銀座線到淺草約5分鐘，步行約5分鐘",
          "fit": "1/22 淺草日參拜後順路小吃（週五有開）",
          "note": "金箔本身無味、吃的是視覺與奶香；冬天怕冷可改熱紅豆湯。店內另有金招財貓等緣起物伴手禮。",
          "url": "https://www.facebook.com/li.xing.hong.2025/posts/pfbid0LmBTaqtHKs7ehxLx2CPVLMc2PQk9BN6fuRiSVZvkosY8cVzKH747Mu6cN5BkjBxLl",
          "imgs": [
            "img/picks/20261228-kimpakuya-uhei-1.svg"
          ]
        },
        {
          "cat": "活動",
          "title": "優惠情報｜2027購物券新三張：Alpen／西武池袋／成田機場免稅店",
          "area": "Alpen系列（新宿Alpen TOKYO等）、西武池袋本店、成田機場Fa-So-La／ANA DUTY FREE",
          "source": "Facebook",
          "why": "補LikeJapan清單外的新券：①Alpen／SPORTS DEPO／Alpen Outdoors滿¥5,500享5%OFF＋退稅，至2027-12-31，結帳出示券面掃條碼、需本人護照、不可與其他折扣併用，買雪地／運動用品可用。②西武・崇光百貨9.5折＋退稅，滿¥1,000（未稅）可用、至2027-12-31，適用西武池袋本店等指定店，食品與部分品牌除外。③成田Fa-So-La免稅店5%OFF至2027-03-31、ANA DUTY FREE成田5%OFF至2027-01-31，結帳前出示、不可併用、部分商品除外。",
          "when": "Alpen與西武至2027-12-31；Fa-So-La至2027-03-31；ANA成田至2027-01-31（券面查證，涵蓋行程）",
          "price": "Alpen滿¥5,500折5%＋退稅；西武滿¥1,000未稅9.5折＋退稅；機場免稅店5%OFF",
          "transport": "西武池袋在1/20池袋行程順路備選（西口）；Alpen TOKYO在新宿；機場券1/29回程用",
          "fit": "哪天可用：1/20 池袋順路備選用西武券（逛西武池袋時）；雪地裝備若在新宿Alpen買用Alpen券（1/24晚上新宿夜景同趟或雪地日前）；1/29 成田機場用Fa-So-La／ANA券",
          "note": "券圖在原貼文裡，建議先存手機；結帳前主動出示券＋護照，唐吉訶德券仍不可用截圖（即時條碼）。折扣與門檻以券面及店家公告為準，退稅依2026/11新制先付後退。",
          "url": "https://www.facebook.com/groups/1661114367749249/permalink/2539965299864147/",
          "imgs": [
            "img/picks/20261228-coupon-alpen-seibu-1.svg",
            "img/picks/20261228-coupon-alpen-seibu-2.svg"
          ]
        }
      ]
    },
    {
      "date": "2026-12-27",
      "items": [
        {
          "cat": "好吃",
          "title": "Domremy Outlet 上野駅前店（銅板價甜點 Outlet）",
          "area": "上野6-15-8 1F（上野站5b出口旁、丸井百貨旁）",
          "source": "Facebook",
          "why": "工廠直送與外觀小瑕疵甜點的 Outlet：招牌布丁¥80、傳說中的¥50甜點、千層蛋糕邊份量實在，另有抹茶捲、草莓季等期間限定。買回飯店當宵夜或隔天早餐不心疼，全家含長輩都能分食、無牛肉問題。Tabelog 3.19（20則，舊址頁面鏡像查證，現址店家頁連結未查證）。",
          "when": "11:00–20:00、年中無休（貼文查證）",
          "price": "布丁¥80、¥50甜點運氣款、千層蛋糕邊等約¥250上下（貼文與評論價）",
          "transport": "住宿一帶步行約10–13分鐘到上野站前",
          "fit": "1/24 上野日順路，或任一天回飯店前買宵夜；離住宿近、長輩不用多走",
          "note": "部分甜點賞味期限短，拿之前看日期；想挑齊全品項建議下午早一點去，¥50甜點常缺貨。店面長條型、人多較擠；門口有免費紙盒、店內賣保冷劑，現金／信用卡／行動支付皆可（貼文）。",
          "url": "https://www.facebook.com/finduheart/posts/pfbid02yyVu3iAyRRJtqKM98k4eS4rQCBqsoukt1bPPs3tL4kVxfecNBwoDT2UpByhaMX5Al",
          "imgs": [
            "img/picks/20261227-domremy-outlet-ueno-1.svg",
            "img/picks/20261227-domremy-outlet-ueno-2.svg"
          ]
        },
        {
          "cat": "活動",
          "title": "優惠情報｜聯邦吉鶴卡 2027 日本回饋（最高13%）",
          "area": "台灣申辦、日本實體消費",
          "source": "Facebook",
          "why": "2027上半年日本實體消費3.5%無上限（需綁聯邦帳戶自扣＋登錄），Apple Pay／Google Pay再加2.5%（月上限NT$600），指定11大通路再加3%（活動上限NT$600，含7-ELEVEN、FamilyMart、LAWSON、東京迪士尼、吉伊卡哇樂園、哈利波特影城、BIC CAMERA等），聯邦信用卡新戶日本實體再加4%（上限NT$600），疊滿最高13%。",
          "when": "2027/1/1–6/30（官方貼文查證，涵蓋行程）",
          "price": "回饋上限：行動支付加碼NT$600/月、指定通路加碼NT$600/活動、新戶加碼NT$600/活動；3.5%基本回饋無上限（查證整理）",
          "transport": "不適用（出發前在台灣申辦）",
          "fit": "哪天可用：1/21 迪士尼海洋、1/28 哈利波特影城在指定通路加碼名單內；每日超商（7-ELEVEN／LAWSON／FamilyMart）也適用；1/20 池袋 BIC CAMERA 可用指定通路加碼",
          "note": "需綁聯邦銀行帳戶自動扣繳並完成登錄才有3.5%；行動支付加碼單筆需換算NT$100以上、只限Apple Pay／Google Pay；結帳選日幣（JPY）勿選台幣DCC。申辦前先確認是否已有聯邦卡（新戶加碼資格）與核卡時間，細節以聯邦官網公告為準。",
          "url": "https://www.facebook.com/unionbankoftaiwan/posts/pfbid0KdSBPtyZ6Et8CiHyVEyZuzHmDu8iJwLLGevX3WWcJwDtgh3DkTF3HRfdz4y3MaJFl",
          "imgs": [
            "img/picks/20261227-union-jihe-card-1.svg",
            "img/picks/20261227-union-jihe-card-2.svg"
          ]
        },
        {
          "cat": "好吃",
          "title": "銀座あけぼの 銀座本店 草莓大福（本店限定）",
          "area": "銀座5-7-19（銀座站A1／A2出口旁）",
          "source": "Facebook",
          "why": "冬季限定的銀座本店限定草莓大福，大粒草莓配薄求肥與豆沙餡；貼文作者女兒覺得比台灣幾家排隊草莓大福好吃。Tabelog 3.3（533則，查證來源；店家頁連結未查證）。無牛肉、5人分食一人一顆剛好。",
          "when": "10:00–21:00（週日・假日到20:00，查證）；草莓大福約12月中旬–4月上旬季節限定",
          "price": "照片價籤¥432／個，現價未查證、出發前再核對",
          "transport": "上野搭銀座線到銀座約15–20分鐘",
          "fit": "1/23 待排日排銀座一帶時上午順路買；1/28 哈利波特後順路也可，但下午可能售完",
          "note": "熱門時午前就售完，建議平日開店後不久去；生菓子當日食用、不能久放。可能排隊，長輩可先在附近休息、分組排隊購買。",
          "url": "https://www.facebook.com/djanday/posts/pfbid046taXdzP7ZGYSZgcPEonWFmb7QNHFvsKfRfKFGpBN7hYCdiDKxizJ8tKd3aipzyfl",
          "imgs": [
            "img/picks/20261227-ginza-akebono-ichigo-daifuku-1.svg",
            "img/picks/20261227-ginza-akebono-ichigo-daifuku-2.svg"
          ]
        },
        {
          "cat": "好吃",
          "title": "NATURAL CREPE 上野丸井店（草莓鮮奶油可麗餅）",
          "area": "上野6-15-1 上野丸井1F",
          "source": "Facebook",
          "why": "貼文草莓鮮奶油可麗餅看起來料多皮薄；餅皮可選牛奶或有機豆乳（+¥55），另有上野店限定熊貓可麗餅。Tabelog 3.16（20則，查證）。甜鹹都有（鹹款有雞肉沙拉），不吃牛的成員也OK。",
          "when": "週一–六11:00–21:00、週日・假日11:00–20:30（查證，出發前再核對）",
          "price": "草莓鮮奶油約¥550、熊貓可麗餅¥650（評論價）",
          "transport": "住宿一帶步行約10分鐘",
          "fit": "1/24 上野日或任一晚回飯店前當甜點；就在上野站前、不用特地跑",
          "note": "現點現做需等幾分鐘，內用座位不多、假日下午較擠；5人可分食2–3份試口味。",
          "url": "https://www.facebook.com/li.xing.hong.2025/posts/pfbid02T2XEhtzJacU3UTZVX9ZvuaH89aoW6Q5dKcjSTGK5i7FhGUc1RW76HLQ3LFJvRSbfl",
          "imgs": [
            "img/picks/20261227-natural-crepe-ueno-1.svg",
            "img/picks/20261227-natural-crepe-ueno-2.svg"
          ]
        },
        {
          "cat": "活動",
          "title": "原神 CAFE 新商品情報｜空／熒 絲巾緞帶",
          "area": "有樂町丸井3F（原神CAFE／SHOP）",
          "source": "Threads",
          "why": "原神CAFE商品新資訊：絲巾緞帶有空（黃色）與熒（淺藍）兩款，雙子配色紋樣、不細看不像遊戲周邊，可綁包包日常使用，適合當紀念品或送禮。",
          "when": "原神CAFE 2027/1/20開幕（查證）",
          "price": "未查證",
          "transport": "上野搭JR到有樂町約15分鐘",
          "fit": "僅作商品情報收藏（目前未排入行程）；若之後想買再確認販售區與方式",
          "note": "本則只補新商品情報；商品販售區與價格未查證。",
          "url": "https://www.threads.com/@boto_acg/post/DhKNTgykbxn",
          "imgs": [
            "img/picks/20261227-genshin-cafe-scarf-ribbon-1.svg"
          ]
        },
        {
          "cat": "好吃",
          "title": "くらづくり本舗 川越餅（川越老舖和菓子）",
          "area": "川越市幸町2-16 一番街店（藏造老街）",
          "source": "Facebook（日文貼文）",
          "why": "1887年創業的川越和菓子老舖，川越餅是Q彈麻糬包滿粒餡紅豆的樸素銘菓，配熱茶適合長輩；同店招牌福蔵（9入¥2,000參考價）也可當伴手禮。Tabelog評分未查證。",
          "when": "一番街店10:00–18:00（查證）",
          "price": "川越餅價格未查證；福蔵9入約¥2,000（參考價）",
          "transport": "上野出發到川越約1小時（1/27當天行程內，藏造老街順路）",
          "fit": "1/27 川越日逛藏造老街時順路買來分食或當伴手禮",
          "note": "麻糬類賞味期限買時確認、當天吃最Q；長輩分食小口慢嚼。",
          "url": "https://www.facebook.com/yoshikazu.kashima/posts/pfbid02ij7dfGgweUCtPvUCZPuKYFtjjxZsEdW9je5LQbDaDupCzFyV4mqvB3PpoC9z6adbl",
          "imgs": [
            "img/picks/20261227-kurazukuri-kawagoe-mochi-1.svg",
            "img/picks/20261227-kurazukuri-kawagoe-mochi-2.svg"
          ]
        }
      ]
    },
    {
            "date": "2026-12-26",
            "items": [
                    {
                            "cat": "活動",
                            "title": "ちいかわパーク 情人節企劃（池袋・期間限定）",
                            "area": "池袋 Sunshine City Annex B1F・1F（東池袋3-3-5）",
                            "source": "Threads",
                            "why": "2027/1/14–2/14 情人節限定衣裝角色見面會（隨機最多2位）、園區限定愛心巧克力脆餅與鑰匙圈3入組，SNS 投稿送隨機貼紙。學生與喜歡可愛角色的家人會很有感，室內不怕冷。",
                            "when": "2027/1/14–2/14；1月10:00–19:00（最後入場17:40，查證）",
                            "price": "入場大人¥3,500、國高中生¥2,800（查證）；愛心巧克力脆餅10入¥1,200、鑰匙圈3入¥2,100",
                            "transport": "上野搭 JR 山手線到池袋約15分鐘，再步行約10分鐘到 Sunshine City",
                            "fit": "1/23 池袋日順路；需事先買指定日時票，決定要去就提早訂",
                            "note": "入場需事先在 Asoview 買指定日時票、售完無當日票、不可改期退票；園內只收非現金。5人全入場約¥16,100（大人3＋學生2），也可分組只讓想去的人進。原貼文為日文。",
                            "url": "https://www.threads.com/@chiikawa0429a/post/DhSDopokTA-",
                            "imgs": [
                                    "img/picks/20261226-chiikawa-park-valentine-1.svg",
                                    "img/picks/20261226-chiikawa-park-valentine-2.svg"
                            ]
                    },
                    {
                            "cat": "好吃",
                            "title": "餃子の王さま 淺草（餃子百名店）",
                            "area": "淺草1-30-8（淺草站步行約5分鐘）",
                            "source": "Facebook",
                            "why": "1954年老店、Tabelog 餃子百名店多次入選。招牌王さまの餃子¥540（貼文菜單價）以蔬菜為主、多汁不膩，全家含不吃牛的成員都能吃；另有炒飯¥980、拉麵¥780、湯麵¥930。",
                            "when": "平日11:15–14:30／16:00–20:00，週六日11:15–20:00，週二休（Tabelog查證）",
                            "price": "餃子¥540起，人均約¥1,000–1,999（Tabelog）",
                            "transport": "上野搭銀座線到淺草約5分鐘，步行約5分鐘",
                            "fit": "1/22 淺草日當小吃或輕食備案（午餐已排壽喜燒，可下午分食一盤）",
                            "note": "31席、不接受訂位，熱門時段排隊；5人可能要分桌。非牛選擇多。",
                            "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid02seLLd77aQUvE9GgtcoXtp63FiJMHKJwZanycpFVVj8seCnZYqet5sx7M6hX6YaGEl&id=61586487786648",
                            "imgs": [
                                    "img/picks/20261226-gyoza-no-osama-1.svg",
                                    "img/picks/20261226-gyoza-no-osama-2.svg"
                            ],
                            "tabelog": {
                                    "score": 3.49,
                                    "count": 2633,
                                    "url": "https://tabelog.com/tokyo/A1311/A131102/13016814/"
                            }
                    },
                    {
                            "cat": "好吃",
                            "title": "日比谷 林屋新兵衛「和もんぶらん 抹茶」",
                            "area": "有樂町・東京 Midtown 日比谷2F",
                            "source": "Threads",
                            "why": "京都老茶舗的抹茶蒙布朗：現擠濃抹茶奶油裡藏栗子巴伐利亞，附抹茶冰淇淋，原貼文說抹茶濃郁、單品¥2,530。喜歡抹茶的學生必看，店內可坐下休息、適合長輩。",
                            "when": "11:00–22:00（L.O.21:00，查證；冬季限定甜點，2027年供應期間未查證）",
                            "price": "和もんぶらん單品¥2,530（原貼文）；茶套餐價格未查證",
                            "transport": "上野搭 JR 到有樂町約10分鐘，步行約5分鐘",
                            "fit": "1/23 待排日有樂町一帶順路下午茶，或任一天銀座、日比谷一帶順路",
                            "note": "冬季限定、數量有限，1月可能已下架或售完，去前查官方；週末可能排隊。Tabelog評論數未查證。原貼文為英文。",
                            "url": "https://www.threads.com/@citynomix/post/DhWyDKZjnVl",
                            "imgs": [
                                    "img/picks/20261226-hayashiya-shinbei-1.svg",
                                    "img/picks/20261226-hayashiya-shinbei-2.svg"
                            ],
                            "tabelog": {
                                    "score": 3.6,
                                    "count": 0,
                                    "url": "https://www.lavietaste.com/en/restaurant/5317"
                            }
                    },
                    {
                            "cat": "好吃",
                            "title": "川越喜多院「厄除けだんご ふかの」",
                            "area": "川越市小仙波町1-20-1 喜多院境內",
                            "source": "Threads",
                            "why": "喜多院境內現烤醬油糰子，參拜順路邊走邊吃；冬天配甘酒暖身。5人分食剛好，不佔正餐胃口。",
                            "when": "喜多院冬季平日9:00–16:00（最後入場前30分鐘）；攤位營業時間未查證",
                            "price": "厄除糰子3串¥400、甘酒¥400（2026/12部落格查證）",
                            "transport": "1/27 川越日行程內，本川越站步行約15分鐘到喜多院",
                            "fit": "1/27 川越日排喜多院時順路",
                            "note": "喜多院付費參觀區大人¥400；糰子攤可能提早賣完。步行量請配合長輩節奏。原貼文為日文。",
                            "url": "https://www.threads.com/@yeti_rainman/post/DhP24Uimi3U",
                            "imgs": [
                                    "img/picks/20261226-kitain-yakuyoke-dango-1.svg",
                                    "img/picks/20261226-kitain-yakuyoke-dango-2.svg"
                            ]
                    },
                    {
                            "cat": "好吃",
                            "title": "Mr.Bakeman Bake & coffee（押上・草莓維多利亞蛋糕）",
                            "area": "墨田區業平4-18-16（押上站步行約3–5分鐘，晴空塔旁）",
                            "source": "Threads",
                            "why": "原貼文的草莓維多利亞海綿蛋糕配拿鐵，河邊歐風烘焙咖啡店，招牌還有可麗露與法式吐司。離淺草／晴空塔近，可當休息站。",
                            "when": "週三至週日營業、週一週二休；時間說法不一（8:30–17:00／11:00–17:30），去前查官方IG",
                            "price": "草莓蛋糕價格未查證",
                            "transport": "上野搭都營淺草線／銀座線轉乘到押上約15分鐘",
                            "fit": "1/22 淺草日延伸到晴空塔一帶時順路（週五有開）",
                            "note": "季節水果品項會換，1月草莓季機會高但不保證有同款；Tabelog評分未查證。原貼文為日文。",
                            "url": "https://www.threads.com/@hisashii_k20/post/DhaTZi2oyhb",
                            "imgs": [
                                    "img/picks/20261226-mr-bakeman-1.svg"
                            ]
                    }
            ]
    },
    {
            "date": "2026-12-25",
            "items": [
                    {
                            "cat": "活動",
                            "title": "東京電競節 2027（TOKYO eスポーツフェスタ，免費入場）",
                            "area": "東京國際論壇（千代田區丸之內3-5-1，有樂町站旁）",
                            "source": "Facebook",
                            "why": "第8屆，6項賽事決賽（eFootball、跑車浪漫旅7、Street Fighter 6、太鼓達人、Puzzle & Dragons、魔法氣泡）加體驗攤位與產業展覽，主打從兒童到高齡都能玩；學生會喜歡，全家可分組逛、室內不怕冷。",
                            "when": "2027/1/22–1/24；一般開放日 1/23–1/24 10:00–18:00（1/22 為商務日、需事前登錄，查證）",
                            "price": "免費入場、開放日免事前登錄（查證）",
                            "transport": "上野搭 JR 山手線／京濱東北線到有樂町約10分鐘，步行約1–5分鐘",
                            "fit": "1/24 上野行程後下午，或 1/20 池袋回程順路；1/22 商務日不建議",
                            "note": "週末人潮可能多，長輩可找座位休息、不要久站看決賽；各企劃時間出發前查官方節目表。",
                            "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid0uz76j9fJrYxuqku1SBsbsiRJvTWBuWMGU611kaZBF5HCwYmiXsA6rhKPLG2gvhRl&id=61590450089120",
                            "imgs": [
                                    "img/picks/20261225-tokyo-esports-festa-1.svg",
                                    "img/picks/20261225-tokyo-esports-festa-2.svg"
                            ]
                    },
                    {
                            "cat": "活動",
                            "title": "GUNDAM FIGURE EXHIBITION 2027（秋葉原魂商店鋼彈模型展）",
                            "area": "TAMASHII NATIONS STORE TOKYO（秋葉原，JR秋葉原站電氣街口步行約1分鐘）",
                            "source": "Facebook",
                            "why": "12/24 剛公布會期：歷代到最新鋼彈模型一堂展出，還有 2027/1/15 上映新電影《機動戰士鋼彈 SEED FREEDOM ZERO》相關展示；喜歡模型的家人會很有感，離住宿近、可短逛。",
                            "when": "2027/1/15–4/19（查證）；店舖營業時間出發前再核對",
                            "price": "入場費未查證（官方只公布會期概要），出發前查官方頁",
                            "transport": "上野搭 JR 到秋葉原約5分鐘",
                            "fit": "1/22 有樂町一帶前後，或 1/24 上野日順路秋葉原；不用專程半天",
                            "note": "展示細節尚未公布；熱門商品可能限購或缺貨，不要為了買模型排長隊拖慢全家行程，可分組行動。",
                            "url": "https://www.facebook.com/groups/732892988789730/permalink/1506490944763260/",
                            "imgs": [
                                    "img/picks/20261225-gundam-figure-exhibition-1.svg"
                            ]
                    },
                    {
                            "cat": "活動",
                            "title": "第2回 Bonbon Drop Seal POP UP（立體貼紙快閃・新宿場）",
                            "area": "新宿マルイ 本館7F 活動空間（新宿三丁目站旁）",
                            "source": "Threads",
                            "why": "日本超人氣立體果凍貼紙約300種新舊款加吊飾，含三麗鷗、迪士尼、吉伊卡哇等角色款；學生挑貼紙交換、送同學都合適。注意上野場是2027年3月底、有樂町場4月底，這趟只有新宿場對得上。",
                            "when": "新宿場 2027/1/15–1/31，11:00–19:00（最後入場18:30，查證）",
                            "price": "入場與貼紙單價未查證；購買限制查證為每種1點、合計12點等（以官方公告為準）",
                            "transport": "上野到新宿約25分鐘（JR山手線），再步行約5分鐘",
                            "fit": "1/24 晚上新宿夜景同趟；或任一天傍晚",
                            "note": "全場次事前抽選／預約制，申請期間與方式尚未查證，要先看官方特設頁、不能直接衝現場；沒抽中就跳過。原貼文為日文。",
                            "url": "https://www.threads.com/@michinokumogu/post/DhOnLWNjIJ8",
                            "imgs": [
                                    "img/picks/20261225-bonbon-drop-popup-1.svg",
                                    "img/picks/20261225-bonbon-drop-popup-2.svg"
                            ]
                    },
                    {
                            "cat": "活動",
                            "title": "2027 手作自行車展（ハンドメイドバイシクル展，免費）",
                            "area": "科學技術館1F（千代田區北之丸公園2-1，九段下／竹橋站步行約7分鐘）",
                            "source": "Threads",
                            "why": "日本國內最大級訂製手作自行車展，職人車架、零件與講座；對應許願清單的東京騎腳踏車，室內看車不怕冷，皇居北之丸公園旁可順路散步。",
                            "when": "2027/1/23 10:00–16:50、1/24 9:30–16:30（查證）",
                            "price": "入場免費（查證）",
                            "transport": "上野出發約20–25分鐘（地鐵到九段下或竹橋）",
                            "fit": "1/24 上野東照宮後下午短逛；1/23 池袋日較趕，不優先",
                            "note": "偏職人／車迷向，全家興趣不一可分組或只停留30–60分鐘；北之丸公園步行量留意長輩。原貼文為日文。",
                            "url": "https://www.threads.com/@todabashicycleworks/post/DhW8ZmXkiUZ",
                            "imgs": [
                                    "img/picks/20261225-handmade-bicycle-1.svg",
                                    "img/picks/20261225-handmade-bicycle-2.svg"
                            ]
                    },
                    {
                            "cat": "好吃",
                            "title": "Ikoi.（藏前／鳥越老屋咖啡＋古道具）",
                            "area": "台東區鳥越1-17-7（新御徒町／藏前一帶）",
                            "source": "Facebook",
                            "why": "老屋改建，一樓古道具、二樓咖啡；原貼文推薦蔬菜咖哩（香濃微辣）與楓糖雞蛋吐司，鹹甜都好。無牛肉資訊未查證、點餐前確認；Tabelog 店家頁未查證到，不附評分。座位與5人適不適合未查證，適合分組小逛。",
                            "when": "營業時間說法不一（有11:00–16:00、週三四休的資料），未查證，去前看店家 Instagram",
                            "price": "約 ¥1,000–2,000（第三方資料，未查證）",
                            "transport": "住宿一帶步行約15分鐘，或地鐵到新御徒町／藏前再步行",
                            "fit": "1/24 上野日順路，或 1/22 白天；1/22 淺草日週五營業再確認",
                            "note": "小店、老屋樓梯留意長輩；不要全家5人硬擠，分組或外帶較穩。",
                            "url": "https://www.facebook.com/AlmaAlma/posts/pfbid076K9FJJzAYGRXjsJYfULzjmtrEFXiZ24yZTLBuPEyt4nE1EfJNgFhfQd5kh6izq2l",
                            "imgs": [
                                    "img/picks/20261225-ikoi-kuramae-1.svg"
                            ]
                    },
                    {
                            "cat": "好吃",
                            "title": "菓子屋シノノメ（藏前人氣焼菓子・外帶）",
                            "area": "台東區藏前4-31-11 1F（藏前站步行約5分鐘）",
                            "source": "Facebook",
                            "why": "藏前代表性焼菓子店，磅蛋糕、瑪德蓮、司康、餅乾約20–30種，包裝有質感、適合當伴手禮或回飯店宵夜；無牛肉問題。Tabelog 評分未查證到，不附評分；外帶店不用煩惱5人座位。",
                            "when": "12:00–19:00（官方商店頁查證；定休說法不一，去前核對）",
                            "price": "單品價格未查證",
                            "transport": "上野出發約15分鐘（地鐵或步行到藏前）",
                            "fit": "1/22 淺草日下午順路藏前，或 1/24 上野日",
                            "note": "熱門時段可能排隊、熱門品下午售完；有資料說只收現金，備好現金。原貼文同篇另介紹藏前選物店，可一起逛。",
                            "url": "https://www.facebook.com/AlmaAlma/posts/pfbid076K9FJJzAYGRXjsJYfULzjmtrEFXiZ24yZTLBuPEyt4nE1EfJNgFhfQd5kh6izq2l",
                            "imgs": [
                                    "img/picks/20261225-kashiya-shinonome-1.svg",
                                    "img/picks/20261225-kashiya-shinonome-2.svg"
                            ]
                    }
            ]
    },
    {
            "date": "2026-12-24",
            "items": [
                    {
                            "cat": "好吃",
                            "title": "珈琲王城（上野・1975年創業純喫茶，名物拿坡里麵）",
                            "area": "上野 6-8-15（上野站步行約4分鐘）",
                            "source": "Threads",
                            "why": "昭和復古純喫茶，粗麵拿坡里義大利麵（培根、青椒、蘑菇）份量大；早餐厚切吐司套餐也出名。Tabelog 約 3.58（第三方彙整，評論數與店家頁未查證，出發前再核對），入選 Tabelog 喫茶店百名店 2026。拿坡里麵含培根（豬肉）、無牛肉，適合全家分食；座位約25席，5人要等位。",
                            "when": "8:00–19:00（餐點 L.O. 18:00）；早餐 8:00–11:00；無休（查證）",
                            "price": "拿坡里麵約 ¥1,500；早餐 ¥900 起、厚切吐司套餐約 ¥1,000（查證，去前核對）",
                            "transport": "住宿步行約10分鐘，或上野站步行約4分鐘",
                            "fit": "1/24 上野日早餐或下午休息；或任一天出發前早餐",
                            "note": "不能訂位、常排隊，建議開店時或傍晚去；不收信用卡（現金／PayPay，查證）。原貼文為日文。",
                            "url": "https://www.threads.com/@junkissa_mitos/post/DhUfzWko3P5",
                            "imgs": [
                                    "img/picks/20261224-coffee-ojo-1.svg",
                                    "img/picks/20261224-coffee-ojo-2.svg"
                            ]
                    },
                    {
                            "cat": "好吃",
                            "title": "あんみつ みはし 上野本店（1948年甘味處・白玉奶油あんみつ）",
                            "area": "上野 4-9-7（上野公園前，京成上野站步行約2分鐘）",
                            "source": "Threads",
                            "why": "上野老牌甘味處，招牌あんみつ（寒天、紅豆、水果、黑蜜）加白玉與霜淇淋，另有抹茶あんみつ合抹茶喜好；冬天還有栗子あんみつ、御膳汁粉與關東煮（本店限定，查證）。無牛肉，長輩學生都適合，70席較好坐5人。",
                            "when": "週一至週五 10:30–21:00；週六日 10:30–19:30；不定休（Tabelog 查證）",
                            "price": "あんみつ ¥680、奶油／抹茶 ¥840、白玉奶油 ¥1,000（官方價查證）",
                            "transport": "住宿步行約10分鐘；JR上野站步行約3分鐘",
                            "fit": "1/24 上野東照宮＋冬牡丹後下午茶；或阿美橫町逛完休息",
                            "note": "不能訂位，週末下午常排隊；也可外帶（あんみつ ¥540 起）。原貼文為日文。",
                            "url": "https://www.threads.com/@blumesan/post/DhMg__0H0xh",
                            "imgs": [
                                    "img/picks/20261224-mihashi-1.svg",
                                    "img/picks/20261224-mihashi-2.svg"
                            ],
                            "tabelog": {
                                    "score": 3.56,
                                    "count": 2271,
                                    "url": "https://tabelog.com/tw/tokyo/A1311/A131101/13003581/"
                            }
                    },
                    {
                            "cat": "好吃",
                            "title": "大黒家天麩羅 本店（淺草1887年・海老天丼）",
                            "area": "淺草 1-38-10 傳法院通（銀座線淺草站1號出口附近）",
                            "source": "Threads",
                            "why": "淺草天丼老店，芝麻油炸蝦天婦羅淋濃厚甘辛醬汁，海老天丼4尾大蝦超出碗緣，記憶點強。Tabelog 約 3.48（約1,037則，第三方彙整，出發前再核對）。蝦與魚為主、無牛肉，適合不吃牛者；口味偏濃鹹、份量大，長輩可分食。",
                            "when": "11:00–20:00，無定休（查證，去前核對）",
                            "price": "天丼 ¥2,300 起、海老天丼（4尾）¥2,700（2026/11 查證）",
                            "transport": "上野搭銀座線到淺草約10分鐘，步行約3分鐘",
                            "fit": "1/22 淺草日午餐備案（正餐已排壽喜燒，當備案或改天）；傳法院通順路",
                            "note": "只收現金（查證）；午間常排隊，別館（淺草1-31-9）座位多、有電梯，帶長輩優先看別館。原貼文為老店清單彙整。",
                            "url": "https://www.threads.com/@roolez553/post/DhPuXNumCbw",
                            "imgs": [
                                    "img/picks/20261224-daikokuya-1.svg",
                                    "img/picks/20261224-daikokuya-2.svg"
                            ]
                    },
                    {
                            "cat": "好吃",
                            "title": "神田まつや 本店（1884年手打蕎麥・歷史建築）",
                            "area": "神田須田町 1-13（淡路町站步行約2分鐘）",
                            "source": "Threads",
                            "why": "江戶蕎麥老店，在東京都選定歷史建築的木造店內吃手打二八蕎麥，もりそば、ごまそば、鴨せいろ都出名；入選 Tabelog 蕎麥百名店。雞、鴨、蝦天婦羅等非牛選擇多，66席適合5人，長輩吃熱湯蕎麥也舒服。",
                            "when": "週二至週五 11:00–20:30；週六 11:00–19:30；週日、週一休（Tabelog 查證）",
                            "price": "もりそば約 ¥770–880、ごまそば約 ¥935–1,100（來源略有出入，去前核對）",
                            "transport": "上野搭銀座線到神田約6分鐘，步行約4分鐘；或秋葉原步行約7分鐘",
                            "fit": "1/22 有樂町／秋葉原一帶順路午晚餐；注意週日週一休，1/24（週日）不要排",
                            "note": "不能訂位、只收現金；午間排隊，14:30–16:30 較空。原貼文為老店清單彙整。",
                            "url": "https://www.threads.com/@roolez553/post/DhPuXNumCbw",
                            "imgs": [
                                    "img/picks/20261224-kanda-matsuya-1.svg",
                                    "img/picks/20261224-kanda-matsuya-2.svg"
                            ],
                            "tabelog": {
                                    "score": 3.65,
                                    "count": 3274,
                                    "url": "https://tabelog.com/tokyo/A1310/A131002/13000340/"
                            }
                    },
                    {
                            "cat": "好吃",
                            "title": "鶏白湯らーめん 鳥ぶし 上野御徒町本店（全雞湯拉麵・開到23:00）",
                            "area": "上野 6-1-6 御徒町グリーンハイツ106（御徒町站步行約2分鐘）",
                            "source": "Facebook",
                            "why": "離住宿最近的深夜拉麵之一，全雞熬湯、不用豬肉與酒精：濃厚雞白湯、清爽醬油、辣味赤湯與沾麵。無牛肉，適合全家；29席。Tabelog 評分未查證。",
                            "when": "每天 11:00–23:00（官方查證）",
                            "price": "雞白湯 ¥1,080 起、醬油 ¥1,130、辣味 ¥1,180、特製 ¥1,880（官方查證）",
                            "transport": "住宿步行約5–8分鐘",
                            "fit": "任一晚回住宿後的晚餐／宵夜備案，尤其 1/21 迪士尼或 1/25 滑雪晚回那天",
                            "note": "午餐最忙；香菜款香氣強，不吃香菜避開。原貼文為店家宣傳影片，價格以官方為準。",
                            "url": "https://www.facebook.com/reel/1182223941009966/",
                            "imgs": [
                                    "img/picks/20261224-toribushi-1.svg",
                                    "img/picks/20261224-toribushi-2.svg"
                            ]
                    },
                    {
                            "cat": "好玩",
                            "title": "ちいかわもぐもぐ本舗 鎌倉店新開幕（川越店 1/27 順路）",
                            "area": "鎌倉店：鎌倉市小町2-10-18；川越店：川越市元町2-7-9 菓子屋橫丁",
                            "source": "Threads",
                            "why": "吉伊卡哇大吃本舖第4店 12/21 在鎌倉開幕，大佛造型與湘南、繡球花限定周邊；重點是川越也有一間分店（地瓜限定商品），正好在 1/27 川越菓子屋橫丁動線上，學生逛街記憶點。照片為川越店店內與外觀。",
                            "when": "鎌倉店 10:00–18:00；12/21–2027/1/11 入店需事前抽選預約，1/12 後限制未定（官方查證）。川越店 9:30–17:30（查證）",
                            "price": "商品價格未查證；川越店限定品約 ¥300 起（第三方）",
                            "transport": "川越店在本川越站步行約15分鐘、菓子屋橫丁內；鎌倉店在JR鎌倉站步行約3分鐘，上野出發約1小時",
                            "fit": "1/27 川越日順路逛川越店；鎌倉店需另排鎌倉一日遊才去",
                            "note": "川越店週末假日可能要數位入場券（前一晚20:00起官方LINE先到先得，第三方查證）；1/27 是週三平日，出發前查官方公告。熱門品可能售完。",
                            "url": "https://www.threads.com/@girlstyle.tw/post/DhNNzPCH3MY",
                            "imgs": [
                                    "img/picks/20261224-chiikawa-mogumogu-1.svg",
                                    "img/picks/20261224-chiikawa-mogumogu-2.svg"
                            ]
                    }
            ]
    },
    {
      date: "2026-12-23",
      items: [
        {
                "cat": "活動",
                "title": "東京晴空塔「雲上的浮世繪～三麗鷗角色與北齋展～」＋1/23 特別點燈",
                "area": "東京晴空塔 天望甲板・天望迴廊（押上）",
                "source": "Threads",
                "why": "三麗鷗 6 位角色（Hello Kitty、布丁狗、大耳狗、帕恰狗、美樂蒂、酷洛米）結合葛飾北齋《神奈川沖浪裏》《凱風快晴》，高空拍照點、限定周邊與咖啡；特別點燈在行程期間只有 1/23（週六）一晚，錯過就沒有。",
                "when": "展覽 2026/12/1–2027/3/2；特別點燈 2027/1/23 17:45–24:00（北齋與三麗鷗圖案每 15 分鐘交替）",
                "price": "展覽本身不另收費，需展望台門票（票價未查證，出發前查官方）",
                "transport": "上野搭銀座線到淺草轉東武／淺草線到押上，約 20–25 分鐘",
                "fit": "1/23 東京車站日晚上順路看點燈（不用上塔也能在塔下／隅田川邊看）；或 1/22 淺草日順路過橋上塔看展",
                "note": "點燈只有指定日，1/19–29 期間僅 1/23；限定周邊需有對應門票才能買、每日限購。長輩步行量：只看點燈不登塔最輕鬆。",
                "url": "https://www.threads.com/@sky_niko516/post/Dg9QsxemnGV",
                "imgs": [
                        "img/picks/20261223-skytree-sanrio-hokusai-1.svg",
                        "img/picks/20261223-skytree-sanrio-hokusai-2.svg"
                ]
        },
        {
                "cat": "好吃",
                "title": "MISOJYU ミソジュウ 淺草本店（味噌湯＋飯糰專門店）",
                "area": "淺草 1-7-5（雷門步行約 3–5 分鐘）",
                "source": "Facebook",
                "why": "熱味噌湯配手作飯糰的日式早餐，招牌「滿滿蔬菜與角煮豚汁」，另有菇菇、豆腐、豆乳干貝等非牛選擇；冬天早上暖胃，長輩學生都合適。Tabelog 約 3.48（第三方彙整、出發前再核對，評論數與店家頁連結未查證）。",
                "when": "8:00–16:00（早餐 8:00–10:00，10:00 後一般菜單；來源略有出入，去前核對）",
                "price": "早餐套餐 ¥850 起；一般套餐約 ¥1,780–1,980（查證）",
                "transport": "上野搭銀座線到淺草約 10 分鐘，步行約 5 分鐘",
                "fit": "1/22 淺草日早餐／輕午餐候選，雷門旁順路",
                "note": "約 22 席、不能訂位，熱門時段排隊，5 人建議 8:00 開門到或外帶飯糰；有一款牛筋味噌湯，不吃牛者避開該款。",
                "url": "https://www.facebook.com/maggie.kuo.18/posts/pfbid02BLoKLGD4DxCnvbJsNjEnd23YU2kBKnBVSXp19hFir9WCEgs7u8hawSNAecpRdWGwl",
                "imgs": [
                        "img/picks/20261223-misojyu-1.svg",
                        "img/picks/20261223-misojyu-2.svg"
                ]
        },
        {
                "cat": "好吃",
                "title": "egg baby cafe（御徒町高架下・半熟蛋三明治）",
                "area": "上野 5-10-9（御徒町站南口步行約 1–3 分鐘）",
                "source": "Facebook",
                "why": "離住宿最近的早午餐之一，招牌半熟蛋三明治、硬布丁與卡邦尼義大利麵，店內寬敞；無牛肉問題，適合全家。Tabelog 約 3.6（約 1,500 則，第三方彙整、出發前再核對）。",
                "when": "10:00–22:00，全年無休（年末年初除外）",
                "price": "未查證（預算約 ¥1,000–2,000／人）",
                "transport": "住宿步行約 10 分鐘內（御徒町站旁）",
                "fit": "任一天出發前早午餐或 1/24 上野日順路；離飯店近、長輩不用多走",
                "note": "人氣店，開店前與午餐時段常排隊，留言提醒 10:00 前到較不用等 1 小時；半熟蛋多，長輩不吃半熟先確認。Tabelog 店家頁：https://tabelog.com/tokyo/A1311/A131101/13229207/",
                "url": "https://www.facebook.com/leon.chen.9235/posts/pfbid0AkHixyLEcZMHjTAedCJWDrVqdSH4aJPJ9ctfpeqTGKCCiL7zbd8bFrH1CXFi2genl",
                "imgs": [
                        "img/picks/20261223-egg-baby-cafe-1.svg",
                        "img/picks/20261223-egg-baby-cafe-2.svg"
                ],
                "tabelog": {
                        "score": 3.6,
                        "count": 1500,
                        "url": "https://tabelog.com/tokyo/A1311/A131101/13229207/"
                }
        },
        {
                "cat": "好吃",
                "title": "焼きあご塩らー麺 たかはし 上野店（烤飛魚鹽味拉麵）",
                "area": "上野 4-1-5（御徒町站步行約 3 分鐘）",
                "source": "Facebook",
                "why": "烤飛魚高湯鹽味拉麵，湯頭清爽、冬天吃暖身；離住宿近、營業到深夜，行程晚歸也能吃。Tabelog 約 3.48（約 1,048 則，第三方彙整、出發前再核對，店家頁連結未查證）。",
                "when": "11:00–23:00（來源略有出入，去前核對）",
                "price": "約 ¥1,000–2,000／人（查證）",
                "transport": "住宿步行約 8–10 分鐘",
                "fit": "1/24 上野日或任一晚回住宿後宵夜候選",
                "note": "無牛肉湯頭為主（叉燒為豬／雞），不吃牛者較安心，點餐仍確認配料；平日 15:00–17:00 較不用排；5 人同桌可能要等。",
                "url": "https://www.facebook.com/denise.fang.2026/posts/pfbid0zPxjxdDMHuZYPRYYdvmjtkv9VPzxPunpEV466SsqWCiGUhoVuTuMoaNgU7FhpEW1l",
                "imgs": [
                        "img/picks/20261223-ramen-takahashi-ueno-1.svg",
                        "img/picks/20261223-ramen-takahashi-ueno-2.svg"
                ]
        },
        {
                "cat": "活動",
                "title": "D'FESTA THE ORIGIN in TOKYO（K-POP 9 組體驗型展覽）",
                "area": "原宿 ヨドバシJ6ビル＋東急プラザ原宿「ハラカド」4F",
                "source": "Threads（日文貼文）",
                "why": "BTS、Stray Kids、TXT、aespa、ENHYPEN、IVE、RIIZE、CORTIS、G-DRAGON 共 9 組 48 人的大型體驗展，學生若有追 K-POP 會很有記憶點；兩會場合計約 2.5 小時。",
                "when": "2027/1/8–3/28，日時指定制（每 30 分鐘入場）",
                "price": "平日 ¥4,980、土日祝 ¥5,480／人（查證）；5 人全去約 ¥25,000 起",
                "transport": "上野搭山手線到原宿約 30 分鐘",
                "fit": "僅適合學生有興趣時分組去（大人陪同）；可排 1/22 或 1/23 空檔，需先線上買指定日時票",
                "note": "票價高、全家去不划算，建議只讓有興趣的人去；入場特典隨機、不可選。學生喜好未確認前先當候選。",
                "url": "https://www.threads.com/@whywhy.7878/post/Dg2j2v_k6-e",
                "imgs": [
                        "img/picks/20261223-dfesta-origin-1.svg",
                        "img/picks/20261223-dfesta-origin-2.svg"
                ]
        }
]
    },
    {
      date: "2026-12-22",
      items: [
        {
                "cat": "好吃",
                "title": "迪士尼海洋 卡斯巴餐飲廣場 期間限定甜味印度餅（棉花糖＆柴香糖）",
                "area": "東京迪士尼海洋 阿拉伯海岸 カスバ・フードコート（Casbah Food Court）",
                "source": "Threads",
                "why": "1/21 迪士尼海洋當天就吃得到的新甜點，下午茶時段限定，適合排隊空檔或長輩休息時分食，不用另外跑一趟。",
                "when": "2026/12/26–2027/4/11，每日 14:00–17:00 販售（官方菜單查證）",
                "price": "¥750（官方菜單查證）",
                "transport": "園內阿拉伯海岸，近神燈劇場一帶",
                "fit": "1/21 迪士尼海洋下午 14:00–17:00 之間順路",
                "note": "只有下午三小時販售，錯過就沒有；カスバ・フードコート為行動點餐對象店。非牛肉品項。",
                "url": "https://www.threads.com/@jun_love_tokyodisney/post/DgyswK0k-fn",
                "imgs": ["img/picks/20261222-disneysea-naan-1.svg", "img/picks/20261222-disneysea-naan-2.svg"]
        },
        {
                "cat": "好吃",
                "title": "珈琲天国（淺草老喫茶・「天国」燒印熱鬆餅）",
                "area": "淺草 1-41-9（六區通，淺草站步行約 5–8 分鐘）",
                "source": "Facebook",
                "why": "昭和風老喫茶，招牌熱鬆餅烙上「天国」字樣、熱狗堡也受歡迎，杯盤都有店名，拍照有記憶點；無牛肉問題，長輩學生都合適。Tabelog 約 3.6（約 731 則，第三方彙整、出發前再核對，店家頁連結未查證）。",
                "when": "12:00–18:30，週二公休（1/20 週三有營業）",
                "price": "熱鬆餅單品 ¥750、套餐（附咖啡或紅茶）¥1,400、熱狗約 ¥480–580；只收現金、每人需點一杯飲料",
                "transport": "上野搭銀座線到淺草約 10 分鐘，步行約 5–8 分鐘",
                "fit": "1/22 淺草日下午茶候選，與傳法院通、六區一帶順路",
                "note": "只有約 15 席、不能訂位，5 人可能要等或拆桌；現點現烤出餐慢，別排在趕時間前。",
                "url": "https://www.facebook.com/ericlovetokyou/posts/pfbid0RCURwoSnyMJ3u9gem1nRP68N3DnBrvReqP4ML2MEAPhi6vQGvMWccRx5dou59GmNl",
                "imgs": ["img/picks/20261222-coffee-tengoku-1.svg", "img/picks/20261222-coffee-tengoku-2.svg"]
        },
        {
                "cat": "好吃",
                "title": "うさぎや 上野本店（東京三大銅鑼燒之一）",
                "area": "上野 1-10-10（御徒町站步行約 4 分鐘）",
                "source": "Facebook",
                "why": "1913 年創業、Tabelog 和菓子百名店 2026，銅鑼燒皮濕潤、豆餡清爽；離住宿很近，外帶當點心或伴手禮都方便，長輩也喜歡。",
                "when": "9:00–18:00，週三公休（1/20 買不到）",
                "price": "銅鑼燒約 ¥240–270／個（來源不一、出發前再核對）；只收現金",
                "transport": "住宿一帶步行約 10 分鐘，或御徒町站步行約 4 分鐘",
                "fit": "1/24 上野日或任一非週三早上出門順路買；16:00 後買銅鑼燒建議先電話預約",
                "note": "賞味期限約含購買日 2 天，不適合帶回台灣送禮，買來當天或隔天吃最好。",
                "url": "https://www.facebook.com/tada.tokyo/posts/pfbid0gV3RrmJWziVB7jPwQZXeVsWa9C3WVYrsSGr6VA3z3dcRwcMdJqwjbUvjFdSvcdtml",
                "imgs": ["img/picks/20261222-usagiya-1.svg", "img/picks/20261222-usagiya-2.svg"],
                "tabelog": {
                        "score": 3.84,
                        "count": 4103,
                        "url": "https://tabelog.com/tokyo/A1311/A131101/13003599/"
                }
        },
        {
                "cat": "好吃",
                "title": "名代 宇奈とと 上野店（平價炭火鰻魚飯）",
                "area": "上野 6-11-15（阿美橫町巷內）",
                "source": "Facebook",
                "why": "炭火現烤鰻魚飯價格親民，對應必吃清單的鰻魚飯；就在阿美橫町、離住宿近，5 人吃一餐負擔小，無牛肉問題。Tabelog 評分未查證。",
                "when": "約 10:00–23:00（來源不一，出發前再核對）",
                "price": "鰻魚丼約 ¥640 起、鰻重約 ¥1,060 起（連鎖菜單價、各店可能不同）",
                "transport": "住宿步行到阿美橫町約 10 分鐘",
                "fit": "1/24 上野・阿美橫町順路午晚餐候選，或任一晚回住宿前",
                "note": "台北已開分店（2026/12/18），不是日本限定；價值在上野現烤與價格。店面不大、熱門時段可能排隊。",
                "url": "https://www.facebook.com/li.yi.qun.890875/posts/pfbid02Dz276uBZD4LHCyyXEeY7ZNMPqUSCjv74LsYiREgBNkgyrUk8sKNvyMUA8kse6Crhl",
                "imgs": ["img/picks/20261222-unatoto-1.svg", "img/picks/20261222-unatoto-2.svg"]
        },
        {
                "cat": "好吃",
                "title": "EKIYOKO BAKE（鎌倉長谷・香料奶茶與栗子塔）",
                "area": "鎌倉市長谷 2-14-11（江之電長谷站旁）",
                "source": "Threads",
                "why": "台灣創作者推薦的隱藏甜點店：奶泡濃郁的香料奶茶、栗子塔被評為今年最喜歡；也有抹茶司康與塔類，學生會喜歡。Tabelog 評分未查證。",
                "when": "約 10:00–18:00（出發前再核對）",
                "price": "塔類約 ¥580–680（評論價，出發前再核對）；內用每人需點飲料",
                "transport": "上野到鎌倉約 1 小時多，再轉江之電到長谷",
                "fit": "目前行程沒有鎌倉日；若之後想換一天去鎌倉（大佛、長谷寺）可順路，否則先收藏",
                "note": "店小座位少；栗子塔為季節品項，1 月是否還有未查證。",
                "url": "https://www.threads.com/@yoyoeatfood/post/DhKzpbBn6x1",
                "imgs": ["img/picks/20261222-ekiyoko-bake-1.svg", "img/picks/20261222-ekiyoko-bake-2.svg"]
        }
]
    },
    {
      date: "2026-12-21",
      items: [
        {
                  "cat": "活動",
                  "title": "Final Fantasy 40 週年紀念展「終わりなきファンタジーの世界」",
                  "area": "上野・東京國立博物館 表慶館（上野公園 13-9）",
                  "source": "Threads（日文貼文）",
                  "why": "FF 40 週年特展就在住宿旁的上野公園，國寶・重要文化財與 FF 角色聯名、體驗型展示；平常少開放的明治洋館表慶館本身也值得看，學生與大人都容易有共鳴。",
                  "when": "2027/1/8–4/4（前期 1/8–2/14），全日日期指定制、上午／下午時段二選一（查證）",
                  "price": "早割至 2027/1/7 23:59（日本時間）：一般 ¥3,200、學生（高中・大學・專門）¥2,400、兒童（國中小）¥1,100；1/8 起一般 ¥3,500、學生 ¥2,700、兒童 ¥1,300（查證）",
                  "transport": "住宿一帶步行到上野公園約 15–20 分鐘",
                  "fit": "1/24 上野東照宮・冬牡丹同在上野公園，可同日排；決定去的話 1/7 前買早割最划算",
                  "note": "博物館正門不售票，要先在售票平台（Asoview、Seven Ticket、Square Enix App、JRE MALL 等）買日期指定票；5 人早割約 ¥13,100（一般 3＋學生 1＋兒童 1）。",
                  "url": "https://www.threads.com/@wan_henshubu/post/DhG6-kEjgvm",
                  "imgs": ["img/picks/20261221-ff40-exhibition-1.svg", "img/picks/20261221-ff40-exhibition-2.svg"]
        },
        {
                  "cat": "好吃",
                  "title": "銀座ブラジル 淺草店（老喫茶厚切起司吐司・豬排三明治）",
                  "area": "淺草 1-28-2（新仲見世通，淺草站步行約 5 分鐘）",
                  "source": "Threads",
                  "why": "60 年老喫茶的招牌厚切起司吐司與元祖豬排三明治都是豬肉／起司、無牛肉問題，份量大適合分食，昭和氛圍是記憶點。",
                  "when": "約 9:00–15:30，週三・週四休（來源不一，出發前再核對）；1/20 是週三，可能公休要先確認",
                  "price": "起司吐司約 ¥1,000、豬排三明治約 ¥1,200–1,500、咖啡約 ¥450（評論價，出發前再核對）；只收現金",
                  "transport": "上野搭銀座線到淺草約 10 分鐘，步行約 5 分鐘",
                  "fit": "1/22 淺草日順路（但可能週五公休，備案性質）；或改天經過淺草時",
                  "note": "夫妻經營、出餐慢，評論常見等 30–90 分鐘，起司吐司一組限點一份；趕時間不適合，Tabelog 評分未查證。",
                  "url": "https://www.threads.com/@xuqingqing607/post/DhC9SfakREB",
                  "imgs": ["img/picks/20261221-ginza-brazil-1.svg", "img/picks/20261221-ginza-brazil-2.svg"]
        },
        {
                  "cat": "好吃",
                  "title": "名代秘伝の味 じゅげむ 上野御徒町店（大阪章魚燒）",
                  "area": "阿美橫町・上野 6-9-1（御徒町站步行約 3 分鐘）",
                  "source": "Facebook",
                  "why": "阿美橫町裡的大阪風章魚燒，日本網友說每次來上野都買回家、便宜好吃；章魚燒無牛肉，5 人分食當小吃剛好，離住宿很近。",
                  "when": "營業時間未查證，出發前再核對",
                  "price": "章魚燒 6 個約 ¥450、8 個約 ¥550，章魚仙貝約 ¥300（評論價）",
                  "transport": "住宿步行約 5–10 分鐘到阿美橫町",
                  "fit": "1/24 下午阿美橫町順路；或任一晚回住宿前小吃",
                  "note": "現點現做很燙小心燙口；站著吃／外帶為主，長輩久站要留意。Tabelog 未查證（第三方站顯示 3.27）。",
                  "url": "https://www.facebook.com/FPCChannel/posts/pfbid02RsEHkhvhmK7mMw7uNJhWHMm8w58KDJFBfgR7n4rDgeC93JF3JM9LxJxq57VhewYCl",
                  "imgs": ["img/picks/20261221-jugemu-1.svg", "img/picks/20261221-jugemu-2.svg"]
        },
        {
                  "cat": "活動",
                  "title": "森萬里子：燦燦（森美術館大規模個展）",
                  "area": "六本木・森美術館（六本木之丘森大樓 53F）",
                  "source": "Threads",
                  "why": "24 年來日本最大規模個展，約 40 件作品含互動裝置 wave UFO，沉浸感強；53 樓同時能看夜景，室內慢慢逛不累。",
                  "when": "2026/10/31–2027/3/28，10:00–22:00（週二至 17:00），與行程重疊（查證）",
                  "price": "平日一般 ¥2,800（線上 ¥2,600）、學生（高中・大學）¥1,700（線上 ¥1,600）、65 歲以上 ¥2,400（線上 ¥2,200）、國中以下免費；假日各加 ¥200（查證）",
                  "transport": "上野出發約 30–40 分鐘到六本木站，步行約 3 分鐘",
                  "fit": "雨天備案或想看六本木夜景那晚；不在現有骨架順路線上，屬專程",
                  "note": "事前預約制（日期指定票），有空位才可當日窗口買；貼文建議白天去較有機會進互動裝置。",
                  "url": "https://www.threads.com/@stay018/post/DhI09jeH65L",
                  "imgs": ["img/picks/20261221-mariko-mori-1.svg", "img/picks/20261221-mariko-mori-2.svg"]
        },
        {
                  "cat": "好玩",
                  "title": "「仁王像たちのオフの日」免費小展（2027 年檔期未查證）",
                  "area": "原宿・THE GALLERY OMOTESANDO",
                  "source": "Threads（日文貼文）",
                  "why": "仁王像「下班日常」主題的趣味小展，免費、輕鬆好拍，適合當原宿・表參道散步的順路點。",
                  "when": "原貼文寫 1/9–2/7，但公開資料只查到同系列「2025 冬」（2025/12/5 起）；2027 年 1 月是否舉辦未查證，可能不適用這趟",
                  "price": "免費",
                  "transport": "上野出發約 30 分鐘到原宿／表參道一帶",
                  "fit": "檔期未查證前先不排；若出發前確認 2027 年 1 月有展，再當原宿順路點",
                  "note": "小規模展覽、專程去可能不夠充實；2026-12-22 補查：官方公開資料為 2025 冬檔期，2027 冬未見公告，出發前再核對，不要專程去撲空。",
                  "url": "https://www.threads.com/@gohantabetaiii/post/DhFOtCLHy-G",
                  "imgs": ["img/picks/20261221-nio-exhibition-1.svg", "img/picks/20261221-nio-exhibition-2.svg"]
        },
      ]
    },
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
          url: "https://www.threads.com/@letsgojp_official/post/Dg8_YUyk0SP",
          imgs: ["img/picks/20261220-mymelody-exhibition-1.svg", "img/picks/20261220-mymelody-exhibition-2.svg"]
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
          url: "https://www.threads.com/@tanaka_tatsuya/post/DgzrnngoC8t",
          imgs: ["img/picks/20261220-small-muji-1.svg", "img/picks/20261220-small-muji-2.svg"]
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
          fit: "1/22 淺草日下午順路加站（與已排抹茶擇一或分食）",
          note: "Tabelog 店家頁未查到；現點現做、尖峰要等，17:00 就關門不要太晚去。",
          url: "https://www.threads.com/@fattsai/post/Dg2dI_yGL9l",
          imgs: ["img/picks/20261220-kamon-no-kaori-1.svg", "img/picks/20261220-kamon-no-kaori-2.svg"]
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
          imgs: ["img/picks/20261220-espresso-d-works-1.svg", "img/picks/20261220-espresso-d-works-2.svg"],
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
          imgs: ["img/picks/20261220-pelican-cafe-1.svg", "img/picks/20261220-pelican-cafe-2.svg"],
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
          url: "https://www.facebook.com/tokyoartmuseum/posts/pfbid0BN6SryrgtsvRTjiaLM3CPyYbHS1iEitvTmPvLwVCWTnjDyETkA8gLWYFD6b1YK7ml",
          imgs: ["img/picks/20261219-orsay-exhibition-1.svg", "img/picks/20261219-orsay-exhibition-2.svg"]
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
          imgs: ["img/picks/20261219-kamo-to-negi-1.svg", "img/picks/20261219-kamo-to-negi-2.svg"],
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
          imgs: ["img/picks/20261219-issuntei-1.svg", "img/picks/20261219-issuntei-2.svg"],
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
          url: "https://www.facebook.com/reel/1135730325918043/",
          imgs: ["img/picks/20261219-shimura-shoten-1.svg", "img/picks/20261219-shimura-shoten-2.svg"]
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
          url: "https://www.threads.com/@steven.wang1224/post/DhHy-u5CUTI",
          imgs: ["img/picks/20261219-tokyo-dome-illumination-1.svg", "img/picks/20261219-tokyo-dome-illumination-2.svg"]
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
          imgs: ["img/picks/20261218-renkon-1.svg", "img/picks/20261218-renkon-2.svg"],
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
          fit: "1/22 淺草日順路",
          note: "Tabelog 店家頁未查到；部分來源寫只收現金，備好現金。",
          url: "https://www.facebook.com/ericlovetokyou/posts/pfbid02ftkHaVaX1uzkhokniyJm8YhpKMsiYLTMzCLDq7JLTDo5dVjtFW1dcubrdnTW4FXEl",
          imgs: ["img/picks/20261218-ryushotei-nishimura-1.svg", "img/picks/20261218-ryushotei-nishimura-2.svg"]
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
          imgs: ["img/picks/20261218-bunraku-1.svg", "img/picks/20261218-bunraku-2.svg"],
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
          fit: "1/23 待排日（有樂町、日本橋一帶順路），或 1/24 下午分組",
          note: "只有 8 席，5 人同場要早訂；價格不低，適合當特別體驗而非正餐。",
          url: "https://www.facebook.com/reel/1720868326423251/",
          imgs: ["img/picks/20261218-nib-cacao-1.svg", "img/picks/20261218-nib-cacao-2.svg"],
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
          fit: "1/22 淺草日 18:00 場（會取代當晚晚餐安排）",
          note: "價格是最大門檻；這是表演秀不是正式比賽；觀眾挑戰可自由參加，長輩看秀即可。",
          url: "https://www.facebook.com/funtime.com.tw/posts/pfbid0SPhZbEktNYfzkSAzTnnd6KRzLvwBZENY8DXPjFMo8ZmeU68Et3MypbTnkkxACh8Gl",
          imgs: ["img/picks/20261218-asakusa-sumo-1.svg", "img/picks/20261218-asakusa-sumo-2.svg"]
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
          fit: "1/22 淺草日傍晚順路，或任一晚散步",
          note: "戶外夜間較冷，長輩注意保暖；只挑牛嶋神社＋河岸一段走就好，不必全程走完。",
          url: "https://www.threads.com/@linshibi/post/DhElc8RCHO9",
          imgs: ["img/picks/20261218-taketoro-1.svg", "img/picks/20261218-taketoro-2.svg"]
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
          url: "https://www.facebook.com/permalink.php?story_fbid=pfbid02yMEhc5CnopgWzoQMrpsf9PsUkvKyPffc2BzvJa3Z8ZqZYyFyk2FnN7KY2pfYrFABl&id=61583539357111",
          imgs: ["img/picks/20261218-marunouchi-illumination-1.svg", "img/picks/20261218-marunouchi-illumination-2.svg"]
        }
      ]
    }
  ]
};
