const katakanaRows = [
  {
    id: "basic",
    label: "基础",
    meta: "五十音基础",
    title: "ア行到ワ行",
    items: [
      ["ア", "a", [["アイス", "aisu", "冰淇淋"], ["アメリカ", "amerika", "美国"], ["アニメ", "anime", "动画"]]],
      ["イ", "i", [["インク", "inku", "墨水"], ["イタリア", "itaria", "意大利"], ["イベント", "ibento", "活动"]]],
      ["ウ", "u", [["ウイスキー", "uisukii", "威士忌"], ["ウイルス", "uirusu", "病毒"], ["ウール", "uuru", "羊毛"]]],
      ["エ", "e", [["エアコン", "eakon", "空调"], ["エレベーター", "erebeetaa", "电梯"], ["エンジン", "enjin", "引擎"]]],
      ["オ", "o", [["オレンジ", "orenji", "橙子"], ["オフィス", "ofisu", "办公室"], ["オムライス", "omuraisu", "蛋包饭"]]],
      ["カ", "ka", [["カメラ", "kamera", "相机"], ["カレー", "karee", "咖喱"], ["カップ", "kappu", "杯子"]]],
      ["キ", "ki", [["キッチン", "kicchin", "厨房"], ["ギター", "gitaa", "吉他"], ["キロ", "kiro", "公斤/千米"]]],
      ["ク", "ku", [["クラス", "kurasu", "班级"], ["クッキー", "kukkii", "饼干"], ["クリーム", "kuriimu", "奶油"]]],
      ["ケ", "ke", [["ケーキ", "keeki", "蛋糕"], ["ケース", "keesu", "盒子/情况"], ["ケチャップ", "kechappu", "番茄酱"]]],
      ["コ", "ko", [["コーヒー", "koohii", "咖啡"], ["コンビニ", "konbini", "便利店"], ["コート", "kooto", "外套"]]],
      ["サ", "sa", [["サラダ", "sarada", "沙拉"], ["サービス", "saabisu", "服务"], ["サイズ", "saizu", "尺寸"]]],
      ["シ", "shi", [["シャツ", "shatsu", "衬衫"], ["シール", "shiiru", "贴纸"], ["システム", "shisutemu", "系统"]]],
      ["ス", "su", [["スーパー", "suupaa", "超市"], ["スープ", "suupu", "汤"], ["スポーツ", "supootsu", "运动"]]],
      ["セ", "se", [["セーター", "seetaa", "毛衣"], ["セール", "seeru", "促销"], ["センス", "sensu", "品味"]]],
      ["ソ", "so", [["ソース", "soosu", "酱汁"], ["ソファ", "sofa", "沙发"], ["ソフト", "sofuto", "软件/软的"]]],
      ["タ", "ta", [["タクシー", "takushii", "出租车"], ["タオル", "taoru", "毛巾"], ["タイプ", "taipu", "类型"]]],
      ["チ", "chi", [["チーズ", "chiizu", "奶酪"], ["チケット", "chiketto", "票"], ["チーム", "chiimu", "团队"]]],
      ["ツ", "tsu", [["ツアー", "tsuaa", "旅行团"], ["ツール", "tsuuru", "工具"], ["ツナ", "tsuna", "金枪鱼"]]],
      ["テ", "te", [["テレビ", "terebi", "电视"], ["テーブル", "teeburu", "桌子"], ["テスト", "tesuto", "考试"]]],
      ["ト", "to", [["トイレ", "toire", "厕所"], ["トマト", "tomato", "番茄"], ["トラック", "torakku", "卡车"]]],
      ["ナ", "na", [["ナイフ", "naifu", "刀"], ["ナンバー", "nanbaa", "号码"], ["ナビ", "nabi", "导航"]]],
      ["ニ", "ni", [["ニュース", "nyuusu", "新闻"], ["ニーズ", "niizu", "需求"], ["ニット", "nitto", "针织衫"]]],
      ["ヌ", "nu", [["ヌードル", "nuudoru", "面条"], ["ヌガー", "nugaa", "牛轧糖"], ["ヌード", "nuudo", "裸体/裸色"]]],
      ["ネ", "ne", [["ネクタイ", "nekutai", "领带"], ["ネット", "netto", "网络"], ["ネイル", "neiru", "美甲"]]],
      ["ノ", "no", [["ノート", "nooto", "笔记本"], ["ノック", "nokku", "敲门"], ["ノンアル", "nonaru", "无酒精"]]],
      ["ハ", "ha", [["ハンバーガー", "hanbaagaa", "汉堡"], ["ハワイ", "hawai", "夏威夷"], ["ハンドル", "handoru", "方向盘"]]],
      ["ヒ", "hi", [["ヒーター", "hiitaa", "暖气"], ["ヒント", "hinto", "提示"], ["ヒーロー", "hiiroo", "英雄"]]],
      ["フ", "fu", [["フォーク", "fooku", "叉子"], ["フルーツ", "furuutsu", "水果"], ["ファイル", "fairu", "文件"]]],
      ["ヘ", "he", [["ヘア", "hea", "头发"], ["ヘルプ", "herupu", "帮助"], ["ヘッドホン", "heddohon", "耳机"]]],
      ["ホ", "ho", [["ホテル", "hoteru", "酒店"], ["ホーム", "hoomu", "主页/站台"], ["ホット", "hotto", "热的"]]],
      ["マ", "ma", [["マップ", "mappu", "地图"], ["マスク", "masuku", "口罩"], ["マヨネーズ", "mayoneezu", "蛋黄酱"]]],
      ["ミ", "mi", [["ミルク", "miruku", "牛奶"], ["ミス", "misu", "错误"], ["ミーティング", "miitingu", "会议"]]],
      ["ム", "mu", [["ムービー", "muubii", "电影"], ["ムード", "muudo", "气氛"], ["ムース", "muusu", "慕斯"]]],
      ["メ", "me", [["メール", "meeru", "邮件"], ["メニュー", "menyuu", "菜单"], ["メモ", "memo", "备忘录"]]],
      ["モ", "mo", [["モデル", "moderu", "模特/模型"], ["モニター", "monitaa", "显示器"], ["モード", "moodo", "模式"]]],
      ["ヤ", "ya", [["ヤクルト", "yakuruto", "养乐多"], ["タイヤ", "taiya", "轮胎"], ["ヤード", "yaado", "码"]]],
      ["ユ", "yu", [["ユーロ", "yuuro", "欧元"], ["ユニーク", "yuniiku", "独特"], ["ユーザー", "yuuzaa", "用户"]]],
      ["ヨ", "yo", [["ヨーグルト", "yooguruto", "酸奶"], ["ヨーロッパ", "yooroppa", "欧洲"], ["ヨット", "yotto", "游艇"]]],
      ["ラ", "ra", [["ラーメン", "raamen", "拉面"], ["ラジオ", "rajio", "收音机"], ["ライブ", "raibu", "现场演出"]]],
      ["リ", "ri", [["リスト", "risuto", "列表"], ["リモコン", "rimokon", "遥控器"], ["リズム", "rizumu", "节奏"]]],
      ["ル", "ru", [["ルール", "ruuru", "规则"], ["ルーム", "ruumu", "房间"], ["ルート", "ruuto", "路线"]]],
      ["レ", "re", [["レストラン", "resutoran", "餐厅"], ["レシート", "reshiito", "收据"], ["レモン", "remon", "柠檬"]]],
      ["ロ", "ro", [["ロビー", "robii", "大厅"], ["ロボット", "robotto", "机器人"], ["ロッカー", "rokkaa", "储物柜"]]],
      ["ワ", "wa", [["ワイン", "wain", "葡萄酒"], ["ワイファイ", "waifai", "Wi-Fi"], ["ワンピース", "wanpiisu", "连衣裙"]]],
      ["ヲ", "o", [["ヲタク", "otaku", "御宅族写法"], ["ヲ級", "okyuu", "等级/角色名写法"], ["ヲン", "on", "音译写法"]]],
      ["ン", "n", [["パン", "pan", "面包"], ["ペン", "pen", "笔"], ["レモン", "remon", "柠檬"]]]
    ]
  },
  {
    id: "dakuten",
    label: "浊音",
    meta: "浊音与半浊音",
    title: "ガ行到パ行",
    items: [
      ["ガ", "ga", [["ガラス", "garasu", "玻璃"], ["ガイド", "gaido", "导游"], ["マンガ", "manga", "漫画"]]],
      ["ギ", "gi", [["ギター", "gitaa", "吉他"], ["ギフト", "gifuto", "礼物"], ["ギリシャ", "girisha", "希腊"]]],
      ["グ", "gu", [["グループ", "guruupu", "小组"], ["グラス", "gurasu", "玻璃杯"], ["グラム", "guramu", "克"]]],
      ["ゲ", "ge", [["ゲーム", "geemu", "游戏"], ["ゲート", "geeto", "登机口/门"], ["ゲスト", "gesuto", "客人"]]],
      ["ゴ", "go", [["ゴルフ", "gorufu", "高尔夫"], ["ゴール", "gooru", "目标/进球"], ["ゴミ", "gomi", "垃圾"]]],
      ["ザ", "za", [["サイズ", "saizu", "尺寸"], ["ピザ", "piza", "披萨"], ["ザック", "zakku", "背包"]]],
      ["ジ", "ji", [["ジーンズ", "jiinzu", "牛仔裤"], ["ジム", "jimu", "健身房"], ["ラジオ", "rajio", "收音机"]]],
      ["ズ", "zu", [["ズボン", "zubon", "裤子"], ["チーズ", "chiizu", "奶酪"], ["レンズ", "renzu", "镜片"]]],
      ["ゼ", "ze", [["ゼロ", "zero", "零"], ["ゼリー", "zerii", "果冻"], ["プレゼント", "purezento", "礼物"]]],
      ["ゾ", "zo", [["ゾーン", "zoon", "区域"], ["リゾート", "rizooto", "度假地"], ["アマゾン", "amazon", "亚马逊"]]],
      ["ダ", "da", [["ダンス", "dansu", "舞蹈"], ["ダイヤ", "daiya", "钻石/时刻表"], ["ダウンロード", "daunroodo", "下载"]]],
      ["ヂ", "ji", [["ヂーゼル", "jiizeru", "柴油旧写"], ["ハナヂ", "hanaji", "鼻血强调写法"], ["ヂカラ", "jikara", "力量强调写法"]]],
      ["ヅ", "zu", [["ヅラ", "zura", "假发俚语"], ["ヅケ", "zuke", "腌渍料理写法"], ["ミカヅキ", "mikazuki", "三日月写法"]]],
      ["デ", "de", [["デパート", "depaato", "百货商店"], ["データ", "deeta", "数据"], ["デザイン", "dezain", "设计"]]],
      ["ド", "do", [["ドア", "doa", "门"], ["ドリンク", "dorinku", "饮料"], ["ベッド", "beddo", "床"]]],
      ["バ", "ba", [["バス", "basu", "公交车"], ["バッグ", "baggu", "包"], ["バナナ", "banana", "香蕉"]]],
      ["ビ", "bi", [["ビール", "biiru", "啤酒"], ["ビデオ", "bideo", "视频"], ["コンビニ", "konbini", "便利店"]]],
      ["ブ", "bu", [["ブログ", "burogu", "博客"], ["テーブル", "teeburu", "桌子"], ["ブランド", "burando", "品牌"]]],
      ["ベ", "be", [["ベッド", "beddo", "床"], ["ベルト", "beruto", "腰带"], ["イベント", "ibento", "活动"]]],
      ["ボ", "bo", [["ボール", "booru", "球"], ["ボタン", "botan", "按钮"], ["ボトル", "botoru", "瓶子"]]],
      ["パ", "pa", [["パン", "pan", "面包"], ["パソコン", "pasokon", "电脑"], ["パーティー", "paatii", "派对"]]],
      ["ピ", "pi", [["ピアノ", "piano", "钢琴"], ["ピザ", "piza", "披萨"], ["コピー", "kopii", "复印"]]],
      ["プ", "pu", [["プール", "puuru", "游泳池"], ["プレゼント", "purezento", "礼物"], ["アプリ", "apuri", "App"]]],
      ["ペ", "pe", [["ペン", "pen", "笔"], ["ページ", "peeji", "页面"], ["ペット", "petto", "宠物"]]],
      ["ポ", "po", [["ポスト", "posuto", "邮筒/岗位"], ["ポケット", "poketto", "口袋"], ["ポイント", "pointo", "积分/要点"]]]
    ]
  }
];

