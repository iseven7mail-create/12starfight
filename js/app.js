const {
  ZODIAC_SIGNS,
  getSignById,
  RELATIONSHIP_STAGES,
  SCENARIOS,
  getStageById,
  getScenarioById,
  loadTransparentSheet,
  analyzeFight,
  generateAndDownloadShareCard
} = window.ZodiacSim;

const ELEMENT_ICON = {
  火象: '🔥',
  土象: '🪨',
  風象: '🌪️',
  水象: '💧'
};

const state = {
  activeSlot: 'p1',
  mySignId: 'scorpio',
  myGender: 'male',
  partnerSignId: 'gemini',
  partnerGender: 'female',
  stageId: 'three_years',
  scenarioId: 'read_no_reply',
  round: 0,
  maxRounds: 3,
  cursorIndex: 0,
  currentOptions: [],
  heat: 35,
  cold: 25,
  p1Hp: 100,
  p2Hp: 100,
  tonesUsed: [],
  isWaitingReply: false,
  lastReport: null,
  sheets: {
    male: './assets/zodiac-male-sheet.jpg',
    female: './assets/zodiac-female-sheet.jpg'
  }
};

const screens = {
  setup: document.getElementById('screen-setup'),
  chat: document.getElementById('screen-chat'),
  result: document.getElementById('screen-result')
};

const els = {
  sharedSignGrid: document.getElementById('shared-sign-grid'),
  slotSwitch: document.getElementById('slot-switch'),
  activeGenderToggle: document.getElementById('active-gender-toggle'),
  previewP1Sprite: document.getElementById('preview-p1-sprite'),
  previewP1Label: document.getElementById('preview-p1-label'),
  previewP1Flag: document.getElementById('preview-p1-flag'),
  previewP2Sprite: document.getElementById('preview-p2-sprite'),
  previewP2Label: document.getElementById('preview-p2-label'),
  previewP2Flag: document.getElementById('preview-p2-flag'),
  stageChips: document.getElementById('stage-chips'),
  scenarioList: document.getElementById('scenario-list'),
  btnRandom: document.getElementById('btn-random-setup'),
  btnStartChat: document.getElementById('btn-start-chat'),

  btnBackSetup: document.getElementById('btn-back-setup'),
  chatStageBadge: document.getElementById('chat-stage-badge'),
  chatRoundText: document.getElementById('chat-round-text'),
  hudP1Name: document.getElementById('hud-p1-name'),
  hudP2Name: document.getElementById('hud-p2-name'),
  hudP1Hp: document.getElementById('hud-p1-hp'),
  hudP2Hp: document.getElementById('hud-p2-hp'),
  hudP1HpText: document.getElementById('hud-p1-hp-text'),
  hudP2HpText: document.getElementById('hud-p2-hp-text'),
  arenaP1Wrap: document.getElementById('arena-p1-wrap'),
  arenaP2Wrap: document.getElementById('arena-p2-wrap'),
  arenaP1Sprite: document.getElementById('arena-p1-sprite'),
  arenaP2Sprite: document.getElementById('arena-p2-sprite'),
  p1FloatDmg: document.getElementById('p1-float-dmg'),
  p2FloatDmg: document.getElementById('p2-float-dmg'),
  projectileLayer: document.getElementById('projectile-layer'),
  battleCallout: document.getElementById('battle-callout'),

  meterHeatVal: document.getElementById('meter-heat-val'),
  meterHeatFill: document.getElementById('meter-heat-fill'),
  meterColdVal: document.getElementById('meter-cold-val'),
  meterColdFill: document.getElementById('meter-cold-fill'),
  chatPartnerStatus: document.getElementById('chat-partner-status'),
  chatMessages: document.getElementById('chat-messages'),
  innerOsBanner: document.getElementById('inner-os-banner'),
  innerOsText: document.getElementById('inner-os-text'),
  chatControls: document.getElementById('chat-controls'),
  replyOptions: document.getElementById('reply-options'),
  customReplyInput: document.getElementById('custom-reply-input'),
  btnSendCustom: document.getElementById('btn-send-custom'),
  chatFinishBar: document.getElementById('chat-finish-bar'),
  btnViewReport: document.getElementById('btn-view-report'),

  padUp: document.getElementById('pad-up'),
  padDown: document.getElementById('pad-down'),
  padLeft: document.getElementById('pad-left'),
  padRight: document.getElementById('pad-right'),
  padA: document.getElementById('pad-a'),
  padB: document.getElementById('pad-b'),
  padSelect: document.getElementById('pad-select'),
  padStart: document.getElementById('pad-start'),

  resP1Sprite: document.getElementById('res-p1-sprite'),
  resP2Sprite: document.getElementById('res-p2-sprite'),
  resMySign: document.getElementById('res-my-sign'),
  resPartnerSign: document.getElementById('res-partner-sign'),
  resContextTag: document.getElementById('res-context-tag'),
  resVerdictTitle: document.getElementById('res-verdict-title'),
  resVerdictSub: document.getElementById('res-verdict-sub'),
  resDamageScore: document.getElementById('res-damage-score'),
  resDamageBar: document.getElementById('res-damage-bar'),
  resDamageTag: document.getElementById('res-damage-tag'),
  resColdScore: document.getElementById('res-cold-score'),
  resColdBar: document.getElementById('res-cold-bar'),
  resColdTag: document.getElementById('res-cold-tag'),
  resBlindspot: document.getElementById('res-blindspot'),
  resReconcile: document.getElementById('res-reconcile'),
  resMagicLine: document.getElementById('res-magic-line'),
  resShaofuQuote: document.getElementById('res-shaofu-quote'),
  btnDownloadCard: document.getElementById('btn-download-card'),
  btnCopyText: document.getElementById('btn-copy-text'),
  copyToast: document.getElementById('copy-toast'),
  btnReplaySame: document.getElementById('btn-replay-same'),
  btnResetAll: document.getElementById('btn-reset-all')
};

