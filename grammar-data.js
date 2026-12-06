// Part 1 & Part 6 Grammar Data + Reading & Star Ordering Data

// Section priority: 3 = Critical Exam Trap / Core, 2 = High Value
const GRAMMAR_SECTION_PRIORITY = {
  "g-give-receive": 3,
  "g-conditionals": 3,
  "g-trans-intrans": 3,
  "g-sou": 3,
  "g-tokoro": 3,
  "g-patterns": 3,
  "g-passive-causative": 3,
  "g-guess": 2,
  "g-particles": 3,
  "g-additional": 2
};

const CRITICAL_GRAMMAR_FLASHCARDS = new Set([
  "あげる", "くれる", "もらう",
  "と (conditional)", "ば (conditional)", "たら (conditional)", "なら (conditional)",
  "〜ている vs 〜てある", "おいしそう vs おいしいそう", "ところ (3 tenses)",
  "のに vs ために", "ことにする vs ことになる", "ようになる vs ようにする",
  "までに vs まで", "しか + negative", "間 vs 間に"
]);

const GRAMMAR_SECTIONS = [
  {
    id: "g-give-receive",
    title: "1. Giving & Receiving: あげる・くれる・もらう",
    summary: "Ask yourself: WHO is receiving the benefit?",
    tables: [
      {
        headers: ["Verb", "Reading", "Meaning", "Direction"],
        rows: [
          ["あげる", "あげる / ageru", "Give to someone", "I/someone → someone else"],
          ["くれる", "くれる / kureru", "Someone gives to me", "Someone → Me (or my family)"],
          ["もらう", "もらう / morau", "Receive from someone", "Me ← Someone (use に / から)"]
        ]
      },
      {
        headers: ["With て-form", "Meaning"],
        rows: [
          [`${rb("教", "おし")}えてあげる`, "Teach someone as a favour"],
          [`${rb("教", "おし")}えてくれる`, "Someone teaches me (as a favour)"],
          [`${rb("教", "おし")}てもらう`, "Receive teaching from someone"]
        ]
      }
    ],
    examples: [
      {
        html: `${rb("私", "わたし")}は${rb("田中", "たなか")}さんに${rb("本", "ほん")}をあげました。`,
        speak: "わたしはたなかさんにほんをあげました。",
        en: "I gave Tanaka a book."
      },
      {
        html: `${rb("田中", "たなか")}さんは${rb("私", "わたし")}に${rb("本", "ほん")}をくれました。`,
        speak: "たなかさんはわたしにほんをくれました。",
        en: "Tanaka gave me a book."
      },
      {
        html: `${rb("私", "わたし")}は${rb("田中", "たなか")}さんに${rb("本", "ほん")}をもらいました。`,
        speak: "わたしはたなかさんにほんをもらいました。",
        en: "I received a book from Tanaka."
      },
      {
        html: `${rb("友達", "ともだち")}に${rb("日本語", "にほんご")}を${rb("教", "おし")}えてあげました。`,
        speak: "ともだちににほんごをおしえてあげました。",
        en: "I taught my friend Japanese."
      },
      {
        html: `${rb("友達", "ともだち")}が${rb("日本語", "にほんご")}を${rb("教", "おし")}えてくれました。`,
        speak: "ともだちがにほんごをおしえてくれました。",
        en: "My friend taught me Japanese."
      },
      {
        html: `${rb("先生", "せんせい")}に${rb("教", "おし")}えてもらいました。`,
        speak: "せんせいにおしえてもらいました。",
        en: "I received teaching from my teacher."
      }
    ],
    trap: "Exam Trick: Check the particles! If 私 is the receiver (私に), the verb MUST be くれる (never あげる!)."
  },
  {
    id: "g-conditionals",
    title: "2. Four Conditionals: と・ば・たら・なら",
    summary: "All four mean 'if/when', but each fits a different situation.",
    tables: [
      {
        headers: ["Grammar", "Usage", "Meaning"],
        rows: [
          ["と", "Automatic / natural result", "If A happens, B inevitably happens"],
          ["ば", "Hypothetical condition", "If A, then B"],
          ["たら", "Flexible condition", "If / when / after A happens"],
          ["なら", "Contextual condition", "If that's the case (responding to topic)"]
        ]
      }
    ],
    examples: [
      {
        html: `${rb("春", "はる")}になると、${rb("暖", "あたた")}かくなります。`,
        speak: "はるになると、あたたかくなります。",
        en: "When spring comes, it becomes warm. (と = automatic/natural)"
      },
      {
        html: `${rb("時間", "じかん")}があれば、${rb("映画", "えいが")}を${rb("見", "み")}ます。`,
        speak: "じかんがあれば、えいがをみます。",
        en: "If I have time, I'll watch a movie. (ば = hypothetical)"
      },
      {
        html: `${rb("家", "いえ")}に${rb("帰", "かえ")}ったら、${rb("電話", "でんわ")}します。`,
        speak: "いえにかえったら、でんわします。",
        en: "When I get home, I'll call. (たら = after/when)"
      },
      {
        html: `${rb("日本", "にほん")}へ${rb("行", "い")}くなら、${rb("京都", "きょうと")}も${rb("行", "い")}ったほうがいいです。`,
        speak: "にほんへいくなら、きょうともいったほうがいいです。",
        en: "If you're going to Japan, you should also visit Kyoto. (なら = contextual)"
      }
    ],
    trap: "Remember: たら is the most flexible. と expresses an automatic result and CANNOT be used with requests/commands (〜てください)!"
  },
  {
    id: "g-trans-intrans",
    title: "3. Transitive vs Intransitive & ている vs てある",
    summary: `${rb("他動詞", "たどうし")} (someone acts on an object with を) vs ${rb("自動詞", "じどうし")} (happens by itself with が).`,
    tables: [
      {
        headers: ["Transitive (を)", "Reading", "Intransitive (が)", "Reading", "Meaning"],
        rows: [
          [`${rb("開", "あ")}ける`, "あける", `${rb("開", "あ")}く`, "あく", "Open"],
          [`${rb("閉", "し")}める`, "しめる", `${rb("閉", "し")}まる`, "しまる", "Close"],
          [`${rb("始", "はじ")}める`, "はじめる", `${rb("始", "はじ")}まる`, "はじまる", "Begin"],
          [`${rb("止", "と")}める`, "とめる", `${rb("止", "と")}まる`, "とまる", "Stop"],
          [`${rb("壊", "こわ")}す`, "こわす", `${rb("壊", "こわ")}れる`, "こわれる", "Break"],
          [`${rb("落", "お")}とす`, "おとす", `${rb("落", "お")}ちる`, "おちる", "Drop / Fall"],
          [`${rb("決", "き")}める`, "きめる", `${rb("決", "き")}まる`, "きまる", "Decide"],
          [`${rb("集", "あつ")}める`, "あつめる", `${rb("集", "あつ")}まる`, "あつまる", "Gather"],
          [`${rb("変", "か")}える`, "かえる", `${rb("変", "か")}わる`, "かわる", "Change"],
          [`${rb("治", "なお")}す`, "なおす", `${rb("治", "なお")}る`, "なおる", "Cure / Heal"]
        ]
      },
      {
        headers: ["Pattern", "Verb Type", "Meaning"],
        rows: [
          ["〜ている", "Intransitive (が)", "Ongoing action or resulting state"],
          ["〜てある", "Transitive (が / を)", "Intentional action completed, state remains"]
        ]
      }
    ],
    examples: [
      {
        html: `${rb("私", "わたし")}がドアを${rb("開", "あ")}けました。`,
        speak: "わたしがドアをあけました。",
        en: "I opened the door. (Transitive + を)"
      },
      {
        html: `ドアが${rb("開", "あ")}きました。`,
        speak: "ドアがあきました。",
        en: "The door opened. (Intransitive + が)"
      },
      {
        html: `${rb("窓", "まど")}が${rb("開", "あ")}いています。`,
        speak: "まどがあいています。",
        en: "The window is open. (Intransitive + ている)"
      },
      {
        html: `${rb("窓", "まど")}が${rb("開", "あ")}けてあります。`,
        speak: "まどがあけてあります。",
        en: "Someone opened the window intentionally and left it open. (Transitive + てある)"
      }
    ],
    trap: "If you see が + ています → Intransitive (開いています). If you see が + てあります → Transitive (開けてあります)."
  },
  {
    id: "g-sou",
    title: "4. そうです: Looks like (Appearance) vs I heard (Hearsay)",
    summary: "One single い makes the difference between 'looks delicious' and 'I heard it's delicious'!",
    tables: [
      {
        headers: ["Original", "Appearance (Stem + そう)", "Hearsay (Plain + そうです)"],
        rows: [
          [`${rb("降", "ふ")}る`, `${rb("降", "ふ")}りそう (looks like rain)`, `${rb("降", "ふ")}るそうです (heard it'll rain)`],
          [`${rb("食", "た")}べる`, `${rb("食", "た")}べそう (looks like eating)`, `${rb("食", "た")}べるそうです (heard they'll eat)`],
          ["おいしい", "おいしそう (looks delicious!)", "おいしいそうです (heard it's delicious)"],
          [`${rb("高", "たか")}い`, `${rb("高", "たか")}そう (looks expensive)`, `${rb("高", "たか")}いそうです (heard it's expensive)`],
          [`${rb("元気", "げんき")}`, `${rb("元気", "げんき")}そう (looks healthy)`, `${rb("元気", "げんき")}だそうです (heard he's well)`]
        ]
      }
    ],
    examples: [
      {
        html: `${rb("雨", "あめ")}が${rb("降", "ふ")}りそうです。`,
        speak: "あめがふりそうです。",
        en: "It looks like it's going to rain. (Appearance: verb stem + そう)"
      },
      {
        html: `このケーキはおいしそうです。`,
        speak: "このケーキはおいしそうです。",
        en: "This cake looks delicious. (Drop い → おいしそう)"
      },
      {
        html: `${rb("雨", "あめ")}が${rb("降", "ふ")}るそうです。`,
        speak: "あめがふるそうです。",
        en: "I heard it's going to rain. (Hearsay: plain form + そうです)"
      },
      {
        html: `${rb("彼", "かれ")}は${rb("元気", "げんき")}だそうです。`,
        speak: "かれはげんきだそうです。",
        en: "I heard he is well. (Noun/な-adj + だそうです)"
      }
    ],
    trap: "MEMORISE: おいしそう = Looks delicious (drop い). おいしいそう = I heard it is delicious (keep い)."
  },
  {
    id: "g-tokoro",
    title: "5. ところ: Before, During, and Just After",
    summary: "Verb tense before ところ tells you the exact point in time.",
    tables: [
      {
        headers: ["Form + ところ", "Meaning"],
        rows: [
          ["Dictionary form + ところ", "About to do"],
          ["ている + ところ", "In the middle of doing right now"],
          ["た-form + ところ", "Just finished doing"]
        ]
      }
    ],
    examples: [
      {
        html: `${rb("今", "いま")}から${rb("食", "た")}べるところです。`,
        speak: "いまからたべるところです。",
        en: "I'm about to eat."
      },
      {
        html: `${rb("今", "いま")}${rb("食", "た")}べているところです。`,
        speak: "いまたべているところです。",
        en: "I'm eating right now."
      },
      {
        html: `${rb("今", "いま")}${rb("食", "た")}べたところです。`,
        speak: "いまたべたところです。",
        en: "I just ate."
      }
    ]
  },
  {
    id: "g-patterns",
    title: "6. Important N4 Grammar Patterns & Key Differences",
    summary: "High-frequency N4 grammar reference table + common exam pairs.",
    tables: [
      {
        headers: ["Pattern", "Meaning", "Example (with reading)"],
        rows: [
          ["てしまう", "Finish / unfortunately do", `${rb("忘", "わす")}れてしまう (わすれてしまう)`],
          ["ておく", "Do beforehand (prep)", `${rb("予約", "よやく")}しておく (よやくしておく)`],
          ["てみる", "Try doing", `${rb("食", "た")}べてみる (たべてみる)`],
          ["ながら", "While doing (2 actions)", `${rb("聞", "き")}きながら (ききながら)`],
          ["やすい", "Easy to do", `${rb("読", "よ")}みやすい (よみやすい)`],
          ["にくい", "Difficult to do", `${rb("読", "よ")}みにくい (よみにくい)`],
          ["すぎる", "Too much", `${rb("食", "た")}べすぎる (たべすぎる)`],
          ["ほうがいい", "Should (advice)", `${rb("休", "やす")}んだほうがいい (やすんだほうがいい)`],
          ["なければならない", "Must", `${rb("行", "い")}かなければならない (いかなければならない)`],
          ["なくてもいい", "Don't have to", `${rb("行", "い")}かなくてもいい (いかなくてもいい)`],
          ["てはいけない", "Must not", `${rb("入", "はい")}ってはいけない (はいってはいけない)`],
          ["てもいい", "May / allowed", `${rb("食", "た")}べてもいい (たべてもいい)`],
          ["のに", "Although / despite", `${rb("勉強", "べんきょう")}したのに (べんきょうしたのに)`],
          ["し〜し", "Listing reasons", `${rb("安", "やす")}いし${rb("便利", "べんり")}だし (やすいしべんりだし)`],
          ["までに", "By a deadline", `5${rb("時", "じ")}までに (ごじまでに)`],
          ["ように", "So that (potential/neg)", `${rb("忘", "わす")}れないように (わすれないように)`],
          ["ために", "For the purpose of", `${rb("日本", "にほん")}へ${rb("行", "い")}くために (にほんへいくために)`],
          ["ようになる", "Become able to (change)", `${rb("話", "はな")}せるようになる (はなせるようになる)`],
          ["ようにする", "Make an effort to", `${rb("勉強", "べんきょう")}するようにする (べんきょうするようにする)`],
          ["ことにする", "I decide to do", `${rb("行", "い")}くことにする (いくことにする)`],
          ["ことになる", "It is decided (external)", `${rb("行", "い")}くことになる (いくことになる)`]
        ]
      }
    ],
    examples: [
      {
        html: `${rb("日本", "にほん")}へ${rb("行", "い")}くことにしました。`,
        speak: "にほんへいくことにしました。",
        en: "I decided to go to Japan. (ことにする = personal decision)"
      },
      {
        html: `${rb("日本", "にほん")}へ${rb("行", "い")}くことになりました。`,
        speak: "にほんへいくことになりました。",
        en: "It has been decided that I will go to Japan. (ことになる = external/group decision)"
      },
      {
        html: `${rb("日本語", "にほんご")}が${rb("話", "はな")}せるようになりました。`,
        speak: "にほんごがはなせるようになりました。",
        en: "I became able to speak Japanese. (ようになる = change in ability/state)"
      },
      {
        html: `${rb("毎日", "まいにち")}${rb("勉強", "べんきょう")}するようにしています。`,
        speak: "まいにちべんきょうするようにしています。",
        en: "I try to study every day. (ようにする = habit/effort)"
      },
      {
        html: `${rb("日本", "にほん")}へ${rb("行", "い")}くために、お${rb("金", "かね")}を${rb("貯", "た")}めています。`,
        speak: "にほんへいくために、おかねをためています。",
        en: "I'm saving money to go to Japan. (ために = purpose)"
      },
      {
        html: `${rb("一生懸命", "いっしょうけんめい")}${rb("勉強", "べんきょう")}したのに、${rb("試験", "しけん")}に${rb("落", "お")}ちました。`,
        speak: "いっしょうけんめいべんきょうしたのに、しけんにおちました。",
        en: "Although I studied hard, I failed the exam. (のに = although)"
      }
    ]
  },
  {
    id: "g-passive-causative",
    title: "7. Passive, Causative & Causative-Passive",
    summary: "Pay attention to who is doing vs who is forced/acted upon!",
    tables: [
      {
        headers: ["Form", "Japanese", "Meaning"],
        rows: [
          ["Passive", rb("受身形", "うけみけい"), "Be acted upon"],
          ["Causative", rb("使役形", "しえきけい"), "Make / let someone do"],
          ["Causative-passive", rb("使役受身形", "しえきうけみけい"), "Be made to do"]
        ]
      },
      {
        headers: ["Verb", "Passive", "Causative"],
        rows: [
          [`${rb("書", "か")}く`, `${rb("書", "か")}かれる`, `${rb("書", "か")}かせる`],
          [`${rb("飲", "の")}む`, `${rb("飲", "の")}まれる`, `${rb("飲", "の")}ませる`],
          [`${rb("話", "はな")}す`, `${rb("話", "はな")}される`, `${rb("話", "はな")}させる`],
          [`${rb("食", "た")}べる`, `${rb("食", "た")}べられる`, `${rb("食", "た")}べさせる`],
          [`${rb("見", "み")}る`, `${rb("見", "み")}られる`, `${rb("見", "み")}させる`],
          ["する", "される", "させる"],
          [`${rb("来", "く")}る`, `${rb("来", "こ")}られる`, `${rb("来", "こ")}させる`]
        ]
      }
    ],
    examples: [
      {
        html: `${rb("先生", "せんせい")}にほめられました。`,
        speak: "せんせいにほめられました。",
        en: "I was praised by the teacher. (Passive)"
      },
      {
        html: `${rb("母", "はは")}は${rb("私", "わたし")}に${rb("野菜", "やさい")}を${rb("食", "た")}べさせました。`,
        speak: "はははわたしにやさいをたべさせました。",
        en: "My mother made me eat vegetables. (Causative)"
      },
      {
        html: `${rb("母", "はは")}に${rb("野菜", "やさい")}を${rb("食", "た")}べさせられました。`,
        speak: "ははにやさいをたべさせられました。",
        en: "I was made to eat vegetables by my mother. (Causative-passive)"
      },
      {
        html: `${rb("説明", "せつめい")}させてください。`,
        speak: "せつめいさせてください。",
        en: "Please let me explain. (Special phrase: 〜させてください)"
      }
    ]
  },
  {
    id: "g-guess",
    title: "8. Certainty & Conjecture: はず・かもしれない・でしょう・みたい・よう",
    summary: "Degrees of certainty from 'expected' to 'might'.",
    tables: [
      {
        headers: ["Grammar", "Meaning"],
        rows: [
          ["はずです", "Should be / expected (logical expectation)"],
          ["はずがない", "Cannot possibly be"],
          ["かもしれない", "Might / perhaps"],
          ["でしょう", "Probably / right?"],
          ["そうです", "Looks like / heard"],
          ["みたいです", "Seems like (casual/spoken)"],
          ["ようです", "Appears / seems (based on observation)"]
        ]
      }
    ],
    examples: [
      {
        html: `${rb("彼", "かれ")}は${rb("来", "く")}るはずです。`,
        speak: "かれはくるはずです。",
        en: "He should come."
      },
      {
        html: `${rb("彼", "かれ")}がうそをつくはずがない。`,
        speak: "かれがうそをつくはずがない。",
        en: "He cannot possibly lie."
      },
      {
        html: `${rb("明日", "あした")}は${rb("雨", "あめ")}かもしれません。`,
        speak: "あしたはあめかもしれません。",
        en: "It might rain tomorrow."
      },
      {
        html: `${rb("彼", "かれ")}は${rb("学生", "がくせい")}みたいです。`,
        speak: "かれはがくせいみたいです。",
        en: "He seems to be a student."
      }
    ]
  },
  {
    id: "g-particles",
    title: `9. Particles (${rb("助詞", "じょし")}) & しか vs だけ`,
    summary: "Fundamental particle traps — especially に vs で and しか + negative.",
    tables: [
      {
        headers: ["Particle", "Function", "Example", "Meaning"],
        rows: [
          ["は", "Topic", `${rb("私", "わたし")}は${rb("学生", "がくせい")}`, "I am a student"],
          ["が", "Subject", `${rb("猫", "ねこ")}がいる`, "There is a cat"],
          ["を", "Object", `${rb("本", "ほん")}を${rb("読", "よ")}む`, "Read a book"],
          ["に", "Destination / time", `${rb("学校", "がっこう")}に${rb("行", "い")}く`, "Go to school"],
          ["で", "Place of action", `${rb("学校", "がっこう")}で${rb("勉強", "べんきょう")}する`, "Study at school"],
          ["へ", "Direction", `${rb("日本", "にほん")}へ${rb("行", "い")}く`, "Go to Japan"],
          ["と", "With", `${rb("友達", "ともだち")}と${rb("行", "い")}く`, "Go with a friend"],
          ["から", "From", `9${rb("時", "じ")}から`, "From 9 o'clock"],
          ["まで", "Until", `5${rb("時", "じ")}まで`, "Until 5 o'clock"],
          ["より", "Comparison", `${rb("私", "わたし")}より${rb("高", "たか")}い`, "Taller than me"],
          ["の", "Possession", `${rb("私", "わたし")}の${rb("本", "ほん")}`, "My book"],
          ["も", "Also", `${rb("私", "わたし")}も${rb("行", "い")}く`, "I also go"],
          ["しか", "Only + NEGATIVE", `100${rb("円", "えん")}しかない`, "Only 100 yen (nothing more)"]
        ]
      }
    ],
    examples: [
      {
        html: `100${rb("円", "えん")}しかありません。`,
        speak: "ひゃくえんしかありません。",
        en: "I have only 100 yen. (しか MUST take negative verb!)"
      },
      {
        html: `100${rb("円", "えん")}だけあります。`,
        speak: "ひゃくえんだけあります。",
        en: "I have only 100 yen. (だけ can take affirmative verb)"
      }
    ],
    trap: "に = destination/existence (学校に行く). で = place where action happens (学校で勉強する). しか = ALWAYS negative!"
  },
  {
    id: "g-additional",
    title: "10. Additional N4 Grammar (Part 6)",
    summary: "Extra high-yield patterns worth recognising on sight.",
    tables: [
      {
        headers: ["Grammar", "Meaning", "Example (with reading)"],
        rows: [
          ["ても", "Even if", `${rb("雨", "あめ")}が${rb("降", "ふ")}っても (あめがふっても)`],
          ["なくなる", "Stop doing / become no longer", `${rb("食", "た")}べなくなる (たべなくなる)`],
          ["てくる", "Change toward now", `${rb("暖", "あたた")}かくなってきた (あたたかくなってきた)`],
          ["ていく", "Continue into future", `${rb("勉強", "べんきょう")}していく (べんきょうしていく)`],
          ["ばかり", "Just did", `${rb("食", "た")}べたばかり (たべたばかり)`],
          ["たことがある", "Have experienced", `${rb("行", "い")}ったことがある (いったことがある)`],
          [`${rb("前", "まえ")}に`, "Before", `${rb("寝", "ね")}る${rb("前", "まえ")}に (ねるまえに)`],
          [`${rb("後", "あと")}で`, "After", `${rb("食", "た")}べた${rb("後", "あと")}で (たべたあとで)`],
          [`${rb("間", "あいだ")}`, "Throughout (continuous)", `${rb("夏休", "なつやす")}みの${rb("間", "あいだ")} (なつやすみのあいだ)`],
          [`${rb("間", "あいだ")}に`, "During a period (point event)", `${rb("寝", "ね")}ている${rb("間", "あいだ")}に (ねているあいだに)`],
          ["そうにない", "Doesn't seem likely", `${rb("雨", "あめ")}が${rb("降", "ふ")}りそうにない (あめがふりそうにない)`],
          ["かどうか", "Whether or not", `${rb("行", "い")}くかどうか (いくかどうか)`],
          ["という", "Called / known as", `${rb("田中", "たなか")}という${rb("人", "ひと")} (たなかというひと)`],
          ["しかない", "Have no choice", `${rb("歩", "ある")}くしかない (あるくしかない)`]
        ]
      }
    ],
    examples: [
      {
        html: `${rb("寝", "ね")}る${rb("前", "まえ")}に (dictionary) vs ${rb("食", "た")}べた${rb("後", "あと")}で (た-form)。`,
        speak: "ねるまえに、たべたあとで。",
        en: "Before sleeping (always dictionary form + 前に) vs After eating (always た-form + 後で)."
      },
      {
        html: `${rb("勉強", "べんきょう")}している${rb("間", "あいだ")}、${rb("音楽", "おんがく")}を${rb("聞", "き")}きません。`,
        speak: "べんきょうしているあいだ、おんがくをききません。",
        en: "I don't listen to music throughout the time I'm studying. (間 = entire duration)"
      },
      {
        html: `${rb("勉強", "べんきょう")}している${rb("間", "あいだ")}に${rb("友達", "ともだち")}が${rb("来", "き")}ました。`,
        speak: "べんきょうしているあいだにともだちがきました。",
        en: "A friend came while I was studying. (間に = single event during a span)"
      }
    ]
  }
];