const hiraganaRows = [
  {
    id: "basic",
    label: "基础",
    meta: "五十音基础",
    title: "あ行到わ行",
    items: [
      ["あ", "a", [["あめ", "ame", "雨/糖"], ["あさ", "asa", "早上"], ["あか", "aka", "红色"]]],
      ["い", "i", [["いぬ", "inu", "狗"], ["いす", "isu", "椅子"], ["いい", "ii", "好的"]]],
      ["う", "u", [["うみ", "umi", "海"], ["うた", "uta", "歌"], ["うえ", "ue", "上面"]]],
      ["え", "e", [["えき", "eki", "车站"], ["えんぴつ", "enpitsu", "铅笔"], ["えいが", "eiga", "电影"]]],
      ["お", "o", [["おちゃ", "ocha", "茶"], ["おかね", "okane", "钱"], ["おにぎり", "onigiri", "饭团"]]],
      ["か", "ka", [["かさ", "kasa", "伞"], ["かばん", "kaban", "包"], ["かお", "kao", "脸"]]],
      ["き", "ki", [["きょう", "kyou", "今天"], ["きのう", "kinou", "昨天"], ["きもち", "kimochi", "心情"]]],
      ["く", "ku", [["くるま", "kuruma", "车"], ["くつ", "kutsu", "鞋"], ["くすり", "kusuri", "药"]]],
      ["け", "ke", [["けさ", "kesa", "今早"], ["けいたい", "keitai", "手机"], ["けんか", "kenka", "吵架"]]],
      ["こ", "ko", [["こども", "kodomo", "孩子"], ["ここ", "koko", "这里"], ["ことば", "kotoba", "语言"]]],
      ["さ", "sa", [["さかな", "sakana", "鱼"], ["さとう", "satou", "糖"], ["さくら", "sakura", "樱花"]]],
      ["し", "shi", [["しごと", "shigoto", "工作"], ["しお", "shio", "盐"], ["しろ", "shiro", "白色"]]],
      ["す", "su", [["すし", "sushi", "寿司"], ["すき", "suki", "喜欢"], ["すぐ", "sugu", "马上"]]],
      ["せ", "se", [["せんせい", "sensei", "老师"], ["せかい", "sekai", "世界"], ["せき", "seki", "座位/咳嗽"]]],
      ["そ", "so", [["そら", "sora", "天空"], ["そこ", "soko", "那里"], ["そうじ", "souji", "打扫"]]],
      ["た", "ta", [["たべる", "taberu", "吃"], ["たまご", "tamago", "鸡蛋"], ["たかい", "takai", "贵/高"]]],
      ["ち", "chi", [["ちず", "chizu", "地图"], ["ちかてつ", "chikatetsu", "地铁"], ["ちいさい", "chiisai", "小的"]]],
      ["つ", "tsu", [["つくえ", "tsukue", "桌子"], ["つき", "tsuki", "月亮"], ["つかう", "tsukau", "使用"]]],
      ["て", "te", [["てがみ", "tegami", "信"], ["てんき", "tenki", "天气"], ["て", "te", "手"]]],
      ["と", "to", [["ともだち", "tomodachi", "朋友"], ["とけい", "tokei", "钟表"], ["ところ", "tokoro", "地方"]]],
      ["な", "na", [["なつ", "natsu", "夏天"], ["なまえ", "namae", "名字"], ["なに", "nani", "什么"]]],
      ["に", "ni", [["にほん", "nihon", "日本"], ["にく", "niku", "肉"], ["にわ", "niwa", "院子"]]],
      ["ぬ", "nu", [["ぬま", "numa", "沼泽"], ["ぬの", "nuno", "布"], ["ぬるい", "nurui", "温的"]]],
      ["ね", "ne", [["ねこ", "neko", "猫"], ["ねる", "neru", "睡觉"], ["ねだん", "nedan", "价格"]]],
      ["の", "no", [["のむ", "nomu", "喝"], ["のり", "nori", "海苔/胶水"], ["のこる", "nokoru", "剩下"]]],
      ["は", "ha", [["はな", "hana", "花/鼻子"], ["はし", "hashi", "桥/筷子"], ["はやい", "hayai", "快/早"]]],
      ["ひ", "hi", [["ひと", "hito", "人"], ["ひる", "hiru", "中午"], ["ひこうき", "hikouki", "飞机"]]],
      ["ふ", "fu", [["ふゆ", "fuyu", "冬天"], ["ふく", "fuku", "衣服"], ["ふとん", "futon", "被褥"]]],
      ["へ", "he", [["へや", "heya", "房间"], ["へた", "heta", "不擅长"], ["へん", "hen", "奇怪"]]],
      ["ほ", "ho", [["ほん", "hon", "书"], ["ほし", "hoshi", "星星"], ["ほしい", "hoshii", "想要"]]],
      ["ま", "ma", [["まち", "machi", "城市"], ["まいにち", "mainichi", "每天"], ["まど", "mado", "窗户"]]],
      ["み", "mi", [["みず", "mizu", "水"], ["みせ", "mise", "店"], ["みち", "michi", "路"]]],
      ["む", "mu", [["むずかしい", "muzukashii", "难的"], ["むし", "mushi", "虫"], ["むら", "mura", "村子"]]],
      ["め", "me", [["めがね", "megane", "眼镜"], ["め", "me", "眼睛"], ["めいし", "meishi", "名片"]]],
      ["も", "mo", [["もも", "momo", "桃子"], ["もんだい", "mondai", "问题"], ["もしもし", "moshimoshi", "喂"]]],
      ["や", "ya", [["やさい", "yasai", "蔬菜"], ["やま", "yama", "山"], ["やすい", "yasui", "便宜"]]],
      ["ゆ", "yu", [["ゆき", "yuki", "雪"], ["ゆび", "yubi", "手指"], ["ゆうびん", "yuubin", "邮政"]]],
      ["よ", "yo", [["よる", "yoru", "晚上"], ["よむ", "yomu", "读"], ["よこ", "yoko", "旁边"]]],
      ["ら", "ra", [["らいねん", "rainen", "明年"], ["らいげつ", "raigetsu", "下个月"], ["らく", "raku", "轻松"]]],
      ["り", "ri", [["りんご", "ringo", "苹果"], ["りょうり", "ryouri", "料理"], ["りゆう", "riyuu", "理由"]]],
      ["る", "ru", [["るす", "rusu", "不在家"], ["みる", "miru", "看"], ["はる", "haru", "春天"]]],
      ["れ", "re", [["れい", "rei", "零/例子"], ["れんしゅう", "renshuu", "练习"], ["れきし", "rekishi", "历史"]]],
      ["ろ", "ro", [["ろく", "roku", "六"], ["ろうか", "rouka", "走廊"], ["ふろ", "furo", "浴室"]]],
      ["わ", "wa", [["わたし", "watashi", "我"], ["わかる", "wakaru", "明白"], ["わるい", "warui", "坏的"]]],
      ["を", "o", [["みずをのむ", "mizu o nomu", "喝水"], ["ほんをよむ", "hon o yomu", "读书"], ["えいがをみる", "eiga o miru", "看电影"]]],
      ["ん", "n", [["ほん", "hon", "书"], ["にほん", "nihon", "日本"], ["みかん", "mikan", "橘子"]]]
    ]
  },
  {
    id: "dakuten",
    label: "浊音",
    meta: "浊音与半浊音",
    title: "が行到ぱ行",
    items: [
      ["が", "ga", [["がっこう", "gakkou", "学校"], ["がいこく", "gaikoku", "外国"], ["かがみ", "kagami", "镜子"]]],
      ["ぎ", "gi", [["ぎんこう", "ginkou", "银行"], ["ぎゅうにゅう", "gyuunyuu", "牛奶"], ["かぎ", "kagi", "钥匙"]]],
      ["ぐ", "gu", [["ぐあい", "guai", "状态"], ["ぐんて", "gunte", "棉手套"], ["どうぐ", "dougu", "工具"]]],
      ["げ", "ge", [["げんき", "genki", "精神/健康"], ["げつようび", "getsuyoubi", "星期一"], ["かげ", "kage", "影子"]]],
      ["ご", "go", [["ごはん", "gohan", "饭"], ["ごご", "gogo", "下午"], ["りんご", "ringo", "苹果"]]],
      ["ざ", "za", [["ざっし", "zasshi", "杂志"], ["ざんねん", "zannen", "遗憾"], ["せいざ", "seiza", "星座"]]],
      ["じ", "ji", [["じかん", "jikan", "时间"], ["じてんしゃ", "jitensha", "自行车"], ["そうじ", "souji", "打扫"]]],
      ["ず", "zu", [["みず", "mizu", "水"], ["ちず", "chizu", "地图"], ["ずっと", "zutto", "一直"]]],
      ["ぜ", "ze", [["ぜんぶ", "zenbu", "全部"], ["ぜったい", "zettai", "绝对"], ["かぜ", "kaze", "风/感冒"]]],
      ["ぞ", "zo", [["かぞく", "kazoku", "家人"], ["ぞう", "zou", "大象"], ["どうぞ", "douzo", "请"]]],
      ["だ", "da", [["だいがく", "daigaku", "大学"], ["だれ", "dare", "谁"], ["くだもの", "kudamono", "水果"]]],
      ["ぢ", "ji", [["ちぢむ", "chijimu", "缩小"], ["はなぢ", "hanaji", "鼻血"], ["ぢから", "jikara", "力量强调写法"]]],
      ["づ", "zu", [["つづく", "tsuzuku", "继续"], ["かたづける", "katazukeru", "收拾"], ["みかづき", "mikazuki", "三日月"]]],
      ["で", "de", [["でんしゃ", "densha", "电车"], ["でかける", "dekakeru", "出门"], ["うで", "ude", "手臂"]]],
      ["ど", "do", [["どこ", "doko", "哪里"], ["どようび", "doyoubi", "星期六"], ["まど", "mado", "窗户"]]],
      ["ば", "ba", [["ばんごはん", "bangohan", "晚饭"], ["ばしょ", "basho", "地方"], ["ばら", "bara", "玫瑰"]]],
      ["び", "bi", [["びょういん", "byouin", "医院"], ["びじゅつかん", "bijutsukan", "美术馆"], ["ゆび", "yubi", "手指"]]],
      ["ぶ", "bu", [["ぶた", "buta", "猪"], ["ぶんか", "bunka", "文化"], ["だいじょうぶ", "daijoubu", "没关系"]]],
      ["べ", "be", [["べんきょう", "benkyou", "学习"], ["たべる", "taberu", "吃"], ["べつ", "betsu", "别的"]]],
      ["ぼ", "bo", [["ぼうし", "boushi", "帽子"], ["ぼく", "boku", "我"], ["ぼんやり", "bonyari", "发呆"]]],
      ["ぱ", "pa", [["ぱん", "pan", "面包"], ["ぱちぱち", "pachipachi", "啪嗒啪嗒"], ["しょっぱい", "shoppai", "咸的"]]],
      ["ぴ", "pi", [["ぴったり", "pittari", "正合适"], ["えんぴつ", "enpitsu", "铅笔"], ["ぴかぴか", "pikapika", "闪亮"]]],
      ["ぷ", "pu", [["ぷりん", "purin", "布丁"], ["おんぷ", "onpu", "音符"], ["ぷかぷか", "pukapuka", "漂浮"]]],
      ["ぺ", "pe", [["ぺこぺこ", "pekopeko", "肚子饿"], ["ぺらぺら", "perapera", "流利"], ["ぺん", "pen", "笔"]]],
      ["ぽ", "po", [["さんぽ", "sanpo", "散步"], ["ぽかぽか", "pokapoka", "暖烘烘"], ["しっぽ", "shippo", "尾巴"]]]
    ]
  }
];