function getSignIndex(signId) {
  const idx = ZODIAC_SIGNS.findIndex((s) => s.id === signId);
  return idx >= 0 ? idx : 0;
}

function applySprite(el, signId, gender) {
  const idx = getSignIndex(signId);
  const col = idx % 4;
  const row = Math.floor(idx / 4);
  el.style.backgroundImage = `url('${state.sheets[gender]}')`;
  el.style.backgroundPosition = `${(col / 3) * 100}% ${(row / 2) * 100}%`;
}

function switchScreen(name) {
  Object.values(screens).forEach((s) => s.classList.remove('active'));
  screens[name].classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderSetup() {
  // Slot switch (1P / 2P)
  els.slotSwitch.querySelectorAll('.slot-btn').forEach((btn) => {
    btn.classList.toggle('selected', btn.dataset.slot === state.activeSlot);
    btn.onclick = () => {
      state.activeSlot = btn.dataset.slot;
      renderSetup();
    };
  });

  // Active gender toggle
  const currentGender = state.activeSlot === 'p1' ? state.myGender : state.partnerGender;
  els.activeGenderToggle.querySelectorAll('.gender-btn').forEach((btn) => {
    btn.classList.toggle('selected', btn.dataset.gender === currentGender);
    btn.onclick = () => {
      if (state.activeSlot === 'p1') state.myGender = btn.dataset.gender;
      else state.partnerGender = btn.dataset.gender;
      renderSetup();
    };
  });

  // Shared SF2 12-zodiac grid
  els.sharedSignGrid.innerHTML = '';
  ZODIAC_SIGNS.forEach((sign, idx) => {
    const isP1 = sign.id === state.mySignId;
    const isP2 = sign.id === state.partnerSignId;
    const btn = document.createElement('button');
    btn.type = 'button';
    let selClass = '';
    if (isP1 && isP2) selClass = 'selected-both';
    else if (isP1) selClass = 'selected-p1';
    else if (isP2) selClass = 'selected-p2';
    btn.className = `zodiac-btn ${selClass}`;

    const gridGender = state.activeSlot === 'p1' ? state.myGender : state.partnerGender;
    const spriteDiv = document.createElement('div');
    spriteDiv.className = 'sprite-box sprite-sm';
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    spriteDiv.style.backgroundImage = `url('${state.sheets[gridGender]}')`;
    spriteDiv.style.backgroundPosition = `${(col / 3) * 100}% ${(row / 2) * 100}%`;

    btn.innerHTML = `<span class="zodiac-symbol-badge">${sign.symbol}</span>`;
    if (isP1) btn.innerHTML += `<span class="cursor-tag p1">1P</span>`;
    if (isP2) btn.innerHTML += `<span class="cursor-tag p2">2P</span>`;
    btn.appendChild(spriteDiv);

    const nameSpan = document.createElement('span');
    nameSpan.className = 'zodiac-btn-name';
    nameSpan.textContent = sign.name;
    btn.appendChild(nameSpan);

    btn.addEventListener('click', () => {
      if (state.activeSlot === 'p1') state.mySignId = sign.id;
      else state.partnerSignId = sign.id;
      renderSetup();
    });
    els.sharedSignGrid.appendChild(btn);
  });

  // Update SF2 Showcase Portraits
  const mySign = getSignById(state.mySignId);
  const partnerSign = getSignById(state.partnerSignId);
  applySprite(els.previewP1Sprite, state.mySignId, state.myGender);
  applySprite(els.previewP2Sprite, state.partnerSignId, state.partnerGender);
  els.previewP1Label.textContent = `${mySign.symbol} ${mySign.name}`;
  els.previewP1Flag.textContent = `${ELEMENT_ICON[mySign.element] || ''} ${mySign.element} ${state.myGender === 'male' ? '♂' : '♀'}`;
  els.previewP2Label.textContent = `${partnerSign.symbol} ${partnerSign.name}`;
  els.previewP2Flag.textContent = `${ELEMENT_ICON[partnerSign.element] || ''} ${partnerSign.element} ${state.partnerGender === 'male' ? '♂' : '♀'}`;

  // Stage chips
  els.stageChips.innerHTML = '';
  RELATIONSHIP_STAGES.forEach((st) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `chip-btn ${st.id === state.stageId ? 'selected' : ''}`;
    btn.textContent = st.label;
    btn.addEventListener('click', () => {
      state.stageId = st.id;
      renderSetup();
    });
    els.stageChips.appendChild(btn);
  });

  // Scenarios
  els.scenarioList.innerHTML = '';
  SCENARIOS.forEach((sc) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `scenario-btn ${sc.id === state.scenarioId ? 'selected' : ''}`;
    btn.innerHTML = `
      <span class="scenario-emoji">${sc.emoji}</span>
      <span class="scenario-info">
        <span class="scenario-title">${sc.title}</span>
        <span class="scenario-desc">${sc.desc}</span>
      </span>
    `;
    btn.addEventListener('click', () => {
      state.scenarioId = sc.id;
      renderSetup();
    });
    els.scenarioList.appendChild(btn);
  });
}

