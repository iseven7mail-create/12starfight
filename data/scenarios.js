window.ZodiacSim = window.ZodiacSim || {};
window.ZodiacSim.RELATIONSHIP_STAGES = [
  { id: 'crush', label: '曖昧期', yearsLabel: '曖昧中', tensionMod: 5, coldMod: 10 },
  { id: 'honeymoon', label: '熱戀期（半年內）', yearsLabel: '熱戀期', tensionMod: 0, coldMod: -5 },
  { id: 'stable', label: '穩定期（1-2年）', yearsLabel: '交往兩年', tensionMod: 5, coldMod: 5 },
  { id: 'three_years', label: '老夫老妻（3年以上）', yearsLabel: '交往三年', tensionMod: 10, coldMod: 12 },
  { id: 'rekindled', label: '剛復合', yearsLabel: '復合觀察期', tensionMod: 18, coldMod: 15 }
];

window.ZodiacSim.SCENARIOS = [
  {
    id: 'read_no_reply',
    emoji: '👀',
    title: '對方突然已讀不回',
    desc: '明明看到上線動態，訊息卻已讀超過 3 小時',
    systemEvent: '對方已讀了你 3 小時前傳的訊息，剛剛發了一篇限動但還是沒回你。',
    openingByElement: {
      火象: '「欸不好意思剛剛在忙啦！幹嘛突然問這個？」',
      土象: '「我剛剛在處理事情，沒空回。」',
      風象: '「哈哈剛剛滑過去忘記回，怎麼了嗎？」',
      水象: '「……我只是不知道要回什麼而已。」'
    },
    rounds: [
      [
        { tag: '陰陽怪氣', tone: 'sarcastic', text: '限動發得蠻勤的嘛，看來是忙著回別人不是忙著工作喔？', heat: 22, cold: 12, os: '嘴上笑笑，心裡已經把對方的限動截圖存證了' },
        { tag: '正面開嗆', tone: 'attack', text: '已讀三小時是什麼意思？不想回就直說，不用這樣吊著我！', heat: 28, cold: 8, os: '直接開炮！不給對方任何裝傻的空間' },
        { tag: '冷戰反制', tone: 'cold', text: '喔。（已讀對方，自己也開始不回）', heat: 10, cold: 32, os: '比誰更冷？這局我奉陪到底' },
        { tag: '直球委屈', tone: 'soft', text: '看到你已讀沒回又發限動，我其實有點失落，是不是發生什麼事？', heat: -8, cold: -10, os: '放下武裝直接示弱，賭對方還有一點良心' }
      ],
      [
        { tag: '翻舊帳', tone: 'attack', text: '你已經不是第一次這樣了，每次都說忘記，到底有沒有把我放在心上？', heat: 24, cold: 10, os: '舊帳精準打擊，準備進入無限迴圈' },
        { tag: '冷嘲熱諷', tone: 'sarcastic', text: '沒事啦，你最忙了，以後我也不會再打擾你滑手機。', heat: 16, cold: 24, os: '表面退讓，實則遞出情感最後通牒' },
        { tag: '理性談判', tone: 'rational', text: '我不是要查勤，只是希望忙的時候說一聲「晚點回」，這樣我不會亂想。', heat: -12, cold: -14, os: '難得的成年人溝通模式，冷靜拉回正軌' },
        { tag: '撒嬌試探', tone: 'soft', text: '好啦你剛剛忙完沒？我其實只是想找你講講話而已。', heat: -10, cold: -8, os: '先給台階下，看對方接不接球' }
      ],
      [
        { tag: '最後通牒', tone: 'attack', text: '如果連回個訊息都這麼勉強，那我們真的要好好想一下了。', heat: 26, cold: 22, os: '核彈級發言！這句一出通常直接進入結局' },
        { tag: '冷處理收尾', tone: 'cold', text: '算了，講這個也沒意義，我先去睡了。', heat: 6, cold: 30, os: '關上溝通大門，準備冷戰三天起跳' },
        { tag: '破冰和解', tone: 'rational', text: '好，我也有點太敏感了，我們今天先這樣，明天見面抱一下？', heat: -18, cold: -20, os: '決定不把氣帶過夜，主動拆彈' }
      ]
    ]
  },
  {
    id: 'forgot_anniversary',
    emoji: '🎂',
    title: '忘記重要紀念日',
    desc: '你精心準備了一切，對方卻一臉問號「今天什麼日子？」',
    systemEvent: '今天是你們的重要紀念日，對方下班傳訊息問：「晚上隨便吃個滷肉飯嗎？」',
    openingByElement: {
      火象: '「欸今天禮拜幾啊？我超餓的，你要吃什麼？」',
      土象: '「我今天加班有點累，晚上簡單吃就好。」',
      風象: '「等等我朋友約打球欸，今天沒特別要幹嘛吧？」',
      水象: '「你今天怎麼怪怪的，從早上就一直看我？」'
    },
    rounds: [
      [
        { tag: '陰陽怪氣', tone: 'sarcastic', text: '吃啊，慶祝某人記性跟金魚一樣只有七秒，乾杯～', heat: 20, cold: 10, os: '微笑裡藏著四十米大刀' },
        { tag: '正面開嗆', tone: 'attack', text: '你認真的嗎？今天什麼日子你完全忘記了喔？！', heat: 28, cold: 6, os: '火山直接噴發，方圓五公里無人生還' },
        { tag: '心寒冷戰', tone: 'cold', text: '沒事，你去吃滷肉飯吧，我吃飽了。', heat: 12, cold: 30, os: '瞬間心冷，開始懷疑這段感情值不值得' },
        { tag: '給台階提示', tone: 'soft', text: '提示你一下：去年的今天我們在哪裡？答對有獎喔～', heat: -8, cold: -10, os: '高情商救火！給對方一個免死金牌' }
      ],
      [
        { tag: '比較傷害', tone: 'attack', text: '別人的另一半都會提前一個月準備，就你什麼都記不住！', heat: 26, cold: 12, os: '最致命的「別人的另一半」攻擊發動' },
        { tag: '委屈爆發', tone: 'soft', text: '我期待這天很久了，餐廳都看好了，你這樣我真的好難過…', heat: 4, cold: -6, os: '眼淚是最強武器，看對方怎麼補救' },
        { tag: '務實折衷', tone: 'rational', text: '好啦看你今天也累，那這週末補吃大餐，你要負責訂位！', heat: -14, cold: -14, os: '直接給出補償方案，完美避開無效吵架' }
      ],
      [
        { tag: '賭氣收場', tone: 'cold', text: '算了，過了就過了，補過也沒那個感覺了。', heat: 12, cold: 28, os: '就算對方想補救也不領情，冷戰警報響起' },
        { tag: '給機會補償', tone: 'soft', text: '好啦看在你馬上認錯的份上，這週末要加倍補償我喔！', heat: -16, cold: -18, os: '見好就收，成功把危機變成約會契機' },
        { tag: '繼續算帳', tone: 'sarcastic', text: '希望你明年不會連我的名字都忘記喔呵呵。', heat: 20, cold: 18, os: '嘴上不饒人，把氣氛再次凍到冰點' }
      ]
    ]
  },
  {
    id: 'opposite_sex_friend',
    emoji: '🚩',
    title: '跟異性走太近沒報備',
    desc: '在別人限動看到他跟異性單獨吃飯，卻完全沒跟你說',
    systemEvent: '你在共同好友的限動裡，看到對方跟一位異性單獨在居酒屋吃飯。',
    openingByElement: {
      火象: '「我今天跟朋友吃飯啦，晚點回家喔！」',
      土象: '「在外面吃飯，晚點聊。」',
      風象: '「哈哈超好笑，剛剛遇到一個朋友就順便一起吃飯～」',
      水象: '「我等一下就回家了，你有吃晚餐了嗎？」'
    },
    rounds: [
      [
        { tag: '直接攤牌', tone: 'attack', text: '「順便」吃到去居酒屋喔？為什麼沒跟我報備？', heat: 28, cold: 8, os: '偵探雷達全開，直接拿出證據開問' },
        { tag: '假裝不知道', tone: 'sarcastic', text: '喔～是嗎？跟「哪位」朋友啊？居酒屋氣氛不錯吧？', heat: 20, cold: 14, os: '故意釣魚，看對方會不會說謊' },
        { tag: '冷漠抽離', tone: 'cold', text: '嗯，吃開心一點，不用急著回來。', heat: 12, cold: 32, os: '極度不爽但懶得質問，直接開啟冰山模式' },
        { tag: '表達不安', tone: 'soft', text: '我剛剛在別人限動看到你們吃飯，沒聽你提過，我心裡有點怪怪的…', heat: -6, cold: -8, os: '不指控只講感受，把球丟回給對方解釋' }
      ],
      [
        { tag: '邊界質問', tone: 'attack', text: '換成我跟異性單獨喝酒沒跟你講，你能接受嗎？', heat: 22, cold: 10, os: '換位思考靈魂拷問！' },
        { tag: '酸言酸語', tone: 'sarcastic', text: '沒關係啦你們感情這麼好，我才是不該打擾的那個吧。', heat: 18, cold: 22, os: '情緒勒索與刺傷同步進行' },
        { tag: '建立規則', tone: 'rational', text: '我不反對你交朋友，但希望單獨跟異性出去可以提前講一聲，這是基本尊重。', heat: -14, cold: -14, os: '條理分明劃出底線，對方很難反駁' }
      ],
      [
        { tag: '徹底不信任', tone: 'cold', text: '你講什麼我都先聽聽就好，反正信任已經裂了。', heat: 18, cold: 30, os: '把門鎖死，這段關係進入信任危機' },
        { tag: '接受解釋', tone: 'soft', text: '好，我相信你這一次，但下次真的要先跟我說，我會沒安全感。', heat: -15, cold: -16, os: '選擇信任但重申底線，給彼此台階' },
        { tag: '再補一刀', tone: 'attack', text: '最好是只有吃飯而已，你自己心裡有數！', heat: 28, cold: 16, os: '最後一擊直接引爆全面戰爭' }
      ]
    ]
  },
  {
    id: 'cold_replies',
    emoji: '🧊',
    title: '訊息超冷淡「喔」「隨便」',
    desc: '你打了一大串分享日常，對方只回「喔」「好」「隨便」',
    systemEvent: '你興高采烈分享今天發生的趣事打了 80 字，對方過了半小時只回了一個字：「喔」。',
    openingByElement: {
      火象: '「喔。」',
      土象: '「嗯，好。」',
      風象: '「哈哈是喔。」',
      水象: '「好喔，隨便。」'
    },
    rounds: [
      [
        { tag: '直接開噴', tone: 'attack', text: '「喔」是什麼意思？跟我講話很浪費你時間嗎？', heat: 26, cold: 10, os: '一秒被點燃，最恨敷衍句點王' },
        { tag: '魔法對轟', tone: 'sarcastic', text: '嗯嗯好喔棒喔厲害喔，我們是在玩單字接龍嗎？', heat: 18, cold: 12, os: '用敷衍打敗敷衍，看誰先受不了' },
        { tag: '比誰更冷', tone: 'cold', text: '（已讀不回，直接消失）', heat: 8, cold: 34, os: '既然不想聊，那大家一起當啞巴' },
        { tag: '關心試探', tone: 'soft', text: '你今天是不是很累或心情不好？感覺你回得好簡短喔～', heat: -10, cold: -10, os: '先假設對方不是針對自己，溫柔接住情緒' }
      ],
      [
        { tag: '情緒爆發', tone: 'attack', text: '我每次分享事情你都這副死樣子，那我以後找別人講好了！', heat: 26, cold: 18, os: '講出最傷人的氣話，火藥味飆升' },
        { tag: '理性反映', tone: 'rational', text: '你這樣回我會覺得自己像在自言自語，忙的話可以先說「晚點看」沒關係。', heat: -12, cold: -12, os: '清楚表達感受又不失控' },
        { tag: '自嘲退場', tone: 'sarcastic', text: '好吧看來我的故事很無聊，打擾您休息了。', heat: 12, cold: 22, os: '帶著滿滿怨氣退場' }
      ],
      [
        { tag: '各自冷靜', tone: 'cold', text: '算了，等你想正常講話再密我吧。', heat: 10, cold: 28, os: '冷戰倒數計時開始' },
        { tag: '重修舊好', tone: 'soft', text: '好啦你先休息，晚點有空再聽我講完那個超好笑的事！', heat: -16, cold: -18, os: '主動化解尷尬，把焦點拉回日常' },
        { tag: '繼續較勁', tone: 'attack', text: '隨便你，反正你永遠都覺得自己沒錯。', heat: 24, cold: 20, os: '把小摩擦升級成價值觀否定' }
      ]
    ]
  },
  {
    id: 'stood_up',
    emoji: '☔',
    title: '約好了卻臨時放鴿子',
    desc: '你妝都畫好準備出門了，對方才說「今天臨時有事不去囉」',
    systemEvent: '距離約會只剩 30 分鐘，對方傳來訊息：「抱歉我今天突然有點累／朋友臨時找，改天再約好不好？」',
    openingByElement: {
      火象: '「欸抱歉啦！我突然臨時被叫出去，改天補請你吃飯！」',
      土象: '「我今天狀態不太好，可能沒辦法出門了，抱歉。」',
      風象: '「完蛋我忘記今天有別的局…我們改明天好不好？」',
      水象: '「對不起…我真的好累，你不會生氣對不對？」'
    },
    rounds: [
      [
        { tag: '怒火中燒', tone: 'attack', text: '我已經準備好要出門了你才講？我的時間都不是時間嗎？！', heat: 30, cold: 6, os: '妝白畫了、車都快叫了，這口氣絕對吞不下去' },
        { tag: '笑裡藏刀', tone: 'sarcastic', text: '哇好臨時喔，那祝你跟朋友玩得開心，不用管我沒關係喔😊', heat: 22, cold: 16, os: '那個微笑貼圖比髒話還可怕' },
        { tag: '冷漠已讀', tone: 'cold', text: '喔，知道了。', heat: 12, cold: 32, os: '把失望壓到最低溫，準備已讀到下週' },
        { tag: '委屈商量', tone: 'soft', text: '我其實期待今天很久了，妝都畫好了…真的沒辦法見一下嗎？', heat: -6, cold: -8, os: '用失落感喚起對方的愧疚' }
      ],
      [
        { tag: '原則底線', tone: 'rational', text: '臨時取消真的很扣分，希望下次最晚前一天講，今天先這樣吧。', heat: -8, cold: 4, os: '冷靜但有底線，讓對方知道這件事很嚴重' },
        { tag: '徹底爆發', tone: 'attack', text: '在你心裡別人永遠排在我前面就對了？那以後都不用約了！', heat: 28, cold: 18, os: '把單次失約上升到優先順序之爭' },
        { tag: '要補償', tone: 'soft', text: '好啦那你下次要請我吃我選的餐廳，而且不能再放鳥了喔！', heat: -14, cold: -14, os: '順勢敲竹槓兼給台階，雙贏！' }
      ],
      [
        { tag: '直接封鎖邊緣', tone: 'cold', text: '你去忙吧，這週末都不用找我了。', heat: 14, cold: 30, os: '週末封殺令頒布' },
        { tag: '大度和解', tone: 'rational', text: '好啦你好好休息／玩得開心，明天再跟我報告近況。', heat: -16, cold: -18, os: '展現滿分格局，反而讓對方超愧疚' },
        { tag: '補刀收尾', tone: 'sarcastic', text: '反正被放鴿子我也習慣了，祝你愉快。', heat: 20, cold: 20, os: '完美示範如何讓對方內疚到爆炸但也更想逃' }
      ]
    ]
  }
];

window.ZodiacSim.getStageById = function getStageById(id) {
  return window.ZodiacSim.RELATIONSHIP_STAGES.find((s) => s.id === id) || window.ZodiacSim.RELATIONSHIP_STAGES[3];
};

window.ZodiacSim.getScenarioById = function getScenarioById(id) {
  return window.ZodiacSim.SCENARIOS.find((s) => s.id === id) || window.ZodiacSim.SCENARIOS[0];
};
