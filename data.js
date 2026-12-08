// 2027 義大利蜜月五大行程完整結構化資料
// 資料來源：菁選旅遊、誠翔運通、雋品旅行社官網行程頁面（擷取日期：2026-12-06）與各大社群平台綜合評測

window.ITALY_DATA = {
  meta: {
    targetSeason: "2027 年 4 月下旬",
    retrievedDate: "2026-12-06",
    note: "價格、航班時間、飯店名單與成團狀態皆以各旅行社官網即時公告與行前說明會為準。"
  },

  tours: [
    {
      id: "primo14",
      agency: "菁選旅遊",
      agencyEn: "PRIMO TOUR",
      shortName: "菁選・幸福14日",
      name: "夏．幸福系列．華航直飛義大利14日",
      tagline: "米其林 3+2+1 全星制霸 × 三城連泊（威尼斯本島/佛羅倫斯/羅馬5★）× 卡布里住島",
      url: "https://www.primotour.com.tw/%E7%BE%A9%E5%A4%A7%E5%88%A9/%E5%A4%8F-%E5%B9%B8%E7%A6%8F%E7%B3%BB%E5%88%97-%E8%8F%AF%E8%88%AA%E7%9B%B4%E9%A3%9B%E7%BE%A9%E5%A4%A7%E5%88%A914%E6%97%A5",
      color: "#C45335",
      colorSoft: "#FDF1ED",
      colorBorder: "#E8B4A6",
      badge: "4月下旬・全星米其林＋少自理",
      days: 14,
      nightsLocal: 11,
      aprilFit: "perfect",
      aprilFitLabel: "完美命中 4月下旬",
      aprilFitNote: "4/20、4/27 皆開團且已「即將成團」，4 月下旬有入住卡布里島 1 晚（僅 6–8 月不住島）。",
      airline: "中華航空直飛羅馬來回",
      flightSummary: "去 CI 75 23:55→07:55+1｜回 CI 76 11:00→05:40+1",
      baggage: "國際段 2 件×23kg；國內段限重依航空公司規定（通常 20–23kg）",
      domesticFlights: 1,
      domesticFlightDesc: "東海岸機場 → 米蘭（晚班機 FR/AZ）",
      trains: 2,
      trainDesc: "2 段高速列車商務艙/Prima Class（米蘭→威尼斯、威尼斯→佛羅倫斯）",
      lateAprilPrice: 246900,
      priceRangeLabel: "NT$241,900 ~ 249,900",
      pricePerDay: Math.round(246900 / 14),
      maxDiscountPerPerson: 9000,
      discountNote: "雙人最高折 $18,000（每人最高 $9,000：早鳥最高$6,000 + PO文/蜜月/老客戶推薦疊加）",
      deposit: "NT$40,000 / 人",
      inclusions: "含全程導遊/司機/領隊小費、飯店行李搬運費（1人1件）、表列門票餐食、500萬旅責險 + 贈中信500萬個人旅平險（含150萬海外突發疾病）",
      fiveStarNights: 3,
      fiveStarDetail: "馬特拉 5★ 1晚 + 羅馬市區 5★ 2晚",
      consecutiveStaysCount: 3,
      consecutiveStays: ["威尼斯本島 4★ 2晚", "佛羅倫斯 4★ 2晚", "羅馬市區 5★ 2晚"],
      capriOvernight: true,
      capriNote: "4月下旬入住卡布里島 4★ 1晚（6–8月改住拿坡里或其他城市5★）",
      veniceIslandStay: "威尼斯聖馬可本島 4★ 連泊 2 晚（步行即達景點）",
      romeHotelLoc: "羅馬市中心 5★ 連泊 2 晚（Grand Hotel Palace / art'otel Via Veneto 等）",
      michelinSummary: "3★ + 2★ + 1★ + 推薦 + 曾獲推薦丁骨牛排",
      michelinStars: [3, 2, 1],
      specialDining: "五團唯二集滿 3+2+1 全星米其林，西餐多數含酒水，自理餐最少",
      selfMeals: 2,
      chineseMeals: 2,
      totalMainMeals: 22,
      drinksPolicy: "行程表西式午/晚餐多數明載含酒水，中餐含茶水",
      pros: [
        "2027/4/20、4/27 皆開團且已「即將成團」，成團確定性最高",
        "米其林 3★＋2★＋1★＋推薦一次集滿，且僅 2 餐自理（五團最少）最無腦",
        "馬特拉入住 5★（比雋品 4★ 高一階），並兼顧威尼斯本島＋佛羅倫斯＋羅馬 5★ 三城連泊",
        "4月下旬入住卡布里島 1 晚，且含威尼斯墨魚麵＋半隻龍蝦料理"
      ],
      cons: [
        "4月下旬牌價 NT$246,900，比雋品艷夏貴 $14,000、比拾景貴 $11,000",
        "五星晚數（3晚）少於誠翔愛不釋手（6晚）與全星漫遊（5晚）",
        "無五漁村、無西恩納／酒莊品酒、無洞穴餐廳",
        "米蘭逛完大教堂趕赴三星午餐，米蘭自由購物時間偏短"
      ],
      attractions: {
        colosseum: "入內（額滿改古羅馬廣場）",
        vatican: "入內（遇管制退 €25）",
        pantheon: "行程造訪（未標明含票）",
        romeNight: "含（夏季古蹟巡禮／冬季夜遊）",
        pompeii: "入內導覽",
        capriStay: "入住卡布里島 1 晚",
        blueGrotto: "含船票（未進不退）",
        amalfi: "車遊阿瑪菲＋蘇連多",
        matera: "五星 1 晚＋夜拍＋古城",
        alberobello: "蘑菇村入內漫遊",
        grottaPalazzese: false,
        cinqueTerre: false,
        siena: false,
        winery: false,
        orvieto: false,
        pisa: "奇蹟廣場・斜塔拍照",
        sanGimignano: "山城漫遊",
        civita: "天空之城入城",
        florenceUffizi: "烏菲茲入內＋連泊 2 晚",
        venice: "本島連泊 2 晚・道奇宮・貢多拉・彩色島（含墨魚麵+龍蝦）",
        milanDuomo: "米蘭大教堂電梯登頂",
        simCard: "未標明贈送"
      },
      route: [
        { city: "rome", label: "羅馬(抵達市區觀光)", nights: 0, mode: "flight_in" },
        { city: "naples", label: "拿坡里", nights: 1, stars: 4 },
        { city: "capri", label: "卡布里島", nights: 1, stars: 4 },
        { city: "amalfi", label: "阿瑪菲(車遊)", nights: 0 },
        { city: "matera", label: "馬特拉", nights: 1, stars: 5 },
        { city: "alberobello", label: "蘑菇村", nights: 0 },
        { city: "milan", label: "米蘭", nights: 1, stars: 4, legMode: "domestic" },
        { city: "venice", label: "威尼斯本島", nights: 2, stars: 4, legMode: "train" },
        { city: "florence", label: "佛羅倫斯", nights: 2, stars: 4, legMode: "train" },
        { city: "pisa", label: "比薩", nights: 0 },
        { city: "tuscany", label: "聖吉米納諾/托斯卡尼莊園", nights: 1, stars: 4 },
        { city: "civita", label: "天空之城", nights: 0 },
        { city: "rome", label: "羅馬市區", nights: 2, stars: 5 }
      ],
      departures: [
        { date: "2027-03-30", weekday: "二", price: 241900, status: "可報名", note: "清明連休・不住卡布里島", lateApril: false, month: "03" },
        { date: "2027-04-06", weekday: "二", price: 243900, status: "可報名", note: "含卡布里島住宿", lateApril: false, month: "04" },
        { date: "2027-04-13", weekday: "二", price: 243900, status: "可報名", note: "含卡布里島住宿", lateApril: false, month: "04" },
        { date: "2027-04-20", weekday: "二", price: 246900, status: "即將成團", note: "熱銷中・4月下旬推薦", lateApril: true, month: "04" },
        { date: "2027-04-27", weekday: "二", price: 246900, status: "即將成團", note: "熱銷中・4月下旬推薦", lateApril: true, month: "04" },
        { date: "2027-05-04", weekday: "二", price: 246900, status: "即將成團", note: "熱銷中", lateApril: false, month: "05" },
        { date: "2027-05-11", weekday: "二", price: 246900, status: "可報名", note: "", lateApril: false, month: "05" },
        { date: "2027-05-18", weekday: "二", price: 246900, status: "即將成團", note: "熱銷中", lateApril: false, month: "05" },
        { date: "2027-05-25", weekday: "二", price: 246900, status: "可報名", note: "", lateApril: false, month: "05" },
        { date: "2027-06-01", weekday: "二", price: 249900, status: "可報名", note: "6–8月不住卡布里改5★", lateApril: false, month: "06" },
        { date: "2027-06-08", weekday: "二", price: 249900, status: "即將成團", note: "熱銷中・端午檔期", lateApril: false, month: "06" },
        { date: "2027-06-15", weekday: "二", price: 249900, status: "可報名", note: "6–8月不住卡布里改5★", lateApril: false, month: "06" }
      ],
      daily: [
        { day: 1, region: "flight", route: "台北 ✈ 羅馬", highlights: ["華航 CI75 23:55 直飛羅馬"], meals: { b: "無", l: "無", d: "機上套餐" }, hotel: "夜宿機上", tags: ["直飛"] },
        { day: 2, region: "rome", route: "羅馬機場 → 羅馬市區 → 拿坡里地區", highlights: ["羅馬競技場(入內)", "君士坦丁凱旋門", "萬神殿・許願池・納沃那廣場"], meals: { b: "機上", l: "燉牛尾風味(含酒水)", d: "坎帕尼亞料理(含酒水)" }, hotel: "Gold Tower Lifestyle / Towers Stabiae 等 ★★★★", tags: ["羅馬"] },
        { day: 3, region: "south", route: "飯店 → 龐貝古城 → 搭船前往卡布里島", highlights: ["龐貝古城導覽", "搭船登卡布里島", "卡布里小鎮漫遊"], meals: { b: "飯店", l: "龐貝地方料理(含酒水)", d: "南義海鮮料理(含酒水)" }, hotel: "Hotel Regina Cristina / Villa San Felice / Syrene Capri ★★★★（住島上）", tags: ["卡布里住島"] },
        { day: 4, region: "south", route: "卡布里島 → 蘇連多 → 車遊阿瑪菲 → 馬特拉", highlights: ["藍洞船票＋卡布里纜車", "蘇連多漫遊・車遊阿瑪菲海岸", "馬特拉夜拍"], meals: { b: "飯店", l: "南義地方料理(含酒水)", d: "米其林推薦料理(含酒水)" }, hotel: "Eurostars Matera La Suite ★★★★★", tags: ["五星", "米其林推薦", "藍洞"] },
        { day: 5, region: "south", route: "馬特拉 → 阿貝羅貝洛(蘑菇村) → 東海岸機場 ✈ 米蘭", highlights: ["馬特拉石窟古城", "阿貝羅貝洛蘑菇村", "傍晚搭國內班機飛米蘭"], meals: { b: "飯店", l: "普利亞地方料理(含酒水)", d: "方便遊玩自理" }, hotel: "Starhotels Grand Milan / Crowne Plaza Malpensa 等 ★★★★", tags: ["國內班機", "自理餐"] },
        { day: 6, region: "milan", route: "米蘭市區 → 米其林三星饗宴 → 高鐵前往威尼斯", highlights: ["米蘭大教堂(含電梯登頂)・拱廊", "米其林三星午餐", "高速列車商務艙赴威尼斯"], meals: { b: "飯店", l: "米其林三星饗宴(含酒水)", d: "方便遊玩自理" }, hotel: "Palazzo San Lorenzo / Ca' dei Conti / Splendid Venice ★★★★（本島連泊1）", tags: ["米其林3★", "高鐵", "威尼斯本島", "自理餐"] },
        { day: 7, region: "venice", route: "全日威尼斯本島浪漫文化之旅", highlights: ["道奇宮入內・貢多拉4人1艘", "聖馬可教堂與廣場・里亞托橋", "午後威尼斯自由活動"], meals: { b: "飯店", l: "墨魚麵風味(含酒水)", d: "龍蝦風味料理每人半隻(含酒水)" }, hotel: "Palazzo San Lorenzo / Ca' dei Conti / Splendid Venice ★★★★（本島連泊2）", tags: ["連泊", "威尼斯本島"] },
        { day: 8, region: "venice", route: "威尼斯 → 彩色島 → 高鐵前往佛羅倫斯", highlights: ["聖馬可島早安自由時光", "彩色島搭船漫遊", "Italo高速列車商務艙赴佛羅倫斯"], meals: { b: "飯店", l: "彩色島海鮮料理(含酒水)", d: "曾獲米其林推薦・丁骨牛排(含酒水)" }, hotel: "Hilton Garden Inn Florence / Starhotels Tuscany ★★★★（連泊1）", tags: ["高鐵", "丁骨牛排"] },
        { day: 9, region: "florence", route: "全日佛羅倫斯文藝復興之旅", highlights: ["烏菲茲美術館入內導覽", "領主廣場・聖母百花大教堂・金豬噴泉", "午後老城自由逛街"], meals: { b: "飯店", l: "米其林一星饗宴(含酒水)", d: "中華料理七菜一湯" }, hotel: "Hilton Garden Inn Florence / Starhotels Tuscany ★★★★（連泊2）", tags: ["連泊", "米其林1★", "中餐"] },
        { day: 10, region: "tuscany", route: "佛羅倫斯 → 比薩 → 聖吉米納諾 → 托斯卡尼莊園", highlights: ["比薩奇蹟廣場・斜塔", "米其林二星午餐", "聖吉米納諾・入住托斯卡尼莊園"], meals: { b: "飯店", l: "米其林二星饗宴(含酒水)", d: "托斯卡納地方料理(含酒水)" }, hotel: "Palazzo San Lorenzo Spa / Il Patriarca / Il Piccolo Castello ★★★★", tags: ["米其林2★", "莊園"] },
        { day: 11, region: "tuscany", route: "托斯卡尼莊園 → 天空之城 → 羅馬", highlights: ["早晨漫步莊園", "白露里治奧天空之城", "前往羅馬入住市區五星"], meals: { b: "飯店", l: "紅酒山豬風味(含酒水)", d: "羅馬地方料理(含酒水)" }, hotel: "Grand Hotel Palace Rome / art'otel Via Veneto / NH Cinquecento ★★★★★（連泊1）", tags: ["五星", "連泊"] },
        { day: 12, region: "rome", route: "羅馬古城 × 梵蒂岡 × 西班牙台階 × 古蹟巡禮", highlights: ["梵蒂岡博物館・西斯汀・聖彼得大教堂", "西班牙台階自由購物", "贈送古蹟巡禮/夜遊"], meals: { b: "飯店", l: "Pizza分享餐(含飲料)", d: "中華料理七菜一湯" }, hotel: "Grand Hotel Palace Rome / art'otel Via Veneto / NH Cinquecento ★★★★★（連泊2）", tags: ["五星", "連泊", "中餐"] },
        { day: 13, region: "flight", route: "羅馬 ✈ 台北", highlights: ["專車赴羅馬機場退稅", "華航 CI76 11:00 直飛返台"], meals: { b: "飯店或餐盒", l: "機上套餐", d: "機上套餐" }, hotel: "夜宿機上", tags: ["返程"] },
        { day: 14, region: "flight", route: "抵達桃園機場", highlights: ["05:40 返抵台灣，甜蜜蜜月圓滿落幕"], meals: { b: "機上", l: "—", d: "—" }, hotel: "溫暖的家", tags: [] }
      ]
    },

    {
      id: "makoto14",
      agency: "誠翔運通",
      agencyEn: "MAKOTO TOUR",
      shortName: "誠翔・愛不釋手14日",
      name: "【愛不釋手】義大利14日",
      tagline: "6晚奢華五星連泊 × 獨家世界十大浪漫洞穴餐廳 × 卡布里住島",
      url: "https://www.makoto.com.tw/itinerary/areas/sn/countries/ei/dailys/cbe01d70-9d22-11f1-ae02-412e988c6db1/features",
      color: "#8B2635",
      colorSoft: "#FBF0F2",
      colorBorder: "#DFB0B8",
      badge: "奢華飯店王・獨家洞穴餐廳",
      days: 14,
      nightsLocal: 11,
      aprilFit: "perfect",
      aprilFitLabel: "完美命中 4月下旬",
      aprilFitNote: "4/20（即將成團）與 4/27（開放報名）皆開團，官網明確標註卡布里島入住 Hotel Syrene。",
      airline: "中華航空直飛羅馬來回",
      flightSummary: "去 CI075 23:25→07:15+1｜回 CI076 10:25→05:45+1",
      baggage: "國際段 2 件×23kg；火車段大行李由遊覽車專車運送；國內段限重依航司規定",
      domesticFlights: 1,
      domesticFlightDesc: "巴里 → 米蘭（早班機 10:30–11:45，省7小時車程）",
      trains: 2,
      trainDesc: "帕多瓦→威尼斯區間火車 + 威尼斯→佛羅倫斯 Italo 法拉利一等艙（大行李專車送）",
      lateAprilPrice: 252800,
      priceRangeLabel: "NT$246,800 ~ 269,800",
      pricePerDay: Math.round(252800 / 14),
      maxDiscountPerPerson: 8000,
      discountNote: "早鳥最高折 $6,000/人（4個月前）+ 蜜月PO文揪團約 $2,000/人 + 銀行優惠（依當期公告）",
      deposit: "NT$40,000 / 人",
      inclusions: "含全程導遊/司機/領隊小費、飯店行李搬運服務、火車大行李遊覽車運送、表列門票餐食、團體保險",
      fiveStarNights: 6,
      fiveStarDetail: "馬特拉古城 5★ 2晚 + 威尼斯潟湖 5★ 2晚 + 羅馬獨家 Anantara 宮殿 5★ 2晚",
      consecutiveStaysCount: 3,
      consecutiveStays: ["馬特拉古城 5★ 2晚", "威尼斯潟湖 5★ 2晚", "羅馬獨家 Anantara 宮殿 5★ 2晚"],
      capriOvernight: true,
      capriNote: "4/20、4/27 團官網註明入住卡布里島 Hotel Syrene 4★ 1晚（3月團改住阿瑪菲懸崖飯店）",
      veniceIslandStay: "威尼斯朱代卡島 Hilton Molino Stucky 5★ 連泊 2 晚（搭接駁船約15分至聖馬可）",
      romeHotelLoc: "羅馬市中心 Anantara Palazzo Naiadi / InterContinental 5★ 2晚（最後1晚換至機場周邊4★）",
      michelinSummary: "3★ Da Vittorio + 1★ 百花宮 + 推薦×2 + 世界十大洞穴餐廳",
      michelinStars: [3, 1],
      specialDining: "五團唯一安排世界十大浪漫海蝕洞餐廳 Grotta Palazzese（滿位退 NT$10,000/人）",
      selfMeals: 4,
      chineseMeals: 4,
      totalMainMeals: 22,
      drinksPolicy: "官網備註：西式午餐提供桌水，晚餐含酒水（部分特約餐廳午餐可能供應）",
      pros: [
        "五團最高住宿規格：高達 6 晚頂級五星（馬特拉2晚＋威尼斯2晚＋羅馬獨家 Anantara 宮殿2晚）",
        "五團唯一安排「世界十大最浪漫洞穴餐廳 Grotta Palazzese」，蜜月儀式感拉滿",
        "2027/4/20、4/27 完美對應 4 月下旬，且明確鎖定入住卡布里島 Hotel Syrene",
        "搭火車時大行李由遊覽車專車運送，免自己扛行李上下月台"
      ],
      cons: [
        "4月下旬牌價 NT$252,800（每日均價 NT$18,057），為五團最高價",
        "佛羅倫斯僅住 1 晚、無米其林二星、無五漁村／西恩納",
        "中式料理 4 餐＋自理餐 4 餐偏多，且西式午餐原則僅附桌水",
        "羅馬最後 1 晚需從市中心五星換宿機場周邊四星；威尼斯 Hilton 在朱代卡島需搭接駁船"
      ],
      attractions: {
        colosseum: "入內（額滿改個人票或退 NT$500）",
        vatican: "入內（遇管制退 NT$1,000）",
        pantheon: "導覽造訪（含金杯咖啡）",
        romeNight: "含（羅馬古蹟巡禮）",
        pompeii: "入內導覽",
        capriStay: "入住卡布里島 Hotel Syrene 1 晚",
        blueGrotto: "含套票（未進改鎮上觀光）",
        amalfi: "車遊阿瑪菲（波西塔諾觀景台）",
        matera: "五星連泊 2 晚＋深度漫遊",
        alberobello: "蘑菇村入內漫遊",
        grottaPalazzese: "獨家安排（滿位退 NT$10,000）",
        cinqueTerre: false,
        siena: false,
        winery: false,
        orvieto: false,
        pisa: "奇蹟廣場・斜塔（含嘟嘟車）",
        sanGimignano: "山城漫遊",
        civita: "天空之城入城（停留較長）",
        florenceUffizi: "烏菲茲入內（住 1 晚）",
        venice: "潟湖五星連泊 2 晚・道奇宮・鳳尾船・彩色島（含墨魚麵+龍蝦）",
        milanDuomo: "米蘭大教堂電梯登頂",
        simCard: "未標明贈送"
      },
      route: [
        { city: "rome", label: "羅馬(抵達)", nights: 0, mode: "flight_in" },
        { city: "naples", label: "龐貝", nights: 0 },
        { city: "capri", label: "卡布里島", nights: 1, stars: 4 },
        { city: "amalfi", label: "阿瑪菲(車遊)", nights: 0 },
        { city: "matera", label: "馬特拉", nights: 2, stars: 5 },
        { city: "alberobello", label: "蘑菇村/洞穴餐廳", nights: 0 },
        { city: "milan", label: "米蘭/貝爾加莫", nights: 1, stars: 4, legMode: "domestic" },
        { city: "venice", label: "威尼斯(五星)", nights: 2, stars: 5, legMode: "train" },
        { city: "florence", label: "佛羅倫斯", nights: 1, stars: 4, legMode: "train" },
        { city: "pisa", label: "比薩", nights: 0 },
        { city: "tuscany", label: "聖吉米納諾/莊園", nights: 1, stars: 4 },
        { city: "civita", label: "天空之城", nights: 0 },
        { city: "rome", label: "羅馬宮殿5★+機場4★", nights: 3, stars: 5 }
      ],
      departures: [
        { date: "2027-03-30", weekday: "二", price: 252800, status: "即將成團", note: "威尼斯確認St Regis・卡布里改阿瑪菲懸崖飯店", lateApril: false, month: "03" },
        { date: "2027-04-06", weekday: "二", price: 252800, status: "開放報名", note: "", lateApril: false, month: "04" },
        { date: "2027-04-13", weekday: "二", price: 252800, status: "即將成團", note: "", lateApril: false, month: "04" },
        { date: "2027-04-20", weekday: "二", price: 252800, status: "即將成團", note: "卡布里入住 Hotel Syrene・4月下旬推薦", lateApril: true, month: "04" },
        { date: "2027-04-27", weekday: "二", price: 252800, status: "開放報名", note: "卡布里入住 Hotel Syrene・4月下旬推薦", lateApril: true, month: "04" },
        { date: "2027-05-04", weekday: "二", price: 255800, status: "開放報名", note: "卡布里入住 Hotel Syrene", lateApril: false, month: "05" },
        { date: "2027-05-11", weekday: "二", price: 255800, status: "即將成團", note: "卡布里入住 Hotel Syrene", lateApril: false, month: "05" },
        { date: "2027-05-18", weekday: "二", price: 255800, status: "已成團", note: "卡布里入住 Hotel Syrene", lateApril: false, month: "05" },
        { date: "2027-05-25", weekday: "二", price: 255800, status: "開放報名", note: "卡布里入住 Hotel Syrene", lateApril: false, month: "05" },
        { date: "2027-06-01", weekday: "二", price: 259800, status: "開放報名", note: "卡布里入住 Hotel Syrene", lateApril: false, month: "06" },
        { date: "2027-06-08", weekday: "二", price: 259800, status: "即將成團", note: "卡布里入住 Hotel Syrene", lateApril: false, month: "06" }
      ],
      daily: [
        { day: 1, region: "flight", route: "台北 ✈ 羅馬", highlights: ["華航 CI075 23:25 直飛羅馬"], meals: { b: "無", l: "無", d: "機上" }, hotel: "夜宿機上", tags: ["直飛"] },
        { day: 2, region: "south", route: "羅馬 → 龐貝 → 卡布里島", highlights: ["抵羅馬直接拉車245km南下", "龐貝古城專人導覽", "搭船登卡布里島"], meals: { b: "機上", l: "南義風味料理", d: "地中海風味料理" }, hotel: "Hotel Syrene / Gatto Bianco ★★★★（住島上）", tags: ["卡布里住島"] },
        { day: 3, region: "south", route: "卡布里島 → 蘇連多 → 車遊阿瑪菲 → 馬特拉", highlights: ["卡布里藍洞/纜車套裝", "車遊阿瑪菲波西塔諾觀景台", "專車赴馬特拉五星飯店"], meals: { b: "飯店", l: "島上漫步自理", d: "前米其林推薦料理" }, hotel: "La Suite / Palazzo Gattini / Sant'Angelo ★★★★★（連泊1）", tags: ["五星", "連泊", "藍洞", "自理餐"] },
        { day: 4, region: "south", route: "馬特拉 → 蘑菇村 → 世界十大浪漫洞穴餐廳 → 馬特拉", highlights: ["阿貝羅貝洛蘑菇村", "獨家 Grotta Palazzese 海蝕洞餐廳饗宴(3小時)", "馬特拉石窟古城漫遊"], meals: { b: "飯店", l: "世界十大浪漫洞穴餐廳", d: "餐食自理" }, hotel: "La Suite / Palazzo Gattini / Sant'Angelo ★★★★★（連泊2）", tags: ["五星", "連泊", "獨家洞穴餐廳", "自理餐"] },
        { day: 5, region: "milan", route: "馬特拉 → 巴里 ✈ 米蘭 → 三星米其林 → 貝爾加莫", highlights: ["巴里國內班機飛米蘭(1.5H)", "米蘭大教堂電梯登頂・拱廊", "Da Vittorio 米其林三星晚宴"], meals: { b: "飯店", l: "中式料理", d: "Da Vittorio 三星米其林" }, hotel: "Radisson Blu / NH Bergamo ★★★★", tags: ["國內班機", "米其林3★", "中餐"] },
        { day: 6, region: "venice", route: "貝爾加莫 → 帕多瓦 🚂 威尼斯 → 彩色島", highlights: ["帕多瓦搭區間火車赴威尼斯", "搭船漫遊彩色島", "入住威尼斯潟湖五星"], meals: { b: "飯店", l: "搭火車敬請自理", d: "龍蝦料理" }, hotel: "Hilton Molino Stucky / San Clemente / Sina Centurion ★★★★★（連泊1）", tags: ["五星", "連泊", "火車", "自理餐"] },
        { day: 7, region: "venice", route: "全日威尼斯本島（鳳尾船＋道奇宮＋午後悠閒）", highlights: ["鳳尾船4人1艘・道奇宮入內", "聖馬可廣場・里亞托橋", "14:00–18:00 充裕自由購物時光"], meals: { b: "飯店", l: "墨魚麵料理", d: "威尼斯料理" }, hotel: "Hilton Molino Stucky / San Clemente / Sina Centurion ★★★★★（連泊2）", tags: ["五星", "連泊"] },
        { day: 8, region: "florence", route: "威尼斯 🚄 佛羅倫斯（烏菲茲美術館・百花教堂）", highlights: ["Italo 法拉利高速火車一等艙", "烏菲茲美術館入內・百花大教堂", "百花宮一星米其林晚宴"], meals: { b: "飯店", l: "中式料理", d: "百花宮米其林一星" }, hotel: "Hoxton Florence / Hotel Roma / Cerretani ★★★★", tags: ["高鐵", "米其林1★", "中餐"] },
        { day: 9, region: "tuscany", route: "佛羅倫斯 → 比薩 → 聖吉米納諾 → 托斯卡尼莊園", highlights: ["比薩奇蹟廣場・斜塔(含嘟嘟車)", "丁骨牛排午餐", "聖吉米納諾・入住托斯卡尼莊園"], meals: { b: "飯店", l: "丁骨牛排料理", d: "托斯坎尼料理" }, hotel: "Il Patriarca / Palazzo San Lorenzo / Il Piccolo Castello ★★★★", tags: ["丁骨牛排", "莊園"] },
        { day: 10, region: "tuscany", route: "托斯卡尼莊園 → 天空之城 → 羅馬古蹟巡禮", highlights: ["天空之城漫遊(11:00–15:00充裕停留)", "入住羅馬獨家 Anantara 宮殿五星", "晚間羅馬古蹟巡禮"], meals: { b: "飯店", l: "山城私廚料理", d: "中式料理" }, hotel: "Anantara Palazzo Naiadi / InterContinental ★★★★★（連泊1）", tags: ["五星", "連泊", "中餐"] },
        { day: 11, region: "rome", route: "羅馬市區觀光 × 梵蒂岡博物館 × 聖彼得大教堂", highlights: ["萬神殿・金杯咖啡・許願池", "梵蒂岡博物館＋聖彼得大教堂", "米其林推薦晚宴"], meals: { b: "飯店", l: "義式料理", d: "米其林推薦料理" }, hotel: "Anantara Palazzo Naiadi / InterContinental ★★★★★（連泊2）", tags: ["五星", "連泊", "米其林推薦"] },
        { day: 12, region: "rome", route: "羅馬競技場・真理之口・西班牙廣場自由購物 → 機場周邊飯店", highlights: ["羅馬競技場入內・凱旋門・真理之口", "14:00–19:00 羅馬五小時自由血拚", "換宿羅馬機場周邊四星"], meals: { b: "飯店", l: "中式料理", d: "自由活動自理" }, hotel: "Hilton Eur La Lama / A.Roma / Sheraton Parco ★★★★", tags: ["羅馬", "中餐", "自理餐"] },
        { day: 13, region: "flight", route: "羅馬 ✈ 台北", highlights: ["前往機場退稅登機", "華航 CI076 10:25 直飛返台"], meals: { b: "飯店", l: "機上", d: "機上" }, hotel: "夜宿機上", tags: ["返程"] },
        { day: 14, region: "flight", route: "抵達桃園機場", highlights: ["05:45 返抵台北"], meals: { b: "機上", l: "—", d: "—" }, hotel: "溫暖的家", tags: [] }
      ]
    },

    {
      id: "makoto15",
      agency: "誠翔運通",
      agencyEn: "MAKOTO TOUR",
      shortName: "誠翔・全星漫遊15日",
      name: "【全星漫遊】義大利15日",
      tagline: "長榮直飛15天 × 1+2+3全星米其林 × 四城連泊 × 獨家五漁村",
      url: "https://www.makoto.com.tw/itinerary/areas/sn/countries/ei/dailys/7dae1a10-e232-11f1-a9b2-4f6e978ccb8a/features",
      color: "#1E5B70",
      colorSoft: "#EDF5F8",
      colorBorder: "#A3C7D4",
      badge: "四城連泊＋獨家五漁村＋全星",
      days: 15,
      nightsLocal: 12,
      aprilFit: "perfect",
      aprilFitLabel: "完美命中 4月下旬",
      aprilFitNote: "4/15(四) 出發（4/15–4/29 暢玩四月下旬）且已「即將成團」，15 天牌價 NT$249,800。",
      airline: "長榮航空直飛米蘭來回",
      flightSummary: "去 BR095 23:55→07:35+1｜回 BR096 11:15→06:05+1",
      baggage: "國際段 2 件×23kg；火車段大行李遊覽車專車運送；國內段限重依航司規定",
      domesticFlights: 1,
      domesticFlightDesc: "米蘭 → 巴里（Day 2 下午飛，由南向北順遊）",
      trains: 2,
      trainDesc: "佛羅倫斯→威尼斯快速火車 + 威尼斯→帕多瓦區間火車（大行李專車送）",
      lateAprilPrice: 249800,
      priceRangeLabel: "NT$249,800 ~ 255,800",
      pricePerDay: Math.round(249800 / 15),
      maxDiscountPerPerson: 8000,
      discountNote: "早鳥最高折 $6,000/人（4個月前）+ 蜜月PO文揪團約 $2,000/人 + 銀行優惠（依當期公告）",
      deposit: "NT$40,000 / 人",
      inclusions: "含全程導遊/司機/領隊小費、飯店行李搬運服務、火車大行李遊覽車運送、表列門票餐食、團體保險",
      fiveStarNights: 5,
      fiveStarDetail: "馬特拉古城 5★ 2晚 + 蒙特卡蒂尼溫泉鎮 5★ 1晚 + 威尼斯潟湖 5★ 2晚",
      consecutiveStaysCount: 4,
      consecutiveStays: ["馬特拉古城 5★ 2晚", "羅馬 4★ 2晚", "佛羅倫斯 4★ 2晚", "威尼斯潟湖 5★ 2晚"],
      capriOvernight: false,
      capriNote: "不住卡布里島，改住阿瑪菲海岸飯店 1 晚（Lloyd's Baia / Hotel Cetus 等），隔日搭船登卡布里島",
      veniceIslandStay: "威尼斯潟湖 Hilton Molino / St. Regis 5★ 連泊 2 晚",
      romeHotelLoc: "羅馬外圍/EUR 區 4★ 連泊 2 晚（Hilton Eur La Lama / A.Roma / Sheraton Parco）",
      michelinSummary: "3★ Da Vittorio + 2★ 羅馬晚宴 + 1★ 百花宮 + 前推薦",
      michelinStars: [3, 2, 1],
      specialDining: "1+2+3 全星米其林完整制霸，搭配松露麵、丁骨牛排、龍蝦與墨魚麵",
      selfMeals: 4,
      chineseMeals: 4,
      totalMainMeals: 24,
      drinksPolicy: "官網備註：西式午餐提供桌水，晚餐含酒水（部分特約餐廳午餐可能供應）",
      pros: [
        "五團唯一 15 天行程且唯一包含「五漁村」懸崖彩色村，每日均價 NT$16,653 超划算",
        "五團唯一「四大城市連泊」（馬特拉、羅馬、佛羅倫斯、威尼斯全連住 2 晚），收行李最少",
        "米其林 1+2+3 星全制霸＋5 晚五星飯店＋米蘭首尾 2 次停留（Day2 觀光＋Day13 採買退稅）",
        "長榮直飛米蘭、由南向北順遊，並住進阿瑪菲海岸飯店 1 晚與溫泉鎮五星 1 晚"
      ],
      cons: [
        "五團唯一不住卡布里島（改住阿瑪菲海岸飯店），且羅馬住外圍 4★ 商務飯店而非市中心五星",
        "Day 2 下機逛米蘭後立刻搭機飛巴里再拉車至馬特拉，首日較累",
        "中式料理 4 餐＋自理餐 4 餐，西式午餐原則僅附桌水",
        "4 月下旬僅 4/15 一梯次（下一梯次為 5/6），出發日彈性略少於其他四團"
      ],
      attractions: {
        colosseum: "入內（額滿改個人票或退 NT$500）",
        vatican: "入內（遇管制退 NT$1,000）",
        pantheon: "導覽造訪（含金杯咖啡）",
        romeNight: "含（羅馬古蹟巡禮）",
        pompeii: "入內導覽",
        capriStay: "登島一日遊（改住阿瑪菲海岸1晚）",
        blueGrotto: "含套票（未進改鎮上觀光）",
        amalfi: "獨家入住阿瑪菲海岸飯店 1 晚",
        matera: "五星連泊 2 晚＋深度漫遊",
        alberobello: "蘑菇村入內漫遊",
        grottaPalazzese: false,
        cinqueTerre: "獨家安排（含五漁村火車票）",
        siena: false,
        winery: false,
        orvieto: false,
        pisa: "奇蹟廣場・斜塔（含嘟嘟車）",
        sanGimignano: "山城漫遊＋蒙特卡蒂尼溫泉鎮5★",
        civita: "天空之城入城",
        florenceUffizi: "烏菲茲入內＋連泊 2 晚",
        venice: "潟湖五星連泊 2 晚・道奇宮・鳳尾船・彩色島（含墨魚麵+龍蝦）",
        milanDuomo: "米蘭大教堂電梯登頂（首尾2次停留）",
        simCard: "未標明贈送"
      },
      route: [
        { city: "milan", label: "米蘭(抵達觀光)", nights: 0, mode: "flight_in" },
        { city: "matera", label: "馬特拉", nights: 2, stars: 5, legMode: "domestic" },
        { city: "alberobello", label: "蘑菇村", nights: 0 },
        { city: "amalfi", label: "龐貝/阿瑪菲海岸", nights: 1, stars: 4 },
        { city: "capri", label: "卡布里島(一日遊)", nights: 0 },
        { city: "rome", label: "羅馬(4★)", nights: 2, stars: 4 },
        { city: "civita", label: "天空之城", nights: 0 },
        { city: "tuscany", label: "托斯卡尼/溫泉鎮5★", nights: 2, stars: 5 },
        { city: "cinqueterre", label: "五漁村/比薩", nights: 0 },
        { city: "florence", label: "佛羅倫斯", nights: 2, stars: 4 },
        { city: "venice", label: "威尼斯(五星)", nights: 2, stars: 5, legMode: "train" },
        { city: "milan", label: "帕多瓦/三星/米蘭", nights: 1, stars: 4, legMode: "train" }
      ],
      departures: [
        { date: "2027-04-01", weekday: "四", price: 249800, status: "開放報名", note: "清明連假檔期", lateApril: false, month: "04" },
        { date: "2027-04-15", weekday: "四", price: 249800, status: "即將成團", note: "4/15–4/29・4月下旬推薦", lateApril: true, month: "04" },
        { date: "2027-05-06", weekday: "四", price: 249800, status: "開放報名", note: "5月初出發", lateApril: false, month: "05" },
        { date: "2027-05-13", weekday: "四", price: 249800, status: "開放報名", note: "", lateApril: false, month: "05" },
        { date: "2027-05-20", weekday: "四", price: 249800, status: "開放報名", note: "", lateApril: false, month: "05" },
        { date: "2027-05-27", weekday: "四", price: 252800, status: "即將成團", note: "", lateApril: false, month: "05" },
        { date: "2027-06-03", weekday: "四", price: 255800, status: "開放報名", note: "", lateApril: false, month: "06" },
        { date: "2027-06-10", weekday: "四", price: 255800, status: "開放報名", note: "端午連假檔期", lateApril: false, month: "06" },
        { date: "2027-06-17", weekday: "四", price: 255800, status: "開放報名", note: "", lateApril: false, month: "06" }
      ],
      daily: [
        { day: 1, region: "flight", route: "台北 ✈ 米蘭", highlights: ["長榮 BR095 23:55 直飛米蘭"], meals: { b: "無", l: "無", d: "機上" }, hotel: "夜宿機上", tags: ["直飛"] },
        { day: 2, region: "milan", route: "米蘭市區觀光 ✈ 巴里 → 馬特拉", highlights: ["米蘭大教堂電梯登頂・拱廊", "下午搭國內線飛巴里", "晚間抵達馬特拉漫遊夜景"], meals: { b: "機上", l: "中式料理", d: "前米其林推薦料理" }, hotel: "La Suite / Palazzo Gattini / Sant'Angelo ★★★★★（連泊1）", tags: ["國內班機", "五星", "連泊", "中餐"] },
        { day: 3, region: "south", route: "馬特拉 → 蘑菇村 → 馬特拉", highlights: ["阿貝羅貝洛蘑菇村漫遊", "馬特拉石窟與主教座堂深度遊覽"], meals: { b: "飯店", l: "普利亞風味料理", d: "特色料理餐廳" }, hotel: "La Suite / Palazzo Gattini / Sant'Angelo ★★★★★（連泊2）", tags: ["五星", "連泊"] },
        { day: 4, region: "south", route: "馬特拉 → 龐貝 → 阿瑪菲海岸", highlights: ["龐貝古城專人導覽", "入住阿瑪菲海岸飯店"], meals: { b: "飯店", l: "南義風味料理", d: "飯店主廚料理" }, hotel: "Lloyd's Baia / Hotel Cetus / Voco Nola ★★★★", tags: ["阿瑪菲住宿"] },
        { day: 5, region: "south", route: "阿瑪菲 → 卡布里島 → 拿坡里 → 羅馬夜遊", highlights: ["搭船往返卡布里島・藍洞套票", "專車北上羅馬", "晚間羅馬古蹟巡禮"], meals: { b: "飯店", l: "島上悠閒自理", d: "義式分享餐" }, hotel: "Hilton Eur La Lama / A.Roma / Sheraton Parco ★★★★（連泊1）", tags: ["藍洞", "連泊", "自理餐"] },
        { day: 6, region: "rome", route: "全日羅馬古城 × 梵蒂岡 × 米其林二星晚宴", highlights: ["梵蒂岡博物館・聖彼得大教堂", "萬神殿・金杯咖啡・許願池・西班牙階梯", "羅馬米其林二星晚宴"], meals: { b: "飯店", l: "中式料理", d: "米其林二星晚宴" }, hotel: "Hilton Eur La Lama / A.Roma / Sheraton Parco ★★★★（連泊2）", tags: ["連泊", "米其林2★", "中餐"] },
        { day: 7, region: "rome", route: "羅馬競技場 → 天空之城 → 托斯卡尼莊園", highlights: ["羅馬競技場入內・凱旋門", "天空之城漫遊", "入住托斯卡尼莊園飯店"], meals: { b: "飯店", l: "中式料理", d: "托斯坎尼料理" }, hotel: "Il Patriarca / Villa San Paolo ★★★★ 或 Sina Brufani ★★★★★", tags: ["羅馬", "莊園", "中餐"] },
        { day: 8, region: "tuscany", route: "托斯卡尼 → 聖吉米納諾 → 蒙特卡蒂尼溫泉鎮", highlights: ["聖吉米納諾山城漫遊(4小時)", "入住蒙特卡蒂尼市中心設計五星"], meals: { b: "飯店", l: "山城料理", d: "丁骨牛排料理" }, hotel: "Montecatini Palace ★★★★★", tags: ["五星", "丁骨牛排"] },
        { day: 9, region: "tuscany", route: "蒙特卡蒂尼 → 五漁村 → 比薩 → 佛羅倫斯", highlights: ["獨家五漁村彩色懸崖聚落(含火車票)", "比薩斜塔(含嘟嘟車)", "百花宮一星米其林晚宴"], meals: { b: "飯店", l: "漁村漫步自理", d: "百花宮米其林一星" }, hotel: "Hoxton Florence / Hotel Roma ★★★★（連泊1）", tags: ["獨家五漁村", "米其林1★", "連泊", "自理餐"] },
        { day: 10, region: "florence", route: "全日佛羅倫斯文藝復興漫遊", highlights: ["烏菲茲美術館入內導覽", "聖母百花大教堂・領主廣場・金豬噴泉", "傍晚自由購物時光"], meals: { b: "飯店", l: "中式料理", d: "松露麵料理" }, hotel: "Hoxton Florence / Hotel Roma ★★★★（連泊2）", tags: ["連泊", "中餐"] },
        { day: 11, region: "venice", route: "佛羅倫斯 🚄 威尼斯 → 彩色島", highlights: ["快速火車赴威尼斯", "搭交通船遊覽彩色島", "入住威尼斯潟湖五星"], meals: { b: "飯店", l: "搭火車自理", d: "龍蝦風味料理" }, hotel: "Hilton Molino / St. Regis ★★★★★（連泊1）", tags: ["高鐵", "五星", "連泊", "自理餐"] },
        { day: 12, region: "venice", route: "全日威尼斯本島（鳳尾船＋道奇宮＋午後悠閒）", highlights: ["鳳尾船遊運河・道奇宮入內", "聖馬可廣場", "14:00–18:00 威尼斯自由浪漫午後"], meals: { b: "飯店", l: "墨魚麵料理", d: "威尼斯風味料理" }, hotel: "Hilton Molino / St. Regis ★★★★★（連泊2）", tags: ["五星", "連泊"] },
        { day: 13, region: "milan", route: "威尼斯 🚂 帕多瓦 → 米其林三星 → 米蘭自由活動", highlights: ["區間火車赴帕多瓦", "Da Vittorio 三星米其林午餐(3小時)", "米蘭午後自由採買退稅"], meals: { b: "飯店", l: "Da Vittorio 三星米其林", d: "自由活動自理" }, hotel: "Sheraton Milan Malpensa ★★★★", tags: ["火車", "米其林3★", "自理餐"] },
        { day: 14, region: "flight", route: "米蘭 ✈ 台北", highlights: ["機場退稅登機", "長榮 BR096 11:15 直飛返台"], meals: { b: "飯店", l: "機上", d: "機上" }, hotel: "夜宿機上", tags: ["返程"] },
        { day: 15, region: "flight", route: "抵達桃園機場", highlights: ["06:05 返抵台北"], meals: { b: "機上", l: "—", d: "—" }, hotel: "溫暖的家", tags: [] }
      ]
    },

    {
      id: "bt_shijing",
      agency: "雋品旅行社",
      agencyEn: "BT TRAVEL",
      shortName: "雋品・拾景輕奢14天",
      name: "拾景．輕奢 義大利14天",
      tagline: "獨家西恩納＋托斯卡納酒莊品酒＋奧爾維耶托 × 三城連泊 × 保證卡布里住島",
      url: "https://www.bttravel.com.tw/tour/tour_feature/P2026092315253506",
      color: "#3D6B4E",
      colorSoft: "#EEF5F0",
      colorBorder: "#A9C8B5",
      badge: "獨家西恩納＋酒莊品酒＋高CP",
      days: 14,
      nightsLocal: 11,
      aprilFit: "perfect",
      aprilFitLabel: "完美命中 4月下旬",
      aprilFitNote: "4/20、4/27（跨勞動節）皆開團且保證入住「羅馬市區五星 2 晚＋卡布里島上」，牌價僅 NT$235,900！",
      airline: "中華航空直飛羅馬來回",
      flightSummary: "去 CI075 23:45→07:45+1｜回 CI076 11:00→05:40+1",
      baggage: "國際段 2 件×23kg；國內段 23kg；每人含 1 件飯店行李搬運費（需備1~2日過夜包）",
      domesticFlights: 1,
      domesticFlightDesc: "東海岸機場 → 米蘭（義航 AZ1632 19:05–20:35）",
      trains: 2,
      trainDesc: "2 段高速火車頭等艙/Prima Class（布雷西亞→威尼斯 1h49m、威尼斯→佛羅倫斯 2h13m）",
      lateAprilPrice: 235900,
      priceRangeLabel: "NT$231,900 ~ 238,900",
      pricePerDay: Math.round(235900 / 14),
      maxDiscountPerPerson: 9500,
      discountNote: "早鳥最高折 $6,000（4個月前前2對）+ 揪團 $1,000 + PO文折 $2,000 + 特約 $500（另回國PO文現金回饋最高 $3,500）",
      deposit: "NT$40,000 / 人（最低成團16人、上限28人）",
      inclusions: "含導遊/司機/領隊小費、每人一件飯店行李搬運費、表列門票餐食、贈送 SIM 卡、萬神殿門票（贈送）、500萬旅責險 + 500萬旅平險（含150萬海外突發疾病）",
      fiveStarNights: 2,
      fiveStarDetail: "羅馬市區 5★ 2晚（保證入住 Grand Hotel Palace / NH Palazzo Cinquecento）",
      consecutiveStaysCount: 3,
      consecutiveStays: ["威尼斯聖馬可本島 4★ 2晚", "佛羅倫斯 4★ 2晚", "羅馬市區 5★ 2晚"],
      capriOvernight: true,
      capriNote: "官網保證入住卡布里島上 4★ 1晚（Weber Ambassador / Regina Cristina / Gatto Bianco）",
      veniceIslandStay: "威尼斯聖馬可本島 4★ 連泊 2 晚（All' Angelo Art / Bisanzio / Casanova）",
      romeHotelLoc: "羅馬市中心 5★ 連泊 2 晚（Grand Hotel Palace Rome / NH Palazzo Cinquecento）",
      michelinSummary: "3★ Da Vittorio + 1★ 丁骨牛排 + 紅蝦評鑑×2 + 托斯卡納酒莊午宴",
      michelinStars: [3, 1],
      specialDining: "Da Vittorio 三星＋佛羅倫斯一星丁骨牛排＋紅蝦評鑑2餐＋獨家托斯卡納酒莊品酒午宴",
      selfMeals: 3,
      chineseMeals: 2,
      totalMainMeals: 22,
      drinksPolicy: "西式午/晚餐皆明載含酒水（中式含茶水），並贈送萬神殿門票與 SIM 卡",
      pros: [
        "五團唯一深度托斯卡納路線：獨家收錄「西恩納貝殼廣場＋托斯卡納酒莊品酒午宴＋奧爾維耶托懸崖古城住1晚」",
        "4/20、4/27 牌價僅 NT$235,900（比菁選省 $11,000、比誠翔愛不釋手省 $16,900），卻保有三城連泊＋保證卡布里住島",
        "Day 2 下機先去龐貝住拿坡里，Day 3 全天悠閒上卡布里島，卡布里行程節奏比艷夏與菁選更從容",
        "明確含小費、每人一件行李搬運、西餐酒水、贈送 SIM 卡與萬神殿門票，費用超透明"
      ],
      cons: [
        "為騰出 Day 10 給西恩納/酒莊/奧爾維耶托，威尼斯壓縮在 Day 7 一天玩完（彩色島＋道奇宮＋貢多拉），Day 8 一早 08:05 即搭高鐵離開",
        "五星晚數為 2 晚（羅馬2晚；馬特拉住 4★ UNAHOTELS 非古城五星）",
        "無米其林二星、無威尼斯墨魚麵、無五漁村與洞穴餐廳",
        "4/20、4/27 目前皆為「報名中」，下訂前需向業務確認距離 16 人成團門檻還差幾人"
      ],
      attractions: {
        colosseum: "入內（客滿改古羅馬市集）",
        vatican: "入內（遇休館退 €25）",
        pantheon: "含門票（贈送，人流管制改外部）",
        romeNight: "含（羅馬夜遊）",
        pompeii: "入內導覽（Day 2 抵達日參觀）",
        capriStay: "保證入住卡布里島上 1 晚",
        blueGrotto: "含船票（未進不退）",
        amalfi: "車遊阿瑪菲（波西塔諾觀景台）",
        matera: "4★ 1 晚＋夜拍＋古城導覽",
        alberobello: "蘑菇村入內漫遊",
        grottaPalazzese: false,
        cinqueTerre: false,
        siena: "獨家安排（西恩納大教堂・貝殼廣場）",
        winery: "獨家安排（托斯卡納酒莊品酒＋午宴）",
        orvieto: "獨家安排（懸崖古城＋主教座堂＋住1晚）",
        pisa: "奇蹟廣場・斜塔（含入城費）",
        sanGimignano: "山城漫遊・冠軍冰淇淋",
        civita: "天空之城入城（含門票）",
        florenceUffizi: "烏菲茲入內＋連泊 2 晚",
        venice: "本島連泊 2 晚・道奇宮・貢多拉・彩色島（Day7一天走完・含龍蝦麵無墨魚麵）",
        milanDuomo: "米蘭大教堂電梯登頂",
        simCard: "贈送歐洲 SIM 卡"
      },
      route: [
        { city: "rome", label: "羅馬(抵達)", nights: 0, mode: "flight_in" },
        { city: "naples", label: "龐貝/拿坡里", nights: 1, stars: 4 },
        { city: "capri", label: "卡布里島", nights: 1, stars: 4 },
        { city: "amalfi", label: "阿瑪菲(車遊)", nights: 0 },
        { city: "matera", label: "馬特拉", nights: 1, stars: 4 },
        { city: "alberobello", label: "蘑菇村", nights: 0 },
        { city: "milan", label: "米蘭", nights: 1, stars: 4, legMode: "domestic" },
        { city: "venice", label: "威尼斯本島", nights: 2, stars: 4, legMode: "train" },
        { city: "pisa", label: "比薩/聖吉米納諾", nights: 0, legMode: "train" },
        { city: "florence", label: "佛羅倫斯", nights: 2, stars: 4 },
        { city: "siena", label: "西恩納/酒莊品酒", nights: 0 },
        { city: "orvieto", label: "奧爾維耶托", nights: 1, stars: 4 },
        { city: "civita", label: "天空之城", nights: 0 },
        { city: "rome", label: "羅馬市區", nights: 2, stars: 5 }
      ],
      departures: [
        { date: "2027-04-06", weekday: "二", price: 231900, status: "報名中", note: "保證入住羅馬五星2晚・卡布里島上", lateApril: false, month: "04" },
        { date: "2027-04-13", weekday: "二", price: 231900, status: "報名中", note: "保證入住卡布里島上", lateApril: false, month: "04" },
        { date: "2027-04-20", weekday: "二", price: 235900, status: "報名中", note: "跨勞動節・保證入住羅馬五星2晚・卡布里島上", lateApril: true, month: "04" },
        { date: "2027-04-27", weekday: "二", price: 235900, status: "報名中", note: "跨勞動節・保證入住卡布里島上", lateApril: true, month: "04" },
        { date: "2027-05-04", weekday: "二", price: 236900, status: "報名中", note: "保證入住卡布里島上", lateApril: false, month: "05" },
        { date: "2027-05-11", weekday: "二", price: 236900, status: "熱銷中", note: "保證入住卡布里島上", lateApril: false, month: "05" },
        { date: "2027-05-18", weekday: "二", price: 236900, status: "報名中", note: "保證入住羅馬五星2晚・卡布里島上", lateApril: false, month: "05" },
        { date: "2027-05-25", weekday: "二", price: 238900, status: "報名中", note: "保證入住卡布里島上", lateApril: false, month: "05" },
        { date: "2027-06-01", weekday: "二", price: 236900, status: "報名中", note: "端午檔期・保證入住卡布里島上", lateApril: false, month: "06" },
        { date: "2027-06-08", weekday: "二", price: 236900, status: "報名中", note: "端午檔期・保證入住羅馬五星2晚・卡布里島上", lateApril: false, month: "06" }
      ],
      daily: [
        { day: 1, region: "flight", route: "台北 ✈ 羅馬", highlights: ["華航 CI075 23:45 直飛羅馬"], meals: { b: "無", l: "無", d: "機上套餐" }, hotel: "夜宿機上", tags: ["直飛"] },
        { day: 2, region: "south", route: "羅馬機場 → 龐貝古城 → 拿坡里", highlights: ["抵羅馬直接前往龐貝(2h45m)", "當地導遊講解龐貝古城", "入住拿坡里(備1日過夜包)"], meals: { b: "機上", l: "南義地方料理(含酒水)", d: "飯店精緻套餐(含酒水)" }, hotel: "Radisson Naples Nola / voco Nola / Gold Tower ★★★★", tags: ["龐貝"] },
        { day: 3, region: "south", route: "拿坡里碼頭 ⛵ 卡布里島（全日探索）", highlights: ["09:00 輕鬆搭船登卡布里島", "藍洞船票＋卡布里纜車", "溫伯特廣場慢遊・保證住島上"], meals: { b: "飯店", l: "卡布里地方料理(含酒水)", d: "卡布里島地方料理(含酒水)" }, hotel: "Hotel Weber Ambassador / Regina Cristina / Gatto Bianco ★★★★（住島上）", tags: ["卡布里住島", "藍洞"] },
        { day: 4, region: "south", route: "卡布里島 ⛵ 蘇連多 → 車遊阿瑪菲 → 馬特拉夜拍", highlights: ["波西塔諾觀景台拍阿瑪菲懸崖", "南義海鮮午餐", "傍晚抵達馬特拉夜拍＋紅蝦料理"], meals: { b: "飯店", l: "南義海鮮料理(含酒水)", d: "紅蝦評鑑料理(含酒水)" }, hotel: "UNAHOTELS MH Matera ★★★★", tags: ["紅蝦評鑑"] },
        { day: 5, region: "south", route: "馬特拉 → 阿貝羅貝洛(蘑菇村) → 東海岸機場 ✈ 米蘭", highlights: ["馬特拉世界遺產石窟導覽", "蘑菇村童話石屋漫遊", "傍晚搭義航 AZ1632 飛米蘭"], meals: { b: "飯店", l: "阿貝羅貝洛料理(含酒水)", d: "為了您的方便自理" }, hotel: "Crowne Plaza Milan Linate ★★★★", tags: ["國內班機", "自理餐"] },
        { day: 6, region: "milan", route: "米蘭市區 → 米其林三星 → 布雷西亞 🚄 威尼斯", highlights: ["米蘭大教堂電梯登頂・拱廊(自由1~1.5h)", "14:30 Da Vittorio 三星饗宴", "18:53 搭高鐵頭等艙赴威尼斯本島"], meals: { b: "飯店", l: "Da Vittorio 米其林三星(含酒水)", d: "三星後敬請自理" }, hotel: "All' Angelo Art / Hotel Bisanzio / Casanova ★★★★（本島連泊1）", tags: ["米其林3★", "高鐵", "威尼斯本島", "自理餐"] },
        { day: 7, region: "venice", route: "威尼斯 ⛵ 彩色島 ⛵ 聖馬可島（道奇宮・貢多拉）", highlights: ["上午搭船遊彩色島＋午餐", "下午專屬導遊遊道奇宮＋貢多拉4人1艘＋聖馬可廣場", "晚餐威尼斯龍蝦麵"], meals: { b: "飯店", l: "彩色島地方料理(含酒水)", d: "威尼斯龍蝦麵風味餐(含酒水)" }, hotel: "All' Angelo Art / Hotel Bisanzio / Casanova ★★★★（本島連泊2）", tags: ["連泊", "威尼斯本島"] },
        { day: 8, region: "tuscany", route: "威尼斯 🚄 佛羅倫斯 → 比薩 → 聖吉米納諾 → 佛羅倫斯", highlights: ["08:05 高鐵頭等艙赴佛羅倫斯", "比薩奇蹟廣場・斜塔", "聖吉米納諾山城・世界冠軍冰淇淋"], meals: { b: "飯店", l: "比薩地區料理(含酒水)", d: "佛羅倫斯地方料理(含酒水)" }, hotel: "Starhotels Tuscany / Hilton Garden Inn / Grand Adriatico ★★★★（連泊1）", tags: ["高鐵", "連泊"] },
        { day: 9, region: "florence", route: "全日佛羅倫斯（烏菲茲美術館・米其林一星丁骨牛排）", highlights: ["烏菲茲美術館導覽・百花大教堂", "15:00 午後老城自由活動 1.5~2h", "米其林一星＋丁骨牛排晚宴"], meals: { b: "飯店", l: "中式七菜一湯", d: "米其林一星＋丁骨牛排(含酒水)" }, hotel: "Starhotels Tuscany / Hilton Garden Inn / Grand Adriatico ★★★★（連泊2）", tags: ["連泊", "米其林1★", "丁骨牛排", "中餐"] },
        { day: 10, region: "tuscany", route: "佛羅倫斯 → 西恩納 → 托斯卡納酒莊品酒 → 奧爾維耶托", highlights: ["獨家世界遺產「西恩納貝殼廣場＆大教堂」", "獨家托斯卡納酒莊品酒＋午宴", "獨家火山岩山城「奧爾維耶托」並住1晚"], meals: { b: "飯店", l: "托斯卡納酒莊午宴(含酒水)", d: "山城特色料理(含酒水)" }, hotel: "Palazzo Piccolomini / Emme Palace Spa / La Badia di Orvieto ★★★★", tags: ["獨家西恩納", "獨家酒莊品酒", "獨家奧爾維耶托"] },
        { day: 11, region: "rome", route: "奧爾維耶托 → 天空之城 → 羅馬競技場 → 羅馬夜遊", highlights: ["白露里治奧天空之城(含門票)", "下午羅馬競技場入內・凱旋門", "入住羅馬市區五星＋羅馬夜遊"], meals: { b: "飯店", l: "山城地方料理(含酒水)", d: "中式七菜一湯" }, hotel: "Grand Hotel Palace Rome / NH Palazzo Cinquecento ★★★★★（連泊1）", tags: ["五星", "連泊", "中餐"] },
        { day: 12, region: "rome", route: "羅馬假期 × 梵蒂岡博物館 × 萬神殿(含票) × 西班牙台階", highlights: ["梵蒂岡博物館・西斯汀・聖彼得大教堂", "贈送萬神殿門票・許願池・納沃那廣場", "西班牙台階自由購物 1.5~2h"], meals: { b: "飯店", l: "紅蝦評鑑料理(含酒水)", d: "為了您的方便自理" }, hotel: "Grand Hotel Palace Rome / NH Palazzo Cinquecento ★★★★★（連泊2）", tags: ["五星", "連泊", "紅蝦評鑑", "自理餐"] },
        { day: 13, region: "flight", route: "羅馬 ✈ 台北", highlights: ["06:30 赴羅馬機場退稅登機", "華航 CI076 11:00 直飛返台"], meals: { b: "早餐盒", l: "機上套餐", d: "機上套餐" }, hotel: "夜宿機上", tags: ["返程"] },
        { day: 14, region: "flight", route: "抵達桃園機場", highlights: ["05:40 返抵台北"], meals: { b: "機上", l: "—", d: "—" }, hotel: "溫暖的家", tags: [] }
      ]
    },

    {
      id: "bt_yanxia",
      agency: "雋品旅行社",
      agencyEn: "BT TRAVEL",
      shortName: "雋品・艷夏輕奢14天",
      name: "艷夏．輕奢 義大利14天",
      tagline: "五團最省預算 NT$232,900 × 三城連泊＋保證卡布里住島 × 威尼斯多半天悠閒＋托斯卡尼莊園",
      url: "https://www.bttravel.com.tw/tour/tour_feature/P2026092211565172",
      color: "#A67526",
      colorSoft: "#FCF6E8",
      colorBorder: "#E0C48D",
      badge: "五團最省價・三城連泊＋莊園",
      days: 14,
      nightsLocal: 11,
      aprilFit: "perfect",
      aprilFitLabel: "完美命中 4月下旬",
      aprilFitNote: "4/20、4/27（跨勞動節）皆開團且保證入住「羅馬五星 2 晚＋卡布里島上」，牌價 NT$232,900 五團最甜！",
      airline: "中華航空直飛羅馬來回",
      flightSummary: "去 CI075 23:45→07:45+1｜回 CI076 11:00→05:40+1",
      baggage: "國際段 2 件×23kg；國內段 23kg；每人含 1 件飯店行李搬運費（需備1~2日過夜包）",
      domesticFlights: 1,
      domesticFlightDesc: "東海岸機場 → 米蘭（義航 AZ1632 19:05–20:35）",
      trains: 2,
      trainDesc: "2 段高速火車頭等艙/Prima Class（布雷西亞→威尼斯 1h49m、威尼斯→佛羅倫斯 2h15m）",
      lateAprilPrice: 232900,
      priceRangeLabel: "NT$228,900 ~ 235,900",
      pricePerDay: Math.round(232900 / 14),
      maxDiscountPerPerson: 9500,
      discountNote: "早鳥最高折 $6,000（4個月前前2對）+ 揪團 $1,000 + PO文折 $2,000 + 特約 $500（另回國PO文現金回饋最高 $3,500）",
      deposit: "NT$40,000 / 人（最低成團16人、上限28人）",
      inclusions: "含導遊/司機/領隊小費、每人一件飯店行李搬運費、表列門票餐食、西餐皆附紅白酒、每日一瓶礦泉水、贈送 SIM 卡、萬神殿門票（贈送）、雙重保險",
      fiveStarNights: 2,
      fiveStarDetail: "羅馬市區 5★ 2晚（保證入住 Grand Hotel Palace / NH Palazzo Cinquecento）",
      consecutiveStaysCount: 3,
      consecutiveStays: ["威尼斯聖馬可本島 4★ 2晚", "佛羅倫斯 4★ 2晚", "羅馬市區 5★ 2晚"],
      capriOvernight: true,
      capriNote: "官網保證入住卡布里島上 4★ 1晚（Weber Ambassador / Regina Cristina）",
      veniceIslandStay: "威尼斯聖馬可本島 4★ 連泊 2 晚（停留至 Day 8 下午 15:05，比拾景多半天！）",
      romeHotelLoc: "羅馬市中心 5★ 連泊 2 晚（Grand Hotel Palace Rome / NH Palazzo Cinquecento）",
      michelinSummary: "3★ Da Vittorio + 1★ 丁骨牛排 + 紅蝦評鑑×2",
      michelinStars: [3, 1],
      specialDining: "Da Vittorio 三星＋佛羅倫斯一星丁骨牛排＋紅蝦評鑑2餐，官網明載西餐皆附紅白酒＋每日礦泉水",
      selfMeals: 4,
      chineseMeals: 2,
      totalMainMeals: 22,
      drinksPolicy: "官網明載：義式西餐皆附義大利紅白酒、每天每人一瓶礦泉水、贈送萬神殿門票與 SIM 卡",
      pros: [
        "4/20、4/27 牌價只要 NT$232,900（五團總價＆每日均價最省！），折後雙人有望壓在 45 萬以內",
        "保證入住卡布里島 1 晚＋威尼斯本島 2 晚＋佛羅倫斯 2 晚＋羅馬市區五星 2 晚＋托斯卡尼莊園 1 晚，經典元素零缺席",
        "威尼斯停留時間比「拾景」多出整個上午（Day 7 彩色島包船＋貢多拉，Day 8 上午道奇宮、下午 15:05 才搭高鐵），水都最從容",
        "明載西餐皆附紅白酒、每日一瓶礦泉水、贈送 SIM 卡與萬神殿門票，性價比爆棚"
      ],
      cons: [
        "較「拾景」少西恩納、酒莊品酒與奧爾維耶托（省 NT$3,000 換取威尼斯多半天＋傳統托斯卡尼莊園）",
        "自理餐 4 餐（多出 Day 8 威尼斯午餐自理），無米其林二星與墨魚麵",
        "五星晚數為 2 晚（馬特拉住 4★ UNAHOTELS 非古城五星）",
        "4/20、4/27 目前皆為「報名中」，下訂前需向業務確認已收團員數"
      ],
      attractions: {
        colosseum: "入內（客滿改古羅馬市集）",
        vatican: "入內（遇休館退 €25）",
        pantheon: "含門票（贈送，人流管制改外部）",
        romeNight: "含（羅馬夜遊）",
        pompeii: "入內導覽",
        capriStay: "保證入住卡布里島上 1 晚",
        blueGrotto: "含船票（未進不退）",
        amalfi: "車遊阿瑪菲（波西塔諾觀景台）",
        matera: "4★ 1 晚＋夜拍＋古城導覽",
        alberobello: "蘑菇村入內漫遊",
        grottaPalazzese: false,
        cinqueTerre: false,
        siena: false,
        winery: false,
        orvieto: false,
        pisa: "奇蹟廣場・斜塔（含入城費）",
        sanGimignano: "山城漫遊＋住托斯卡尼莊園 1 晚",
        civita: "天空之城入城（含門票）",
        florenceUffizi: "烏菲茲入內＋連泊 2 晚",
        venice: "本島連泊 2 晚・包船彩色島・貢多拉・道奇宮（停留至 Day8 15:05 最悠閒）",
        milanDuomo: "米蘭大教堂電梯登頂",
        simCard: "贈送歐洲 SIM 卡"
      },
      route: [
        { city: "rome", label: "羅馬(抵達市區觀光)", nights: 0, mode: "flight_in" },
        { city: "naples", label: "拿坡里/龐貝", nights: 1, stars: 4 },
        { city: "capri", label: "卡布里島", nights: 1, stars: 4 },
        { city: "amalfi", label: "阿瑪菲(車遊)", nights: 0 },
        { city: "matera", label: "馬特拉", nights: 1, stars: 4 },
        { city: "alberobello", label: "蘑菇村", nights: 0 },
        { city: "milan", label: "米蘭", nights: 1, stars: 4, legMode: "domestic" },
        { city: "venice", label: "威尼斯本島", nights: 2, stars: 4, legMode: "train" },
        { city: "florence", label: "佛羅倫斯", nights: 2, stars: 4, legMode: "train" },
        { city: "pisa", label: "比薩", nights: 0 },
        { city: "tuscany", label: "聖吉米納諾/托斯卡尼莊園", nights: 1, stars: 4 },
        { city: "civita", label: "天空之城", nights: 0 },
        { city: "rome", label: "羅馬市區", nights: 2, stars: 5 }
      ],
      departures: [
        { date: "2027-04-06", weekday: "二", price: 228900, status: "報名中", note: "保證入住羅馬五星2晚・卡布里島上", lateApril: false, month: "04" },
        { date: "2027-04-13", weekday: "二", price: 228900, status: "報名中", note: "保證入住卡布里島上", lateApril: false, month: "04" },
        { date: "2027-04-20", weekday: "二", price: 232900, status: "報名中", note: "跨勞動節・五團最省・保證入住羅馬五星2晚・卡布里島上", lateApril: true, month: "04" },
        { date: "2027-04-27", weekday: "二", price: 232900, status: "報名中", note: "跨勞動節・五團最省・保證入住卡布里島上", lateApril: true, month: "04" },
        { date: "2027-05-04", weekday: "二", price: 233900, status: "報名中", note: "保證入住卡布里島上", lateApril: false, month: "05" },
        { date: "2027-05-11", weekday: "二", price: 233900, status: "報名中", note: "保證入住卡布里島上", lateApril: false, month: "05" },
        { date: "2027-05-18", weekday: "二", price: 233900, status: "報名中", note: "保證入住羅馬五星2晚・卡布里島上", lateApril: false, month: "05" },
        { date: "2027-05-25", weekday: "二", price: 235900, status: "報名中", note: "保證入住卡布里島上", lateApril: false, month: "05" },
        { date: "2027-06-01", weekday: "二", price: 233900, status: "報名中", note: "端午檔期・保證入住卡布里島上", lateApril: false, month: "06" },
        { date: "2027-06-08", weekday: "二", price: 233900, status: "報名中", note: "端午檔期・保證入住羅馬五星2晚・卡布里島上", lateApril: false, month: "06" }
      ],
      daily: [
        { day: 1, region: "flight", route: "台北 ✈ 羅馬", highlights: ["華航 CI075 23:45 直飛羅馬"], meals: { b: "無", l: "無", d: "機上套餐" }, hotel: "夜宿機上", tags: ["直飛"] },
        { day: 2, region: "rome", route: "羅馬機場 → 羅馬市區觀光 → 拿坡里", highlights: ["羅馬競技場(入內)・凱旋門", "贈送萬神殿門票・許願池・納沃那廣場", "16:00 專車南下拿坡里"], meals: { b: "機上", l: "羅馬脆皮Pizza(含飲料)", d: "飯店精緻套餐(含酒水)" }, hotel: "Radisson Naples Nola / voco Nola / Gold Tower ★★★★", tags: ["羅馬", "萬神殿含票"] },
        { day: 3, region: "south", route: "拿坡里 → 龐貝古城 → 搭船前往卡布里島", highlights: ["09:00 龐貝古城導覽", "13:30 搭船登卡布里島・藍洞船票＋纜車", "保證入住卡布里島上"], meals: { b: "飯店", l: "南義地方料理(含酒水)", d: "卡布里島地方料理(含酒水)" }, hotel: "Hotel Weber Ambassador / Regina Cristina ★★★★（住島上）", tags: ["卡布里住島", "藍洞"] },
        { day: 4, region: "south", route: "卡布里島 ⛵ 蘇連多 → 車遊阿瑪菲 → 馬特拉夜拍", highlights: ["11:20 搭船赴蘇連多(上午多點島上時光)", "車遊阿瑪菲波西塔諾觀景台", "抵達馬特拉夜拍＋紅蝦料理"], meals: { b: "飯店", l: "南義地方料理(含酒水)", d: "紅蝦評鑑料理(含酒水)" }, hotel: "UNAHOTELS MH Matera ★★★★", tags: ["紅蝦評鑑"] },
        { day: 5, region: "south", route: "馬特拉 → 阿貝羅貝洛(蘑菇村) → 東海岸機場 ✈ 米蘭", highlights: ["馬特拉石窟古城導覽", "蘑菇村漫遊", "傍晚搭義航 AZ1632 飛米蘭"], meals: { b: "飯店", l: "阿貝羅貝洛料理(含酒水)", d: "為了您的方便自理" }, hotel: "Crowne Plaza Milan Linate ★★★★", tags: ["國內班機", "自理餐"] },
        { day: 6, region: "milan", route: "米蘭市區 → 米其林三星 → 布雷西亞 🚄 威尼斯", highlights: ["米蘭大教堂電梯登頂・拱廊(自由1~1.5h)", "14:30 Da Vittorio 三星饗宴", "18:53 高鐵頭等艙赴威尼斯本島"], meals: { b: "飯店", l: "Da Vittorio 米其林三星(含酒水)", d: "三星後敬請自理" }, hotel: "All' Angelo Art / Hotel Bisanzio / Casanova ★★★★（本島連泊1）", tags: ["米其林3★", "高鐵", "威尼斯本島", "自理餐"] },
        { day: 7, region: "venice", route: "威尼斯 ⛵ 包船彩色島 ⛵ 聖馬可島（貢多拉＋自由2h）", highlights: ["包船往返彩色島(自由60分)", "貢多拉4人1艘・聖馬可廣場自由2小時", "晚餐威尼斯龍蝦麵"], meals: { b: "飯店", l: "彩色島海鮮料理(含酒水)", d: "威尼斯龍蝦麵風味餐(含酒水)" }, hotel: "All' Angelo Art / Hotel Bisanzio / Casanova ★★★★（本島連泊2）", tags: ["連泊", "威尼斯本島"] },
        { day: 8, region: "venice", route: "威尼斯（上午道奇宮）🚄 佛羅倫斯", highlights: ["09:00 專屬導遊參觀道奇宮・聖馬可教堂", "威尼斯午餐自理漫遊", "15:05 高鐵頭等艙赴佛羅倫斯"], meals: { b: "飯店", l: "為了您的方便自理", d: "佛羅倫斯地方料理(含酒水)" }, hotel: "Hilton Garden Inn Florence / Starhotels Tuscany ★★★★（連泊1）", tags: ["高鐵", "連泊", "自理餐"] },
        { day: 9, region: "florence", route: "全日佛羅倫斯（烏菲茲美術館・米其林一星丁骨牛排）", highlights: ["烏菲茲美術館導覽・聖母百花大教堂", "15:00 午後自由活動約 2 小時", "米其林一星＋丁骨牛排晚宴"], meals: { b: "飯店", l: "中式七菜一湯", d: "米其林一星＋丁骨牛排(含酒水)" }, hotel: "Hilton Garden Inn Florence / Starhotels Tuscany ★★★★（連泊2）", tags: ["連泊", "米其林1★", "丁骨牛排", "中餐"] },
        { day: 10, region: "tuscany", route: "佛羅倫斯 → 比薩 → 聖吉米納諾 → 托斯卡尼莊園", highlights: ["比薩奇蹟廣場・斜塔", "聖吉米納諾高塔山城", "入住托斯卡尼田園莊園飯店"], meals: { b: "飯店", l: "比薩地方料理(含酒水)", d: "山城地方料理(含酒水)" }, hotel: "Il Piccolo Castello / Villa San Lucchese / Palazzo San Lorenzo Spa ★★★★", tags: ["莊園"] },
        { day: 11, region: "tuscany", route: "托斯卡尼莊園 → 天空之城 → 羅馬夜遊", highlights: ["白露里治奧天空之城(含門票)", "專車前往羅馬入住市區五星", "晚餐後羅馬夜拍活動"], meals: { b: "飯店", l: "山城地方料理(含酒水)", d: "中式七菜一湯" }, hotel: "Grand Hotel Palace Rome / NH Palazzo Cinquecento ★★★★★（連泊1）", tags: ["五星", "連泊", "中餐"] },
        { day: 12, region: "rome", route: "羅馬假期 × 梵蒂岡博物館 × 西班牙台階自由購物", highlights: ["梵蒂岡博物館・西斯汀・聖彼得大教堂", "紅蝦評鑑午餐", "破船噴泉・西班牙台階自由購物 1.5~2h"], meals: { b: "飯店", l: "紅蝦評鑑料理(含酒水)", d: "為了您的方便自理" }, hotel: "Grand Hotel Palace Rome / NH Palazzo Cinquecento ★★★★★（連泊2）", tags: ["五星", "連泊", "紅蝦評鑑", "自理餐"] },
        { day: 13, region: "flight", route: "羅馬 ✈ 台北", highlights: ["07:00 赴羅馬機場退稅登機", "華航 CI076 11:30 直飛返台"], meals: { b: "早餐盒", l: "機上套餐", d: "機上套餐" }, hotel: "夜宿機上", tags: ["返程"] },
        { day: 14, region: "flight", route: "抵達桃園機場", highlights: ["05:50 返抵台北"], meals: { b: "機上", l: "—", d: "—" }, hotel: "溫暖的家", tags: [] }
      ]
    }
  ],

  // 互動地圖座標（對應自繪 600x620 義大利地圖 SVG）
  mapCoords: {
    milan:       { x: 158, y: 146, name: "米蘭", sub: "MXP 長榮直飛樞紐・Da Vittorio" },
    venice:      { x: 288, y: 154, name: "威尼斯", sub: "聖馬可本島・彩色島" },
    cinqueterre: { x: 160, y: 204, name: "五漁村", sub: "誠翔15獨家・懸崖彩色漁村" },
    pisa:        { x: 194, y: 238, name: "比薩", sub: "奇蹟廣場・比薩斜塔" },
    florence:    { x: 238, y: 236, name: "佛羅倫斯", sub: "烏菲茲・百花大教堂" },
    siena:       { x: 230, y: 268, name: "西恩納 / 酒莊", sub: "雋品拾景獨家・貝殼廣場與品酒" },
    tuscany:     { x: 256, y: 278, name: "托斯卡尼莊園", sub: "聖吉米納諾・田園莊園／溫泉鎮" },
    orvieto:     { x: 254, y: 306, name: "奧爾維耶托", sub: "雋品拾景獨家・凝灰岩懸崖古城" },
    civita:      { x: 270, y: 326, name: "天空之城", sub: "白露里治奧孤山古城" },
    rome:        { x: 278, y: 368, name: "羅馬 / 梵蒂岡", sub: "FCO 華航直飛樞紐" },
    naples:      { x: 356, y: 424, name: "拿坡里 / 龐貝", sub: "維蘇威古城" },
    capri:       { x: 344, y: 454, name: "卡布里島", sub: "夢幻藍洞・四團保證/安排住島" },
    amalfi:      { x: 382, y: 446, name: "阿瑪菲海岸", sub: "波西塔諾・蘇連多" },
    matera:      { x: 456, y: 450, name: "馬特拉", sub: "千年石窟古城" },
    alberobello: { x: 486, y: 432, name: "蘑菇村 / 洞穴餐廳", sub: "普利亞世界遺產" }
  },

  // 景點與規格清單（供核心比較表用）
  attractionRows: [
    { key: "colosseum", name: "羅馬競技場", region: "中義・羅馬" },
    { key: "vatican", name: "梵蒂岡博物館 & 聖彼得", region: "中義・羅馬" },
    { key: "pantheon", name: "萬神殿（是否含門票）", region: "中義・羅馬", diffImportant: true },
    { key: "romeNight", name: "羅馬夜遊 / 古蹟巡禮", region: "中義・羅馬" },
    { key: "pompeii", name: "龐貝古城", region: "南義" },
    { key: "capriStay", name: "卡布里島住宿 vs 一日遊", region: "南義", diffImportant: true },
    { key: "blueGrotto", name: "卡布里藍洞", region: "南義" },
    { key: "amalfi", name: "阿瑪菲海岸", region: "南義", diffImportant: true },
    { key: "matera", name: "馬特拉石窟古城（星等/晚數）", region: "南義東岸", diffImportant: true },
    { key: "alberobello", name: "阿貝羅貝洛蘑菇村", region: "南義東岸" },
    { key: "grottaPalazzese", name: "世界十大浪漫洞穴餐廳", region: "獨家亮點", diffImportant: true },
    { key: "cinqueTerre", name: "五漁村（懸崖彩色村）", region: "獨家亮點", diffImportant: true },
    { key: "siena", name: "西恩納貝殼廣場（Siena）", region: "獨家亮點", diffImportant: true },
    { key: "winery", name: "托斯卡納酒莊品酒＆午宴", region: "獨家亮點", diffImportant: true },
    { key: "orvieto", name: "奧爾維耶托古城（Orvieto）", region: "獨家亮點", diffImportant: true },
    { key: "florenceUffizi", name: "佛羅倫斯（烏菲茲＋住幾晚）", region: "中義", diffImportant: true },
    { key: "pisa", name: "比薩斜塔", region: "中義" },
    { key: "sanGimignano", name: "聖吉米納諾山城", region: "托斯卡尼" },
    { key: "civita", name: "天空之城（白露里治奧）", region: "中義" },
    { key: "venice", name: "威尼斯（住宿位置・停留節奏・餐食）", region: "北義", diffImportant: true },
    { key: "milanDuomo", name: "米蘭大教堂（電梯登頂）", region: "北義" },
    { key: "simCard", name: "歐洲上網 SIM 卡", region: "貼心贈品", diffImportant: true }
  ],

  // 社群平台真實評價整理（PTT / Dcard / Threads / WeddingDay / Mobile01 / 背包客棧）
  reviews: [
    {
      agencyId: "primo14",
      agencyName: "菁選旅遊",
      agencyEn: "PRIMO TOUR",
      color: "#C45335",
      positioning: "近年 Dcard / PTT 聲量飆升的新銳口碑王・主打「全星米其林＋三城連泊＋業務神速回覆」",
      summary: "由資深歐洲線領隊團隊創立，在 PTT（GetMarry / EuropeTravel）與 Dcard 結婚板累積極高好評，普遍被評價為「餐食給到 3+2+1 全星又不靠自理餐敷衍，領隊防扒專業、業務回覆超快」。",
      pros: [
        {
          title: "業務回覆神速、行前溝通高度透明",
          platforms: ["Dcard 結婚板", "PTT GetMarry", "WeddingDay"],
          detail: "多位新人分享業務團隊有問必答、甚至半夜秒回，對卡位、房型需求、早鳥與 PO 文優惠疊加說明極為清楚，讓備婚忙碌的新人非常安心。"
        },
        {
          title: "資深領隊防扒神技與高水準應變力",
          platforms: ["Dcard 旅遊板", "PTT EuropeTravel"],
          detail: "領隊多來自大型歐洲線旅行社的資深好手，網友讚賞歷史講解生動、超會幫夫妻拍蜜月美照，且在羅馬／米蘭／威尼斯緊盯扒手（甚至有當場抓到小偷的心得），安全感爆棚。"
        },
        {
          title: "威尼斯本島連泊＋米其林全星＋極少自理餐",
          platforms: ["Dcard 結婚板", "VeryWed"],
          detail: "給到 3+2+1 全星米其林、僅 2 餐自理餐，且保證住聖馬可本島連泊 2 晚，逛完精品隨時可放回房間，清晨與夜晚都能獨享無團客水都。"
        }
      ],
      cons: [
        {
          title: "行程塞好塞滿，體力消耗大、早出晚歸",
          platforms: ["Dcard 旅遊板", "PTT EuropeTravel"],
          detail: "每天步數常破萬、約 07:30 吃早餐晚上 9 點才回飯店；有網友坦言住到很美的莊園或卡布里島飯店，卻沒太多時間在飯店放空享用設施。"
        },
        {
          title: "高餐標排擠米蘭逛街時間",
          platforms: ["Dcard 旅遊板"],
          detail: "米蘭看完大教堂隨即趕去吃三星米其林（用餐約 2.5–3 小時），米蘭精品街自由購物時間會被壓縮；想血拚建議把握威尼斯、佛羅倫斯與羅馬自由午後。"
        },
        {
          title: "歐洲老飯店通病與國內線行李配重",
          platforms: ["Dcard", "VeryWed"],
          detail: "威尼斯本島歷史建物改建飯店偶有房間偏小、吹風機風力弱狀況（建議長髮自備變壓吹風機）；另因含一段國內班機，中段整理戰利品需留意托運限重。"
        }
      ]
    },
    {
      agencyId: "makoto14",
      agencyName: "誠翔運通",
      agencyEn: "MAKOTO TOUR",
      color: "#8B2635",
      positioning: "老牌歐洲線金質獎名店・主打「頂級五星連泊＋獨家洞穴餐廳／五漁村＋資源實力」",
      summary: "四度榮獲金質獎的老字號歐洲專賣旅行社，在五星飯店取得力（Anantara 宮殿、St. Regis、Hilton 五星連泊）與獨家亮點（洞穴餐廳／五漁村）極具優勢；但社群也偶有對旺季飯店調度落差與自理餐較多的真實反饋。",
      pros: [
        {
          title: "頂級五星飯店資源與獨家洞穴餐廳無可取代",
          platforms: ["Dcard 結婚板", "PTT GetMarry"],
          detail: "愛不釋手 14 日給到 6 晚頂級五星（羅馬獨家 Anantara 宮殿＋威尼斯五星＋馬特拉五星 2 晚）加上世界十大浪漫洞穴餐廳，蜜月儀式感五團最強。"
        },
        {
          title: "火車段「大行李遊覽車專送」超貼心",
          platforms: ["Dcard 旅遊板", "官網實證"],
          detail: "在義大利搭高鐵或區間車最怕自己搬 28 吋大箱上下月台與防扒手；誠翔貼心安排遊覽車另運大行李，讓蜜月夫妻只帶隨身包優雅搭法拉利火車。"
        },
        {
          title: "資深領隊專業度高、手把手教退稅",
          platforms: ["Dcard 結婚板", "VeryWed"],
          detail: "多位資深領隊在社群上廣受好評，歷史功底深厚、熟悉私房冰淇淋與咖啡名店（如金杯咖啡、三隻小鹿），回程退稅手把手核對單據。"
        }
      ],
      cons: [
        {
          title: "零星「實際飯店位置與預期落差」客訴案例",
          platforms: ["Mobile01", "Dcard 旅遊板", "PTT"],
          detail: "部分舊文與 2024 案例反映，旺季若遇原定飯店調度改住較遠替代飯店，會增加隔日拉車時間並壓縮景點停留；建議說明會務必確認最終飯店落點。"
        },
        {
          title: "自理餐與中式餐偏多（各 4 餐）、午餐僅附桌水",
          platforms: ["Dcard 結婚板", "官網行程表"],
          detail: "愛不釋手與全星漫遊皆含 4 餐自理＋4 餐中式，對想「餐餐無腦吃道地義菜配紅酒」的新人來說需多做點餐廳功課（但愛自由覓食者反而喜歡）。"
        },
        {
          title: "受歐洲司機工時與團費含小費的兩面評價",
          platforms: ["背包客棧", "VeryWed"],
          detail: "曾有旅客反映受限遊覽車法定工時，高級餐廳用餐偶有催促感；也有當地導遊介紹精品時間較長的討論，領隊人選非常關鍵。"
        }
      ]
    },
    {
      agencyId: "bt_shijing",
      agencyName: "雋品旅行社",
      agencyEn: "BT TRAVEL",
      color: "#3D6B4E",
      positioning: "蜜月市場常勝軍・主打「超殺輕奢價位＋保證卡布里與三城連泊＋費用高度透明」",
      summary: "在非常婚禮、WeddingDay 與 Dcard 結婚板累積百篇以上義大利 14 天純義蜜月心得。「拾景／艷夏輕奢 14 天」以 23 萬初超具競爭力的價格，給足三城連泊、保證卡布里住島、Da Vittorio 三星＋一星丁骨牛排，CP 值驚人。",
      pros: [
        {
          title: "23 萬初輕奢價位＋保證卡布里住島＆三城連泊，CP 值無敵",
          platforms: ["Dcard 結婚板", "WeddingDay", "官網實證"],
          detail: "同樣華航直飛 14 天＋威尼斯本島 2 晚＋佛羅倫斯 2 晚＋羅馬五星 2 晚＋卡布里住島＋米其林三星＆一星，雋品艷夏／拾景牌價硬是比競品親民 1.1 萬～2 萬元，雙人直接省下 2～4 萬購物基金！"
        },
        {
          title: "王牌領隊口碑穩定、「老公拍照救星」",
          platforms: ["Dcard 結婚板", "Mobile01", "WeddingDay"],
          detail: "多位資深領隊在社群口碑極佳，歷史人文講解生動、防扒與退稅協助到位，更常主動幫新人找最佳角度拍蜜月大片，大幅提升旅途幸福感。"
        },
        {
          title: "費用結構超透明（小費／行李搬運／酒水／SIM卡／萬神殿全含）",
          platforms: ["Dcard 旅遊板", "官網須知"],
          detail: "團費明載含導遊司機領隊小費、每人一件飯店行李搬運費（老城無電梯超救命）、西餐附紅白酒、贈送 SIM 卡與萬神殿門票，少有隱藏額外開銷。"
        }
      ],
      cons: [
        {
          title: "16 人成團門檻需留意收團進度",
          platforms: ["Dcard 結婚板", "官網須知"],
          detail: "雋品最低成團人數為 16 人，過去曾有非熱門梯次未滿成團而改期的案例；目前 4/20、4/27 皆標示「報名中」，下訂前務必向業務確認實際已收人數。"
        },
        {
          title: "行程緊湊像「甜蜜行軍」、義式麵食比例高",
          platforms: ["Dcard 旅遊板", "WeddingDay"],
          detail: "14 天走完南北義經典每天步行量極大；多位團員提醒義大利三道式餐廳上菜慢（1.5–2 小時），且連續多日吃麵食與燉飯容易膩，強烈建議自備泡麵解饞。"
        },
        {
          title: "五星僅 2 晚（馬特拉住四星）＆老城飯店硬體差異",
          platforms: ["Dcard", "VeryWed"],
          detail: "輕奢定位以精選四星為主（僅羅馬 2 晚五星、馬特拉住四星非古城五星）；此外歐洲老城飯店偶有房型大小不一或空間較窄狀況，需有心理準備。"
        }
      ]
    }
  ],

  // 蜜月顧問問業務必問 6 題
  advisorQuestions: [
    {
      num: "01",
      q: "「4/20 或 4/27 這梯次目前實際已付訂幾人？距離成團門檻還差幾人？」",
      why: "菁選 4/20・4/27 與誠翔 4/20 已標示「即將成團」，但雋品拾景／艷夏目前皆為「報名中」（16 人成團），提早確認可避免流團打亂婚假。"
    },
    {
      num: "02",
      q: "「卡布里島、威尼斯、馬特拉與羅馬飯店，本梯次目前鎖定哪一間？」",
      why: "例如菁選與雋品住威尼斯聖馬可本島（步行方便）vs 誠翔住朱代卡島 Hilton 五星（需搭 15 分接駁船）；馬特拉菁選/誠翔住古城五星 vs 雋品住市郊四星，確認落點可避免期待落差。"
    },
    {
      num: "03",
      q: "「義大利國內段班機（東海岸↔米蘭）的行李限重與手提規定為何？」",
      why: "五團全部都含 1 段國內班機！雖然華航/長榮國際段給 2 件×23kg，但義大利國內線常限 1 件 20–23kg，南義若買太多酒或伴手禮需提早規劃配重。"
    },
    {
      num: "04",
      q: "「本梯次預計指派哪位領隊？是否有領隊的過往帶團評價？」",
      why: "PTT 與 Dcard 幾乎一致公認「歐洲跟團成敗 70% 看領隊」，尤其義大利扒手多、門票預約變動快、機場退稅繁瑣，好領隊直接決定蜜月品質。"
    },
    {
      num: "05",
      q: "「同時疊加早鳥＋蜜月證明＋PO文揪團＋老客戶推薦＋刷卡後，雙人實付總價是多少？」",
      why: "雋品艷夏／拾景牌價已比競品低 1.1 萬～2 萬元，加上各家早鳥與回國 PO 文回饋後，雙人價差可達 3～4 萬元以上，拿來血拚精品非常有感。"
    },
    {
      num: "06",
      q: "「若遇藍洞天候關閉、梵蒂岡宗教管制或三星／洞穴餐廳客滿，確切的替代與退費為何？」",
      why: "誠翔洞穴餐廳滿位退 NT$10,000、三星客滿退 NT$5,000；菁選與雋品梵蒂岡無法入內皆退 €25，簽約前確認白紙黑字最安心。"
    }
  ],

  // 義大利 12 大核心與獨家景點插畫圖鑑
  spots: [
    {
      id: "rome-vatican",
      name: "羅馬競技場 ＆ 梵蒂岡",
      italianName: "Roma & Città del Vaticano",
      region: "rome",
      regionLabel: "中義・羅馬",
      unesco: true,
      exclusive: false,
      image: "assets/spots/rome-vatican.jpg",
      tagline: "兩千年古羅馬帝國心臟 × 世界最小國家的宗教藝術殿堂",
      summary: "羅馬是一座走在街頭就像走進露天博物館的「永恆之城」。從能容納八萬人的古羅馬競技場、擁有兩千年完美圓頂天窗的萬神殿，到巴洛克雕塑華麗的許願池與西班牙台階，每個轉角都是電影《羅馬假期》的經典場景。一旁的梵蒂岡雖是世界面積最小的國家，卻藏有米開朗基羅《創世紀》與《最後的審判》的西斯汀禮拜堂及世界最大教堂聖彼得大教堂。",
      aprilTip: "4 月下旬白天約 18–22°C 氣候極舒適、尚未進入盛夏酷暑；進入教堂須避免無袖與過短裙褲，人潮較多務必保管隨身包包。",
      highlights: ["羅馬競技場入內", "梵蒂岡西斯汀禮拜堂", "萬神殿巨大穹頂", "許願池＆西班牙台階", "羅馬夜遊光影"],
      tourCoverage: [
        { label: "五團皆含完整羅馬＋梵蒂岡＋夜遊", style: "all" },
        { label: "菁選／誠翔14／雋品雙團：住羅馬市中心 5★ 連泊 2 晚", style: "highlight" },
        { label: "雋品兩團：額外贈送萬神殿門票", style: "bt_shijing" },
        { label: "誠翔全星15：住羅馬外圍 EUR 區 4★ 連泊 2 晚", style: "makoto15" }
      ]
    },
    {
      id: "venice-burano",
      name: "威尼斯 ＆ 彩色島",
      italianName: "Venezia & Burano",
      region: "north",
      regionLabel: "北義經典",
      unesco: true,
      exclusive: false,
      image: "assets/spots/venice-burano.jpg",
      tagline: "漂浮在亞得里亞海潟湖上的浪漫水都 × 七彩童話蕾絲島",
      summary: "由 118 座小島、400 多座拱橋與縱橫交錯運河構成的無車水城，是蜜月最夢幻的舞台。上午可乘船前往以鮮豔糖果色房屋聞名的彩色島（Burano）拍爆記憶體，回到聖馬可廣場後入內參觀華麗的總督府道奇宮，再乘著黑色貢多拉（鳳尾船）滑進安靜水巷，聽著水波拍岸感受獨一無二的水都黃昏與晨光。",
      aprilTip: "威尼斯清晨與夜晚少了大量一日遊團客最迷人！住在本島步行即可散步回飯店；4 月下旬海風稍涼，晚間建議帶件防風薄大衣。",
      highlights: ["聖馬可廣場＆大教堂", "道奇宮（總督宮）", "貢多拉 4 人 1 艘", "七彩布拉諾彩色島", "龍蝦麵＆墨魚麵"],
      tourCoverage: [
        { label: "菁選／雋品雙團：住聖馬可本島 4★ 連泊 2 晚（步行最便利）", style: "primo14" },
        { label: "誠翔兩團：住朱代卡島 Hilton / St. Regis 5★ 連泊 2 晚（搭接駁船15分）", style: "makoto14" },
        { label: "節奏差異：雋品艷夏停留至 Day 8 下午最悠閒；拾景集中在 Day 7 一天走完", style: "bt_yanxia" }
      ]
    },
    {
      id: "florence",
      name: "佛羅倫斯（翡冷翠）",
      italianName: "Firenze",
      region: "central",
      regionLabel: "中義・托斯卡納",
      unesco: true,
      exclusive: false,
      image: "assets/spots/florence.jpg",
      tagline: "文藝復興誕生地 × 巨大紅磚穹頂與藝術精品之城",
      summary: "徐志摩筆下詩意的「翡冷翠」，曾受梅第奇家族贊助孕育出達文西、米開朗基羅與波提切利等藝術巨匠。步入烏菲茲美術館親眼仰望《維納斯的誕生》真跡，漫步至世界最大磚造穹頂的聖母百花大教堂、鍍金天堂之門與橫跨阿諾河的老橋夕陽；夜晚大啖厚切炭烤佛羅倫斯丁骨牛排，更是不可錯過的味蕾儀式。",
      aprilTip: "佛羅倫斯是義大利極佳的皮件與精品購物城市（包含 Gucci 起源地與蕾莉歐百年藥妝），連泊 2 晚能更從容安排自由逛街。",
      highlights: ["烏菲茲美術館真跡", "聖母百花大教堂", "老橋夕陽＆領主廣場", "正宗丁骨牛排", "百花宮米其林一星"],
      tourCoverage: [
        { label: "菁選／誠翔全星15／雋品雙團：佛羅倫斯連泊 2 晚", style: "all" },
        { label: "誠翔愛不釋手 14 日：僅住 1 晚（但仍含烏菲茲＋百花宮一星）", style: "makoto14" }
      ]
    },
    {
      id: "milan",
      name: "米蘭大教堂 ＆ 拱廊",
      italianName: "Milano",
      region: "north",
      regionLabel: "北義經典",
      unesco: false,
      exclusive: false,
      image: "assets/spots/milan.jpg",
      tagline: "六世紀精雕白色大理石尖塔 × 全球時尚設計之都",
      summary: "義大利最具現代感與設計張力的時尚心臟。耗時六百年才完工的米蘭大教堂是全球最大哥德式教堂，搭乘電梯直登屋頂近距離欣賞 135 座如蕾絲般精細的白色大理石尖塔，震撼度破表。緊鄰一旁的艾曼紐二世拱廊擁有絕美玻璃穹頂與百年精品名店，踩在中央金牛座馬賽克上轉圈祈求好運，是旅人必做儀式。",
      aprilTip: "這五團的米其林三星餐廳（Da Vittorio）都在米蘭近郊貝爾加莫；因三星饗宴約需 2.5–3 小時，米蘭自由購物以 1–2 小時為主（誠翔全星 15 日於首尾各停留一次最充裕）。",
      highlights: ["米蘭大教堂電梯登頂", "艾曼紐二世玻璃拱廊", "史卡拉歌劇院", "近郊 Da Vittorio 米其林三星"],
      tourCoverage: [
        { label: "五團皆含米蘭大教堂電梯登頂＋艾曼紐拱廊", style: "all" },
        { label: "誠翔全星 15 日：長榮直飛米蘭，首尾兩次停留最方便採買退稅", style: "makoto15" }
      ]
    },
    {
      id: "pisa-sangimignano",
      name: "比薩斜塔 ＆ 聖吉米納諾",
      italianName: "Pisa & San Gimignano",
      region: "central",
      regionLabel: "中義・托斯卡納",
      unesco: true,
      exclusive: false,
      image: "assets/spots/pisa-sangimignano.jpg",
      tagline: "世界七大建築奇蹟 × 托斯卡納「中世紀曼哈頓」高塔山城",
      summary: "在翠綠的比薩奇蹟廣場上，純白大理石打造的比薩主教堂、洗禮堂與因地基鬆軟而傾斜近 4 度的比薩斜塔構成經典明信片畫面，各種創意「扶塔」合照必拍！隨後驅車駛進連綿翠綠丘陵與筆直絲柏樹的托斯卡納，造訪因貴族炫富競賽而建起數十座石塔的聖吉米納諾，在水井廣場來一球世界冠軍義式冰淇淋（Gelato）最銷魂。",
      aprilTip: "4 月下旬的托斯卡納丘陵正值春草如茵、野花初綻的最美綠意期，且還沒進入夏季炎熱曝曬，拍照光線極柔和！",
      highlights: ["比薩奇蹟廣場＆斜塔", "聖吉米納諾石塔天際線", "水井廣場世界冠軍冰淇淋", "托斯卡納莊園慢活"],
      tourCoverage: [
        { label: "五團皆含比薩斜塔＋聖吉米納諾", style: "all" },
        { label: "誠翔兩團：比薩額外含接駁嘟嘟車免走長路", style: "makoto14" },
        { label: "菁選／誠翔兩團／雋品艷夏：安排入住托斯卡尼田園莊園 1 晚", style: "bt_yanxia" }
      ]
    },
    {
      id: "civita",
      name: "天空之城・白露里治奧",
      italianName: "Civita di Bagnoregio",
      region: "central",
      regionLabel: "中義・托斯卡納",
      unesco: false,
      exclusive: false,
      image: "assets/spots/civita.jpg",
      tagline: "宮崎駿動畫靈感原型 × 孤懸雲霧山巔的兩千五百年古城",
      summary: "建於火山凝灰岩孤山山頂的伊特魯里亞古村，因千年風化侵蝕與地震逐漸崩落，如今與外界僅靠一條細長的高架人行天橋相連，被列入全球百大瀕危遺址。當山谷升起薄霧時，整座蜂蜜色石城宛如漂浮在雲端，城內幾乎沒有車聲、石板巷弄裡滿是慵懶曬太陽的貓咪與花盆窗台，靜謐得像時間停止。",
      aprilTip: "步行上橋需走約 10–15 分鐘緩上坡石道，建議穿好走的休閒運動鞋；橋頭遠拍整座山城全景是最經典的網美機位。",
      highlights: ["孤山長橋遠景必拍", "兩千五百年石板老巷", "雲霧飄渺的滅村奇景", "悠閒山城貓咪與花窗"],
      tourCoverage: [
        { label: "五團皆含天空之城入城漫遊", style: "all" }
      ]
    },
    {
      id: "capri-bluegrotto",
      name: "卡布里島 ＆ 夢幻藍洞",
      italianName: "Isola di Capri & Grotta Azzurra",
      region: "south",
      regionLabel: "南義海島",
      unesco: false,
      exclusive: true,
      image: "assets/spots/capri-bluegrotto.jpg",
      tagline: "地中海戀人度假天堂 × 陽光折射出「上帝調好的藍」",
      summary: "自古羅馬皇帝時代便是名流最愛的避世小島。島上開滿檸檬樹與九重葛，搭纜車登上溫伯特廣場即可俯瞰湛藍海岸與精品白屋巷弄。最夢幻的莫過於「藍洞」：乘小船仰躺鑽過僅一公尺高的海蝕洞口後，陽光從水底折射上來，整座岩洞竟散發出如藍寶石發光般的奇幻藍光，讓人畢生難忘。",
      aprilTip: "藍洞能否入內極度看當天風浪與潮汐（全義大利跟團皆如此）；「住島 1 晚」除能感受無團客的浪漫海島夕陽與夜晚，也能多一次隔日進藍洞的彈性機會！",
      highlights: ["夢幻藍洞小艇體驗", "溫伯特廣場＆懸崖纜車", "檸檬酒＆手繪陶瓷小舖", "地中海浪漫海島夕陽"],
      tourCoverage: [
        { label: "菁選／誠翔愛不釋手／雋品拾景／雋品艷夏：4月下旬皆住島上 1 晚！", style: "primo14" },
        { label: "誠翔全星 15 日：不住卡布里島（改住阿瑪菲海岸飯店，隔日搭船一日遊）", style: "makoto15" }
      ]
    },
    {
      id: "pompeii-amalfi",
      name: "龐貝古城 ＆ 阿瑪菲海岸",
      italianName: "Pompei & Costiera Amalfitana",
      region: "south",
      regionLabel: "南義經典",
      unesco: true,
      exclusive: false,
      image: "assets/spots/pompeii-amalfi.jpg",
      tagline: "火山灰凝結兩千年的羅馬古城 × 國家地理評選人生必遊懸崖海岸",
      summary: "西元 79 年維蘇威火山一夜爆發，將繁華的古羅馬城「龐貝」完整封存於火山灰下，如今走進石板車道、浴場、劇院與色澤鮮豔的龐貝紅壁畫，彷彿穿越回兩千年前的日常。緊接著沿著蜿蜒 50 公里的阿瑪菲海岸前行，色彩繽紛的懸崖小鎮波西塔諾層層鑲嵌在翠綠山壁與鈷藍大海之間，隨手一拍都是明信片。",
      aprilTip: "龐貝古城幾乎沒有遮蔭，4 月下旬逛起來遠比 7–8 月炙熱曝曬舒服許多，但仍建議備太陽眼鏡與好走的防滑鞋。",
      highlights: ["龐貝古城專屬導覽", "兩千年浴場與龐貝紅壁畫", "阿瑪菲蜿蜒海景公路", "波西塔諾懸崖觀景台"],
      tourCoverage: [
        { label: "五團皆含龐貝古城導覽＋阿瑪菲海岸車遊", style: "all" },
        { label: "誠翔全星 15 日：獨家入住阿瑪菲海岸景觀飯店 1 晚", style: "makoto15" }
      ]
    },
    {
      id: "matera-alberobello",
      name: "馬特拉石窟 ＆ 蘑菇村",
      italianName: "Matera & Alberobello",
      region: "south",
      regionLabel: "南義東岸",
      unesco: true,
      exclusive: false,
      image: "assets/spots/matera-alberobello.jpg",
      tagline: "九千年歷史的岩壁穴居奇景 × 如精靈童話般的白色圓錐石屋",
      summary: "南義東岸普利亞區最令人驚豔的雙世界遺產！馬特拉（Matera）是世界最古老的持續有人居住石窟城之一，層層鑿建於山谷岩壁的 Sassi 石屋，在入夜點起萬家金黃燈火後宛如星空灑落山城，美得令人屏息（亦是 007 電影取景地）。隔日造訪阿貝羅貝洛蘑菇村，逾千座白牆灰錐頂的 Trulli 圓錐石屋宛如走進精靈童話小鎮。",
      aprilTip: "五團皆在馬特拉看夜景，但住宿星等與晚數差異很大：誠翔兩團住古城 5★ 連泊 2 晚、菁選住 5★ 1 晚、雋品兩團則住市郊 4★ 1 晚。",
      highlights: ["馬特拉 Sassi 黃金夜景", "9000 年穴居古城導覽", "阿貝羅貝洛 Trulli 圓錐屋", "普利亞道地鄉村風味"],
      tourCoverage: [
        { label: "誠翔愛不釋手／全星漫遊：馬特拉古城 5★ 連泊 2 晚（最深度）", style: "makoto14" },
        { label: "菁選幸福 14 日：馬特拉 5★ 住 1 晚＋夜拍", style: "primo14" },
        { label: "雋品拾景／艷夏：馬特拉 4★ 住 1 晚＋夜拍＋紅蝦料理", style: "bt_shijing" }
      ]
    },
    {
      id: "grotta-palazzese",
      name: "世界十大浪漫洞穴餐廳",
      italianName: "Ristorante Grotta Palazzese",
      region: "south",
      regionLabel: "★ 獨家亮點",
      unesco: false,
      exclusive: true,
      image: "assets/spots/grotta-palazzese.jpg",
      tagline: "藏身亞得里亞海天然海蝕岩洞內 × 1700 年貴族懸崖燭光饗宴",
      summary: "位於南義濱海懸崖小鎮波利尼亞諾阿馬雷（Polignano a Mare），餐廳直接開鑿在海平面上方 25 公尺的天然巨大石灰岩海蝕洞穴之中。從數百年前便是當地貴族舉辦宴會的秘境，用餐時腳下就是拍打岩壁的碧藍亞得里亞海，耳畔迴盪海浪聲、眼前是垂直懸崖與暖黃燭光，屢獲國際媒體評為「世界十大最浪漫餐廳」。",
      aprilTip: "洞穴餐廳僅在溫暖季節（約 4–10 月）營業且極難訂位，4 月下旬剛好迎接開放季！誠翔明載若遇滿位將退費每人 NT$10,000。",
      highlights: ["天然海蝕石灰岩洞穴", "俯瞰亞得里亞海懸崖海景", "3 小時奢華蜜月饗宴", "全球打卡夢幻地標"],
      tourCoverage: [
        { label: "★ 僅「誠翔・愛不釋手 14 日」五團獨家安排（滿位退 NT$10,000/人）", style: "makoto14" }
      ]
    },
    {
      id: "cinque-terre",
      name: "五漁村（懸崖彩色村）",
      italianName: "Cinque Terre",
      region: "north",
      regionLabel: "★ 獨家亮點",
      unesco: true,
      exclusive: true,
      image: "assets/spots/cinque-terre.jpg",
      tagline: "鑲嵌在地中海懸崖上的翡翠項鍊 × 搭乘海岸小火車跳村漫步",
      summary: "由五座依山傍海、與世隔絕千年的古老漁村組成（如最上鏡的馬納羅拉 Manarola 與里奧馬焦雷）。鮮豔的珊瑚紅、檸檬黃與暖橘矮房緊緊依偎在險峻海岸岩壁與梯田葡萄園之間，與底下清澈碧綠的利古里亞海形成絕美對比。因山路崎嶇無法駛入大遊覽車，搭乘濱海小火車在懸崖隧道間穿梭跳村，本身就是最迷人的體驗。",
      aprilTip: "五漁村夏季 6–8 月遊客極度擁擠炎熱，4 月中下旬春暖花開、海風涼爽，反而是走訪五漁村最舒適的黃金季節！",
      highlights: ["馬納羅拉明信片懸崖海景", "濱海接駁小火車跳村", "地中海梯田與彩色漁港", "漁村自由散步拍照"],
      tourCoverage: [
        { label: "★ 僅「誠翔・全星漫遊 15 日」五團獨家安排（含五漁村火車票）", style: "makoto15" }
      ]
    },
    {
      id: "siena-orvieto",
      name: "西恩納・酒莊 ＆ 奧爾維耶托",
      italianName: "Siena, Cantina & Orvieto",
      region: "central",
      regionLabel: "★ 獨家亮點",
      unesco: true,
      exclusive: true,
      image: "assets/spots/siena-orvieto.jpg",
      tagline: "托斯卡納貝殼廣場古城 × 葡萄園酒莊微醺午宴 × 火山岩懸崖大教堂",
      summary: "為喜愛托斯卡納田園詩意與中世紀秘境的旅人量身打造！先走進以扇形紅磚「貝殼廣場」與黑白大理石教堂聞名的世界遺產古城西恩納（韓劇《愛情怎麼翻譯》取景地），中午轉入陽光灑落的托斯卡納葡萄酒莊享用美酒與莊園午宴，傍晚再登上高聳於火山凝灰岩高原上的奧爾維耶托古城，欣賞鑲滿金色馬賽克的哥德式大教堂並夜宿山城。",
      aprilTip: "這三個質感秘境是雋品「拾景．輕奢」比「艷夏．輕奢」貴 NT$3,000 的核心價值所在，非常適合喜歡微醺品酒、探索非大眾化秘境山城的新人！",
      highlights: ["西恩納扇形貝殼廣場", "托斯卡納酒莊品酒＋午宴", "奧爾維耶托金色馬賽克大教堂", "夜宿懸崖山城飯店"],
      tourCoverage: [
        { label: "★ 僅「雋品・拾景輕奢 14 天」五團獨家安排（含品酒午宴＋住奧爾維耶托 1 晚）", style: "bt_shijing" }
      ]
    }
  ]
};
