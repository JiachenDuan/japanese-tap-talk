const phrases = [
  { id: 1, category: "基础", jp: "おはようございます", kana: "おはよう ございます", romaji: "ohayō gozaimasu", en: "Good morning.", note: "Polite. With friends, simply say おはよう。" },
  { id: 2, category: "基础", jp: "こんにちは", kana: "こんにちは", romaji: "konnichiwa", en: "Hello / Good afternoon.", note: "A standard daytime greeting." },
  { id: 3, category: "基础", jp: "こんばんは", kana: "こんばんは", romaji: "konbanwa", en: "Good evening.", note: "Used when greeting someone in the evening." },
  { id: 4, category: "基础", jp: "ありがとうございます", kana: "ありがとう ございます", romaji: "arigatō gozaimasu", en: "Thank you very much.", note: "Polite and useful in almost every situation." },
  { id: 5, category: "基础", jp: "すみません", kana: "すみません", romaji: "sumimasen", en: "Excuse me / I'm sorry / Thank you.", note: "A magic phrase for getting attention or apologizing." },
  { id: 6, category: "基础", jp: "大丈夫です", kana: "だいじょうぶ です", romaji: "daijōbu desu", en: "I'm okay / It's fine / No, thank you.", note: "Meaning changes slightly with the situation and tone." },
  { id: 7, category: "基础", jp: "わかりました", kana: "わかりました", romaji: "wakarimashita", en: "I understand / Got it.", note: "Polite confirmation that you understood." },
  { id: 8, category: "基础", jp: "わかりません", kana: "わかりません", romaji: "wakarimasen", en: "I don't understand.", note: "Add すみません before it to sound softer." },

  { id: 9, category: "认识", jp: "はじめまして", kana: "はじめまして", romaji: "hajimemashite", en: "Nice to meet you.", note: "Only used when meeting someone for the first time." },
  { id: 10, category: "认识", jp: "私はジャチェンです", kana: "わたし は ジャチェン です", romaji: "watashi wa Jachen desu", en: "I'm Jiachen.", note: "Replace ジャチェン with your name." },
  { id: 11, category: "认识", jp: "お名前は何ですか？", kana: "おなまえ は なん です か", romaji: "onamae wa nan desu ka?", en: "What's your name?", note: "Polite and natural when meeting someone." },
  { id: 12, category: "认识", jp: "アメリカから来ました", kana: "アメリカ から きました", romaji: "Amerika kara kimashita", en: "I'm from the United States.", note: "Literally: I came from America." },
  { id: 13, category: "认识", jp: "よろしくお願いします", kana: "よろしく おねがいします", romaji: "yoroshiku onegaishimasu", en: "It's a pleasure / Please treat me well.", note: "Often said after introducing yourself." },
  { id: 14, category: "认识", jp: "日本語を勉強しています", kana: "にほんご を べんきょう して います", romaji: "nihongo o benkyō shite imasu", en: "I'm studying Japanese.", note: "A useful conversation starter." },

  { id: 15, category: "餐厅", jp: "二人です", kana: "ふたり です", romaji: "futari desu", en: "A table for two.", note: "Say this when restaurant staff asks how many people." },
  { id: 16, category: "餐厅", jp: "これをお願いします", kana: "これ を おねがいします", romaji: "kore o onegaishimasu", en: "This one, please.", note: "Point to a menu item while saying it." },
  { id: 17, category: "餐厅", jp: "おすすめは何ですか？", kana: "おすすめ は なん です か", romaji: "osusume wa nan desu ka?", en: "What do you recommend?", note: "おすすめ means recommendation." },
  { id: 18, category: "餐厅", jp: "お水をください", kana: "おみず を ください", romaji: "omizu o kudasai", en: "Water, please.", note: "ください means please give me." },
  { id: 19, category: "餐厅", jp: "とてもおいしいです", kana: "とても おいしい です", romaji: "totemo oishii desu", en: "It's very delicious.", note: "A nice compliment to the chef or staff." },
  { id: 20, category: "餐厅", jp: "お会計をお願いします", kana: "おかいけい を おねがいします", romaji: "okaikei o onegaishimasu", en: "The check, please.", note: "Use when you're ready to pay." },
  { id: 21, category: "餐厅", jp: "これは辛いですか？", kana: "これ は からい です か", romaji: "kore wa karai desu ka?", en: "Is this spicy?", note: "辛い means spicy." },

  { id: 22, category: "购物", jp: "これはいくらですか？", kana: "これ は いくら です か", romaji: "kore wa ikura desu ka?", en: "How much is this?", note: "The essential shopping question." },
  { id: 23, category: "购物", jp: "これを見せてください", kana: "これ を みせて ください", romaji: "kore o misete kudasai", en: "Please show me this.", note: "Useful when an item is behind a counter." },
  { id: 24, category: "购物", jp: "試着してもいいですか？", kana: "しちゃく しても いい です か", romaji: "shichaku shite mo ii desu ka?", en: "May I try this on?", note: "試着 means trying on clothes." },
  { id: 25, category: "购物", jp: "別の色はありますか？", kana: "べつ の いろ は あります か", romaji: "betsu no iro wa arimasu ka?", en: "Do you have another color?", note: "別の means another / different." },
  { id: 26, category: "购物", jp: "カードは使えますか？", kana: "カード は つかえます か", romaji: "kādo wa tsukaemasu ka?", en: "Can I use a card?", note: "Ask before paying at smaller shops." },
  { id: 27, category: "购物", jp: "袋はいりません", kana: "ふくろ は いりません", romaji: "fukuro wa irimasen", en: "I don't need a bag.", note: "Handy at convenience stores." },

  { id: 28, category: "交通", jp: "駅はどこですか？", kana: "えき は どこ です か", romaji: "eki wa doko desu ka?", en: "Where is the station?", note: "Replace 駅 with any place you're looking for." },
  { id: 29, category: "交通", jp: "東京駅までお願いします", kana: "とうきょうえき まで おねがいします", romaji: "Tōkyō-eki made onegaishimasu", en: "To Tokyo Station, please.", note: "Use in a taxi; まで means as far as / to." },
  { id: 30, category: "交通", jp: "この電車は新宿に行きますか？", kana: "この でんしゃ は しんじゅく に いきます か", romaji: "kono densha wa Shinjuku ni ikimasu ka?", en: "Does this train go to Shinjuku?", note: "Replace 新宿 with your destination." },
  { id: 31, category: "交通", jp: "次の駅はどこですか？", kana: "つぎ の えき は どこ です か", romaji: "tsugi no eki wa doko desu ka?", en: "What is the next station?", note: "次 means next." },
  { id: 32, category: "交通", jp: "何番線ですか？", kana: "なんばんせん です か", romaji: "nan-bansen desu ka?", en: "Which platform is it?", note: "番線 is the platform or track number." },
  { id: 33, category: "交通", jp: "ここで降ります", kana: "ここ で おります", romaji: "koko de orimasu", en: "I'll get off here.", note: "Useful in a taxi or when telling a companion." },

  { id: 34, category: "酒店", jp: "チェックインをお願いします", kana: "チェックイン を おねがいします", romaji: "chekku-in o onegaishimasu", en: "I'd like to check in.", note: "Have your passport and booking ready." },
  { id: 35, category: "酒店", jp: "予約しています", kana: "よやく して います", romaji: "yoyaku shite imasu", en: "I have a reservation.", note: "予約 means reservation." },
  { id: 36, category: "酒店", jp: "Wi-Fiのパスワードは何ですか？", kana: "ワイファイ の パスワード は なん です か", romaji: "waifai no pasuwādo wa nan desu ka?", en: "What is the Wi-Fi password?", note: "A modern travel essential." },
  { id: 37, category: "酒店", jp: "荷物を預かってもらえますか？", kana: "にもつ を あずかって もらえます か", romaji: "nimotsu o azukatte moraemasu ka?", en: "Could you store my luggage?", note: "Useful before check-in or after check-out." },
  { id: 38, category: "酒店", jp: "タオルをもう一枚ください", kana: "タオル を もう いちまい ください", romaji: "taoru o mō ichimai kudasai", en: "One more towel, please.", note: "枚 is the counter for flat objects." },

  { id: 39, category: "聊天", jp: "元気ですか？", kana: "げんき です か", romaji: "genki desu ka?", en: "How are you?", note: "A familiar, friendly check-in." },
  { id: 40, category: "聊天", jp: "元気です", kana: "げんき です", romaji: "genki desu", en: "I'm good.", note: "A simple response to 元気ですか." },
  { id: 41, category: "聊天", jp: "本当ですか？", kana: "ほんとう です か", romaji: "hontō desu ka?", en: "Really?", note: "Very common in natural conversation." },
  { id: 42, category: "聊天", jp: "いいですね", kana: "いい です ね", romaji: "ii desu ne", en: "That sounds nice / That's good.", note: "ね invites agreement and makes it warmer." },
  { id: 43, category: "聊天", jp: "何が好きですか？", kana: "なに が すき です か", romaji: "nani ga suki desu ka?", en: "What do you like?", note: "A broad question to keep conversation going." },
  { id: 44, category: "聊天", jp: "また会いましょう", kana: "また あいましょう", romaji: "mata aimashō", en: "Let's meet again.", note: "A warm way to say goodbye." },
  { id: 45, category: "聊天", jp: "ちょっと待ってください", kana: "ちょっと まって ください", romaji: "chotto matte kudasai", en: "Please wait a moment.", note: "Common and useful in many contexts." },

  { id: 46, category: "求助", jp: "英語を話せますか？", kana: "えいご を はなせます か", romaji: "eigo o hanasemasu ka?", en: "Do you speak English?", note: "A polite way to ask for language help." },
  { id: 47, category: "求助", jp: "もう一度お願いします", kana: "もう いちど おねがいします", romaji: "mō ichido onegaishimasu", en: "One more time, please.", note: "Essential while learning or when you missed something." },
  { id: 48, category: "求助", jp: "ゆっくり話してください", kana: "ゆっくり はなして ください", romaji: "yukkuri hanashite kudasai", en: "Please speak slowly.", note: "Combine with すみません to sound extra polite." },
  { id: 49, category: "求助", jp: "写真を撮ってもらえますか？", kana: "しゃしん を とって もらえます か", romaji: "shashin o totte moraemasu ka?", en: "Could you take a photo for me?", note: "A natural request to another traveler." },
  { id: 50, category: "求助", jp: "道に迷いました", kana: "みち に まよいました", romaji: "michi ni mayoimashita", en: "I'm lost.", note: "Literally: I lost my way." },
  { id: 51, category: "求助", jp: "助けてください", kana: "たすけて ください", romaji: "tasukete kudasai", en: "Please help me.", note: "Use in a serious or urgent situation." },
  { id: 52, category: "求助", jp: "病院はどこですか？", kana: "びょういん は どこ です か", romaji: "byōin wa doko desu ka?", en: "Where is the hospital?", note: "病院 means hospital." },

  { id: 53, category: "回复", jp: "はい", kana: "はい", romaji: "hai", en: "Yes.", note: "The standard polite yes." },
  { id: 54, category: "回复", jp: "いいえ", kana: "いいえ", romaji: "iie", en: "No.", note: "A direct no; ちょっと… is often softer." },
  { id: 55, category: "回复", jp: "そうです", kana: "そう です", romaji: "sō desu", en: "That's right.", note: "Confirms that what the other person said is correct." },
  { id: 56, category: "回复", jp: "そうですね", kana: "そう です ね", romaji: "sō desu ne", en: "That's true / Let me see.", note: "Also buys you a moment to think." },
  { id: 57, category: "回复", jp: "もちろんです", kana: "もちろん です", romaji: "mochiron desu", en: "Of course.", note: "A warm, confident yes." },
  { id: 58, category: "回复", jp: "いいですよ", kana: "いい です よ", romaji: "ii desu yo", en: "Sure / That's fine.", note: "A natural way to grant permission." },
  { id: 59, category: "回复", jp: "ちょっと…", kana: "ちょっと", romaji: "chotto…", en: "That's a little difficult…", note: "A very Japanese soft refusal. Let your tone trail off." },
  { id: 60, category: "回复", jp: "たぶん", kana: "たぶん", romaji: "tabun", en: "Maybe / Probably.", note: "Use when you are not completely sure." },
  { id: 61, category: "回复", jp: "まだです", kana: "まだ です", romaji: "mada desu", en: "Not yet.", note: "A short reply to questions with もう, meaning already." },
  { id: 62, category: "回复", jp: "もう大丈夫です", kana: "もう だいじょうぶ です", romaji: "mō daijōbu desu", en: "I'm okay now / No more, thank you.", note: "Useful when someone offers more help or food." },
  { id: 63, category: "回复", jp: "どうぞ", kana: "どうぞ", romaji: "dōzo", en: "Go ahead / Here you are.", note: "Used when offering something or letting someone proceed." },
  { id: 64, category: "回复", jp: "こちらこそ", kana: "こちら こそ", romaji: "kochira koso", en: "Likewise / Same here.", note: "A natural reply to thanks or よろしくお願いします." },
  { id: 65, category: "回复", jp: "気にしないでください", kana: "き に しないで ください", romaji: "ki ni shinaide kudasai", en: "Please don't worry about it.", note: "A kind response to an apology." },
  { id: 66, category: "回复", jp: "私もです", kana: "わたし も です", romaji: "watashi mo desu", en: "Me too.", note: "も means too / also." },

  { id: 67, category: "建议", jp: "一緒に行きませんか？", kana: "いっしょ に いきません か", romaji: "issho ni ikimasen ka?", en: "Would you like to go together?", note: "A polite, natural invitation." },
  { id: 68, category: "建议", jp: "何を食べたいですか？", kana: "なに を たべたい です か", romaji: "nani o tabetai desu ka?", en: "What would you like to eat?", note: "たい expresses what someone wants to do." },
  { id: 69, category: "建议", jp: "ラーメンはどうですか？", kana: "ラーメン は どう です か", romaji: "rāmen wa dō desu ka?", en: "How about ramen?", note: "Replace ラーメン with any suggestion." },
  { id: 70, category: "建议", jp: "ここで休みましょう", kana: "ここ で やすみましょう", romaji: "koko de yasumimashō", en: "Let's take a break here.", note: "ましょう means let's do something." },
  { id: 71, category: "建议", jp: "写真を撮りましょう", kana: "しゃしん を とりましょう", romaji: "shashin o torimashō", en: "Let's take a photo.", note: "A useful travel suggestion." },
  { id: 72, category: "建议", jp: "あとで連絡します", kana: "あと で れんらく します", romaji: "ato de renraku shimasu", en: "I'll contact you later.", note: "連絡する means to contact." },
  { id: 73, category: "建议", jp: "明日はどうですか？", kana: "あした は どう です か", romaji: "ashita wa dō desu ka?", en: "How about tomorrow?", note: "An easy way to suggest another day." },
  { id: 74, category: "建议", jp: "何時がいいですか？", kana: "なんじ が いい です か", romaji: "nanji ga ii desu ka?", en: "What time works for you?", note: "Literally: what time is good?" },
  { id: 75, category: "建议", jp: "七時でどうですか？", kana: "しちじ で どう です か", romaji: "shichiji de dō desu ka?", en: "How about seven o'clock?", note: "Replace 七時 with another time." },
  { id: 76, category: "建议", jp: "賛成です", kana: "さんせい です", romaji: "sansei desu", en: "I agree.", note: "A clear way to support a suggestion." },
  { id: 77, category: "建议", jp: "それはいい考えですね", kana: "それ は いい かんがえ です ね", romaji: "sore wa ii kangae desu ne", en: "That's a good idea.", note: "A warmer response than simply saying yes." },
  { id: 78, category: "建议", jp: "別の日にしましょう", kana: "べつ の ひ に しましょう", romaji: "betsu no hi ni shimashō", en: "Let's do it another day.", note: "A polite way to reschedule." },
  { id: 79, category: "建议", jp: "おすすめの場所はありますか？", kana: "おすすめ の ばしょ は あります か", romaji: "osusume no basho wa arimasu ka?", en: "Is there a place you recommend?", note: "Useful for restaurants, sights, and shops." },
  { id: 80, category: "建议", jp: "少し考えさせてください", kana: "すこし かんがえさせて ください", romaji: "sukoshi kangaesasete kudasai", en: "Please let me think about it.", note: "A polite response when you need more time." }
];

