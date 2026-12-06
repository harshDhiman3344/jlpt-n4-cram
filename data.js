// JLPT N4 Complete Revision Data
// Note: Helper `rb(kanji, kana)` generates <ruby> tags cleanly for furigana toggle support.
function rb(kanji, kana) {
  return `<ruby>${kanji}<rt>${kana}</rt></ruby>`;
}

// Exam Priority Tiers: 3 = Critical (Traps & High-Yield), 2 = High Value, 1 = Standard
const PRIORITY_META = {
  3: { label: "🔥 Critical", cls: "badge-critical" },
  2: { label: "⭐ High Value", cls: "badge-high" },
  1: { label: "📘 Standard", cls: "badge-standard" }
};

const CRITICAL_VOCAB_WORDS = new Set([
  // Confusing action pairs
  "届く", "届ける", "貸す", "借りる", "返す", "返る", "乗る", "降りる",
  // Adjective kanji traps
  "早い", "速い", "暑い", "熱い", "易しい", "優しい",
  // High-priority notices & reading traps
  "無料", "有料", "料金", "禁止", "受付", "申込", "締切", "開始", "終了",
  "中止", "変更", "予約", "注意", "連絡", "必要", "予定", "場合", "説明",
  // Notice quantities
  "以上", "以下", "以内", "以外", "未満",
  // Key time/place traps
  "一昨日", "明後日", "途中", "駐車場", "交差点", "屋上"
]);

const HIGH_VALUE_CATS = new Set(["notices", "movement", "quantities", "adjectives", "time"]);
const HIGH_VALUE_EXTRA = new Set([
  "会議", "用事", "授業", "試験", "経験", "親切", "店員", "文化",
  "場所", "建物", "美術館", "受付", "階段", "住所", "近所", "工場", "港"
]);

function getVocabPriority(item, catId) {
  if (item.priority) return item.priority;
  if (item.note || CRITICAL_VOCAB_WORDS.has(item.jp)) return 3;
  if (catId === "kanji_chars") return 1;
  if (HIGH_VALUE_CATS.has(catId) || HIGH_VALUE_EXTRA.has(item.jp)) return 2;
  return 1;
}

const CHECKLIST_ITEMS = [
  "Giving and receiving verbs (あげる・くれる・もらう)",
  "Four conditionals (と・ば・たら・なら)",
  "Transitive and intransitive verbs",
  "そう: appearance vs hearsay",
  "ところ: before, during, after",
  "てしまう・ておく・てみる",
  "ことにする vs ことになる",
  "ようになる vs ようにする",
  "Passive and causative",
  "Particles に・で・を・が・は (and しか vs だけ)",
  "Keigo expressions (尊敬語・謙譲語)",
  "Kanji vocabulary tables",
  "Reading connectors and notices",
  "Listening quick responses"
];

const EXAM_FORMAT = [
  {
    title: `${rb("文字", "もじ")}・${rb("語彙", "ごい")} (25 min)`,
    items: [
      "Mondai 1: Kanji reading",
      "Mondai 2: Choose correct kanji",
      "Mondai 3: Contextual vocabulary",
      "Mondai 4: Paraphrasing",
      "Mondai 5: Correct word usage"
    ]
  },
  {
    title: `${rb("文法", "ぶんぽう")}・${rb("読解", "どっかい")} (55 min)`,
    items: [
      "Mondai 1: Grammar fill-in-the-blank",
      "Mondai 2: Sentence ordering ★",
      "Mondai 3: Grammar in a passage",
      "Mondai 4: Short passages",
      "Mondai 5: Medium passage",
      "Mondai 6: Information retrieval"
    ]
  },
  {
    title: `${rb("聴解", "ちょうかい")} (~35 min)`,
    items: [
      "Mondai 1: Task-based comprehension",
      "Mondai 2: Main-point comprehension",
      "Mondai 3: Verbal expressions",
      "Mondai 4: Quick response"
    ]
  }
];