const scripts = {
  hiragana: {
    rows: hiraganaRows,
    name: "平假名",
    mark: "あ",
    subtitle: "Hiragana Tap Reader",
    title: "点一下平假名，马上听发音。",
    description: "每个平假名配 3 个常用词。先记声音，再用单词把它钉住。",
    search: "搜索 あ、a、あめ、雨...",
    empty: "换个平假名、罗马音或中文意思试试。",
    storagePrefix: "hiragana"
  },
  katakana: {
    rows: katakanaRows,
    name: "片假名",
    mark: "ア",
    subtitle: "Katakana Tap Reader",
    title: "点一下片假名，马上听发音。",
    description: "每个片假名配 3 个常用词。先记声音，再用单词把它钉住。",
    search: "搜索 ア、a、アイス、冰淇淋...",
    empty: "换个片假名、罗马音或中文意思试试。",
    storagePrefix: "katakana"
  }
};

function makeGroups(rows, scriptName) {
  return [
    { id: "all", label: "全部", meta: `全部${scriptName}`, title: "基础 + 浊音" },
    ...rows.map(row => ({ id: row.id, label: row.label, meta: row.meta, title: row.title })),
    { id: "favorites", label: "收藏", meta: "我的收藏", title: "反复练这些" }
  ];
}

function makeItems(rows) {
  return rows.flatMap(row => row.items.map(item => ({
    group: row.id,
    kana: item[0],
    romaji: item[1],
    words: item[2].map(([jp, romaji, zh]) => ({ jp, romaji, zh }))
  })));
}

