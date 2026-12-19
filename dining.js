'use strict';
// 2026/12/14 查閱店家、官方觀光與道之驛資料；全部為用餐候選。
const dining = {
  "blueSealNago": {
    "name": "Blue Seal 名護店",
    "address": "ブルーシール 名護 沖縄県名護市東江5-22-20",
    "dish": "冰淇淋口味依現場供應選擇。",
    "reason": "12/21南下那霸途中安排吃冰短停，兩版皆適用。",
    "route": "Day 7・12/21今歸仁退房後，順路到名護店吃冰，預留20～30分鐘，再繼續南下。保留分段乘車、回房休息與還車緩衝；不順路或時間不足就跳過。",
    "hours": "2026/12/18查核官方：10:00～21:00，有停車場；臨時營業異動與停車入口出發前確認。",
    "source": "https://map.blueseal.co.jp/shop-info/?id=nago",
    "checked": "2026/12/18",
    "status": "12/21吃冰短停"
},
  "airando": {
    "name": "Airando Fiji Restaurant & Cafe",
    "address": "Airando Fiji Restaurant & Cafe 沖縄県国頭郡今帰仁村古宇利294-1",
    "dish": "可詢問斐濟蝦咖哩、奶油燉菜或塔可；當日菜單與供應以店家為準。",
    "reason": "12/18使用者指定接下來前往用餐，尚非已到訪紀錄；位於古宇利島。",
    "route": "Day 4・12/18安排用餐，取代當天其他用餐候選；美麗海、備瀨與入住順序依實際時間調整，保留分段乘車與回房休息。",
    "hours": "12/18查核：飯店官方旅遊介紹列有停車場；各平台營業時間有落差，店家官方社群未能核實，當日營業、最後點餐及停車入口待確認。",
    "source": "https://www.oriental-hotels.com/experience/79/",
    "extra": "https://www.instagram.com/airandocafe/",
    "checked": "2026/12/18",
    "status": "12/18用餐安排・營業待確認"
},
  "onnaMarket": {
    "name": "恩納之驛・なかゆくい市場",
    "address": "おんなの駅 なかゆくい市場 沖縄県恩納村仲泊1656-9",
    "dish": "小吃攤擇一當輕食，再看當季水果或甜點；不用每攤都買。",
    "reason": "琉球村一帶活動或分段北上時，好用的補給與用餐選項；是產直市場加飲食攤，不是單一餐廳。",
    "route": "Day 2 北上午餐／休息，或 Day 3 琉球村周邊輕食；若晚餐吃牛排，午餐可簡單些。萬座毛以北不特地折返。",
    "hours": "官網市場 10:00～19:00；各攤營業另確認。觀光協會列有停車場；座位是否適合久坐看現場。",
    "source": "https://onnanoeki.com/",
    "extra": "https://goto-onna.com/facility/nakayukui-market/"
  },
  "nakijinSoba": {
    "name": "今歸仁そば",
    "address": "今帰仁そば 沖縄県今帰仁村諸志181",
    "dish": "自家製沖繩麵，選軟骨豬肋或鹽味三層肉；想吃在地感的午餐可優先考慮。",
    "reason": "古民家氛圍、阿古豬與柴魚湯頭，適合水族館日返回今歸仁方向的午餐候選。",
    "route": "Day 4 水族館後午餐；和岸本食堂二選一。Day 6 只有路線順路時採用，不為午餐來回跑。",
    "hours": "官網 10:00～16:30，最後點餐 16:00、售完提早結束；第 3 個週二休，臨休查店家 Instagram。有停車場，第二停車場約步行 100 公尺。",
    "source": "https://www.nakijinsoba.jp/shop.html",
    "extra": "https://www.nakijinson.jp/spot.php?ct=2&id=160"
  },
  "kishimoto": {
    "name": "岸本食堂・きしもと食堂本店",
    "address": "きしもと食堂 本店 沖縄県本部町渡久地5",
    "dish": "木灰製法的手打沖繩麵；注意麵條粗細與柴魚風味，想換個口感可選這家。",
    "reason": "以傳統手打麵為看點的本部老店，重點在吃麵，不是景觀餐廳。",
    "route": "Day 4 本部市區午餐備案，需要離開水族館周邊；回程若走今歸仁方向，先比較繞行與排隊，勿為名店壓縮休息。",
    "hours": "官方觀光資料列有停車場；本店營業、休息日、停車入口與座位形式出發前確認，排隊久改另一家。",
    "source": "https://www.okinawastory.jp/gourmet/600004601"
  },
  "oceanBlue": {
    "name": "Ocean Blue・古宇利海洋塔",
    "address": "Ocean Blue 古宇利オーシャンタワー 沖縄県今帰仁村古宇利538",
    "dish": "窯烤披薩可作午餐，想少吃一點可詢問當日甜點與飲料。",
    "reason": "想一邊吃飯一邊看古宇利大橋與海景，可考慮這家。賣點是餐點與景觀一起享受。",
    "route": "Day 6 選古宇利島備案才安排。它在海洋塔園區，不是過橋後海灘旁的即停即吃；若只想短停，可不用特地上去。",
    "hours": "官網 Ocean Blue 11:00～18:00，餐點最後點餐 17:00；散客請選 Ocean Blue，Island Blue 目前以團體為主。餐廳是否需入園票、停車後動線與當日接待先確認。",
    "source": "https://www.kouri-oceantower.com/restaurant.html"
  },
  "kyodaFood": {
    "name": "道之驛許田・小吃補給",
    "address": "道の駅許田 沖縄県名護市許田17-1",
    "dish": "海蘊天婦羅、豬肉蛋等小吃看當日攤位選一兩樣；適合補給，不必當成大餐。",
    "reason": "北上或南下時兼顧休息、買特產與吃小點的實用停靠站。",
    "route": "Day 2 或 Day 7 沿 58 號線經過才停；若走高速公路不經過，需先評估繞行，不把它當成高速公路服務區。",
    "hours": "道之驛連絡會列 8:30～19:00，但各賣場、攤位不同；有停車場。小吃現場供應確認。",
    "source": "https://www.michi-no-eki.jp/stations/views/19813"
  },
  "ogimiFood": {
    "name": "Yambaru Seaside・道之驛大宜味",
    "address": "レストランやんばるシーサイド 道の駅おおぎみ 沖縄県大宜味村津波95",
    "dish": "香檬沖繩麵是有地方特色的選項；也可詢問鹽豬肉沖繩麵當日是否供應。",
    "reason": "以山原與沖繩食材為主的餐廳，把大宜味特產香檬和午餐連在一起。",
    "route": "Day 6 選舊塩屋小學校或北部遠行、經過大宜味時考慮。農園在名護市，不因名字有「ぶながや」就特地往大宜味繞。",
    "hours": "餐廳與販售區營業可能不同，當日時間、休館與停車動線待確認；定位用津波95，勿選舊道之驛根路銘1373。",
    "source": "https://www.yambaru-vc.com/restaurant/",
    "extra": "https://www.okinawastory.jp/news/tourism/michinoeki_ogimi"
  }
};
const nearbyDining={village:['onnaMarket'],aquarium:['nakijinSoba','kishimoto'],bise:['nakijinSoba','kishimoto'],island:['airando','oceanBlue'],school:['ogimiFood'],hedo:['ogimiFood'],rocks:['ogimiFood']};
