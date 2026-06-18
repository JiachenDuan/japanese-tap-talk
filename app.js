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
  { id: 52, category: "求助", jp: "病院はどこですか？", kana: "びょういん は どこ です か", romaji: "byōin wa doko desu ka?", en: "Where is the hospital?", note: "病院 means hospital." }
];

const categoryIcons = { 全部: "✦", 基础: "あ", 认识: "人", 餐厅: "箸", 购物: "袋", 交通: "駅", 酒店: "宿", 聊天: "話", 求助: "助" };
const categoryTitles = {
  全部: ["全部场景", "马上能用的日语"],
  基础: ["日常基础", "先记住这几句"],
  认识: ["初次见面", "自然地认识新朋友"],
  餐厅: ["吃饭点单", "从进店到结账"],
  购物: ["逛街购物", "买东西不再比划"],
  交通: ["电车与出租车", "顺利到达目的地"],
  酒店: ["入住酒店", "旅行住宿常用句"],
  聊天: ["轻松聊天", "让对话继续下去"],
  求助: ["听不懂与求助", "关键时刻说清楚"]
};

const state = {
  category: "基础",
  query: "",
  speed: 0.88,
  repeat: false,
  quiz: false,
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
    const categoryMatch = state.category === "全部" || phrase.category === state.category;
    const favoriteMatch = !state.favoritesOnly || state.favorites.has(phrase.id);
    const queryMatch = !query || [phrase.jp, phrase.kana, phrase.romaji, phrase.en, phrase.note]
      .some(value => value.toLowerCase().includes(query));
    return categoryMatch && favoriteMatch && queryMatch;
  });
}

function render() {
  renderCategories();
  document.body.classList.toggle("quiz-mode", state.quiz);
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

function speakPhrase(phrase) {
  if (!("speechSynthesis" in window)) {
    alert("这个浏览器不支持语音朗读。建议使用 Safari 或 Chrome。");
    return;
  }
  speechSynthesis.cancel();
  state.activeId = phrase.id;
  state.practiced.add(phrase.id);
  localStorage.setItem(todayKey, JSON.stringify([...state.practiced]));
  nowPlayingText.textContent = phrase.jp;
  nowPlaying.classList.remove("hidden");
  render();

  const total = state.repeat ? 3 : 1;
  let count = 0;
  const play = () => {
    if (state.activeId !== phrase.id) return;
    const utterance = new SpeechSynthesisUtterance(phrase.jp);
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
  const target = 10;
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