let groups = makeGroups(hiraganaRows, scripts.hiragana.name);
let kanaItems = makeItems(hiraganaRows);

const state = {
  script: "hiragana",
  group: "basic",
  query: "",
  speed: 0.58,
  repeat: false,
  quiz: false,
  favorites: new Set(),
  practiced: new Set(),
  activeText: ""
};

const grid = document.querySelector("#kanaGrid");
const template = document.querySelector("#kanaTemplate");
const groupTabs = document.querySelector("#groupTabs");
const emptyState = document.querySelector("#emptyState");
const nowPlaying = document.querySelector("#nowPlaying");
const nowPlayingText = document.querySelector("#nowPlayingText");
let voices = [];
let deferredInstallPrompt;
let speechToken = 0;

function todayKey() {
  return `${scripts[state.script].storagePrefix}-practiced-${new Date().toISOString().slice(0, 10)}`;
}

function favoritesKey() {
  return `${scripts[state.script].storagePrefix}-favorites`;
}

function loadStoredPractice() {
  state.favorites = new Set(JSON.parse(localStorage.getItem(favoritesKey()) || "[]"));
  state.practiced = new Set(JSON.parse(localStorage.getItem(todayKey()) || "[]"));
}

function setScript(script) {
  state.script = script;
  const config = scripts[state.script];
  groups = makeGroups(config.rows, config.name);
  kanaItems = makeItems(config.rows);
  state.group = "basic";
  state.query = "";
  state.activeText = "";
  loadStoredPractice();
  document.querySelector("#brandMark").textContent = config.mark;
  document.querySelector("#brandName").textContent = `${config.name}点读`;
  document.querySelector("#brandSubtitle").textContent = config.subtitle;
  document.querySelector("#pageTitle").textContent = config.title;
  document.querySelector("#pageSubtitle").textContent = config.description;
  document.querySelector("#searchInput").placeholder = config.search;
  document.querySelector("#searchInput").value = "";
  document.querySelector("#groupTabs").setAttribute("aria-label", `${config.name}分组`);
  document.querySelector("#emptyHint").textContent = config.empty;
  document.querySelector("#favoritesButton").setAttribute("aria-pressed", "false");
  document.querySelectorAll(".script-button").forEach(button => {
    button.classList.toggle("active", button.dataset.script === state.script);
  });
}