const GRAMMAR_FLASHCARDS = [
  { jp: "あげる", html: "あげる", kana: "あげる", romaji: "ageru", en: "Give to someone", note: "I/someone → someone else" },
  { jp: "くれる", html: "くれる", kana: "くれる", romaji: "kureru", en: "Someone gives to me", note: "Someone → Me / my family" },
  { jp: "もらう", html: "もらう", kana: "もらう", romaji: "morau", en: "Receive from someone", note: "Me ← Someone (use に/から)" },
  { jp: "と (conditional)", html: "〜と", kana: "と", romaji: "to", en: "If / when (automatic result)", note: "Natural/inevitable; NO commands!" },
  { jp: "ば (conditional)", html: "〜ば", kana: "ば", romaji: "ba", en: "If A, then B (hypothetical)" },
  { jp: "たら (conditional)", html: "〜たら", kana: "たら", romaji: "tara", en: "If / when / after (most flexible)" },
  { jp: "なら (conditional)", html: "〜なら", kana: "なら", romaji: "nara", en: "If that's the case (contextual)" },
  { jp: "〜ている vs 〜てある", html: "ている vs てある", kana: "ている / てある", romaji: "teiru vs tearu", en: "Intransitive state vs Intentional completed state", note: "窓が開いている vs 窓が開けてある" },
  { jp: "おいしそう vs おいしいそう", html: "おいしそう vs おいしいそう", kana: "おいしそう / おいしいそう", romaji: "oishisou vs oishii sou", en: "Looks delicious vs I heard it's delicious", note: "Stem+そう = appearance; Plain+そう = hearsay" },
  { jp: "ところ (3 tenses)", html: "Vる / Vている / Vた + ところ", kana: "ところ", romaji: "tokoro", en: "About to / In the middle of / Just finished" },
  { jp: "てしまう", html: "〜てしまう", kana: "てしまう", romaji: "te shimau", en: "Finish completely / unfortunately do" },
  { jp: "ておく", html: "〜ておく", kana: "ておく", romaji: "te oku", en: "Do beforehand (preparation)" },
  { jp: "てみる", html: "〜てみる", kana: "てみる", romaji: "te miru", en: "Try doing" },
  { jp: "ながら", html: "Vます + ながら", kana: "ながら", romaji: "nagara", en: "While doing (two actions at once)" },
  { jp: "やすい / にくい", html: "Vます + やすい / にくい", kana: "やすい / にくい", romaji: "yasui / nikui", en: "Easy to do / Difficult to do" },
  { jp: "すぎる", html: "〜すぎる", kana: "すぎる", romaji: "sugiru", en: "Too much" },
  { jp: "〜たほうがいい", html: "〜たほうがいい", kana: "たほうがいい", romaji: "ta hou ga ii", en: "Should do (advice)" },
  { jp: "なければならない", html: "〜なければならない", kana: "なければならない", romaji: "nakereba naranai", en: "Must do" },
  { jp: "なくてもいい", html: "〜なくてもいい", kana: "なくてもいい", romaji: "nakutemo ii", en: "Don't have to do" },
  { jp: "てはいけない", html: "〜てはいけない", kana: "てはいけない", romaji: "te wa ikenai", en: "Must not do" },
  { jp: "のに vs ために", html: "のに vs ために", kana: "のに / ために", romaji: "noni vs tame ni", en: "Although (contrast) vs For the purpose of" },
  { jp: "ことにする vs ことになる", html: "ことにする vs ことになる", kana: "ことにする / ことになる", romaji: "koto ni suru vs koto ni naru", en: "I decide to vs It has been decided" },
  { jp: "ようになる vs ようにする", html: "ようになる vs ようにする", kana: "ようになる / ようにする", romaji: "you ni naru vs you ni suru", en: "Become able to vs Make an effort to" },
  { jp: "までに vs まで", html: "までに vs まで", kana: "までに / まで", romaji: "made ni vs made", en: "By a deadline vs Until (continuous)" },
  { jp: "はず / はずがない", html: "はず / はずがない", kana: "はず / はずがない", romaji: "hazu / hazu ga nai", en: "Should be / Cannot possibly be" },
  { jp: "かもしれない", html: "〜かもしれない", kana: "かもしれない", romaji: "kamo shirenai", en: "Might / perhaps" },
  { jp: "みたい / よう", html: "〜みたい / 〜よう", kana: "みたい / よう", romaji: "mitai / you", en: "Seems like / appears" },
  { jp: "しか + negative", html: "〜しか〜ない", kana: "しか〜ない", romaji: "shika ... nai", en: "Only (must use negative verb!)" },
  { jp: "ても", html: "〜ても", kana: "ても", romaji: "temo", en: "Even if" },
  { jp: "てくる / ていく", html: "〜てくる / 〜ていく", kana: "てくる / ていく", romaji: "te kuru / te iku", en: "Change toward now / Continue into future" },
  { jp: "ばかり", html: "Vた + ばかり", kana: "ばかり", romaji: "bakari", en: "Just did" },
  { jp: "間 vs 間に", html: `${rb("間", "あいだ")} vs ${rb("間", "あいだ")}に`, kana: "あいだ / あいだに", romaji: "aida vs aida ni", en: "Throughout (continuous) vs During (point event)" },
  { jp: "そうにない", html: "〜そうにない", kana: "そうにない", romaji: "sou ni nai", en: "Doesn't seem likely" },
  { jp: "かどうか", html: "〜かどうか", kana: "かどうか", romaji: "ka dou ka", en: "Whether or not" },
  { jp: "しかない", html: "Vる + しかない", kana: "しかない", romaji: "shika nai", en: "Have no choice but to" }
];