// Vocabulary & Kanji Categories (Part 3)
const VOCAB_CATEGORIES = [
  {
    id: "work_people",
    title: "1. Work, School & People",
    items: [
      { jp: "会社", html: rb("会社", "かいしゃ"), kana: "かいしゃ", romaji: "kaisha", en: "Company" },
      { jp: "社員", html: rb("社員", "しゃいん"), kana: "しゃいん", romaji: "shain", en: "Employee" },
      { jp: "会議", html: rb("会議", "かいぎ"), kana: "かいぎ", romaji: "kaigi", en: "Meeting" },
      { jp: "仕事", html: rb("仕事", "しごと"), kana: "しごと", romaji: "shigoto", en: "Work" },
      { jp: "用事", html: rb("用事", "ようじ"), kana: "ようじ", romaji: "youji", en: "Errand" },
      { jp: "授業", html: rb("授業", "じゅぎょう"), kana: "じゅぎょう", romaji: "jugyou", en: "Class" },
      { jp: "試験", html: rb("試験", "しけん"), kana: "しけん", romaji: "shiken", en: "Examination" },
      { jp: "経験", html: rb("経験", "けいけん"), kana: "けいけん", romaji: "keiken", en: "Experience" },
      { jp: "家族", html: rb("家族", "かぞく"), kana: "かぞく", romaji: "kazoku", en: "Family" },
      { jp: "親切", html: rb("親切", "しんせつ"), kana: "しんせつ", romaji: "shinsetsu", en: "Kind" },
      { jp: "自分", html: rb("自分", "じぶん"), kana: "じぶん", romaji: "jibun", en: "Oneself" },
      { jp: "店員", html: rb("店員", "てんいん"), kana: "てんいん", romaji: "ten'in", en: "Shop assistant" },
      { jp: "医者", html: rb("医者", "いしゃ"), kana: "いしゃ", romaji: "isha", en: "Doctor" },
      { jp: "病院", html: rb("病院", "びょういん"), kana: "びょういん", romaji: "byouin", en: "Hospital" },
      { jp: "学生", html: rb("学生", "がくせい"), kana: "がくせい", romaji: "gakusei", en: "Student" },
      { jp: "教室", html: rb("教室", "きょうしつ"), kana: "きょうしつ", romaji: "kyoushitsu", en: "Classroom" },
      { jp: "先生", html: rb("先生", "せんせい"), kana: "せんせい", romaji: "sensei", en: "Teacher" },
      { jp: "大学", html: rb("大学", "だいがく"), kana: "だいがく", romaji: "daigaku", en: "University" },
      { jp: "高校", html: rb("高校", "こうこう"), kana: "こうこう", romaji: "koukou", en: "High school" },
      { jp: "文化", html: rb("文化", "ぶんか"), kana: "ぶんか", romaji: "bunka", en: "Culture" }
    ]
  },
  {
    id: "movement",
    title: "2. Movement & Actions",
    note: "Watch confusing pairs: 貸す (lend) vs 借りる (borrow), 届く (be delivered) vs 届ける (deliver), 返す (return obj) vs 返る (be returned), 乗る (get on) vs 降りる (get off).",
    items: [
      { jp: "出発", html: rb("出発", "しゅっぱつ"), kana: "しゅっぱつ", romaji: "shuppatsu", en: "Departure" },
      { jp: "到着", html: rb("到着", "とうちゃく"), kana: "とうちゃく", romaji: "touchaku", en: "Arrival" },
      { jp: "運転", html: rb("運転", "うんてん"), kana: "うんてん", romaji: "unten", en: "Driving" },
      { jp: "運動", html: rb("運動", "うんどう"), kana: "うんどう", romaji: "undou", en: "Exercise" },
      { jp: "送る", html: `${rb("送", "おく")}る`, kana: "おくる", romaji: "okuru", en: "Send" },
      { jp: "届く", html: `${rb("届", "とど")}く`, kana: "とどく", romaji: "todoku", en: "Be delivered (intransitive)", note: "Pair: 届ける (to deliver)" },
      { jp: "届ける", html: `${rb("届", "とど")}ける`, kana: "とどける", romaji: "todokeru", en: "Deliver something (transitive)", note: "Pair: 届く (be delivered)" },
      { jp: "貸す", html: `${rb("貸", "か")}す`, kana: "かす", romaji: "kasu", en: "Lend", note: "Trap: 借りる = borrow" },
      { jp: "借りる", html: `${rb("借", "か")}りる`, kana: "かりる", romaji: "kariru", en: "Borrow", note: "Trap: 貸す = lend" },
      { jp: "返す", html: `${rb("返", "かえ")}す`, kana: "かえす", romaji: "kaesu", en: "Return something", note: "Pair: 返る (かえ・る) = be returned" },
      { jp: "返る", html: `${rb("返", "かえ")}る`, kana: "かえる", romaji: "kaeru", en: "Return / be returned", note: "Pair: 返す (かえ・す) = return something" },
      { jp: "払う", html: `${rb("払", "はら")}う`, kana: "はらう", romaji: "harau", en: "Pay" },
      { jp: "選ぶ", html: `${rb("選", "えら")}ぶ`, kana: "えらぶ", romaji: "erabu", en: "Choose" },
      { jp: "運ぶ", html: `${rb("運", "はこ")}ぶ`, kana: "はこぶ", romaji: "hakobu", en: "Carry" },
      { jp: "急ぐ", html: `${rb("急", "いそ")}ぐ`, kana: "いそぐ", romaji: "isogu", en: "Hurry" },
      { jp: "歩く", html: `${rb("歩", "ある")}く`, kana: "あるく", romaji: "aruku", en: "Walk" },
      { jp: "走る", html: `${rb("走", "はし")}る`, kana: "はしる", romaji: "hashiru", en: "Run" },
      { jp: "曲がる", html: `${rb("曲", "ま")}がる`, kana: "まがる", romaji: "magaru", en: "Turn" },
      { jp: "渡る", html: `${rb("渡", "わた")}る`, kana: "わたる", romaji: "wataru", en: "Cross" },
      { jp: "乗る", html: `${rb("乗", "の")}る`, kana: "のる", romaji: "noru", en: "Ride / Get on", note: "Opposite: 降りる (get off)" },
      { jp: "降りる", html: `${rb("降", "お")}りる`, kana: "おりる", romaji: "oriru", en: "Get off", note: "Opposite: 乗る (get on)" }
    ]
  },
  {
    id: "places",
    title: "3. Places & Directions",
    items: [
      { jp: "場所", html: rb("場所", "ばしょ"), kana: "ばしょ", romaji: "basho", en: "Place" },
      { jp: "地図", html: rb("地図", "ちず"), kana: "ちず", romaji: "chizu", en: "Map" },
      { jp: "地下鉄", html: rb("地下鉄", "ちかてつ"), kana: "ちかてつ", romaji: "chikatetsu", en: "Subway" },
      { jp: "建物", html: rb("建物", "たてもの"), kana: "たてもの", romaji: "tatemono", en: "Building" },
      { jp: "図書館", html: rb("図書館", "としょかん"), kana: "としょかん", romaji: "toshokan", en: "Library" },
      { jp: "美術館", html: rb("美術館", "びじゅつかん"), kana: "びじゅつかん", romaji: "bijutsukan", en: "Art museum" },
      { jp: "食堂", html: rb("食堂", "しょくどう"), kana: "しょくどう", romaji: "shokudou", en: "Cafeteria" },
      { jp: "駅", html: rb("駅", "えき"), kana: "えき", romaji: "eki", en: "Station" },
      { jp: "受付", html: rb("受付", "うけつけ"), kana: "うけつけ", romaji: "uketsuke", en: "Reception" },
      { jp: "駐車場", html: rb("駐車場", "ちゅうしゃじょう"), kana: "ちゅうしゃじょう", romaji: "chuushajou", en: "Parking lot" },
      { jp: "入口", html: rb("入口", "いりぐち"), kana: "いりぐち", romaji: "iriguchi", en: "Entrance" },
      { jp: "出口", html: rb("出口", "でぐち"), kana: "でぐち", romaji: "deguchi", en: "Exit" },
      { jp: "階段", html: rb("階段", "かいだん"), kana: "かいだん", romaji: "kaidan", en: "Stairs" },
      { jp: "屋上", html: rb("屋上", "おくじょう"), kana: "おくじょう", romaji: "okujou", en: "Rooftop" },
      { jp: "交差点", html: rb("交差点", "こうさてん"), kana: "こうさてん", romaji: "kousaten", en: "Intersection" },
      { jp: "道", html: rb("道", "みち"), kana: "みち", romaji: "michi", en: "Road" },
      { jp: "住所", html: rb("住所", "じゅうしょ"), kana: "じゅうしょ", romaji: "juusho", en: "Address" },
      { jp: "近所", html: rb("近所", "きんじょ"), kana: "きんじょ", romaji: "kinjo", en: "Neighbourhood" },
      { jp: "工場", html: rb("工場", "こうじょう"), kana: "こうじょう", romaji: "koujou", en: "Factory" },
      { jp: "港", html: rb("港", "みなと"), kana: "みなと", romaji: "minato", en: "Port" }
    ]
  },
  {
    id: "notices",
    title: "4. Notices, Announcements & Reading Vocab",
    note: "High-priority vocabulary for Reading Mondai 4–6 (posters, emails, notices).",
    items: [
      { jp: "質問", html: rb("質問", "しつもん"), kana: "しつもん", romaji: "shitsumon", en: "Question" },
      { jp: "説明", html: rb("説明", "せつめい"), kana: "せつめい", romaji: "setsumei", en: "Explanation" },
      { jp: "計画", html: rb("計画", "けいかく"), kana: "けいかく", romaji: "keikaku", en: "Plan" },
      { jp: "予定", html: rb("予定", "よてい"), kana: "よてい", romaji: "yotei", en: "Schedule" },
      { jp: "準備", html: rb("準備", "じゅんび"), kana: "じゅんび", romaji: "junbi", en: "Preparation" },
      { jp: "連絡", html: rb("連絡", "れんらく"), kana: "れんらく", romaji: "renraku", en: "Contact" },
      { jp: "案内", html: rb("案内", "あんない"), kana: "あんない", romaji: "annai", en: "Guidance" },
      { jp: "予約", html: rb("予約", "よやく"), kana: "よやく", romaji: "yoyaku", en: "Reservation" },
      { jp: "注意", html: rb("注意", "ちゅうい"), kana: "ちゅうい", romaji: "chuui", en: "Caution" },
      { jp: "理由", html: rb("理由", "りゆう"), kana: "りゆう", romaji: "riyuu", en: "Reason" },
      { jp: "意見", html: rb("意見", "いけん"), kana: "いけん", romaji: "iken", en: "Opinion" },
      { jp: "練習", html: rb("練習", "れんしゅう"), kana: "れんしゅう", romaji: "renshuu", en: "Practice" },
      { jp: "変更", html: rb("変更", "へんこう"), kana: "へんこう", romaji: "henkou", en: "Change" },
      { jp: "必要", html: rb("必要", "ひつよう"), kana: "ひつよう", romaji: "hitsuyou", en: "Necessary" },
      { jp: "無料", html: rb("無料", "むりょう"), kana: "むりょう", romaji: "muryou", en: "Free" },
      { jp: "有料", html: rb("有料", "ゆうりょう"), kana: "ゆうりょう", romaji: "yuuryou", en: "Paid" },
      { jp: "料金", html: rb("料金", "りょうきん"), kana: "りょうきん", romaji: "ryoukin", en: "Fee" },
      { jp: "禁止", html: rb("禁止", "きんし"), kana: "きんし", romaji: "kinshi", en: "Prohibition" },
      { jp: "申込", html: rb("申込", "もうしこみ"), kana: "もうしこみ", romaji: "moushikomi", en: "Application" },
      { jp: "締切", html: rb("締切", "しめきり"), kana: "しめきり", romaji: "shimekiri", en: "Deadline" },
      { jp: "開始", html: rb("開始", "かいし"), kana: "かいし", romaji: "kaishi", en: "Start" },
      { jp: "終了", html: rb("終了", "しゅうりょう"), kana: "しゅうりょう", romaji: "shuuryou", en: "Finish" },
      { jp: "中止", html: rb("中止", "ちゅうし"), kana: "ちゅうし", romaji: "chuushi", en: "Cancellation" },
      { jp: "場合", html: rb("場合", "ばあい"), kana: "ばあい", romaji: "baai", en: "Situation / case" },
      { jp: "報告", html: rb("報告", "ほうこく"), kana: "ほうこく", romaji: "houkoku", en: "Report" },
      { jp: "連休", html: rb("連休", "れんきゅう"), kana: "れんきゅう", romaji: "renkyuu", en: "Consecutive holidays" },
      { jp: "特別", html: rb("特別", "とくべつ"), kana: "とくべつ", romaji: "tokubetsu", en: "Special" }
    ]
  },
  {
    id: "adjectives",
    title: "5. Adjectives (Watch Kanji Traps!)",
    note: "Traps: 早い (early) vs 速い (fast) · 暑い (hot weather) vs 熱い (hot object) · 易しい (easy) vs 優しい (kind).",
    items: [
      { jp: "同じ", html: `${rb("同", "おな")}じ`, kana: "おなじ", romaji: "onaji", en: "Same" },
      { jp: "新しい", html: `${rb("新", "あたら")}しい`, kana: "あたらしい", romaji: "atarashii", en: "New" },
      { jp: "古い", html: `${rb("古", "ふる")}い`, kana: "ふるい", romaji: "furui", en: "Old" },
      { jp: "早い", html: `${rb("早", "はや")}い`, kana: "はやい", romaji: "hayai", en: "Early", note: "Trap: 速い (はやい) = Fast" },
      { jp: "速い", html: `${rb("速", "はや")}い`, kana: "はやい", romaji: "hayai", en: "Fast", note: "Trap: 早い (はやい) = Early" },
      { jp: "遅い", html: `${rb("遅", "おそ")}い`, kana: "おそい", romaji: "osoi", en: "Late / slow" },
      { jp: "忙しい", html: `${rb("忙", "いそが")}しい`, kana: "いそがしい", romaji: "isogashii", en: "Busy" },
      { jp: "便利", html: rb("便利", "べんり"), kana: "べんり", romaji: "benri", en: "Convenient" },
      { jp: "不便", html: rb("不便", "ふべん"), kana: "ふべん", romaji: "fuben", en: "Inconvenient" },
      { jp: "重い", html: `${rb("重", "おも")}い`, kana: "おもい", romaji: "omoi", en: "Heavy" },
      { jp: "軽い", html: `${rb("軽", "かる")}い`, kana: "かるい", romaji: "karui", en: "Light" },
      { jp: "広い", html: `${rb("広", "ひろ")}い`, kana: "ひろい", romaji: "hiroi", en: "Wide" },
      { jp: "狭い", html: `${rb("狭", "せま")}い`, kana: "せまい", romaji: "semai", en: "Narrow" },
      { jp: "暗い", html: `${rb("暗", "くら")}い`, kana: "くらい", romaji: "kurai", en: "Dark" },
      { jp: "明るい", html: `${rb("明", "あか")}るい`, kana: "あかるい", romaji: "akarui", en: "Bright" },
      { jp: "暑い", html: `${rb("暑", "あつ")}い`, kana: "あつい", romaji: "atsui", en: "Hot weather", note: "Trap: 熱い = Hot object" },
      { jp: "寒い", html: `${rb("寒", "さむ")}い`, kana: "さむい", romaji: "samui", en: "Cold weather" },
      { jp: "暖かい", html: `${rb("暖", "あたた")}かい`, kana: "あたたかい", romaji: "atatakai", en: "Warm" },
      { jp: "涼しい", html: `${rb("涼", "すず")}しい`, kana: "すずしい", romaji: "suzushii", en: "Cool" },
      { jp: "熱い", html: `${rb("熱", "あつ")}い`, kana: "あつい", romaji: "atsui", en: "Hot object", note: "Trap: 暑い = Hot weather" },
      { jp: "冷たい", html: `${rb("冷", "つめ")}たい`, kana: "つめたい", romaji: "tsumetai", en: "Cold to touch" },
      { jp: "易しい", html: `${rb("易", "やさ")}しい`, kana: "やさしい", romaji: "yasashii", en: "Easy", note: "Trap: 優しい = Kind" },
      { jp: "難しい", html: `${rb("難", "むずか")}しい`, kana: "むずかしい", romaji: "muzukashii", en: "Difficult" },
      { jp: "優しい", html: `${rb("優", "やさ")}しい`, kana: "やさしい", romaji: "yasashii", en: "Kind", note: "Trap: 易しい = Easy" },
      { jp: "楽しい", html: `${rb("楽", "たの")}しい`, kana: "たのしい", romaji: "tanoshii", en: "Enjoyable" },
      { jp: "寂しい", html: `${rb("寂", "さび")}しい`, kana: "さびしい", romaji: "sabishii", en: "Lonely" },
      { jp: "危ない", html: `${rb("危", "あぶ")}ない`, kana: "あぶない", romaji: "abunai", en: "Dangerous" },
      { jp: "安全", html: rb("安全", "あんぜん"), kana: "あんぜん", romaji: "anzen", en: "Safe" },
      { jp: "大切", html: rb("大切", "たいせつ"), kana: "たいせつ", romaji: "taisetsu", en: "Important" }
    ]
  },
  {
    id: "time",
    title: "6. Time & Frequency",
    items: [
      { jp: "毎日", html: rb("毎日", "まいにち"), kana: "まいにち", romaji: "mainichi", en: "Every day" },
      { jp: "毎週", html: rb("毎週", "まいしゅう"), kana: "まいしゅう", romaji: "maishuu", en: "Every week" },
      { jp: "毎月", html: rb("毎月", "まいつき"), kana: "まいつき", romaji: "maitsuki", en: "Every month" },
      { jp: "毎年", html: rb("毎年", "まいとし"), kana: "まいとし", romaji: "maitoshi", en: "Every year" },
      { jp: "昨日", html: rb("昨日", "きのう"), kana: "きのう", romaji: "kinou", en: "Yesterday" },
      { jp: "一昨日", html: rb("一昨日", "おととい"), kana: "おととい", romaji: "ototoi", en: "Day before yesterday" },
      { jp: "明日", html: rb("明日", "あした"), kana: "あした", romaji: "ashita", en: "Tomorrow" },
      { jp: "明後日", html: rb("明後日", "あさって"), kana: "あさって", romaji: "asatte", en: "Day after tomorrow" },
      { jp: "今朝", html: rb("今朝", "けさ"), kana: "けさ", romaji: "kesa", en: "This morning" },
      { jp: "今晩", html: rb("今晩", "こんばん"), kana: "こんばん", romaji: "konban", en: "Tonight" },
      { jp: "先週", html: rb("先週", "せんしゅう"), kana: "せんしゅう", romaji: "senshuu", en: "Last week" },
      { jp: "来週", html: rb("来週", "らいしゅう"), kana: "らいしゅう", romaji: "raishuu", en: "Next week" },
      { jp: "先月", html: rb("先月", "せんげつ"), kana: "せんげつ", romaji: "sengetsu", en: "Last month" },
      { jp: "来月", html: rb("来月", "らいげつ"), kana: "らいげつ", romaji: "raigetsu", en: "Next month" },
      { jp: "去年", html: rb("去年", "きょねん"), kana: "きょねん", romaji: "kyonen", en: "Last year" },
      { jp: "来年", html: rb("来年", "らいねん"), kana: "らいねん", romaji: "rainen", en: "Next year" },
      { jp: "最近", html: rb("最近", "さいきん"), kana: "さいきん", romaji: "saikin", en: "Recently" },
      { jp: "今まで", html: `${rb("今", "いま")}まで`, kana: "いままで", romaji: "ima made", en: "Until now" },
      { jp: "途中", html: rb("途中", "とちゅう"), kana: "とちゅう", romaji: "tochuu", en: "On the way / halfway" },
      { jp: "最初", html: rb("最初", "さいしょ"), kana: "さいしょ", romaji: "saisho", en: "First" },
      { jp: "最後", html: rb("最後", "さいご"), kana: "さいご", romaji: "saigo", en: "Last / final" }
    ]
  },
  {
    id: "quantities",
    title: "7. Numbers & Quantities for Notices",
    items: [
      { jp: "以上", html: rb("以上", "いじょう"), kana: "いじょう", romaji: "ijou", en: "At least / or more" },
      { jp: "以下", html: rb("以下", "いか"), kana: "いか", romaji: "ika", en: "At most / or less" },
      { jp: "以内", html: rb("以内", "いない"), kana: "いない", romaji: "inai", en: "Within" },
      { jp: "以外", html: rb("以外", "いがい"), kana: "いがい", romaji: "igai", en: "Except" },
      { jp: "未満", html: rb("未満", "みまん"), kana: "みまん", romaji: "miman", en: "Less than" },
      { jp: "全部", html: rb("全部", "ぜんぶ"), kana: "ぜんぶ", romaji: "zenbu", en: "Everything" },
      { jp: "半分", html: rb("半分", "はんぶん"), kana: "はんぶん", romaji: "hanbun", en: "Half" },
      { jp: "一部", html: rb("一部", "いちぶ"), kana: "いちぶ", romaji: "ichibu", en: "Part" },
      { jp: "多く", html: `${rb("多", "おお")}く`, kana: "おおく", romaji: "ooku", en: "Many" },
      { jp: "少し", html: `${rb("少", "すこ")}し`, kana: "すこし", romaji: "sukoshi", en: "A little" },
      { jp: "数", html: rb("数", "かず"), kana: "かず", romaji: "kazu", en: "Number / quantity" },
      { jp: "何度", html: rb("何度", "なんど"), kana: "なんど", romaji: "nando", en: "How many times" },
      { jp: "一度", html: rb("一度", "いちど"), kana: "いちど", romaji: "ichido", en: "Once" }
    ]
  },
  {
    id: "kanji_chars",
    title: "8. Important Individual Kanji & Readings",
    note: "A kanji can have multiple readings (on'yomi / kun'yomi). Recognise them in compounds!",
    items: [
      { jp: "会", html: rb("会", "かい・あう"), kana: "かい・あう", romaji: "kai / au", en: "Meet" },
      { jp: "社", html: rb("社", "しゃ"), kana: "しゃ", romaji: "sha", en: "Company / shrine" },
      { jp: "員", html: rb("員", "いん"), kana: "いん", romaji: "in", en: "Member" },
      { jp: "業", html: rb("業", "ぎょう"), kana: "ぎょう", romaji: "gyou", en: "Business / work" },
      { jp: "事", html: rb("事", "じ・こと"), kana: "じ・こと", romaji: "ji / koto", en: "Matter" },
      { jp: "自", html: rb("自", "じ・みずから"), kana: "じ・みずから", romaji: "ji / mizukara", en: "Self" },
      { jp: "親", html: rb("親", "おや・しん"), kana: "おや・しん", romaji: "oya / shin", en: "Parent" },
      { jp: "族", html: rb("族", "ぞく"), kana: "ぞく", romaji: "zoku", en: "Family / tribe" },
      { jp: "医", html: rb("医", "い"), kana: "い", romaji: "i", en: "Medical" },
      { jp: "病", html: rb("病", "びょう"), kana: "びょう", romaji: "byou", en: "Illness" },
      { jp: "院", html: rb("院", "いん"), kana: "いん", romaji: "in", en: "Institution" },
      { jp: "発", html: rb("発", "はつ"), kana: "はつ", romaji: "hatsu", en: "Departure / emit" },
      { jp: "着", html: rb("着", "ちゃく・きる"), kana: "ちゃく・きる", romaji: "chaku / kiru", en: "Arrive / wear" },
      { jp: "開", html: rb("開", "かい・あける"), kana: "かい・あける", romaji: "kai / akeru", en: "Open" },
      { jp: "閉", html: rb("閉", "へい・しめる"), kana: "へい・しめる", romaji: "hei / shimeru", en: "Close" },
      { jp: "止", html: rb("止", "し・とまる"), kana: "し・とまる", romaji: "shi / tomaru", en: "Stop" },
      { jp: "運", html: rb("運", "うん・はこぶ"), kana: "うん・はこぶ", romaji: "un / hakobu", en: "Carry / luck" },
      { jp: "転", html: rb("転", "てん・ころぶ"), kana: "てん・ころぶ", romaji: "ten / korobu", en: "Turn / fall" },
      { jp: "送", html: rb("送", "そう・おくる"), kana: "そう・おくる", romaji: "sou / okuru", en: "Send" },
      { jp: "届", html: rb("届", "とどく"), kana: "とどく", romaji: "todoku", en: "Deliver" },
      { jp: "貸", html: rb("貸", "かす"), kana: "かす", romaji: "kasu", en: "Lend" },
      { jp: "借", html: rb("借", "かりる"), kana: "かりる", romaji: "kariru", en: "Borrow" },
      { jp: "返", html: rb("返", "へん・かえす"), kana: "へん・かえす", romaji: "hen / kaesu", en: "Return" },
      { jp: "払", html: rb("払", "はらう"), kana: "はらう", romaji: "harau", en: "Pay" },
      { jp: "場", html: rb("場", "ば・じょう"), kana: "ば・じょう", romaji: "ba / jou", en: "Place" },
      { jp: "所", html: rb("所", "ところ・しょ"), kana: "ところ・しょ", romaji: "tokoro / sho", en: "Place" },
      { jp: "地", html: rb("地", "ち・じ"), kana: "ち・じ", romaji: "chi / ji", en: "Ground" },
      { jp: "建", html: rb("建", "たてる・けん"), kana: "たてる・けん", romaji: "tateru / ken", en: "Build" },
      { jp: "館", html: rb("館", "かん"), kana: "かん", romaji: "kan", en: "Building" },
      { jp: "駅", html: rb("駅", "えき"), kana: "えき", romaji: "eki", en: "Station" },
      { jp: "受", html: rb("受", "うける"), kana: "うける", romaji: "ukeru", en: "Receive" },
      { jp: "付", html: rb("付", "つける"), kana: "つける", romaji: "tsukeru", en: "Attach" },
      { jp: "始", html: rb("始", "はじめる"), kana: "はじめる", romaji: "hajimeru", en: "Begin" },
      { jp: "終", html: rb("終", "おわる"), kana: "おわる", romaji: "owaru", en: "End" },
      { jp: "集", html: rb("集", "あつまる"), kana: "あつまる", romaji: "atsumaru", en: "Gather" },
      { jp: "決", html: rb("決", "きめる"), kana: "きめる", romaji: "kimeru", en: "Decide" },
      { jp: "変", html: rb("変", "かわる"), kana: "かわる", romaji: "kawaru", en: "Change" },
      { jp: "治", html: rb("治", "なおる"), kana: "なおる", romaji: "naoru", en: "Cure" },
      { jp: "壊", html: rb("壊", "こわれる"), kana: "こわれる", romaji: "kowareru", en: "Break" },
      { jp: "落", html: rb("落", "おちる"), kana: "おちる", romaji: "ochiru", en: "Fall" },
      { jp: "質", html: rb("質", "しつ"), kana: "しつ", romaji: "shitsu", en: "Quality" },
      { jp: "説", html: rb("説", "せつ"), kana: "せつ", romaji: "setsu", en: "Explain" },
      { jp: "明", html: rb("明", "めい・あかるい"), kana: "めい・あかるい", romaji: "mei / akarui", en: "Bright" },
      { jp: "計", html: rb("計", "けい"), kana: "けい", romaji: "kei", en: "Measure" },
      { jp: "画", html: rb("画", "が"), kana: "が", romaji: "ga", en: "Picture / plan" },
      { jp: "予", html: rb("予", "よ"), kana: "よ", romaji: "yo", en: "Beforehand" },
      { jp: "定", html: rb("定", "てい"), kana: "てい", romaji: "tei", en: "Decide" },
      { jp: "準", html: rb("準", "じゅん"), kana: "じゅん", romaji: "jun", en: "Standard" },
      { jp: "備", html: rb("備", "び"), kana: "び", romaji: "bi", en: "Prepare" },
      { jp: "連", html: rb("連", "れん"), kana: "れん", romaji: "ren", en: "Connect" },
      { jp: "絡", html: rb("絡", "らく"), kana: "らく", romaji: "raku", en: "Contact" },
      { jp: "注", html: rb("注", "ちゅう"), kana: "ちゅう", romaji: "chuu", en: "Attention" },
      { jp: "意", html: rb("意", "い"), kana: "い", romaji: "i", en: "Intention" },
      { jp: "理", html: rb("理", "り"), kana: "り", romaji: "ri", en: "Reason" },
      { jp: "由", html: rb("由", "ゆう"), kana: "ゆう", romaji: "yuu", en: "Reason" },
      { jp: "経", html: rb("経", "けい"), kana: "けい", romaji: "kei", en: "Experience / pass through" },
      { jp: "験", html: rb("験", "けん"), kana: "けん", romaji: "ken", en: "Test / experience" }
    ]
  }
];