const replySuggestions = {
  11: { jp: "ジャチェンです", en: "I'm Jiachen." },
  17: { jp: "ラーメンがおすすめです", en: "I recommend the ramen." },
  21: { jp: "いいえ、辛くないです", en: "No, it isn't spicy." },
  24: { jp: "はい、どうぞ", en: "Yes, go ahead." },
  25: { jp: "はい、黒があります", en: "Yes, we have it in black." },
  26: { jp: "はい、使えます", en: "Yes, you can." },
  28: { jp: "あそこです", en: "It's over there." },
  30: { jp: "はい、行きます", en: "Yes, it does." },
  32: { jp: "三番線です", en: "Platform three." },
  36: { jp: "こちらに書いてあります", en: "It's written here." },
  39: { jp: "はい、元気です", en: "Yes, I'm doing well." },
  43: { jp: "旅行が好きです", en: "I like traveling." },
  46: { jp: "少し話せます", en: "I speak a little." },
  49: { jp: "もちろんです", en: "Of course." },
  52: { jp: "この道をまっすぐです", en: "Go straight down this road." },
  67: { jp: "はい、行きましょう", en: "Yes, let's go." },
  68: { jp: "お寿司が食べたいです", en: "I'd like to eat sushi." },
  69: { jp: "いいですね", en: "Sounds good." },
  73: { jp: "明日は大丈夫です", en: "Tomorrow works for me." },
  74: { jp: "七時がいいです", en: "Seven o'clock works for me." },
  75: { jp: "はい、大丈夫です", en: "Yes, that works." },
  79: { jp: "この近くの公園がおすすめです", en: "I recommend the nearby park." }
};