function updateMeters() {
  state.heat = Math.max(5, Math.min(100, state.heat));
  state.cold = Math.max(5, Math.min(100, state.cold));
  state.p1Hp = Math.max(8, Math.min(100, state.p1Hp));
  state.p2Hp = Math.max(8, Math.min(100, state.p2Hp));

  els.meterHeatVal.textContent = `${state.heat}%`;
  els.meterHeatFill.style.width = `${state.heat}%`;
  els.meterColdVal.textContent = `${state.cold}%`;
  els.meterColdFill.style.width = `${state.cold}%`;

  els.hudP1Hp.style.width = `${state.p1Hp}%`;
  els.hudP2Hp.style.width = `${state.p2Hp}%`;
  els.hudP1HpText.textContent = `HP ${state.p1Hp}%`;
  els.hudP2HpText.textContent = `HP ${state.p2Hp}%`;
}

function triggerCallout(text) {
  els.battleCallout.textContent = text;
  els.battleCallout.classList.remove('hidden');
  setTimeout(() => els.battleCallout.classList.add('hidden'), 1100);
}

function launchDialogueProjectile(fromSide, text, onImpact) {
  const proj = document.createElement('div');
  proj.className = `dialogue-projectile ${fromSide === 'p1' ? 'from-p1' : 'from-p2'}`;
  proj.textContent = `💬 ${text.slice(0, 14)}${text.length > 14 ? '…' : ''}`;
  els.projectileLayer.appendChild(proj);

  setTimeout(() => {
    proj.remove();
    if (onImpact) onImpact();
  }, 460);
}