// Keigo & Listening Data (Part 2 & Part 5)
const KEIGO_DATA = {
  levels: [
    { jp: rb("普通語", "ふつうご"), kana: "ふつうご", romaji: "futsuugo", en: "Normal / casual speech" },
    { jp: rb("丁寧語", "ていねいご"), kana: "ていねいご", romaji: "teineigo", en: "Polite speech (です・ます)" },
    { jp: rb("尊敬語", "そんけいご"), kana: "そんけいご", romaji: "sonkeigo", en: "Respectful language (elevates other person)" },
    { jp: rb("謙譲語", "けんじょうご"), kana: "けんじょうご", romaji: "kenjougo", en: "Humble language (lowers yourself)" }
  ],
  pairs: [
    { meaning: "Go / Come / Be", respectful: "いらっしゃる", respSpeak: "いらっしゃる", humble: `${rb("参", "まい")}る / おる`, humbSpeak: "まいる" },
    { meaning: "Eat / Drink", respectful: `${rb("召", "め")}し${rb("上", "あ")}がる`, respSpeak: "めしあがる", humble: "いただく", humbSpeak: "いただく" },
    { meaning: "Say", respectful: "おっしゃる", respSpeak: "おっしゃる", humble: `${rb("申", "もう")}す`, humbSpeak: "もうす" },
    { meaning: "Do", respectful: "なさる", respSpeak: "なさる", humble: "いたす", humbSpeak: "いたす" },
    { meaning: "See", respectful: `ご${rb("覧", "らん")}になる`, respSpeak: "ごらんになる", humble: `${rb("拝見", "はいけん")}する`, humbSpeak: "はいけんする" },
    { meaning: "Know", respectful: `ご${rb("存", "ぞん")}じ`, respSpeak: "ごぞんじ", humble: `${rb("存", "ぞん")}じる`, humbSpeak: "ぞんじる" }
  ],
  examples: [
    {
      html: `${rb("先生", "せんせい")}は${rb("何", "なに")}を${rb("召", "め")}し${rb("上", "あ")}がりますか。`,
      speak: "せんせいはなにをめしあがりますか。",
      romaji: "Sensei wa nani o meshiagarimasu ka.",
      en: "What will the teacher eat? (Respectful)"
    },
    {
      html: `${rb("私", "わたし")}は${rb("資料", "しりょう")}を${rb("拝見", "はいけん")}しました。`,
      speak: "わたしはしりょうをはいけんしました。",
      romaji: "Watashi wa shiryou o haiken shimashita.",
      en: "I looked at the document. (Humble)"
    },
    {
      html: `${rb("先生", "せんせい")}はお${rb("帰", "かえ")}りになりました。`,
      speak: "せんせいはおかえりになりました。",
      romaji: "Sensei wa o-kaeri ni narimashita.",
      en: "The teacher went home. (お + stem + になる = Respectful)"
    },
    {
      html: `${rb("私", "わたし")}がお${rb("持", "も")}ちします。`,
      speak: "わたしがおもちします。",
      romaji: "Watashi ga o-mochi shimasu.",
      en: "I'll carry it for you. (お + stem + する = Humble)"
    }
  ]
};