const easyPhrasePool = [2, 4, 5, 6, 7, 53, 55, 56, 57, 58, 59, 61, 63, 64, 66, 39, 41, 42, 44, 45, 47, 48, 16, 18, 20, 28, 29, 49];
const now = new Date();
const dayNumber = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
const dailyStart = (dayNumber * 5) % easyPhrasePool.length;
const dailyPhraseIds = new Set(
  Array.from({ length: 5 }, (_, index) => easyPhrasePool[(dailyStart + index) % easyPhrasePool.length])
);

const categoryIcons = { 今日5句: "日", 全部: "✦", 基础: "あ", 回复: "答", 认识: "人", 餐厅: "箸", 购物: "袋", 交通: "駅", 酒店: "宿", 聊天: "話", 建议: "提", 求助: "助" };
const categoryTitles = {
  今日5句: ["轻量学习", "今天只记这五句"],
  全部: ["全部场景", "马上能用的日语"],
  基础: ["日常基础", "先记住这几句"],
  回复: ["简单回应", "最短也最自然的回复"],
  认识: ["初次见面", "自然地认识新朋友"],
  餐厅: ["吃饭点单", "从进店到结账"],
  购物: ["逛街购物", "买东西不再比划"],
  交通: ["电车与出租车", "顺利到达目的地"],
  酒店: ["入住酒店", "旅行住宿常用句"],
  聊天: ["轻松聊天", "让对话继续下去"],
  建议: ["邀请与建议", "约时间、提建议、做回应"],
  求助: ["听不懂与求助", "关键时刻说清楚"]
};