function loadVoices() {
  voices = speechSynthesis.getVoices();
}

loadVoices();
if ("speechSynthesis" in window) speechSynthesis.addEventListener("voiceschanged", loadVoices);

function bestJapaneseVoice() {
  const japaneseVoices = voices.filter(voice => voice.lang.toLowerCase().startsWith("ja"));
  return japaneseVoices.find(voice => /Kyoko|O-ren|Nanami|Google 日本語|Microsoft Haruka/i.test(voice.name)) || japaneseVoices[0] || null;
}

function makeUtterance(text, rate = state.speed) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = rate;
  utterance.pitch = 1.04;
  utterance.volume = 1;
  const voice = bestJapaneseVoice();
  if (voice) utterance.voice = voice;
  return utterance;
}

function speakSequence(parts, markKana, displayText) {
  if (!("speechSynthesis" in window)) {
    alert("这个浏览器不支持语音朗读。建议使用 Safari 或 Chrome。");
    return;
  }
  speechSynthesis.cancel();
  const token = ++speechToken;
  state.activeText = markKana;
  state.practiced.add(markKana);
  localStorage.setItem(todayKey(), JSON.stringify([...state.practiced]));
  nowPlayingText.textContent = displayText;
  nowPlaying.classList.remove("hidden");
  renderCards();

  const total = state.repeat ? 3 : 1;
  let count = 0;

  const playPart = index => {
    if (token !== speechToken || state.activeText !== markKana) return;
    if (index >= parts.length) {
      count += 1;
      if (count < total && state.activeText === markKana) setTimeout(() => playPart(0), 540);
      else stopSpeaking(false);
      return;
    }

    const part = parts[index];
    const utterance = makeUtterance(part.text, part.rate);
    utterance.onend = () => setTimeout(() => playPart(index + 1), part.pause ?? 260);
    utterance.onerror = () => stopSpeaking(false);
    speechSynthesis.speak(utterance);
  };

  setTimeout(() => playPart(0), 90);
}