function triggerAttackAnim(attacker, dmgText, dialogueText) {
  if (attacker === 'p1') {
    els.arenaP1Wrap.classList.add('attack-right');
    setTimeout(() => els.arenaP1Wrap.classList.remove('attack-right'), 260);
    launchDialogueProjectile('p1', dialogueText, () => {
      els.arenaP2Wrap.classList.add('hit-shake');
      els.p2FloatDmg.textContent = dmgText;
      els.p2FloatDmg.classList.remove('hidden');
      setTimeout(() => {
        els.arenaP2Wrap.classList.remove('hit-shake');
        els.p2FloatDmg.classList.add('hidden');
      }, 480);
    });
  } else {
    els.arenaP2Wrap.classList.add('attack-left');
    setTimeout(() => els.arenaP2Wrap.classList.remove('attack-left'), 260);
    launchDialogueProjectile('p2', dialogueText, () => {
      els.arenaP1Wrap.classList.add('hit-shake');
      els.p1FloatDmg.textContent = dmgText;
      els.p1FloatDmg.classList.remove('hidden');
      setTimeout(() => {
        els.arenaP1Wrap.classList.remove('hit-shake');
        els.p1FloatDmg.classList.add('hidden');
      }, 480);
    });
  }
}

function nowTime() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function appendSystemMessage(text) {
  const div = document.createElement('div');
  div.className = 'system-event';
  div.textContent = text;
  els.chatMessages.appendChild(div);
  els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function appendChatMessage(sender, text) {
  const row = document.createElement('div');
  row.className = `msg-row ${sender}`;
  row.innerHTML = `
    <div class="msg-bubble">${escapeHtml(text)}</div>
    <div class="msg-meta">${sender === 'user' ? '已讀 · ' : ''}${nowTime()}</div>
  `;
  els.chatMessages.appendChild(row);
  els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
}

function showTypingIndicator() {
  const row = document.createElement('div');
  row.id = 'typing-indicator-row';
  row.className = 'msg-row partner';
  row.innerHTML = `
    <div class="typing-bubble">
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
    </div>
  `;
  els.chatMessages.appendChild(row);
  els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
}

function removeTypingIndicator() {
  const existing = document.getElementById('typing-indicator-row');
  if (existing) existing.remove();
}

function startChatSimulation() {
  const mySign = getSignById(state.mySignId);
  const partnerSign = getSignById(state.partnerSignId);
  const stage = getStageById(state.stageId);
  const scenario = getScenarioById(state.scenarioId);

  state.round = 0;
  state.cursorIndex = 0;
  state.heat = 30 + stage.tensionMod;
  state.cold = 20 + stage.coldMod;
  state.p1Hp = 100;
  state.p2Hp = 100;
  state.tonesUsed = [];
  state.isWaitingReply = false;

  els.hudP1Name.textContent = `${mySign.symbol} ${mySign.name}`;
  els.hudP2Name.textContent = `${partnerSign.symbol} ${partnerSign.name}`;
  applySprite(els.arenaP1Sprite, state.mySignId, state.myGender);
  applySprite(els.arenaP2Sprite, state.partnerSignId, state.partnerGender);

  const stageEl = document.getElementById('battle-stage');
  stageEl.classList.remove('mood-rain', 'mood-alert', 'mood-ice');
  if (scenario.id === 'stood_up' || scenario.id === 'read_no_reply') stageEl.classList.add('mood-rain');
  else if (scenario.id === 'opposite_sex_friend' || scenario.id === 'forgot_anniversary') stageEl.classList.add('mood-alert');
  else stageEl.classList.add('mood-ice');

  els.chatStageBadge.textContent = stage.yearsLabel;
  els.chatPartnerStatus.textContent = `2P ${partnerSign.symbol} ${partnerSign.name} 正在線上...`;
  els.chatRoundText.textContent = `1/${state.maxRounds}`;
  els.chatMessages.innerHTML = '';
  els.projectileLayer.innerHTML = '';
  els.innerOsBanner.classList.add('hidden');
  els.chatControls.classList.remove('hidden');
  els.chatFinishBar.classList.add('hidden');
  els.customReplyInput.value = '';

  updateMeters();
  switchScreen('chat');
  triggerCallout('ROUND 1 FIGHT!');

  appendSystemMessage(scenario.systemEvent);
  const opening = scenario.openingByElement[partnerSign.element] || '「怎麼了？」';
  setTimeout(() => {
    appendChatMessage('partner', opening);
    renderRoundOptions();
  }, 320);
}

function renderRoundOptions() {
  const scenario = getScenarioById(state.scenarioId);
  const options = scenario.rounds[state.round] || [];
  state.currentOptions = options;
  if (state.cursorIndex >= options.length) state.cursorIndex = 0;

  els.chatRoundText.textContent = `${state.round + 1}/${state.maxRounds}`;
  els.replyOptions.innerHTML = '';

  options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `reply-btn ${i === state.cursorIndex ? 'cursor-active' : ''}`;
    btn.innerHTML = `
      <span class="reply-tag tone-${opt.tone}">${opt.tag}</span>
      <span>${escapeHtml(opt.text)}</span>
    `;
    btn.addEventListener('mouseenter', () => {
      state.cursorIndex = i;
      updateCursorHighlight();
    });
    btn.addEventListener('click', () => {
      state.cursorIndex = i;
      handleUserReply(opt);
    });
    els.replyOptions.appendChild(btn);
  });
}