const state = {
  category: "今日5句",
  query: "",
  speed: 0.88,
  repeat: false,
  quiz: false,
  detailed: false,
  favoritesOnly: false,
  favorites: new Set(JSON.parse(localStorage.getItem("jp-favorites") || "[]")),
  practiced: new Set(),
  activeId: null
};

const todayKey = `jp-practiced-${new Date().toISOString().slice(0, 10)}`;
state.practiced = new Set(JSON.parse(localStorage.getItem(todayKey) || "[]"));

const grid = document.querySelector("#phraseGrid");
const template = document.querySelector("#phraseTemplate");
const categoryStrip = document.querySelector("#categoryStrip");
const emptyState = document.querySelector("#emptyState");
const nowPlaying = document.querySelector("#nowPlaying");
const nowPlayingText = document.querySelector("#nowPlayingText");
let voices = [];
let deferredInstallPrompt;

function loadVoices() {
  voices = speechSynthesis.getVoices();
}
loadVoices();
speechSynthesis.addEventListener("voiceschanged", loadVoices);

function bestJapaneseVoice() {
  const japanese = voices.filter(voice => voice.lang.toLowerCase().startsWith("ja"));
  return japanese.find(voice => /Kyoko|O-ren|Nanami|Google 日本語|Microsoft Haruka/i.test(voice.name)) || japanese[0] || null;
}

