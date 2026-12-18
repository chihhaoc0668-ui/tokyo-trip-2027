// 每日收集資料：每天在 days 最前面新增一天，updated 改為當天日期。
// 欄位：cat（好吃/好玩/活動）、title、area、source（Facebook/Threads）、why、when、price、
// transport、fit、note、url（原貼文）、tabelog（{score, count, url}，餐廳才填）。
// 內容公開存放，只寫公開資訊，不寫家人私人資料。
window.PICKS = {
  updated: "",
  days: []
};