const LISTENING_DATA = {
  mondai1Dialogue: [
    { speaker: "A", html: `${rb("明日", "あした")}、${rb("映画", "えいが")}を${rb("見", "み")}ませんか。`, speak: "あした、えいがをみませんか。", en: "Won't you watch a movie tomorrow?" },
    { speaker: "B", html: `いいですね。でも、${rb("明日", "あした")}は${rb("忙", "いそが")}しいです。`, speak: "いいですね。でも、あしたはいそがしいです。", en: "Sounds good. But tomorrow I'm busy." },
    { speaker: "A", html: `じゃあ、${rb("日曜日", "にちようび")}はどうですか。`, speak: "じゃあ、にちようびはどうですか。", en: "Then how about Sunday?" },
    { speaker: "B", html: `${rb("日曜日", "にちようび")}なら${rb("大丈夫", "だいじょうぶ")}です。`, speak: "にちようびならだいじょうぶです。", en: "If it's Sunday, it's fine." }
  ],
  mondai2Words: [
    { html: `${rb("忘", "わす")}れた`, speak: "わすれた", kana: "わすれた", romaji: "wasureta", en: "Forgot" },
    { html: `${rb("間", "ま")}に${rb("合", "あ")}わない`, speak: "まにあわない", kana: "まにあわない", romaji: "maniawanai", en: "Won't make it in time" },
    { html: `${rb("壊", "こわ")}れた`, speak: "こわれた", kana: "こわれた", romaji: "kowareta", en: "Broke" },
    { html: `${rb("遅", "おく")}れた`, speak: "おくれた", kana: "おくれた", romaji: "okureta", en: "Was late" },
    { html: `${rb("必要", "ひつよう")}がある`, speak: "ひつようがある", kana: "ひつようがある", romaji: "hitsuyou ga aru", en: "Need to" },
    { html: `${rb("予定", "よてい")}がある`, speak: "よていがある", kana: "よていがある", romaji: "yotei ga aru", en: "Have plans" },
    { html: rb("理由", "りゆう"), speak: "りゆう", kana: "りゆう", romaji: "riyuu", en: "Reason" },
    { html: rb("急用", "きゅうよう"), speak: "きゅうよう", kana: "きゅうよう", romaji: "kyuuyou", en: "Urgent matter" }
  ],
  mondai3Expressions: [
    { html: `お${rb("先", "さき")}に${rb("失礼", "しつれい")}します`, speak: "おさきにしつれいします", kana: "おさきにしつれいします", romaji: "osaki ni shitsurei shimasu", en: "Excuse me for leaving first" },
    { html: `お${rb("疲", "つか")}れさまでした`, speak: "おつかれさまでした", kana: "おつかれさまでした", romaji: "otsukaresama deshita", en: "Good work" },
    { html: `いらっしゃいませ`, speak: "いらっしゃいませ", kana: "いらっしゃいませ", romaji: "irasshaimase", en: "Welcome (to a shop)" },
    { html: `${rb("失礼", "しつれい")}します`, speak: "しつれいします", kana: "しつれいします", romaji: "shitsurei shimasu", en: "Excuse me" },
    { html: `お${rb("待", "ま")}たせしました`, speak: "おまたせしました", kana: "おまたせしました", romaji: "omatase shimashita", en: "Sorry to keep you waiting" },
    { html: `どうぞ`, speak: "どうぞ", kana: "どうぞ", romaji: "douzo", en: "Please / Go ahead" },
    { html: `お${rb("大事", "だいじ")}に`, speak: "おだいじに", kana: "おだいじに", romaji: "odaiji ni", en: "Get well soon" },
    { html: `いただきます`, speak: "いただきます", kana: "いただきます", romaji: "itadakimasu", en: "Said before eating" },
    { html: `ごちそうさまでした`, speak: "ごちそうさまでした", kana: "ごちそうさまでした", romaji: "gochisousama deshita", en: "Said after eating" },
    { html: `おめでとうございます`, speak: "おめでとうございます", kana: "おめでとうございます", romaji: "omedetou gozaimasu", en: "Congratulations" }
  ],
  mondai4Responses: [
    { qHtml: `${rb("今日", "きょう")}は${rb("暑", "あつ")}いですね。`, qSpeak: "きょうはあついですね。", aHtml: "そうですね。", aSpeak: "そうですね。", en: "It's hot today, isn't it? → Yes, it is." },
    { qHtml: `${rb("手伝", "てつだ")}ってくれませんか。`, qSpeak: "てつだってくれませんか。", aHtml: "いいですよ。", aSpeak: "いいですよ。", en: "Could you help me? → Sure." },
    { qHtml: `もう${rb("食", "た")}べましたか。`, qSpeak: "もうたべましたか。", aHtml: "いいえ、まだです。", aSpeak: "いいえ、まだです。", en: "Have you eaten yet? → No, not yet." },
    { qHtml: `${rb("使", "つか")}ってもいいですか。`, qSpeak: "つかってもいいですか。", aHtml: "どうぞ。", aSpeak: "どうぞ。", en: "May I use this? → Please go ahead." },
    { qHtml: `${rb("一緒", "いっしょ")}に${rb("行", "い")}きませんか。`, qSpeak: "いっしょにいきませんか。", aHtml: "いいですね。", aSpeak: "いいですね。", en: "Won't you go together? → Sounds good!" }
  ]
};