function updateCursorHighlight() {
  const buttons = els.replyOptions.querySelectorAll('.reply-btn');
  buttons.forEach((b, i) => b.classList.toggle('cursor-active', i === state.cursorIndex));
}

function moveCursor(delta) {
  if (state.isWaitingReply || state.currentOptions.length === 0) return;
  const len = state.currentOptions.length;
  state.cursorIndex = (state.cursorIndex + delta + len) % len;
  updateCursorHighlight();
}

function fireSelectedOption() {
  if (state.isWaitingReply || state.currentOptions.length === 0) return;
  const opt = state.currentOptions[state.cursorIndex];
  if (opt) handleUserReply(opt);
}

function classifyCustomText(text) {
  const lower = text.trim();
  if (/隨便|算了|嗯|喔|好吧|沒事|不講|睡了/.test(lower)) {
    return { tone: 'cold', heat: 10, cold: 26, os: '文字越短，殺傷力越冷' };
  }
  if (/憑什麼|幹嘛|到底|分手|神經|有病|滾|煩|爛|！|!|\?{2,}/.test(lower)) {
    return { tone: 'attack', heat: 26, cold: 10, os: '火藥味直接拉滿，正面硬剛！' };
  }
  if (/呵呵|厲害|棒|開心就好|打擾|恭喜/.test(lower)) {
    return { tone: 'sarcastic', heat: 18, cold: 16, os: '陰陽怪氣指數破表' };
  }
  if (/對不起|抱|愛你|想你|難過|委屈|在乎/.test(lower)) {
    return { tone: 'soft', heat: -10, cold: -12, os: '主動釋出善意，試圖融化冰山' };
  }
  return { tone: 'rational', heat: -6, cold: -8, os: '試圖拉回理性對話的節奏' };
}