function renderCategories() {
  categoryStrip.innerHTML = "";
  Object.keys(categoryIcons).forEach(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `category-button${state.category === category ? " active" : ""}`;
    button.textContent = `${categoryIcons[category]}  ${category}`;
    button.addEventListener("click", () => {
      state.category = category;
      state.favoritesOnly = false;
      document.querySelector("#favoritesButton").setAttribute("aria-pressed", "false");
      render();
    });
    categoryStrip.append(button);
  });
}

function filteredPhrases() {
  const query = state.query.trim().toLowerCase();
  return phrases.filter(phrase => {
    const reply = replySuggestions[phrase.id];
    const categoryMatch =
      state.category === "全部" ||
      (state.category === "今日5句" && dailyPhraseIds.has(phrase.id)) ||
      phrase.category === state.category;
    const favoriteMatch = !state.favoritesOnly || state.favorites.has(phrase.id);
    const queryMatch = !query || [phrase.jp, phrase.kana, phrase.romaji, phrase.en, phrase.note, reply?.jp, reply?.en]
      .filter(Boolean)
      .some(value => value.toLowerCase().includes(query));
    return categoryMatch && favoriteMatch && queryMatch;
  });
}

function render() {
  renderCategories();
  document.body.classList.toggle("quiz-mode", state.quiz);
  document.body.classList.toggle("simple-mode", !state.detailed);
  const [meta, title] = categoryTitles[state.category];
  document.querySelector("#resultMeta").textContent = state.favoritesOnly ? "我的收藏" : meta;
  document.querySelector("#sectionTitle").textContent = state.favoritesOnly ? "重点反复练" : title;
  const results = filteredPhrases();
  grid.innerHTML = "";
  emptyState.classList.toggle("hidden", results.length > 0);

  results.forEach(phrase => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.dataset.id = phrase.id;
    card.classList.toggle("playing", state.activeId === phrase.id);
    card.querySelector(".scene-badge").textContent = `${categoryIcons[phrase.category]} ${phrase.category}`;
    card.querySelector(".japanese").textContent = phrase.jp;
    card.querySelector(".kana").textContent = phrase.kana;
    card.querySelector(".romaji").textContent = phrase.romaji;
    card.querySelector(".english").textContent = phrase.en;
    card.querySelector(".note").textContent = phrase.note;

    const reply = replySuggestions[phrase.id];
    const replyButton = card.querySelector(".reply-suggestion");
    if (reply) {
      replyButton.classList.remove("hidden");
      replyButton.querySelector(".reply-japanese").textContent = reply.jp;
      replyButton.querySelector(".reply-english").textContent = reply.en;
      replyButton.addEventListener("click", event => {
        event.stopPropagation();
        speakPhrase(phrase, reply.jp);
      });
    }

    const favorite = card.querySelector(".favorite-button");
    favorite.textContent = state.favorites.has(phrase.id) ? "♥" : "♡";
    favorite.classList.toggle("saved", state.favorites.has(phrase.id));
    favorite.addEventListener("click", event => {
      event.stopPropagation();
      if (state.favorites.has(phrase.id)) state.favorites.delete(phrase.id);
      else state.favorites.add(phrase.id);
      localStorage.setItem("jp-favorites", JSON.stringify([...state.favorites]));
      render();
    });

    card.querySelector(".speak-area").addEventListener("click", () => speakPhrase(phrase));
    card.querySelector(".reveal-button").addEventListener("click", () => card.classList.add("revealed"));
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" && event.target === card) speakPhrase(phrase);
    });
    grid.append(card);
  });
  updateProgress();
}

