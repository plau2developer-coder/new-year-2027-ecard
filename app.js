/**
 * Interactive 2027 New Year Greeting E-Card — Codebar & Codeking
 * Features:
 *  - Dynamic URL personalization (?name=CHAN+Wing+Kai&lang=zh)
 *  - Bilingual support: English (en) & Traditional Chinese (zh)
 *  - 4-Screen Interactive Journey (Landing -> Interactive Action -> Reveal -> Viral Sharing)
 *  - Touch-triggered WebGL/PixiJS fireworks, sparklers & balloons
 *  - Barcode Scan Fortune mechanic ('3212 1999' & '0404 1855')
 *  - Viral Sharing Loop (WhatsApp, LINE, WeChat, Copy Link)
 */
(function () {
  const DEFAULT_SENDER = 'Codebar & Codeking';
  const PUBLIC_BASE_URL = 'https://plau2developer-coder.github.io/new-year-2027-ecard/';
  const REQUIRED_SPARKS = 5;

  // Bilingual UI Copy Dictionary (English + Traditional Chinese)
  const I18N = {
    en: {
      htmlLang: 'en',
      docTitle: (name) => `A 2027 New Year Surprise from ${name}!`,
      topFortune: 'Fortune',
      ribbonEyebrow: 'YEAR OF THE GOAT • 2027',
      landingRibbonHtml: (name) =>
        `A 2027 Surprise from<br /><span class="sender-name-slot">${escapeHtml(name)}</span>!`,
      openSurprise: 'TAP TO OPEN SURPRISE!',
      soundOnLabel: 'Sound On – 2027 New Year Celebration',
      soundMutedLabel: 'Sound Muted – Tap to Enable Celebration SFX',
      interactiveHeadingHtml: 'Tap Sparklers &amp;<br />Party Poppers!',
      badgePop: 'Pop!',
      badgeBlast: 'Blast!',
      energyProgress: (n, max) => `${n} / ${max} Fireworks Ignited`,
      energyReady: '✨ Ready for 2027 Grand Reveal!',
      ignitePrompt: '🎵 Tap to Ignite Fireworks 🎵',
      igniteReady: '✨ Reveal 2027 Greeting! ✨',
      microTip: "Tip: Tap either character's barcode to scan your 2027 fortune!",
      zodiacPill: 'YEAR OF THE GOAT',
      revealHeadlineHtml: 'HAPPY NEW YEAR<br /><span class="year-gold">2027!</span>',
      skyTapCue: '✨ Tap sky to launch fireworks',
      scrollFromHtml: (name) =>
        `Best Wishes from <strong class="sender-name-slot">${escapeHtml(name)}</strong>!`,
      scrollBlessing: 'Health, Prosperity & Joy in 2027!',
      gotoShare: 'Personalise & share →',
      scanCodebar: 'Scan 3212 1999',
      scanCodeking: 'Scan 0404 1855',
      replayBtn: '↻ Replay',
      shareBadge: 'CREATE YOUR PERSONALIZED E-CARD',
      shareHeadingHtml: 'Send Your Own<br />2027 Greeting!',
      inputLabel: 'Enter your name:',
      inputPlaceholder: 'Name (e.g. Chan Tai Man)',
      livePreviewHtml: (name) =>
        `Preview: <strong>A 2027 Surprise from <span id="preview-name-live">${escapeHtml(name)}</span>!</strong>`,
      shareWhatsApp: 'Share on WhatsApp',
      copyLink: 'Copy Greeting Link',
      shareLine: 'LINE',
      shareWeChat: 'WeChat',
      previewCard: 'Preview Card',
      speechBubble: 'Spread the 2027 Blessings!',
      luckyNumbersLabel: '2027 LUCKY NUMBERS',
      luckyColorLabel: 'Lucky Color:',
      auspiciousVibeLabel: 'Auspicious Vibe:',
      drawNewFortune: 'Draw New Fortune',
      scanSwitchBtn: (code) => `Scan ${code}`,
      toastCharged: '🎆 2027 Fireworks Charged! Launching Reveal...',
      toastWhatsApp: 'Opening WhatsApp share...',
      toastCopied: '🎉 Personalized 2027 link copied!',
      toastLine: 'Opening LINE share...',
      toastWeChat: '💬 Link copied — paste in WeChat to share!',
      toastPreview: (name) => `Previewing card from ${name}!`,
      toastLangSwitched: 'Switched to English',
      whatsappShareText: (_name, link) => link
    },
    zh: {
      htmlLang: 'zh-Hant',
      docTitle: (name) => `來自 ${name} 的 2027 新年驚喜！`,
      topFortune: '運程',
      ribbonEyebrow: '2027 喜氣羊年',
      landingRibbonHtml: (name) =>
        `來自 <span class="sender-name-slot">${escapeHtml(name)}</span> 的<br />2027 新年驚喜！`,
      openSurprise: '點擊開啟新年驚喜！',
      soundOnLabel: '音效已開啟 – 2027 新年慶典',
      soundMutedLabel: '音效已靜音 – 點擊開啟慶祝音效',
      interactiveHeadingHtml: '點擊仙女棒與<br />派對拉炮！',
      badgePop: '開瓶！',
      badgeBlast: '拉炮！',
      energyProgress: (n, max) => `已點燃 ${n} / ${max} 發煙花`,
      energyReady: '✨ 準備好迎接 2027 壓軸驚喜！',
      ignitePrompt: '🎵 點擊燃放璀璨煙花 🎵',
      igniteReady: '✨ 揭曉 2027 新年祝福！ ✨',
      microTip: '小提示：點擊角色身上的條碼，掃描你的 2027 專屬運程！',
      zodiacPill: '2027 喜氣羊年',
      revealHeadlineHtml: '新年快樂<br /><span class="year-gold">2027！</span>',
      skyTapCue: '✨ 點擊夜空綻放煙花',
      scrollFromHtml: (name) =>
        `來自 <strong class="sender-name-slot">${escapeHtml(name)}</strong> 的誠摯祝福！`,
      scrollBlessing: '祝您 2027 身體健康、萬事如意、喜樂常伴！',
      gotoShare: '加名送畀朋友 →',
      scanCodebar: '掃描 3212 1999',
      scanCodeking: '掃描 0404 1855',
      replayBtn: '↻ 重播',
      shareBadge: '製作你的專屬電子賀卡',
      shareHeadingHtml: '送上你的專屬<br />2027 新年祝福！',
      inputLabel: '輸入你的名字：',
      inputPlaceholder: '請輸入名字（例如：陳大文 / Chan Tai Man）',
      livePreviewHtml: (name) =>
        `預覽：<strong>來自 <span id="preview-name-live">${escapeHtml(name)}</span> 的 2027 新年驚喜！</strong>`,
      shareWhatsApp: '經 WhatsApp 分享',
      copyLink: '複製專屬賀卡連結',
      shareLine: 'LINE',
      shareWeChat: '微信',
      previewCard: '預覽賀卡',
      speechBubble: '將 2027 的祝福傳遞出去！',
      luckyNumbersLabel: '2027 幸運號碼',
      luckyColorLabel: '幸運色：',
      auspiciousVibeLabel: '好運指數：',
      drawNewFortune: '再抽一籤',
      scanSwitchBtn: (code) => `掃描 ${code}`,
      toastCharged: '🎆 2027 煙花能量集滿！即將揭曉祝福...',
      toastWhatsApp: '正在開啟 WhatsApp 分享...',
      toastCopied: '🎉 已複製專屬 2027 賀卡連結！',
      toastLine: '正在開啟 LINE 分享...',
      toastWeChat: '💬 已複製連結 — 可直接貼到微信分享！',
      toastPreview: (name) => `正在預覽來自 ${name} 的賀卡！`,
      toastLangSwitched: '已切換為繁體中文',
      whatsappShareText: (_name, link) => link
    }
  };

  // Bilingual Barcode Fortune Library matching Codebar (3212 1999) & Codeking (0404 1855)
  const FORTUNE_BANK = {
    '3212 1999': {
      character: 'Codebar',
      avatar: 'assets/codebar.png?v=2',
      switchTo: '0404 1855',
      en: {
        badge: "CODEBAR'S SPARK FORTUNE",
        fortunes: [
          {
            title: 'Radiant Momentum in 2027',
            message: 'Codebar ignites your Year of the Goat with playful breakthroughs, joyful travels, and bright new friendships!',
            numbers: ['07', '19', '27', '32', '88'],
            color: 'Sky Blue',
            vibe: '★★★★★'
          },
          {
            title: 'Lucky Spark of Creativity',
            message: 'Every bold idea you tap into this year lights up like midnight fireworks. Trust your curiosity and leap ahead!',
            numbers: ['03', '12', '21', '27', '99'],
            color: 'Golden Yellow',
            vibe: '★★★★★'
          },
          {
            title: 'Unboxed Joy & Surprises',
            message: 'Unexpected good news is wrapped and on its way to you this spring. Keep your smile wide and your heart light!',
            numbers: ['08', '16', '27', '32', '68'],
            color: 'Midnight Navy',
            vibe: '★★★★★'
          }
        ]
      },
      zh: {
        badge: 'CODEBAR 閃耀幸運籤',
        fortunes: [
          {
            title: '2027 活力全開・好運連連',
            message: 'Codebar 為你的喜氣羊年點亮靈感火花，新一年充滿驚喜突破、開心旅程與滿滿正能量！',
            numbers: ['07', '19', '27', '32', '88'],
            color: '天空藍',
            vibe: '★★★★★'
          },
          {
            title: '靈感迸發・創意大豐收',
            message: '每一個大膽的新想法都將如午夜煙花般耀眼綻放，保持好奇心，勇敢向前躍進！',
            numbers: ['03', '12', '21', '27', '99'],
            color: '璀璨金',
            vibe: '★★★★★'
          },
          {
            title: '驚喜開箱・喜事敲門',
            message: '意想不到的好消息正悄悄包裝送來，保持燦爛笑容，迎接滿滿幸福與好運時刻！',
            numbers: ['08', '16', '27', '32', '68'],
            color: '午夜藍',
            vibe: '★★★★★'
          }
        ]
      }
    },
    '0404 1855': {
      character: 'Codeking',
      avatar: 'assets/codeking.png?v=2',
      switchTo: '3212 1999',
      en: {
        badge: "CODEKING'S ROYAL BLESSING",
        fortunes: [
          {
            title: 'Golden Ingot Prosperity',
            message: 'Codeking crowns your 2027 with abundant wealth, career milestones, and smooth sailing across every endeavor!',
            numbers: ['04', '18', '27', '55', '88'],
            color: 'Golden Yellow',
            vibe: '★★★★★'
          },
          {
            title: 'Harmony, Health & Longevity',
            message: 'The Year of the Goat brings peaceful strength, glowing vitality, and warm celebrations with the people you cherish most.',
            numbers: ['04', '09', '27', '40', '66'],
            color: 'Deep Jade',
            vibe: '★★★★★'
          },
          {
            title: 'Royal Triumph & Good Fortune',
            message: 'Your patience and kindness bloom into remarkable rewards in 2027. Step forward with royal confidence!',
            numbers: ['05', '18', '27', '55', '98'],
            color: 'Rich Red',
            vibe: '★★★★★'
          }
        ]
      },
      zh: {
        badge: 'CODEKING 皇家祝福籤',
        fortunes: [
          {
            title: '金元寶滿載・財運亨通',
            message: 'Codeking 賜福 2027 事業更上一層樓、財源滾滾而來，事事順心如意！',
            numbers: ['04', '18', '27', '55', '88'],
            color: '璀璨金',
            vibe: '★★★★★'
          },
          {
            title: '身心安康・闔家幸福',
            message: '喜氣羊年為你帶來溫潤力量與滿滿元氣，與摯愛親友共享每個歡聚時刻。',
            numbers: ['04', '09', '27', '40', '66'],
            color: '翡翠綠',
            vibe: '★★★★★'
          },
          {
            title: '步步高陞・吉星高照',
            message: '你的堅持與善意將在 2027 綻放豐碩成果，以王者自信邁向輝煌新一年！',
            numbers: ['05', '18', '27', '55', '98'],
            color: '吉祥紅',
            vibe: '★★★★★'
          }
        ]
      }
    }
  };

  const state = {
    lang: 'en',
    senderName: DEFAULT_SENDER,
    currentScreen: 'landing',
    sparksCount: 0,
    unboxing: false,
    activeFortuneCode: '3212 1999',
    fortuneIndex: { '3212 1999': 0, '0404 1855': 0 }
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function t() {
    return I18N[state.lang] || I18N.en;
  }

  // DOM References
  const shellEl = document.getElementById('app-shell');
  const fxLayerEl = document.getElementById('fx-layer');
  const screens = {
    landing: document.getElementById('screen-landing'),
    interactive: document.getElementById('screen-interactive'),
    reveal: document.getElementById('screen-reveal'),
    share: document.getElementById('screen-share')
  };
  const stepDots = document.querySelectorAll('.step-dot');
  const langEnBtn = document.getElementById('lang-en-btn');
  const langZhBtn = document.getElementById('lang-zh-btn');
  const landingRibbonTitle = document.getElementById('landing-ribbon-title');
  const interactiveHeading = document.getElementById('interactive-heading');
  const revealHeadline = document.getElementById('reveal-headline');
  const scrollFromText = document.getElementById('scroll-from-text');
  const shareHeading = document.getElementById('share-heading');
  const livePreviewPill = document.getElementById('live-preview-pill');

  const soundTopBtn = document.getElementById('sound-toggle-top');
  const soundFooterBtn = document.getElementById('sound-cue-footer');
  const giftBoxBtn = document.getElementById('gift-box-btn');
  const openSurpriseBtn = document.getElementById('open-surprise-btn');
  const energyFill = document.getElementById('energy-meter-fill');
  const energyText = document.getElementById('energy-meter-text');
  const igniteBtn = document.getElementById('ignite-fireworks-btn');
  const tapHintEl = document.getElementById('tap-pointer-hint');
  const revealSkyEl = document.getElementById('reveal-sky');
  const gotoShareBtn = document.getElementById('goto-share-btn');
  const replayBtn = document.getElementById('replay-btn');

  // Share form elements
  const senderInput = document.getElementById('sender-input');
  const shareWhatsAppBtn = document.getElementById('share-whatsapp-btn');
  const copyLinkBtn = document.getElementById('copy-link-btn');
  const shareLineBtn = document.getElementById('share-line-btn');
  const shareWeChatBtn = document.getElementById('share-wechat-btn');
  const previewMineBtn = document.getElementById('preview-mine-btn');

  // Fortune Modal elements
  const fortuneModal = document.getElementById('fortune-modal');
  const fortuneBackdrop = document.getElementById('fortune-backdrop');
  const fortuneCloseBtn = document.getElementById('fortune-close-btn');
  const barcodeQuickBtn = document.getElementById('barcode-quick-btn');
  const fortuneCharImg = document.getElementById('fortune-char-img');
  const fortuneCodeText = document.getElementById('fortune-code-text');
  const fortuneBadge = document.getElementById('fortune-badge');
  const fortuneTitle = document.getElementById('fortune-title');
  const fortuneMessage = document.getElementById('fortune-message');
  const fortuneNumbers = document.getElementById('fortune-numbers');
  const fortuneColor = document.getElementById('fortune-color');
  const fortuneVibe = document.getElementById('fortune-vibe');
  const fortuneRescanBtn = document.getElementById('fortune-rescan-btn');
  const fortuneSwitchBtn = document.getElementById('fortune-switch-btn');

  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  /* =========================================================
     INITIALIZATION, LANGUAGE & URL PERSONALIZATION
  ========================================================= */
  function readParamsFromUrl() {
    let name = DEFAULT_SENDER;
    let lang = 'en';
    try {
      const params = new URLSearchParams(window.location.search);
      const rawName = params.get('name') || params.get('from');
      if (rawName && rawName.trim().length > 0) {
        name = rawName.trim().slice(0, 40);
      }
      const rawLang = (params.get('lang') || '').toLowerCase();
      if (rawLang.startsWith('zh') || rawLang === 'tc' || rawLang === 'hk' || rawLang === 'tw') {
        lang = 'zh';
      } else if (rawLang === 'en') {
        lang = 'en';
      }
    } catch (e) {
      // ignore malformed URL
    }
    return { name, lang };
  }

  function applySenderName(name) {
    const clean = (name || DEFAULT_SENDER).trim().slice(0, 40) || DEFAULT_SENDER;
    state.senderName = clean;
    renderLocalizedDynamicText();
  }

  function applyLanguage(lang, announce = false) {
    state.lang = lang === 'zh' ? 'zh' : 'en';
    const copy = t();

    document.documentElement.lang = copy.htmlLang;
    langEnBtn.classList.toggle('active', state.lang === 'en');
    langZhBtn.classList.toggle('active', state.lang === 'zh');

    // Static data-i18n labels
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (typeof copy[key] === 'string') {
        el.textContent = copy[key];
      }
    });

    // Multi-line HTML headings & placeholders
    interactiveHeading.innerHTML = copy.interactiveHeadingHtml;
    revealHeadline.innerHTML = copy.revealHeadlineHtml;
    shareHeading.innerHTML = copy.shareHeadingHtml;
    senderInput.placeholder = copy.inputPlaceholder;

    renderLocalizedDynamicText();
    updateSoundUI();
    updateEnergyUI();

    if (!fortuneModal.hidden) {
      renderFortuneContent(state.activeFortuneCode);
    }

    // Keep URL lang param synchronized without reload
    try {
      const url = new URL(window.location.href);
      if (state.lang === 'zh') {
        url.searchParams.set('lang', 'zh');
      } else {
        url.searchParams.delete('lang');
      }
      window.history.replaceState({}, '', url.toString());
    } catch (e) {
      // ignore restricted origin
    }

    if (announce) {
      showToast(copy.toastLangSwitched);
    }
  }

  function renderLocalizedDynamicText() {
    const copy = t();
    document.title = copy.htmlLang.startsWith('zh') ? '2027 新年驚喜！' : 'A 2027 New Year Surprise!';
    const query = new URLSearchParams(location.search);
    const recipient = (query.get('to') || query.get('recipient') || '').trim().slice(0,24);
    landingRibbonTitle.innerHTML = copy.landingRibbonHtml(state.senderName);
    landingRibbonTitle.style.overflowWrap="anywhere";
    landingRibbonTitle.style.fontSize = recipient.length + state.senderName.length > 18 ? "14px" : "";
    if (recipient) landingRibbonTitle.prepend((state.lang==='zh'?'致 ':'To ') + recipient + ' · ');
    scrollFromText.innerHTML = copy.scrollFromHtml(state.senderName);
    const previewName = senderInput.value.trim() || state.senderName;
    livePreviewPill.innerHTML = copy.livePreviewHtml(previewName);
  }

  function buildPersonalizedUrl(name) {
    const clean = (name || state.senderName || DEFAULT_SENDER).trim().slice(0, 40) || DEFAULT_SENDER;
    try {
      const url = new URL(PUBLIC_BASE_URL);
      url.searchParams.set('name', clean);
      if (window.cardStats) url.searchParams.set('gen', window.cardStats.next);
      if (state.lang === 'zh') {
        url.searchParams.set('lang', 'zh');
      } else {
        url.searchParams.delete('lang');
      }
      return url.toString();
    } catch (e) {
      const langSuffix = state.lang === 'zh' ? '&lang=zh' : '';
      return `${PUBLIC_BASE_URL}?name=${encodeURIComponent(clean)}${langSuffix}&gen=${window.cardStats?.next ?? 1}`;
    }
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('visible');
    }, 2400);
  }

  /* =========================================================
     SOUND UI SYNC
  ========================================================= */
  function updateSoundUI() {
    const on = window.FestiveAudio.isEnabled();
    const copy = t();
    soundTopBtn.querySelector('.sound-icon').textContent = on ? '🔊' : '🔇';
    soundFooterBtn.querySelector('.sound-cue-icon').textContent = on ? '🔊' : '🔇';
    soundFooterBtn.querySelector('.sound-cue-label').textContent = on
      ? copy.soundOnLabel
      : copy.soundMutedLabel;
  }

  /* =========================================================
     NAVIGATION BETWEEN THE 4 SCREENS
  ========================================================= */
  let openedGift = false;
  function goToScreen(target) {
    if (!screens[target]) return;
    state.currentScreen = target;
    shellEl.setAttribute('data-screen', target);

    Object.keys(screens).forEach((key) => {
      screens[key].classList.toggle('active', key === target);
    });

    stepDots.forEach((dot) => {
      dot.classList.toggle('active', dot.dataset.goto === target);
    });

    if (target === 'reveal') {
      if (openedGift && state.sparksCount >= REQUIRED_SPARKS) window.cardStats?.complete();
      window.FestiveFX.launchFireworkShow(true);
      window.FestiveAudio.playFanfare();
    } else {
      window.FestiveFX.launchFireworkShow(false);
    }

    if (target === 'landing') {
      openedGift = false;
      giftBoxBtn.classList.remove('unboxing');
      state.unboxing = false;
    }

    if (target === 'interactive') {
      updateEnergyUI();
    }

    if (target === 'share') {
      renderLocalizedDynamicText();
    }
  }

  function triggerCharacterCheer(selector) {
    const els = document.querySelectorAll(selector || '.screen.active .character-rig');
    els.forEach((el) => {
      el.classList.remove('bounce-cheer');
      void el.offsetWidth;
      el.classList.add('bounce-cheer');
    });
  }

  /* =========================================================
     SCREEN 1: GIFT UNBOXING
  ========================================================= */
  function handleUnbox() {
    if (state.unboxing) return;
    state.unboxing = true;
    giftBoxBtn.classList.add('unboxing');
    window.FestiveAudio.playUnbox();
    triggerCharacterCheer('.screen-landing .character-rig');

    const rect = giftBoxBtn.getBoundingClientRect();
    const pos = window.FestiveFX.getLocalCoords(rect.left + rect.width / 2, rect.top + rect.height / 2);
    window.FestiveFX.spawnConfetti(pos.x, pos.y, 52);
    window.FestiveFX.spawnFirework(pos.x, pos.y - 40, { count: 36, power: 4.5 });

    setTimeout(() => {
      state.sparksCount = 0;
      updateEnergyUI();
      openedGift = true;
      goToScreen('interactive');
    }, 680);
  }

  /* =========================================================
     SCREEN 2: TOUCH-TRIGGERED SPARKLERS, POPPERS & BALLOONS
  ========================================================= */
  function updateEnergyUI() {
    const copy = t();
    const clamped = Math.min(state.sparksCount, REQUIRED_SPARKS);
    const pct = Math.round((clamped / REQUIRED_SPARKS) * 100);
    energyFill.style.width = `${pct}%`;

    if (clamped >= REQUIRED_SPARKS) {
      energyText.textContent = copy.energyReady;
      igniteBtn.classList.add('ready-reveal');
      igniteBtn.innerHTML = `<span>${copy.igniteReady}</span>`;
    } else {
      energyText.textContent = copy.energyProgress(clamped, REQUIRED_SPARKS);
      igniteBtn.classList.remove('ready-reveal');
      igniteBtn.innerHTML = `<span>${copy.ignitePrompt}</span>`;
    }
  }

  function registerInteractiveTap(clientX, clientY, propType) {
    if (tapHintEl) tapHintEl.classList.add('hidden');
    const pos = window.FestiveFX.getLocalCoords(clientX, clientY);

    if (propType === 'sparkler') {
      window.FestiveAudio.playSparkler();
      window.FestiveFX.spawnSparklerSpray(pos.x, pos.y, 30);
      window.FestiveFX.spawnFirework(pos.x, Math.max(90, pos.y - 90), { count: 36, power: 4.4 });
    } else if (propType === 'champagne' || propType === 'popper') {
      window.FestiveAudio.playPopper();
      window.FestiveFX.spawnConfetti(pos.x, pos.y, 38);
      window.FestiveFX.spawnFirework(pos.x, Math.max(85, pos.y - 50), { count: 32, power: 4.2 });
    } else {
      window.FestiveAudio.playFirework();
      window.FestiveFX.spawnFirework(pos.x, pos.y, { count: 40, power: 4.6 });
    }

    triggerCharacterCheer('.screen-interactive .character-rig');

    if (state.sparksCount < REQUIRED_SPARKS) {
      state.sparksCount += 1;
      updateEnergyUI();
      if (state.sparksCount === REQUIRED_SPARKS) {
        showToast(t().toastCharged);
        setTimeout(() => {
          if (state.currentScreen === 'interactive') {
            goToScreen('reveal');
          }
        }, 950);
      }
    }
  }

  /* =========================================================
     BARCODE SCAN FORTUNE MODAL ('3212 1999' & '0404 1855')
  ========================================================= */
  function renderFortuneContent(code) {
    const normalized = FORTUNE_BANK[code] ? code : '3212 1999';
    const bank = FORTUNE_BANK[normalized];
    const loc = bank[state.lang] || bank.en;
    const reading = loc.fortunes[state.fortuneIndex[normalized] % loc.fortunes.length];

    fortuneCharImg.src = bank.avatar;
    fortuneCharImg.alt = `${bank.character} Fortune`;
    fortuneCodeText.textContent = normalized;
    fortuneBadge.textContent = loc.badge;
    fortuneTitle.textContent = reading.title;
    fortuneMessage.textContent = reading.message;
    fortuneColor.textContent = reading.color;
    fortuneVibe.textContent = reading.vibe;
    fortuneSwitchBtn.textContent = t().scanSwitchBtn(bank.switchTo);

    fortuneNumbers.innerHTML = '';
    reading.numbers.forEach((num) => {
      const ball = document.createElement('span');
      ball.className = 'lucky-ball';
      ball.textContent = num;
      fortuneNumbers.appendChild(ball);
    });
  }

  function openFortuneModal(code, advanceIndex = false) {
    const normalized = FORTUNE_BANK[code] ? code : '3212 1999';
    state.activeFortuneCode = normalized;
    const bank = FORTUNE_BANK[normalized];
    const count = bank.en.fortunes.length;

    if (advanceIndex) {
      state.fortuneIndex[normalized] = (state.fortuneIndex[normalized] + 1) % count;
    }

    renderFortuneContent(normalized);
    fortuneModal.hidden = false;
    window.FestiveAudio.playBarcodeScan();

    const dims = window.FestiveFX.getDimensions();
    window.FestiveFX.spawnSparklerSpray(dims.width * 0.5, dims.height * 0.38, 28);
  }

  function closeFortuneModal() {
    fortuneModal.hidden = true;
    window.FestiveAudio.playButton();
  }

  /* =========================================================
     VIRAL SHARING LOOP (WhatsApp, LINE, WeChat, Copy Link)
  ========================================================= */
  function getActiveShareName() {
    const typed = senderInput.value.trim();
    if (!typed) {senderInput.focus();showToast(t().inputLabel);}
    return typed;
  }

  function copyTextToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(successMsg);
      }).catch(() => {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (err) {
      showToast(text);
    }
    document.body.removeChild(ta);
  }

  /* =========================================================
     EVENT BINDINGS
  ========================================================= */
  function bindEvents() {
    // Language Switcher
    [langEnBtn, langZhBtn].forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.dataset.lang;
        if (nextLang !== state.lang) {
          window.FestiveAudio.playButton();
          applyLanguage(nextLang, true);
        }
      });
    });

    // Step dots
    stepDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        window.FestiveAudio.playButton();
        goToScreen(dot.dataset.goto);
      });
    });

    // Sound toggles
    [soundTopBtn, soundFooterBtn].forEach((btn) => {
      btn.addEventListener('click', () => {
        window.FestiveAudio.toggle();
        updateSoundUI();
      });
    });

    // Screen 1: Gift unboxing
    giftBoxBtn.addEventListener('click', handleUnbox);
    openSurpriseBtn.addEventListener('click', handleUnbox);

    // Landing sparkler tap Easter egg
    document.querySelectorAll('.screen-landing .acc-sparkler').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        window.FestiveAudio.playSparkler();
        const pos = window.FestiveFX.getLocalCoords(e.clientX, e.clientY);
        window.FestiveFX.spawnSparklerSpray(pos.x, pos.y, 26);
        triggerCharacterCheer('.landing-codebar');
      });
    });

    // Screen 2: Interactive props & Codebar's sparkler
    document.querySelectorAll('[data-prop]').forEach((propBtn) => {
      propBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        propBtn.classList.add('popped');
        setTimeout(() => propBtn.classList.remove('popped'), 220);
        const rect = propBtn.getBoundingClientRect();
        const cx = e.clientX || rect.left + rect.width / 2;
        const cy = e.clientY || rect.top + rect.height / 2;
        registerInteractiveTap(cx, cy, propBtn.dataset.prop);
      });
    });

    igniteBtn.addEventListener('click', () => {
      if (state.sparksCount >= REQUIRED_SPARKS) {
        window.FestiveAudio.playButton();
        goToScreen('reveal');
        return;
      }
      const dims = window.FestiveFX.getDimensions();
      const shellRect = shellEl.getBoundingClientRect();
      const rx = shellRect.left + dims.width * (0.22 + Math.random() * 0.56);
      const ry = shellRect.top + dims.height * (0.2 + Math.random() * 0.28);
      registerInteractiveTap(rx, ry, 'firework');
    });

    // Screen 3: Tap anywhere on night sky to launch custom fireworks
    revealSkyEl.addEventListener('click', (e) => {
      const pos = window.FestiveFX.getLocalCoords(e.clientX, e.clientY);
      window.FestiveAudio.playFirework();
      window.FestiveFX.spawnFirework(pos.x, pos.y, { count: 44, power: 5 });
      triggerCharacterCheer('.screen-reveal .character-rig');
    });

    gotoShareBtn.addEventListener('click', () => {
      window.FestiveAudio.playButton();
      goToScreen('share');
    });

    replayBtn.addEventListener('click', () => {
      window.FestiveAudio.playButton();
      state.sparksCount = 0;
      goToScreen('landing');
    });

    // Global Barcode Hotspots & Buttons ('3212 1999' & '0404 1855')
    document.querySelectorAll('[data-barcode]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openFortuneModal(btn.dataset.barcode, false);
      });
    });

    barcodeQuickBtn.addEventListener('click', () => {
      const nextCode = state.activeFortuneCode === '3212 1999' ? '0404 1855' : '3212 1999';
      openFortuneModal(nextCode, false);
    });

    fortuneCloseBtn.addEventListener('click', closeFortuneModal);
    fortuneBackdrop.addEventListener('click', closeFortuneModal);
    fortuneRescanBtn.addEventListener('click', () => {
      openFortuneModal(state.activeFortuneCode, true);
    });
    fortuneSwitchBtn.addEventListener('click', () => {
      const nextCode = FORTUNE_BANK[state.activeFortuneCode].switchTo;
      openFortuneModal(nextCode, false);
    });

    // Screen 4: Viral Sharing Form
    senderInput.addEventListener('input', () => {
      const typed = senderInput.value.trim();
      livePreviewPill.innerHTML = t().livePreviewHtml(typed || state.senderName);
    });

    shareWhatsAppBtn.addEventListener('click', () => {
      window.FestiveAudio.playButton();
      const name = getActiveShareName(); if(!name)return;
      const link = buildPersonalizedUrl(name);
      const text = t().whatsappShareText(name, link);
      window.cardStats?.share();
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
      showToast(t().toastWhatsApp);
    });

    copyLinkBtn.addEventListener('click', () => {
      window.FestiveAudio.playButton();
      const name = getActiveShareName(); if(!name)return;
      const link = buildPersonalizedUrl(name);
      copyTextToClipboard(link, t().toastCopied);
      const dims = window.FestiveFX.getDimensions();
      window.FestiveFX.spawnConfetti(dims.width * 0.5, dims.height * 0.45, 28);
    });

    shareLineBtn.addEventListener('click', () => {
      window.FestiveAudio.playButton();
      const name = getActiveShareName(); if(!name)return;
      const link = buildPersonalizedUrl(name);
      window.open(`https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(link)}`, '_blank', 'noopener,noreferrer');
      showToast(t().toastLine);
    });

    shareWeChatBtn.addEventListener('click', () => {
      window.FestiveAudio.playButton();
      const name = getActiveShareName(); if(!name)return;
      const link = buildPersonalizedUrl(name);
      copyTextToClipboard(link, t().toastWeChat);
    });

    previewMineBtn.addEventListener('click', () => {
      window.FestiveAudio.playUnbox();
      const name = getActiveShareName(); if(!name)return;

      try {
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.delete('to');nextUrl.searchParams.delete('recipient');
        nextUrl.searchParams.set('name', name);
        if (state.lang === 'zh') {
          nextUrl.searchParams.set('lang', 'zh');
        } else {
          nextUrl.searchParams.delete('lang');
        }
        window.history.replaceState({}, '', nextUrl.toString());
      } catch (e) {
        // file:// or restricted origin
      }
      applySenderName(name);
      state.sparksCount = 0;
      goToScreen('landing');
      showToast(t().toastPreview(name));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !fortuneModal.hidden) {
        closeFortuneModal();
      }
    });
  }

  /* =========================================================
     BOOT
  ========================================================= */
  function boot() {
    const initial = readParamsFromUrl();
    state.senderName = initial.name;
    applyLanguage(initial.lang, false);
    window.FestiveFX.init(fxLayerEl);
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