function handleUserReply(choice) {
  if (state.isWaitingReply) return;
  state.isWaitingReply = true;

  appendChatMessage('user', choice.text);
  state.tonesUsed.push(choice.tone);
  state.heat += choice.heat;
  state.cold += choice.cold;

  const p2Dmg = choice.tone === 'attack' || choice.tone === 'sarcastic' ? 28 : choice.tone === 'cold' ? 18 : 8;
  state.p2Hp -= p2Dmg;
  updateMeters();

  const dmgLabel = choice.tone === 'cold' ? `+${choice.cold} ICE!` : choice.heat > 0 ? `-${p2Dmg} HP!` : 'HEAL +10';
  triggerAttackAnim('p1', dmgLabel, choice.text);

  if (choice.tone === 'attack') triggerCallout('CRITICAL HIT!');
  else if (choice.tone === 'cold') triggerCallout('ICE GUARD!');

  if (choice.os) {
    els.innerOsText.textContent = choice.os;
    els.innerOsBanner.classList.remove('hidden');
  }

  const partnerSign = getSignById(state.partnerSignId);
  els.chatPartnerStatus.textContent = `2P ${partnerSign.symbol} ${partnerSign.name} 正在輸入反擊招式...`;
  showTypingIndicator();

  const pool = partnerSign.replies[choice.tone] || partnerSign.replies.rational;
  const replyText = pool[state.round % pool.length];

  setTimeout(() => {
    removeTypingIndicator();
    appendChatMessage('partner', replyText);

    const p1Dmg = choice.tone === 'soft' || choice.tone === 'rational' ? 6 : 24;
    state.p1Hp -= p1Dmg;
    updateMeters();
    triggerAttackAnim('p2', `-${p1Dmg} HP!`, replyText);

    els.chatPartnerStatus.textContent =
      state.cold >= 70
        ? `2P ${partnerSign.symbol} ${partnerSign.name} 已讀（冷戰防禦中）`
        : `2P ${partnerSign.symbol} ${partnerSign.name} 線上`;

    state.round++;
    state.isWaitingReply = false;

    if (state.round >= state.maxRounds) {
      triggerCallout('K.O.!');
      els.chatControls.classList.add('hidden');
      els.chatFinishBar.classList.remove('hidden');
      appendSystemMessage('── K.O.! 對戰結束，點擊下方查看戰報 & 少甫老師毒舌評語 ──');
    } else {
      triggerCallout(`ROUND ${state.round + 1}!`);
      renderRoundOptions();
    }
  }, 950);
}

function showFinalReport() {
  const mySign = getSignById(state.mySignId);
  const partnerSign = getSignById(state.partnerSignId);
  const stage = getStageById(state.stageId);
  const scenario = getScenarioById(state.scenarioId);

  const report = analyzeFight({
    mySign,
    partnerSign,
    stage,
    scenario,
    heat: state.heat,
    cold: state.cold,
    tonesUsed: state.tonesUsed
  });
  state.lastReport = report;

  applySprite(els.resP1Sprite, state.mySignId, state.myGender);
  applySprite(els.resP2Sprite, state.partnerSignId, state.partnerGender);
  els.resMySign.textContent = `${mySign.symbol} ${mySign.name}`;
  els.resPartnerSign.textContent = `${partnerSign.symbol} ${partnerSign.name}`;
  els.resContextTag.textContent = `${stage.yearsLabel}｜導火線：${scenario.title}`;
  els.resVerdictTitle.textContent = report.verdictTitle;
  els.resVerdictSub.textContent = report.verdictSub;

  els.resDamageScore.textContent = report.damageScore;
  els.resDamageBar.style.width = `${report.damageScore}%`;
  els.resDamageTag.textContent = report.damageTag;

  els.resColdScore.textContent = report.coldScore;
  els.resColdBar.style.width = `${report.coldScore}%`;
  els.resColdTag.textContent = report.coldTag;

  els.resBlindspot.textContent = report.blindSpot;
  els.resReconcile.textContent = report.reconcileAdvice;
  els.resMagicLine.textContent = report.magicLine;
  els.resShaofuQuote.textContent = report.shaofuQuote;

  els.copyToast.classList.add('hidden');
  switchScreen('result');
}

