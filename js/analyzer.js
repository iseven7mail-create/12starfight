function clamp(num, min, max) {
  return Math.max(min, Math.min(max, Math.round(num)));
}

const ELEMENT_CLASH = {
  '火象-水象': { mod: 14, note: '一個像噴火龍、一個像深水炸彈，越吵越覺得對方不可理喻' },
  '水象-火象': { mod: 14, note: '你越委屈他越急躁，他一急你直接心碎滿地' },
  '水象-風象': { mod: 16, note: '你想要安全感與重視，他卻想逃避沉重話題，標準「追與逃」死循環' },
  '風象-水象': { mod: 16, note: '你覺得沒什麼大不了，他卻覺得你不愛了，兩個世界的人在雞同鴨講' },
  '土象-火象': { mod: 12, note: '一個慢半拍冷處理、一個急著現在要答案，節奏完全錯頻' },
  '火象-土象': { mod: 12, note: '你劈哩啪啦講一堆，他只回一個「喔」，簡直像拳頭打在花崗岩上' },
  '水象-水象': { mod: 10, note: '兩個人內心戲都多到可以拍八點檔，誰都不先低頭就一起憋死' },
  '火象-火象': { mod: 15, note: '火星撞地球！比誰嗓門大、比誰更敢講氣話，吵完兩邊都內傷' },
  '土象-土象': { mod: 8, note: '表面風平浪靜，實際上兩座冰山正在互相冷凍，誰先開口誰就輸' },
  '風象-風象': { mod: 6, note: '嘴砲大賽開打，吵到最後兩個人都忘記原本在吵什麼，但心裡還是有點疙瘩' }
};

window.ZodiacSim = window.ZodiacSim || {};
window.ZodiacSim.analyzeFight = function analyzeFight({ mySign, partnerSign, stage, scenario, heat, cold, tonesUsed }) {
  const pairKey = `${mySign.element}-${partnerSign.element}`;
  const clash = ELEMENT_CLASH[pairKey] || { mod: 5, note: '性格節奏不同，需要刻意練習換位思考' };

  const attackCount = tonesUsed.filter((t) => t === 'attack' || t === 'sarcastic').length;
  const coldCount = tonesUsed.filter((t) => t === 'cold').length;
  const softCount = tonesUsed.filter((t) => t === 'soft' || t === 'rational').length;

  const rawDamage =
    (mySign.damageBase * 0.25 + partnerSign.damageBase * 0.25) +
    heat * 0.55 +
    clash.mod +
    stage.tensionMod -
    softCount * 6;

  const rawCold =
    (mySign.coldWarBase * 0.28 + partnerSign.coldWarBase * 0.32) +
    cold * 0.5 +
    stage.coldMod -
    softCount * 5;

  const damageScore = clamp(rawDamage, 15, 99);
  const coldScore = clamp(rawCold, 12, 99);

  // Labels
  let damageTag = '小打小鬧等級';
  if (damageScore >= 85) damageTag = '核彈級毀滅｜感情地基動搖';
  else if (damageScore >= 68) damageTag = '重傷等級｜氣話會被記半年';
  else if (damageScore >= 45) damageTag = '中度擦傷｜需要好好安撫';

  let coldDays = '當晚就能破冰';
  if (coldScore >= 85) coldDays = '預計冷戰 5 天起跳';
  else if (coldScore >= 70) coldDays = '預計冷戰 2～3 天';
  else if (coldScore >= 50) coldDays = '預計冷戰 12～24 小時';

  // Verdict Title
  let verdictTitle = '理性過招和平落幕';
  let verdictSub = '雖然有點火氣，但你們還算有救';

  if (damageScore >= 80 && coldScore >= 75) {
    verdictTitle = '雙輸核彈級冰河期';
    verdictSub = '嘴上互不相讓，心裡同時把門鎖死';
  } else if (damageScore >= 78) {
    verdictTitle = '全面開戰・互相傷害天花板';
    verdictSub = '講出來的每句話都精準踩在對方痛點上';
  } else if (coldScore >= 75) {
    verdictTitle = '窒息系冷暴力現場';
    verdictSub = '沒有大吼大叫，但空氣已經結冰到可以溜冰';
  } else if (softCount >= 2 && damageScore < 55) {
    verdictTitle = '高情商拆彈大師';
    verdictSub = '差點就要吵起來，硬是被你救回來了';
  } else {
    verdictTitle = '相愛相殺・標準情侶鬥嘴';
    verdictSub = '有情緒但還沒失控，就差一個台階下';
  }

  // Blindspot
  const blindSpot = `【${mySign.name} × ${partnerSign.name}】${clash.note}。${mySign.name}容易「${mySign.blindSpot}」；而${partnerSign.name}則是「${partnerSign.blindSpot}」。再加上處於「${stage.yearsLabel}」階段，習慣了彼此卻更容易把「我以為你懂」當成理所當然。`;

  // Reconcile
  const reconcileAdvice = `對付${partnerSign.name}的關鍵：${partnerSign.reconcileTip}。建議在情緒稍微降溫後，避開「${scenario.title}」的對錯爭辯，直接用下面這句破冰：`;

  // Shaofu Snarky Roast
  let styleRoast = '';
  if (attackCount >= 2) {
    styleRoast = `你剛剛那幾句回話火力全開，是打算直接把${partnerSign.name}送走嗎？`;
  } else if (coldCount >= 2) {
    styleRoast = `兩個人在那邊比賽誰已讀不回比較久，奧斯卡冷戰獎頒給你們算了。`;
  } else if (softCount >= 2) {
    styleRoast = `難得看你願意先放軟身段，但別忘了，退讓久了對方會當成理所當然喔。`;
  } else {
    styleRoast = `一邊試探一邊拉扯，標準的「嘴上說沒事、心裡演完十集」。`;
  }

  const shaofuQuote = `${styleRoast}${stage.yearsLabel}還因為「${scenario.title}」搞成這樣，${mySign.name}別再自己腦補小劇場了，${partnerSign.name}的腦迴路根本沒你想的那麼複雜——${partnerSign.shaofuRoast}`;

  return {
    damageScore,
    damageTag,
    coldScore,
    coldTag: coldDays,
    verdictTitle,
    verdictSub,
    blindSpot,
    reconcileAdvice,
    magicLine: partnerSign.magicLine,
    shaofuQuote
  };
}