// Reading & Connectors (Part 4 & Part 7)
const CONNECTORS = [
  { html: "しかし", kana: "しかし", romaji: "shikashi", en: "However" },
  { html: "だから", kana: "だから", romaji: "dakara", en: "Therefore" },
  { html: "それで", kana: "それで", romaji: "sorede", en: "So / because of that" },
  { html: "それから", kana: "それから", romaji: "sorekara", en: "After that" },
  { html: rb("例", "たと") + "えば", kana: "たとえば", romaji: "tatoeba", en: "For example" },
  { html: "つまり", kana: "つまり", romaji: "tsumari", en: "In other words" },
  { html: "まず", kana: "まず", romaji: "mazu", en: "First" },
  { html: `${rb("最後", "さいご")}に`, kana: "さいごに", romaji: "saigo ni", en: "Finally" },
  { html: rb("一方", "いっぽう"), kana: "いっぽう", romaji: "ippou", en: "On the other hand" },
  { html: "ところが", kana: "ところが", romaji: "tokoroga", en: "However / unexpectedly" },
  { html: "それに", kana: "それに", romaji: "soreni", en: "Moreover" },
  { html: "そして", kana: "そして", romaji: "soshite", en: "And then" },
  { html: "また", kana: "また", romaji: "mata", en: "Also / again" },
  { html: "そのため", kana: "そのため", romaji: "sono tame", en: "For that reason" }
];