function speakKana(kana) {
  const longKana = elongatedKana(kana);
  speakSequence(
    [
      { text: kana, rate: Math.min(state.speed + 0.08, 0.9), pause: 280 },
      { text: longKana, rate: state.speed, pause: 340 },
      { text: kana, rate: Math.min(state.speed + 0.08, 0.9), pause: 180 }
    ],
    kana,
    `${kana} · ${longKana}`
  );
}

function speakWord(word, markKana) {
  speakSequence(
    [
      { text: word.jp, rate: Math.max(state.speed, 0.5), pause: 360 },
      { text: word.jp, rate: Math.max(state.speed - 0.06, 0.38), pause: 180 }
    ],
    markKana,
    word.jp
  );
}

function elongatedKana(kana) {
  return kana === "ン" || kana === "ん" ? `${kana}${kana}` : `${kana}ー`;
}

function stopSpeaking(cancel = true) {
  speechToken += 1;
  if (cancel && "speechSynthesis" in window) speechSynthesis.cancel();
  state.activeText = "";
  nowPlaying.classList.add("hidden");
  renderCards();
}

function matchesQuery(item, query) {
  if (!query) return true;
  return [item.kana, item.romaji, ...item.words.flatMap(word => [word.jp, word.romaji, word.zh])]
    .some(value => value.toLowerCase().includes(query));
}