function speakPhrase(phrase, spokenText = phrase.jp) {
  if (!("speechSynthesis" in window)) {
    alert("这个浏览器不支持语音朗读。建议使用 Safari 或 Chrome。");
    return;
  }
  speechSynthesis.cancel();
  state.activeId = phrase.id;
  state.practiced.add(phrase.id);
  localStorage.setItem(todayKey, JSON.stringify([...state.practiced]));
  nowPlayingText.textContent = spokenText;
  nowPlaying.classList.remove("hidden");
  render();

  const total = state.repeat ? 3 : 1;
  let count = 0;
  const play = () => {
    if (state.activeId !== phrase.id) return;
    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = "ja-JP";
    utterance.rate = state.speed;
    utterance.pitch = 1;
    const voice = bestJapaneseVoice();
    if (voice) utterance.voice = voice;
    utterance.onend = () => {
      count += 1;
      if (count < total && state.activeId === phrase.id) {
        setTimeout(play, 520);
      } else {
        stopSpeaking(false);
      }
    };
    utterance.onerror = () => stopSpeaking(false);
    speechSynthesis.speak(utterance);
  };
  play();
}

function stopSpeaking(cancel = true) {
  if (cancel) speechSynthesis.cancel();
  state.activeId = null;
  nowPlaying.classList.add("hidden");
  document.querySelectorAll(".phrase-card.playing").forEach(card => card.classList.remove("playing"));
}