// Mock Test Questions (Part 8)
const MOCK_QUESTIONS = [
  {
    id: 1,
    promptHtml: `${rb("昨日", "きのう")}、${rb("友達", "ともだち")}が${rb("私", "わたし")}に${rb("本", "ほん")}を（　）。`,
    speak: "きのう、ともだちがわたしにほんを",
    options: ["あげました", "くれました", "もらいました", "やりました"],
    correct: 1,
    explanation: "友達が私に = My friend gave TO ME → use くれました (someone gives to me/my in-group)."
  },
  {
    id: 2,
    promptHtml: `${rb("春", "はる")}に（　）、${rb("暖", "あたた")}かくなります。`,
    speak: "はるに、あたたかくなります。",
    options: ["なると", "なったら", "なれば", "なら"],
    correct: 0,
    explanation: "Spring coming → becoming warm is a natural/automatic result → と (なると)."
  },
  {
    id: 3,
    promptHtml: `${rb("窓", "まど")}が（　）います。`,
    speak: "まどがいます。",
    options: [
      `${rb("開", "あ")}けて`,
      `${rb("開", "あ")}いて`,
      `${rb("開", "あ")}ける`,
      `${rb("開", "あ")}く`
    ],
    correct: 1,
    explanation: "Particle が marks the subject doing/in a state → intransitive 開く (あく) + ている → 開いています. (開けて would use てある or を)."
  },
  {
    id: 4,
    promptHtml: `このケーキはおいし（　）です。`,
    speak: "このケーキはおいしです。",
    options: ["いそう", "そう", "くそう", "だそう"],
    correct: 1,
    explanation: "Appearance 'looks delicious': drop the final い from おいしい and add そう → おいしそうです. (おいしいそうです would mean 'I heard it's delicious')."
  },
  {
    id: 5,
    promptHtml: `${rb("今", "いま")}からご${rb("飯", "はん")}を${rb("食", "た")}べる（　）です。`,
    speak: "いまからごはんをたべるです。",
    options: ["ところ", "こと", "ため", "もの"],
    correct: 0,
    explanation: "今から + dictionary form + ところです = 'about to eat right now'."
  },
  {
    id: 6,
    promptHtml: `${rb("日本", "にほん")}へ${rb("行", "い")}く（　）、お${rb("金", "かね")}を${rb("貯", "た")}めています。`,
    speak: "にほんへいく、おかねをためています。",
    options: ["のに", "ために", "そうに", "ながら"],
    correct: 1,
    explanation: "Purpose ('in order to go to Japan, I am saving money') → ために. (のに = although)."
  },
  {
    id: 7,
    promptHtml: `${rb("先生", "せんせい")}はもう（　）ましたか。`,
    speak: "せんせいはもうましたか。",
    options: [
      `${rb("召", "め")}し${rb("上", "あ")}がり`,
      `いただき`,
      `${rb("申", "もう")}さ`,
      `${rb("拝見", "はいけん")}し`
    ],
    correct: 0,
    explanation: "Subject is 先生 (teacher) → use Respectful language (尊敬語): 召し上がります (eat/drink). The other 3 are humble!"
  },
  {
    id: 8,
    promptHtml: `${rb("私", "わたし")}は${rb("母", "はは")}に${rb("野菜", "やさい")}を${rb("食", "た")}べ（　）。`,
    speak: "わたしはははにやさいをたべ",
    options: ["させました", "させられました", "されました", "られました"],
    correct: 1,
    explanation: "私は母に (I was made by my mother to eat vegetables) → Causative-passive: 食べさせられました."
  },
  {
    id: 9,
    promptHtml: `${rb("毎日", "まいにち")}、${rb("日本語", "にほんご")}を${rb("勉強", "べんきょう")}する（　）しています。`,
    speak: "まいにち、にほんごをべんきょうするしています。",
    options: ["ことに", "ように", "ために", "そうに"],
    correct: 1,
    explanation: "Verb dictionary form + ようにしています = 'make an effort to / try to study every day'."
  },
  {
    id: 10,
    promptHtml: `5${rb("時", "じ")}（　）${rb("学校", "がっこう")}に${rb("来", "き")}てください。`,
    speak: "ごじにがっこうにきてください。",
    options: ["まで", "までに", "から", "しか"],
    correct: 1,
    explanation: "Deadline for a one-time action ('come to school by 5 o'clock') → までに. (まで is for continuous actions until a time, e.g., 5時まで勉強します)."
  }
];