function filteredItems() {
  const query = state.query.trim().toLowerCase();
  return kanaItems.filter(item => {
    const groupMatch =
      state.group === "all" ||
      state.group === item.group ||
      (state.group === "favorites" && state.favorites.has(item.kana));
    return groupMatch && matchesQuery(item, query);
  });
}

function renderTabs() {
  groupTabs.innerHTML = "";
  groups.forEach(group => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `tab-button${state.group === group.id ? " active" : ""}`;
    button.textContent = group.label;
    button.addEventListener("click", () => {
      state.group = group.id;
      document.querySelector("#favoritesButton").setAttribute("aria-pressed", state.group === "favorites" ? "true" : "false");
      render();
    });
    groupTabs.append(button);
  });
}

function renderCards() {
  const results = filteredItems();
  grid.innerHTML = "";
  emptyState.classList.toggle("hidden", results.length > 0);
  document.querySelector("#resultCount").textContent = `${results.length} 个`;

  results.forEach(item => {
    const card = template.content.firstElementChild.cloneNode(true);
    const kanaButton = card.querySelector(".kana-main");
    const favoriteButton = card.querySelector(".favorite-button");
    const wordList = card.querySelector(".word-list");

    card.classList.toggle("playing", state.activeText === item.kana);
    card.classList.toggle("quiz-mode", state.quiz);
    card.dataset.kana = item.kana;
    card.querySelector(".kana-symbol").textContent = item.kana;
    card.querySelector(".romaji").textContent = item.romaji;
    kanaButton.addEventListener("click", () => speakKana(item.kana));

    favoriteButton.textContent = state.favorites.has(item.kana) ? "♥" : "♡";
    favoriteButton.classList.toggle("saved", state.favorites.has(item.kana));
    favoriteButton.addEventListener("click", event => {
      event.stopPropagation();
      if (state.favorites.has(item.kana)) state.favorites.delete(item.kana);
      else state.favorites.add(item.kana);
      localStorage.setItem(favoritesKey(), JSON.stringify([...state.favorites]));
      render();
    });

    item.words.forEach(word => {
      const row = document.createElement("li");
      row.innerHTML = `
        <button type="button" class="word-button" aria-label="播放 ${word.jp}">
          <span class="word-jp">${word.jp}</span>
          <span class="word-romaji">${word.romaji}</span>
          <span class="word-zh">${word.zh}</span>
        </button>
      `;
      row.querySelector("button").addEventListener("click", () => speakWord(word, item.kana));
      wordList.append(row);
    });

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" && event.target === card) speakKana(item.kana);
    });
    grid.append(card);
  });
  updateProgress();
}