// Game Boy Physical Console Controls across all 3 screens
function cycleActiveSign(delta) {
  const id = state.activeSlot === 'p1' ? state.mySignId : state.partnerSignId;
  const idx = getSignIndex(id);
  const next = ZODIAC_SIGNS[(idx + delta + ZODIAC_SIGNS.length) % ZODIAC_SIGNS.length].id;
  if (state.activeSlot === 'p1') state.mySignId = next;
  else state.partnerSignId = next;
  renderSetup();
}

function handlePadDirection(deltaRow, deltaCol) {
  if (screens.setup.classList.contains('active')) {
    cycleActiveSign(deltaRow * 4 + deltaCol);
  } else if (screens.chat.classList.contains('active')) {
    moveCursor(deltaRow !== 0 ? deltaRow : deltaCol);
  }
}

function handlePadA() {
  if (screens.setup.classList.contains('active')) {
    startChatSimulation();
  } else if (screens.chat.classList.contains('active')) {
    if (!els.chatFinishBar.classList.contains('hidden')) {
      showFinalReport();
    } else {
      fireSelectedOption();
    }
  } else if (screens.result.classList.contains('active')) {
    startChatSimulation();
  }
}

function handlePadB() {
  if (screens.setup.classList.contains('active')) {
    els.btnRandom.click();
  } else if (screens.chat.classList.contains('active')) {
    if (state.isWaitingReply || state.currentOptions.length === 0) return;
    state.cursorIndex = Math.floor(Math.random() * state.currentOptions.length);
    updateCursorHighlight();
    fireSelectedOption();
  } else if (screens.result.classList.contains('active')) {
    switchScreen('setup');
  }
}

function handlePadSelect() {
  if (screens.setup.classList.contains('active')) {
    state.activeSlot = state.activeSlot === 'p1' ? 'p2' : 'p1';
    renderSetup();
  } else {
    switchScreen('setup');
  }
}

function handlePadStart() {
  if (screens.setup.classList.contains('active')) {
    startChatSimulation();
  } else if (screens.chat.classList.contains('active')) {
    if (!els.chatFinishBar.classList.contains('hidden')) showFinalReport();
    else fireSelectedOption();
  } else if (screens.result.classList.contains('active')) {
    startChatSimulation();
  }
}

els.padUp.addEventListener('click', () => handlePadDirection(-1, 0));
els.padDown.addEventListener('click', () => handlePadDirection(1, 0));
els.padLeft.addEventListener('click', () => handlePadDirection(0, -1));
els.padRight.addEventListener('click', () => handlePadDirection(0, 1));
els.padA.addEventListener('click', handlePadA);
els.padB.addEventListener('click', handlePadB);
els.padSelect.addEventListener('click', handlePadSelect);
els.padStart.addEventListener('click', handlePadStart);

document.addEventListener('keydown', (e) => {
  if (!screens.chat.classList.contains('active')) return;
  if (document.activeElement === els.customReplyInput) return;
  if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    e.preventDefault();
    moveCursor(-1);
  } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
    e.preventDefault();
    moveCursor(1);
  } else if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    handlePadA();
  }
});