const READING_DATA = {
  shortPassage: {
    lines: [
      { html: `<strong>${rb("田中", "たなか")}さんへ</strong>`, speak: "たなかさんへ" },
      { html: `${rb("明日", "あした")}の${rb("会議", "かいぎ")}は${rb("午前", "ごぜん")}10${rb("時", "じ")}からでしたが、${rb("午後", "ごご")}2${rb("時", "じ")}に${rb("変更", "へんこう")}になりました。`, speak: "あしたのかいぎはごぜんじゅうじからでしたが、ごごにじにへんこうになりました。" },
      { html: `${rb("会議室", "かいぎしつ")}も3${rb("階", "がい")}から2${rb("階", "かい")}に${rb("変", "か")}わりました。`, speak: "かいぎしつもさんがいからにかいにかわりました。" },
      { html: `${rb("資料", "しりょう")}を${rb("忘", "わす")}れずに${rb("持", "も")}ってきてください。`, speak: "しりょうをわすれずにもってきてください。" },
      { html: `${rb("山田", "やまだ")}`, speak: "やまだ" }
    ],
    question: "Question: What changed?",
    options: ["A. Meeting date", "B. Meeting time and room", "C. Person attending", "D. Documents"],
    correct: 1,
    explanation: "午前10時 → 午後2時 (time changed) and 3階 → 2階 (room changed)!"
  },
  shortPassageWords: [
    { html: rb("午前", "ごぜん"), speak: "ごぜん", kana: "ごぜん", romaji: "gozen", en: "AM" },
    { html: rb("午後", "ごご"), speak: "ごご", kana: "ごご", romaji: "gogo", en: "PM" },
    { html: rb("会議室", "かいぎしつ"), speak: "かいぎしつ", kana: "かいぎしつ", romaji: "kaigishitsu", en: "Meeting room" },
    { html: rb("資料", "しりょう"), speak: "しりょう", kana: "しりょう", romaji: "shiryou", en: "Documents" },
    { html: `${rb("忘", "わす")}れる`, speak: "わすれる", kana: "わすれる", romaji: "wasureru", en: "Forget" },
    { html: `${rb("持", "も")}つ`, speak: "もつ", kana: "もつ", romaji: "motsu", en: "Carry / hold" },
    { html: rb("変更", "へんこう"), speak: "へんこう", kana: "へんこう", romaji: "henkou", en: "Change" }
  ],
  poster: {
    titleHtml: `${rb("日本語", "にほんご")}${rb("会話", "かいわ")}${rb("教室", "きょうしつ")}（${rb("無料", "むりょう")}）`,
    rows: [
      { labelHtml: rb("日時", "にちじ"), labelEn: "Date & Time", valHtml: `12${rb("月", "がつ")}10${rb("日", "とおか")} ${rb("午後", "ごご")}2${rb("時", "じ")}〜4${rb("時", "よじ")}`, speak: "じゅうにがつとおか ごごにじからよじ" },
      { labelHtml: rb("場所", "ばしょ"), labelEn: "Location", valHtml: `3${rb("階", "がい")} ${rb("会議室", "かいぎしつ")}`, speak: "さんがい かいぎしつ" },
      { labelHtml: rb("参加費", "さんかひ"), labelEn: "Participation Fee", valHtml: rb("無料", "むりょう"), speak: "むりょう" },
      { labelHtml: rb("申込", "もうしこみ"), labelEn: "Application", valHtml: `12${rb("月", "がつ")}8${rb("日", "ようか")}まで`, speak: "じゅうにがつようかまで" },
      { labelHtml: rb("注意", "ちゅうい"), labelEn: "Caution", valHtml: `20${rb("人", "にん")}まで。${rb("電話", "でんわ")}で${rb("予約", "よやく")}してください。`, speak: "にじゅうにんまで。でんわでよやくしてください。" }
    ]
  },
  starPuzzle: {
    prefixHtml: `${rb("私", "わたし")}は`,
    suffixHtml: `と${rb("思", "おも")}います。`,
    starIndex: 2, // 3rd blank (0-indexed: 2)
    chunks: [
      { id: 1, html: `${rb("日本語", "にほんご")}を`, label: "1" },
      { id: 2, html: `${rb("勉強", "べんきょう")}する`, label: "2" },
      { id: 3, html: `${rb("大切", "たいせつ")}だ`, label: "3" },
      { id: 4, html: "ことが", label: "4" }
    ],
    correctOrder: [1, 2, 4, 3],
    fullSpeak: "わたしはにほんごをべんきょうすることがたいせつだとおもいます。"
  }
};