function render() {
  renderTabs();
  document.body.classList.toggle("quiz-on", state.quiz);
  const activeGroup = groups.find(group => group.id === state.group) || groups[0];
  document.querySelector("#resultMeta").textContent = activeGroup.meta;
  document.querySelector("#sectionTitle").textContent = activeGroup.title;
  renderCards();
}

function updateProgress() {
  const count = state.practiced.size;
  const target = kanaItems.length;
  const percentage = Math.min(100, Math.round((count / target) * 100));
  document.querySelector("#todayCount").textContent = count;
  document.querySelector("#meterFill").style.width = `${percentage}%`;
}

document.querySelector("#searchInput").addEventListener("input", event => {
  state.query = event.target.value;
  renderCards();
});

document.querySelectorAll(".script-button").forEach(button => {
  button.addEventListener("click", () => {
    if (button.dataset.script === state.script) return;
    stopSpeaking();
    setScript(button.dataset.script);
    render();
  });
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
  renderCards();
});

document.querySelector("#favoritesButton").addEventListener("click", event => {
  const showFavorites = state.group !== "favorites";
  state.group = showFavorites ? "favorites" : "basic";
  event.currentTarget.setAttribute("aria-pressed", String(showFavorites));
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
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}

loadStoredPractice();
setScript("hiragana");
render();