// Setup & Result Events
els.btnRandom.addEventListener('click', () => {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  state.mySignId = pick(ZODIAC_SIGNS).id;
  state.partnerSignId = pick(ZODIAC_SIGNS).id;
  state.myGender = Math.random() > 0.5 ? 'male' : 'female';
  state.partnerGender = Math.random() > 0.5 ? 'male' : 'female';
  state.stageId = pick(RELATIONSHIP_STAGES).id;
  state.scenarioId = pick(SCENARIOS).id;
  renderSetup();
});

els.btnStartChat.addEventListener('click', startChatSimulation);
els.btnBackSetup.addEventListener('click', () => switchScreen('setup'));

els.btnSendCustom.addEventListener('click', () => {
  const text = els.customReplyInput.value.trim();
  if (!text || state.isWaitingReply) return;
  els.customReplyInput.value = '';
  const analyzed = classifyCustomText(text);
  handleUserReply({ text, ...analyzed });
});

els.customReplyInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    els.btnSendCustom.click();
  }
});

els.btnViewReport.addEventListener('click', showFinalReport);

els.btnDownloadCard.addEventListener('click', () => {
  if (!state.lastReport) return;
  generateAndDownloadShareCard({
    mySign: getSignById(state.mySignId),
    myGender: state.myGender,
    myIndex: getSignIndex(state.mySignId),
    partnerSign: getSignById(state.partnerSignId),
    partnerGender: state.partnerGender,
    partnerIndex: getSignIndex(state.partnerSignId),
    stage: getStageById(state.stageId),
    scenario: getScenarioById(state.scenarioId),
    report: state.lastReport
  });
});

els.btnCopyText.addEventListener('click', async () => {
  if (!state.lastReport) return;
  const mySign = getSignById(state.mySignId);
  const partnerSign = getSignById(state.partnerSignId);
  const stage = getStageById(state.stageId);
  const scenario = getScenarioById(state.scenarioId);
  const r = state.lastReport;

  const shareText = [
    `🔥【十二星座吵架模擬器】K.O.戰報`,
    `${mySign.symbol} ${mySign.name} VS ${partnerSign.symbol} ${partnerSign.name}（${stage.yearsLabel}）`,
    `導火線：${scenario.title}`,
    `💥 吵架破壞力：${r.damageScore}%（${r.verdictTitle}）`,
    `🧊 冷戰傾向：${r.coldScore}%（${r.coldTag}）`,
    `🕶️ 少甫老師毒舌評語：「${r.shaofuQuote}」`,
    `💬 找少甫老師官方 LINE：https://lin.ee/o7Mjj3o`,
    `🌐 少甫老師網站：https://selfus.wordpress.com`,
    `#十二星座吵架模擬器 #街頭霸王星座對戰`
  ].join('\n');

  try {
    await navigator.clipboard.writeText(shareText);
    els.copyToast.classList.remove('hidden');
  } catch {
    alert(shareText);
  }
});

els.btnReplaySame.addEventListener('click', startChatSimulation);
els.btnResetAll.addEventListener('click', () => switchScreen('setup'));

// Init: render immediately then swap in transparent-keyed sprite sheets
renderSetup();
Promise.all([
  loadTransparentSheet('./assets/zodiac-male-sheet.jpg'),
  loadTransparentSheet('./assets/zodiac-female-sheet.jpg')
]).then(([maleDataUrl, femaleDataUrl]) => {
  state.sheets.male = maleDataUrl;
  state.sheets.female = femaleDataUrl;
  renderSetup();
  if (screens.chat.classList.contains('active')) {
    applySprite(els.arenaP1Sprite, state.mySignId, state.myGender);
    applySprite(els.arenaP2Sprite, state.partnerSignId, state.partnerGender);
  }
  if (screens.result.classList.contains('active')) {
    applySprite(els.resP1Sprite, state.mySignId, state.myGender);
    applySprite(els.resP2Sprite, state.partnerSignId, state.partnerGender);
  }
});