function updateProgress() {
  const count = state.practiced.size;
  const target = 5;
  const percentage = Math.min(100, Math.round(count / target * 100));
  document.querySelector("#todayCount").textContent = count;
  document.querySelector("#progressText").textContent = `${percentage}%`;
  document.querySelector("#progressRing").style.setProperty("--progress", `${percentage * 3.6}deg`);
}

document.querySelector("#searchInput").addEventListener("input", event => {
  state.query = event.target.value;
  render();
});

document.querySelectorAll(".speed-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".speed-button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    state.speed = Number(button.dataset.speed);
  });
});

document.querySelector("#repeatButton").addEventListener("click", event => {
  state.repeat = !state.repeat;
  event.currentTarget.setAttribute("aria-pressed", String(state.repeat));
});

document.querySelector("#quizButton").addEventListener("click", event => {
  state.quiz = !state.quiz;
  event.currentTarget.setAttribute("aria-pressed", String(state.quiz));
  render();
});

document.querySelector("#detailButton").addEventListener("click", event => {
  state.detailed = !state.detailed;
  event.currentTarget.setAttribute("aria-pressed", String(state.detailed));
  event.currentTarget.textContent = state.detailed ? "－ 收起" : "＋ 详情";
  render();
});

document.querySelector("#favoritesButton").addEventListener("click", event => {
  state.favoritesOnly = !state.favoritesOnly;
  event.currentTarget.setAttribute("aria-pressed", String(state.favoritesOnly));
  render();
});

document.querySelector("#stopButton").addEventListener("click", () => stopSpeaking());

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  document.querySelector("#installButton").classList.remove("hidden");
});

document.querySelector("#installButton").addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  document.querySelector("#installButton").classList.add("hidden");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js"));
}

render();
