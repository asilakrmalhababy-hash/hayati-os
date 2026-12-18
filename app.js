const STORAGE_KEY = 'hayati_os_v1_state';

    const RANKS = [
      { minLvl: 1,   name: 'مبتدئ',         tier: 'برونز',       color: '#cd7f32' },
      { minLvl: 5,   name: 'منضبط',         tier: 'فضي',         color: '#cbd5e1' },
      { minLvl: 12,  name: 'مثابر',         tier: 'ذهبي',        color: '#f59e0b' },
      { minLvl: 20,  name: 'فارس',          tier: 'بلاتيني',     color: '#38bdf8' },
      { minLvl: 30,  name: 'قائد',          tier: 'ماسي',        color: '#a855f7' },
      { minLvl: 45,  name: 'جنرال',         tier: 'نخبة',        color: '#22d3ee' },
      { minLvl: 60,  name: 'تاج الانضباط',  tier: 'التاج',       color: '#fbbf24' },
      { minLvl: 75,  name: 'القاهر',        tier: 'قاهر',        color: '#f43f5e' },
      { minLvl: 90,  name: 'إمبراطور',      tier: 'خالد',        color: '#ec4899' },
      { minLvl: 100, name: 'الأسطورة',      tier: 'القمة 100+',  color: '#fde047' }
    ];

    const THEMES = [
      { id: 'obsidian', name: 'الظل الذهبي',     reqType: 'level',  reqVal: 1,   reqLabel: 'افتراضي',        swatch: 'linear-gradient(135deg,#090d16,#f59e0b)' },
      { id: 'pearl',    name: 'فيروزي هادئ',     reqType: 'level',  reqVal: 1,   reqLabel: 'افتراضي',        swatch: 'linear-gradient(135deg,#0f766e,#2dd4bf)' },
      { id: 'sky',      name: 'سماء الفجر',      reqType: 'level',  reqVal: 5,   reqLabel: 'المستوى 5',      swatch: 'linear-gradient(135deg,#05121d,#0ea5e9,#7dd3fc)' },
      { id: 'titanium', name: 'رمادي تيتانيوم',  reqType: 'level',  reqVal: 10,  reqLabel: 'المستوى 10',     swatch: 'linear-gradient(135deg,#0b0f17,#94a3b8,#e2e8f0)' },
      { id: 'emerald',  name: 'الزمرد الملكي',   reqType: 'level',  reqVal: 18,  reqLabel: 'المستوى 18',     swatch: 'linear-gradient(135deg,#04130f,#10b981)' },
      { id: 'mint',     name: 'نعناعي فريش',     reqType: 'level',  reqVal: 25,  reqLabel: 'المستوى 25',     swatch: 'linear-gradient(135deg,#041413,#2dd4bf,#6ee7b7)' },
      { id: 'ocean',    name: 'الأزرق الليلي',   reqType: 'level',  reqVal: 32,  reqLabel: 'المستوى 32',     swatch: 'linear-gradient(135deg,#050e1c,#38bdf8)' },
      { id: 'bronze',   name: 'برونزي عتيق',     reqType: 'level',  reqVal: 40,  reqLabel: 'المستوى 40',     swatch: 'linear-gradient(135deg,#140d07,#d97706,#fdba74)' },
      { id: 'desert',   name: 'عنبر الصحراء',    reqType: 'boss',   reqVal: 10,  reqLabel: 'اهزم 10 زعماء',  swatch: 'linear-gradient(135deg,#140b06,#f97316)' },
      { id: 'lavender', name: 'بنفسجي ملكي',     reqType: 'level',  reqVal: 55,  reqLabel: 'المستوى 55',     swatch: 'linear-gradient(135deg,#0c0616,#a855f7)' },
      { id: 'rosegold', name: 'ذهبي وردي',       reqType: 'level',  reqVal: 65,  reqLabel: 'المستوى 65',     swatch: 'linear-gradient(135deg,#15090e,#fb7185,#fcd34d)' },
      { id: 'crimson',  name: 'ياقوتي فخم',      reqType: 'streak', reqVal: 45,  reqLabel: 'سلسلة 45 يوم',   swatch: 'linear-gradient(135deg,#13060a,#f43f5e)' },
      { id: 'cyber',    name: 'التكتيكي نيون',   reqType: 'level',  reqVal: 80,  reqLabel: 'المستوى 80',     swatch: 'linear-gradient(135deg,#070513,#22d3ee,#e879f9)' },
      { id: 'carbon',   name: 'جرافيت كربوني',   reqType: 'level',  reqVal: 100, reqLabel: 'المستوى 100',    swatch: 'linear-gradient(135deg,#0a0a0a,#eab308)' }
    ];

    const CARD_STYLES = [
      { id: 'glass',    name: 'زجاجي (Glassmorphism)', reqLvl: 1 },
      { id: 'tactical', name: 'تكتيكي بحواف حادة',     reqLvl: 15 },
      { id: 'soft',     name: 'ناعم مستدير فاخر',       reqLvl: 35 }
    ];

    const PERSONAS = [
      { id: 'friend',   name: 'الصديق التحفيزي',      desc: 'ودود وقريب منك، يشجعك بلهجة طبيعية وبسيطة.',           reqLvl: 1 },
      { id: 'coach',    name: 'المدرب الصارم',        desc: 'مباشر بدون مجاملة، يواجهك بتقصيرك ويطالبك بالفعل.',     reqLvl: 12 },
      { id: 'sage',     name: 'الحكيم الهادئ',        desc: 'كلام متزن يعطيك سكينة وبصيرة وترتيب أفكار.',            reqLvl: 25 },
      { id: 'tactical', name: 'القائد التكتيكي',      desc: 'أسلوب غرف العمليات: خطط ومهمات واستهداف فوري.',         reqLvl: 45 },
      { id: 'philosopher', name: 'الأستاذ الفيلسوف',  desc: 'يربط يومك بمعنى عميق وعادات طويلة المدى.',              reqLvl: 70 },
      { id: 'legend',   name: 'الظل الملكي (100+)',   desc: 'شخصية القمة النادرة، هيبة وتشجيع نخبوي للأبطال فقط.',   reqLvl: 100 }
    ];

    const DEFAULT_STATE = {
      userName: 'اصيل',
      xp: 0,
      todayXp: 0,
      streak: 1,
      shields: 1,
      crates: 1,
      bossKills: 0,
      focusMinutesTotal: 0,
      focusSessions: 0,
      booksFinished: 0,
      mode: 'dark',
      theme: 'obsidian',
      cardStyle: 'glass',
      glow: true,
      sound: true,
      hardcoreFocus: true,
      autoPenalty: true,
      resetHour: 2,
      lastLogicalDay: '',
      penalizedToday: [],
      notifiedToday: [],
      persona: 'friend',
      aiProvider: 'local',
      aiApiKey: '',
      mirrorDays: 90,
      aiMemory: { lastTopic: 'greeting', lastTaskId: null, lastPrayerKey: null },
      boss: {
        title: 'إضافة منتجات Original Store للكتالوج',
        hp: 100,
        maxHp: 100,
        defeatedToday: false
      },
      tasks: [
        { id: 't1', title: 'ترتيب المحل وتجهيز البضاعة', category: 'محل', time: '09:00', difficulty: 'عادي', xp: 30, done: false, recurring: true, postpones: 0 },
        { id: 't2', title: 'تنظيف سريع للغرفة أو المحل', category: 'تنظيف', time: '11:00', difficulty: 'عادي', xp: 25, done: false, recurring: true, postpones: 0 },
        { id: 't3', title: 'قراءة 15 دقيقة من كتابك الحالي', category: 'قراءة', time: '16:30', difficulty: 'متوسط', xp: 35, done: false, recurring: true, postpones: 0 },
        { id: 't4', title: 'جلسة دراسة أو تطوير برمجي', category: 'دراسة', time: '20:00', difficulty: 'صعب', xp: 60, done: false, recurring: true, postpones: 2 },
        { id: 't5', title: 'ورد القرآن الكريم اليومي', category: 'قرآن', time: '05:30', difficulty: 'متوسط', xp: 45, done: false, recurring: true, postpones: 0 }
      ],
      prayers: {
        date: '2026-12-17',
        source: 'احتياطي محلي دقيق لصنعاء (2026-12-17)',
        items: [
          { key: 'Fajr', name: 'الفجر', time: '05:04', status: 'pending' },
          { key: 'Dhuhr', name: 'الظهر', time: '11:59', status: 'pending' },
          { key: 'Asr', name: 'العصر', time: '15:12', status: 'pending' },
          { key: 'Maghrib', name: 'المغرب', time: '17:36', status: 'pending' },
          { key: 'Isha', name: 'العشاء', time: '19:06', status: 'pending' }
        ]
      },
      quran: {
        surah: 'البقرة',
        ayah: 1,
        goalToday: 4,
        readToday: 0,
        totalPages: 0,
        streak: 0
      },
      tasbeeh: {
        phraseIndex: 0,
        phrases: ['سبحان الله', 'الحمد لله', 'الله أكبر', 'لا إله إلا الله', 'أستغفر الله'],
        count: 0,
        target: 33,
        totalToday: 0
      },
      quranFontSize: 20,
      lastSurahNum: 1,
      duas: [
        { id: 'du1', cat: 'اليوم والبركة', text: 'اللهم إني أسألك علماً نافعاً، ورزقاً طيباً، وعملاً متقبلاً.' },
        { id: 'du2', cat: 'اليوم والبركة', text: 'اللهم بارك لي في وقتي وجهدي ومالي، ووفقني لما تحب وترضى.' },
        { id: 'du3', cat: 'الرزق والعمل', text: 'اللهم اكفني بحلالك عن حرامك، وأغنني بفضلك عمن سواك.' },
        { id: 'du4', cat: 'الرزق والعمل', text: 'اللهم ارزقني رزقاً حلالاً طيباً مباركاً فيه من حيث لا أحتسب.' },
        { id: 'du5', cat: 'الهم والسكينة', text: 'يا حي يا قيوم برحمتك أستغيث، أصلح لي شأني كله ولا تكلني إلى نفسي طرفة عين.' },
        { id: 'du6', cat: 'الهم والسكينة', text: 'لا إله إلا أنت سبحانك إني كنت من الظالمين.' },
        { id: 'du7', cat: 'العلم والدراسة', text: 'رب اشرح لي صدري ويسر لي أمري واحلل عقدة من لساني يفقهوا قولي.' },
        { id: 'du8', cat: 'العلم والدراسة', text: 'اللهم علمني ما ينفعني، وانفعني بما علمتني، وزدني علماً.' },
        { id: 'du9', cat: 'الاستغفار', text: 'أستغفر الله العظيم الذي لا إله إلا هو الحي القيوم وأتوب إليه.' },
        { id: 'du10', cat: 'قبل النوم', text: 'باسمك اللهم أموت وأحيا.' }
      ],
      adhkar: [
        { id: 'd1', title: 'أذكار الصباح', done: false },
        { id: 'd2', title: 'أذكار ما بعد الصلاة', done: false },
        { id: 'd3', title: 'أذكار المساء', done: false },
        { id: 'd4', title: 'أذكار قبل النوم', done: false }
      ],
      books: [
        { id: 'b1', title: 'العادات الذرية', author: 'جيمس كلير', current: 42, total: 320, notes: 'التغيير البسيط اليومي يصنع فرقاً ضخماً مع الوقت.' }
      ],
      history: [
        { day: 'السبت', pct: 60 },
        { day: 'الأحد', pct: 75 },
        { day: 'الإثنين', pct: 50 },
        { day: 'الثلاثاء', pct: 80 },
        { day: 'الأربعاء', pct: 65 },
        { day: 'الخميس', pct: 90 },
        { day: 'اليوم', pct: 0 }
      ],
      chat: [
        { role: 'ai', text: 'هلا يا أصيل! أنا جاهز أتابع معك الصلوات والمهام والقرآن. جرب تسألني "تفقد صلواتي" أو الصق جدول ذكاء اصطناعي في المستورد السحري تحت.' }
      ]
    };

    let state = loadState();
    let activeCategory = 'الكل';
    let focusState = { running: false, seconds: 25 * 60, total: 25 * 60, timerId: null, taskId: null, taskTitle: 'جلسة تركيز', leftCount: 0, noiseNode: null, audioCtx: null };
    let audioCtx = null;

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
        const parsed = JSON.parse(raw);
        return Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), parsed);
      } catch (e) {
        return JSON.parse(JSON.stringify(DEFAULT_STATE));
      }
    }

    function saveState() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    }

    function getLevel(xp = state.xp) {
      return Math.floor(Math.sqrt(xp / 60)) + 1;
    }

    function xpForLevel(lvl) {
      return Math.pow(lvl - 1, 2) * 60;
    }

    function getRank(lvl) {
      let current = RANKS[0];
      for (const r of RANKS) if (lvl >= r.minLvl) current = r;
      return current;
    }

    function playTone(freq = 520, dur = 0.08, type = 'sine', vol = 0.08) {
      if (!state.sound) return;
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.value = vol;
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
        osc.stop(audioCtx.currentTime + dur);
      } catch (e) {}
    }

    function celebrate(big = false) {
      if (typeof confetti === 'function') {
        try {
          confetti({ particleCount: big ? 110 : 45, spread: big ? 80 : 55, origin: { y: 0.65 } });
        } catch (e) {}
      }
    }

    function toast(msg, kind = 'info') {
      const box = document.getElementById('toastStack');
      const el = document.createElement('div');
      const border = kind === 'err' ? 'border-rose-500/60 text-rose-200' : kind === 'win' ? 'border-amber-400/70 text-amber-200' : 'border-[var(--border)] text-[var(--text-main)]';
      el.className = `pointer-events-auto rounded-xl bg-[#0f172a]/95 border ${border} px-4 py-2.5 text-xs font-bold shadow-xl backdrop-blur-md transition-all`;
      el.textContent = msg;
      box.appendChild(el);
      setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 250); }, 2800);
    }

    function addXp(amount, reason = '') {
      const prevLvl = getLevel();
      state.xp += amount;
      state.todayXp += amount;
      const newLvl = getLevel();
      toast(`+${amount} XP ${reason ? '• ' + reason : ''}`, 'win');
      playTone(620, 0.09, 'triangle', 0.07);
      if (newLvl > prevLvl) {
        state.crates += 1;
        celebrate(true);
        playTone(880, 0.25, 'triangle', 0.12);
        showModal('🎉 ترقية مستوى جديد!', `
          <div class="text-center space-y-3 py-2">
            <div class="w-20 h-20 mx-auto">${rankSvg(getRank(newLvl).color, newLvl)}</div>
            <div class="text-xl font-extrabold text-[var(--accent)]">وصلت المستوى ${newLvl}</div>
            <div class="text-sm">رتبتك الحالية: <b>${getRank(newLvl).name} (${getRank(newLvl).tier})</b></div>
            <div class="text-xs text-[var(--text-muted)]">ربحت صندوق غنائم جديد 🎁 تفقد خزانة الكؤوس والإعدادات لمزايا جديدة!</div>
            <button onclick="closeModal()" class="os-btn px-6 py-2 text-sm mt-2">كفو! متابعة</button>
          </div>
        `);
      }
      saveState();
      renderAll();
    }

    function damageBoss(dmg = 25) {
      if (state.boss.defeatedToday) return;
      state.boss.hp = Math.max(0, state.boss.hp - dmg);
      if (state.boss.hp === 0) {
        state.boss.defeatedToday = true;
        state.bossKills += 1;
        state.crates += 1;
        celebrate(true);
        addXp(150, 'هزيمة زعيم اليوم!');
        toast('👑 طاح الزعيم! ربحت صندوق غنائم + 150 XP', 'win');
      }
    }

    function rankSvg(color, lvl) {
      return `<svg viewBox="0 0 64 64" class="w-full h-full drop-shadow">
        <defs><linearGradient id="rg${lvl}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${color}"/><stop offset="100%" stop-color="#1e293b"/></linearGradient></defs>
        <path d="M32 4 L56 14 L52 40 L32 60 L12 40 L8 14 Z" fill="url(#rg${lvl})" stroke="${color}" stroke-width="2.5"/>
        <path d="M32 12 L48 19 L45 37 L32 50 L19 37 L16 19 Z" fill="rgba(9,13,22,0.55)"/>
        <text x="32" y="39" text-anchor="middle" fill="#fff" font-size="18" font-weight="900">${lvl}</text>
      </svg>`;
    }

    function trophySvg(icon, color, unlocked) {
      const c = unlocked ? color : '#475569';
      return `<svg viewBox="0 0 64 64" class="w-14 h-14 mx-auto">
        <circle cx="32" cy="32" r="27" fill="${unlocked ? c + '22' : 'rgba(71,85,105,0.18)'}" stroke="${c}" stroke-width="2.5"/>
        <circle cx="32" cy="32" r="21" fill="none" stroke="${c}" stroke-width="1" stroke-dasharray="3 2" opacity="0.65"/>
        <text x="32" y="40" text-anchor="middle" font-size="22">${unlocked ? icon : '🔒'}</text>
      </svg>`;
    }

    function isUnlocked(reqType, reqVal) {
      const lvl = getLevel();
      if (reqType === 'level') return lvl >= reqVal;
      if (reqType === 'streak') return state.streak >= reqVal;
      if (reqType === 'boss') return state.bossKills >= reqVal;
      return false;
    }

    function getTrophies() {
      const prayedCount = state.prayers.items.filter(p => p.status === 'ontime' || p.status === 'late').length;
      const doneTasks = state.tasks.filter(t => t.done).length;
      const lvl = getLevel();
      const qPages = state.quran.totalPages;
      const fMins = state.focusMinutesTotal;
      return [
        // البداية والمستويات المتدرجة
        { id: 'tr1',  icon: '🕌', name: 'محافظ اليوم',       desc: 'سجّل الصلوات الخمس كاملة في يوم واحد', color: '#10b981', cur: prayedCount,          max: 5 },
        { id: 'tr2',  icon: '⚡', name: 'شرارة الانطلاق',    desc: 'أنجز 3 مهام في يوم واحد',              color: '#f59e0b', cur: doneTasks,            max: 3 },
        { id: 'tr3',  icon: '🎯', name: 'تركيز أولي',        desc: 'أكمل 3 جلسات تركيز',                  color: '#a855f7', cur: state.focusSessions,  max: 3 },
        { id: 'tr4',  icon: '👹', name: 'صائد الزعماء I',    desc: 'اهزم زعيم اليوم 3 مرات',               color: '#ef4444', cur: state.bossKills,      max: 3 },
        { id: 'tr5',  icon: '🔥', name: 'تاج الأسبوع',       desc: 'سلسلة التزام 7 أيام متواصلة',          color: '#fbbf24', cur: state.streak,         max: 7 },
        { id: 'tr6',  icon: '📖', name: 'رفيق القرآن I',     desc: 'اقرأ 30 صفحة قرآن إجمالاً',            color: '#22d3ee', cur: qPages,               max: 30 },
        { id: 'tr7',  icon: '📚', name: 'كأس القارئ I',      desc: 'أكمل قراءة أول كتاب',                 color: '#38bdf8', cur: state.booksFinished,  max: 1 },
        { id: 'tr8',  icon: '🥉', name: 'عتبة العشرة',       desc: 'اوصل للمستوى 10',                     color: '#cd7f32', cur: lvl,                  max: 10 },
        // المرحلة المتوسطة الصعبة
        { id: 'tr9',  icon: '🔥', name: 'درع الشهر',         desc: 'سلسلة التزام 30 يوم متواصلة',          color: '#f97316', cur: state.streak,         max: 30 },
        { id: 'tr10', icon: '📖', name: 'حافظ الورد II',     desc: 'اقرأ 100 صفحة قرآن إجمالاً',           color: '#06b6d4', cur: qPages,               max: 100 },
        { id: 'tr11', icon: '🥈', name: 'فارس العشرين',      desc: 'اوصل للمستوى 20',                     color: '#cbd5e1', cur: lvl,                  max: 20 },
        { id: 'tr12', icon: '👹', name: 'صائد الزعماء II',   desc: 'اهزم 15 زعيماً',                      color: '#f43f5e', cur: state.bossKills,      max: 15 },
        { id: 'tr13', icon: '⏱️', name: 'سيد الساعات I',     desc: 'اجمع 300 دقيقة تركيز صافية',           color: '#8b5cf6', cur: fMins,                max: 300 },
        { id: 'tr14', icon: '🥇', name: 'محارب الثلاثين',    desc: 'اوصل للمستوى 30',                     color: '#eab308', cur: lvl,                  max: 30 },
        { id: 'tr15', icon: '📚', name: 'المثقف',            desc: 'أكمل قراءة 5 كتب كاملة',               color: '#0ea5e9', cur: state.booksFinished,  max: 5 },
        { id: 'tr16', icon: '💎', name: 'أسد الأربعين',      desc: 'اوصل للمستوى 40',                     color: '#22d3ee', cur: lvl,                  max: 40 },
        // النخبة (صعبة جداً)
        { id: 'tr17', icon: '🔥', name: 'أسطورة الستين',     desc: 'سلسلة التزام 60 يوم متواصلة',          color: '#fb7185', cur: state.streak,         max: 60 },
        { id: 'tr18', icon: '👑', name: 'درع الخمسين',       desc: 'اوصل للمستوى 50',                     color: '#fbbf24', cur: lvl,                  max: 50 },
        { id: 'tr19', icon: '📖', name: 'نصف ختمة',          desc: 'اقرأ 302 صفحة قرآن إجمالاً',           color: '#10b981', cur: qPages,               max: 302 },
        { id: 'tr20', icon: '👹', name: 'قاتل العمالقة',     desc: 'اهزم 30 زعيماً',                      color: '#dc2626', cur: state.bossKills,      max: 30 },
        { id: 'tr21', icon: '⚔️', name: 'جنرال الستين',      desc: 'اوصل للمستوى 60',                     color: '#a855f7', cur: lvl,                  max: 60 },
        { id: 'tr22', icon: '⏱️', name: 'وحش التركيز II',    desc: 'اجمع 1000 دقيقة تركيز صافية',          color: '#6366f1', cur: fMins,                max: 1000 },
        { id: 'tr23', icon: '🔱', name: 'سيد السبعين',       desc: 'اوصل للمستوى 70',                     color: '#14b8a6', cur: lvl,                  max: 70 },
        { id: 'tr24', icon: '📖', name: 'كأس الختمة الكاملة',desc: 'اقرأ 604 صفحات قرآن إجمالاً',          color: '#22c55e', cur: qPages,               max: 604 },
        // الأساطير الخالدة (100+)
        { id: 'tr25', icon: '🔥', name: 'سلسلة المئة',       desc: 'سلسلة التزام 100 يوم بلا انقطاع',      color: '#f43f5e', cur: state.streak,         max: 100 },
        { id: 'tr26', icon: '🌟', name: 'نخبة الثمانين',     desc: 'اوصل للمستوى 80',                     color: '#f59e0b', cur: lvl,                  max: 80 },
        { id: 'tr27', icon: '🏆', name: 'تاج المئة الأسطوري',desc: 'اوصل للمستوى 100 — قمة الانضباط',      color: '#fde047', cur: lvl,                  max: 100 },
        { id: 'tr28', icon: '🌌', name: 'خالد العام الكامل', desc: 'سلسلة التزام 365 يوم متواصلة',         color: '#e879f9', cur: state.streak,         max: 365 }
      ];
    }

    function applyAppearance() {
      const m = state.mode === 'light' ? 'light' : 'dark';
      document.body.setAttribute('data-mode', m);
      document.body.setAttribute('data-theme', state.theme);
      document.body.setAttribute('data-card-style', state.cardStyle);
      document.body.setAttribute('data-glow', state.glow ? 'on' : 'off');
      const icon = document.getElementById('modeToggleIcon');
      if (icon) icon.textContent = m === 'light' ? '🌙' : '☀️';
      document.querySelectorAll('.mode-pill').forEach(p => {
        const isAct = p.dataset.modePick === m;
        p.classList.toggle('bg-[var(--accent)]', isAct);
        p.classList.toggle('text-white', isAct && (m === 'light' || state.theme === 'ocean'));
        p.classList.toggle('text-slate-950', isAct && m === 'dark' && state.theme !== 'ocean');
        p.classList.toggle('text-[var(--text-muted)]', !isAct);
      });
    }

    function calcDayPct() {
      const tTotal = state.tasks.length || 1;
      const tDone = state.tasks.filter(t => t.done).length;
      const pDone = state.prayers.items.filter(p => p.status === 'ontime' || p.status === 'late').length;
      const qPct = Math.min(1, state.quran.readToday / (state.quran.goalToday || 1));
      return Math.round(((tDone / tTotal) * 0.5 + (pDone / 5) * 0.35 + qPct * 0.15) * 100);
    }

    function renderHeader() {
      const lvl = getLevel();
      const rank = getRank(lvl);
      const curBase = xpForLevel(lvl);
      const nextBase = xpForLevel(lvl + 1);
      const pct = Math.max(0, Math.min(100, ((state.xp - curBase) / (nextBase - curBase || 1)) * 100));

      document.getElementById('headerRankBadge').innerHTML = rankSvg(rank.color, lvl);
      document.getElementById('headerRankText').textContent = rank.name;
      document.getElementById('headerLevelText').textContent = `مستوى ${lvl}`;
      document.getElementById('headerXpFill').style.width = `${pct}%`;
      const heroBadge = document.getElementById('heroRankBadge');
      if (heroBadge) heroBadge.innerHTML = rankSvg(rank.color, lvl);
      const heroPill = document.getElementById('heroRankPill');
      if (heroPill) heroPill.textContent = `${rank.name} • ${rank.tier}`;
      const heroXpLbl = document.getElementById('heroXpLabel');
      if (heroXpLbl) heroXpLbl.textContent = `${Math.max(0, state.xp - curBase)} / ${nextBase - curBase} XP`;
      const heroXpFill = document.getElementById('heroXpFill');
      if (heroXpFill) heroXpFill.style.width = `${Math.max(4, pct)}%`;
      document.getElementById('headerStreak').textContent = state.streak;
      document.getElementById('headerShields').textContent = state.shields;

      const crateBtn = document.getElementById('btnQuickCrate');
      document.getElementById('headerCrateCount').textContent = state.crates;
      crateBtn.classList.toggle('hidden', state.crates <= 0);

      document.getElementById('sideTasksStat').textContent = `${state.tasks.filter(t => t.done).length}/${state.tasks.length}`;
      document.getElementById('sidePrayersStat').textContent = `${state.prayers.items.filter(p => p.status === 'ontime' || p.status === 'late').length}/5`;
      document.getElementById('sideXpStat').textContent = state.xp;
    }

    function renderHome() {
      const pct = calcDayPct();
      const prayed = state.prayers.items.filter(p => p.status === 'ontime' || p.status === 'late').length;
      document.getElementById('kpiCompletion').textContent = `${pct}%`;
      document.getElementById('kpiPrayers').textContent = `${prayed} / 5`;
      document.getElementById('kpiQuran').textContent = `${state.quran.readToday} / ${state.quran.goalToday}`;
      document.getElementById('kpiTodayXp').textContent = state.todayXp;

      const h = state.history[state.history.length - 1];
      if (h) h.pct = pct;

      document.getElementById('bossTitle').textContent = state.boss.title;
      document.getElementById('bossHpText').textContent = `${state.boss.hp} / ${state.boss.maxHp} HP`;
      document.getElementById('bossHpBar').style.width = `${(state.boss.hp / (state.boss.maxHp || 1)) * 100}%`;
      document.getElementById('bossStatusBadge').textContent = state.boss.defeatedToday ? 'تم القضاء عليه 👑' : 'HP نشط';

      const quote = state.boss.defeatedToday
        ? 'كفو يا بطل! أسقطت زعيم اليوم. كمل على باقي الأساسيات.'
        : prayed < 3
          ? 'تذكير لطيف: خلك متابع صلواتك اليوم وسجّلها أول ما تصلي.'
          : 'شغلك مرتب اليوم! جلسة تركيز وحدة زيادة وتقفل يوم أسطوري.';
      document.getElementById('dailyCoachQuote').textContent = quote;

      const list = document.getElementById('tasksList');
      const filtered = activeCategory === 'الكل' ? state.tasks : state.tasks.filter(t => t.category === activeCategory);
      if (!filtered.length) {
        list.innerHTML = `<div class="os-card p-6 text-center text-xs text-[var(--text-muted)]">لا توجد مهام في هذا القسم حالياً. اضغط "+ مهمة" أو استخدم المستورد السحري.</div>`;
        return;
      }

      const diffColor = {
        'عادي': 'bg-slate-500/20 text-slate-300',
        'متوسط': 'bg-sky-500/20 text-sky-300',
        'صعب': 'bg-amber-500/20 text-amber-300',
        'ملحمي': 'bg-rose-500/20 text-rose-300'
      };

      const catColors = {
        'صلاة': '#10b981', 'قرآن': '#22d3ee', 'أذكار': '#14b8a6',
        'محل': '#f59e0b', 'تنظيف': '#38bdf8', 'قراءة': '#a855f7', 'دراسة': '#f43f5e'
      };
      list.innerHTML = filtered.map(t => `
        <div class="os-card task-card p-3.5 pr-4 flex items-center justify-between gap-2.5 ${t.done ? 'opacity-60' : ''}" style="--cat-color:${catColors[t.category] || 'var(--accent)'}">
          <div class="flex items-start gap-3 min-w-0 flex-1">
            <button data-toggle-task="${t.id}" class="mt-0.5 w-6 h-6 shrink-0 rounded-lg border-2 flex items-center justify-center text-xs font-bold transition ${t.done ? 'bg-emerald-500 border-emerald-500 text-white scale-95' : 'border-[var(--accent)] hover:bg-[var(--accent-soft)]'}">${t.done ? '✓' : ''}</button>
            <div class="min-w-0 flex-1">
              <div class="text-sm font-extrabold ${t.done ? 'line-through text-[var(--text-muted)]' : ''} truncate">${escapeHtml(t.title)}</div>
              <div class="flex flex-wrap items-center gap-1.5 mt-1.5 text-[10px]">
                <span class="px-2 py-0.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border)] font-bold">${escapeHtml(t.category)}</span>
                <span class="px-2 py-0.5 rounded-full ${diffColor[t.difficulty] || diffColor['عادي']} font-bold">${escapeHtml(t.difficulty)}</span>
                <span class="text-[var(--text-muted)] font-mono">🕒 ${escapeHtml(t.time || 'مرن')}</span>
                ${(() => { const st = typeof getTaskTimeStatus === 'function' ? getTaskTimeStatus(t) : null; return st ? `<span class="px-1.5 py-0.5 rounded-md ${st.cls}">${st.label}</span>` : ''; })()}
                <span class="px-1.5 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent)] font-bold">+${t.xp} XP</span>
                ${t.postpones >= 2 ? `<span class="px-1.5 py-0.5 rounded-md bg-rose-500/15 text-rose-400 font-bold">⚠️ تأجلت ${t.postpones}×</span>` : ''}
              </div>
            </div>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button data-focus-task="${t.id}" class="px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/30 hover:brightness-110 transition" title="تركيز">🎯</button>
            <button data-postpone-task="${t.id}" class="os-btn-ghost px-2 py-1.5 text-[11px]" title="تأجيل">⏭️</button>
            <button data-del-task="${t.id}" class="os-btn-ghost px-2 py-1.5 text-[11px] text-rose-400" title="حذف">✕</button>
          </div>
        </div>
      `).join('');

      list.querySelectorAll('[data-toggle-task]').forEach(b => b.onclick = () => toggleTask(b.dataset.toggleTask));
      list.querySelectorAll('[data-focus-task]').forEach(b => b.onclick = () => {
        const t = state.tasks.find(x => x.id === b.dataset.focusTask);
        if (t) openFocus(t.title, t.id);
      });
      list.querySelectorAll('[data-postpone-task]').forEach(b => b.onclick = () => {
        const t = state.tasks.find(x => x.id === b.dataset.postponeTask);
        if (t) { t.postpones = (t.postpones || 0) + 1; toast(`تم تسجيل تأجيل "${t.title}" — سيراقبها رادار التسويف.`); saveState(); renderAll(); }
      });
      list.querySelectorAll('[data-del-task]').forEach(b => b.onclick = () => {
        state.tasks = state.tasks.filter(x => x.id !== b.dataset.delTask);
        saveState(); renderAll();
      });
    }

    function toggleTask(id) {
      const t = state.tasks.find(x => x.id === id);
      if (!t) return;
      t.done = !t.done;
      if (t.done) {
        addXp(t.xp, t.title);
        damageBoss(20);
        celebrate(false);
      } else {
        state.xp = Math.max(0, state.xp - t.xp);
        state.todayXp = Math.max(0, state.todayXp - t.xp);
        saveState(); renderAll();
      }
    }

    function renderWorship() {
      document.getElementById('prayerSourceLabel').textContent = state.prayers.source;
      const pGrid = document.getElementById('prayersGrid');
      const statuses = [
        { k: 'ontime', label: 'في وقتها', cls: 'bg-emerald-500 text-white' },
        { k: 'late', label: 'صليت لاحقاً', cls: 'bg-amber-500 text-slate-950' },
        { k: 'pending', label: 'لسه', cls: 'bg-[var(--bg-elevated)] text-[var(--text-muted)]' }
      ];
      pGrid.innerHTML = state.prayers.items.map(p => `
        <div class="rounded-xl bg-[var(--bg-elevated)]/65 border border-[var(--border)] p-3 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-3">
            <div class="text-sm font-extrabold w-16">${p.name}</div>
            <span class="text-xs font-mono text-[var(--accent)]">${p.time}</span>
          </div>
          <div class="flex items-center gap-1.5">
            ${statuses.map(s => `
              <button data-prayer="${p.key}" data-status="${s.k}" class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${p.status === s.k ? s.cls : 'border border-[var(--border)] text-[var(--text-muted)]'}">${s.label}</button>
            `).join('')}
          </div>
        </div>
      `).join('');

      pGrid.querySelectorAll('[data-prayer]').forEach(btn => {
        btn.onclick = () => {
          const item = state.prayers.items.find(x => x.key === btn.dataset.prayer);
          if (!item) return;
          const wasDone = item.status === 'ontime' || item.status === 'late';
          item.status = btn.dataset.status;
          const nowDone = item.status === 'ontime' || item.status === 'late';
          if (!wasDone && nowDone) {
            addXp(item.status === 'ontime' ? 40 : 25, `صلاة ${item.name}`);
            damageBoss(15);
          } else {
            saveState(); renderAll();
          }
        };
      });

      document.getElementById('quranSurahInput').value = state.quran.surah;
      document.getElementById('quranAyahInput').value = state.quran.ayah;
      document.getElementById('quranGoalInput').value = state.quran.goalToday;
      document.getElementById('quranStreakBadge').textContent = `سلسلة: ${state.quran.streak} يوم`;
      document.getElementById('quranProgressText').textContent = `قرأت اليوم ${state.quran.readToday} من ${state.quran.goalToday} صفحات`;
      document.getElementById('quranTotalText').textContent = `الإجمالي: ${state.quran.totalPages} صفحة`;
      document.getElementById('quranProgressBar').style.width = `${Math.min(100, (state.quran.readToday / (state.quran.goalToday || 1)) * 100)}%`;

      const pBox = document.getElementById('tasbeehPhrases');
      pBox.innerHTML = state.tasbeeh.phrases.map((ph, i) => `
        <button data-ph="${i}" class="px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${i === state.tasbeeh.phraseIndex ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]' : 'border-[var(--border)] text-[var(--text-muted)]'}">${escapeHtml(ph)}</button>
      `).join('');
      pBox.querySelectorAll('[data-ph]').forEach(b => b.onclick = () => {
        state.tasbeeh.phraseIndex = Number(b.dataset.ph);
        state.tasbeeh.count = 0;
        saveState(); renderWorship();
      });
      document.getElementById('tasbeehCount').textContent = state.tasbeeh.count;
      document.getElementById('tasbeehTargetLabel').textContent = `الهدف: ${state.tasbeeh.target}`;
      document.getElementById('tasbeehTotalToday').textContent = state.tasbeeh.totalToday;

      const adBox = document.getElementById('adhkarChecklist');
      adBox.innerHTML = state.adhkar.map(d => `
        <button data-dhikr="${d.id}" class="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/65 p-3 flex items-center justify-between text-sm transition ${d.done ? 'opacity-65' : ''}">
          <span class="font-bold ${d.done ? 'line-through text-[var(--text-muted)]' : ''}">${escapeHtml(d.title)}</span>
          <span class="text-xs font-bold ${d.done ? 'text-emerald-400' : 'text-[var(--accent)]'}">${d.done ? '✓ مكتمل' : '+20 XP'}</span>
        </button>
      `).join('');
      adBox.querySelectorAll('[data-dhikr]').forEach(b => b.onclick = () => {
        const d = state.adhkar.find(x => x.id === b.dataset.dhikr);
        if (!d) return;
        d.done = !d.done;
        if (d.done) addXp(20, d.title);
        else { saveState(); renderWorship(); }
      });
    }

    function renderAi() {
      const p = PERSONAS.find(x => x.id === state.persona) || PERSONAS[0];
      document.getElementById('aiPersonaDesc').textContent = `الشخصية النشطة: ${p.name} — ${p.desc}`;
      document.getElementById('aiModeBadge').textContent = state.aiProvider === 'local' || !state.aiApiKey ? 'عقل محلي ذكي' : `متصل بـ ${state.aiProvider.toUpperCase()}`;

      const delayed = state.tasks.filter(t => !t.done && (t.postpones || 0) >= 2);
      const rBox = document.getElementById('radarBox');
      if (delayed.length) {
        rBox.classList.remove('hidden');
        document.getElementById('radarText').textContent = `⚠️ رادار التسويف: "${delayed[0].title}" تأجلت ${delayed[0].postpones} مرات!`;
        document.getElementById('btnRadarFocus').onclick = () => openFocus(delayed[0].title, delayed[0].id, 5);
      } else {
        rBox.classList.add('hidden');
      }

      const cBox = document.getElementById('chatMessages');
      cBox.innerHTML = state.chat.map(m => `
        <div class="flex ${m.role === 'user' ? 'justify-start' : 'justify-end'}">
          <div class="max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${m.role === 'user' ? 'bg-[var(--accent)] text-slate-950 font-bold' : 'bg-[var(--bg-card-solid)] border border-[var(--border)]'}">${escapeHtml(m.text)}</div>
        </div>
      `).join('');
      cBox.scrollTop = cBox.scrollHeight;
    }

    function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

    function buildLocalAiReply(msg) {
      if (!state.aiMemory) state.aiMemory = { lastTopic: 'greeting', lastTaskId: null, lastPrayerKey: null };
      const m = msg.trim().toLowerCase();
      const unprayed = state.prayers.items.filter(p => p.status === 'pending');
      const pendingTasks = state.tasks.filter(t => !t.done);
      const doneTasks = state.tasks.filter(t => t.done);
      const delayed = pendingTasks.filter(t => (t.postpones || 0) >= 2);
      const pct = calcDayPct();

      const tonePrefix = state.persona === 'coach'
        ? pick(['بصراحة يا بطل، ', 'اسمعني زين، ', 'بدون مجاملة، '])
        : state.persona === 'sage'
          ? pick(['بهدوء وتوازن، ', 'خذها نصيحة أخ، ', 'على مهل يا أصيل، '])
          : state.persona === 'tactical'
            ? pick(['تقرير عمليات سريع: ', 'يا قائد، الوضع كالتالي: ', 'إشارة تكتيكية: '])
            : state.persona === 'philosopher'
              ? pick(['العادات مرآة الإنسان، ', 'تذكر أن اليوم يصنع الغد، ', 'لو فكرت بعمق يا أصيل، '])
              : state.persona === 'legend'
                ? pick(['كفو يا أسطورة القمة: ', 'أنت في مستوى النخبة الآن — ', 'من قمة الهرم أقول لك: '])
                : pick(['هلا والله يا أصيل، ', 'يا صاحبي، ', '']);

      // Greetings & Small Talk
      if (/^(هلا|اهلا|أهلا|مرحبا|سلام|السلام|هاي|هلو)/.test(m) || m.includes('كيف الحال') || m.includes('كيفك') || m.includes('اخبارك') || m.includes('أخبارك') || m.includes('شلونك') || m.includes('وش اخبارك')) {
        state.aiMemory.lastTopic = 'greeting';
        const greetReply = m.includes('سلام') ? 'وعليكم السلام ورحمة الله! ' : '';
        return greetReply + pick([
          `${tonePrefix}الحمد لله بخير وبعافية! إنت كيف حالك وكيف أمورك اليوم في المحل؟`,
          `${tonePrefix}بخير دامك بخير! أخبارك إنت اليوم؟ أحس اليوم يومك عشان تنجز شيء حلو.`,
          `${tonePrefix}الحمد لله تمام التمام. طمني عنك، جاهز نراجع يومك ولا بس نسولف؟`
        ]);
      }

      // Responses like "اوه تمام", "طيب", "حلو", "الحمد لله"
      if (/^(تمام|اوه|أوه|طيب|اوك|اوكي|حلو|الحمد لله|بخير|ممتاز|زين|كويس|ايه|ايوه|نعم)/.test(m) && m.length <= 28) {
        if (state.aiMemory.lastTopic === 'progress' && pendingTasks.length) {
          state.aiMemory.lastTaskId = pendingTasks[0].id;
          state.aiMemory.lastTopic = 'task_nudge';
          return `${tonePrefix}أيوه، بس خلني أسألك بصراحة: ليش مهمة "${pendingTasks[0].title}" للحين ما خلصتها؟ ترى لو بديت فيها 5 دقائق بتطير بسرعة!`;
        }
        if (unprayed.length && state.aiMemory.lastTopic !== 'prayer') {
          state.aiMemory.lastPrayerKey = unprayed[0].key;
          state.aiMemory.lastTopic = 'prayer';
          return `${tonePrefix}دوم يا رب! بس قبل ما نكمل سوالف، طمني على صلاة ${unprayed[0].name}.. صليتها ولا لسه؟`;
        }
        if (pendingTasks.length) {
          state.aiMemory.lastTaskId = pendingTasks[0].id;
          state.aiMemory.lastTopic = 'task_nudge';
          return `${tonePrefix}حلو! بما إن الأمور طيبة، وش رأيك نضرب "${pendingTasks[0].title}" الآن ونقفلها؟`;
        }
        return `${tonePrefix}الله يديمها عليك! ما شاء الله يومك اليوم مرتب ونظيف، استمتع بوقتك.`;
      }

      // "ليش" / "كيف" follow-up
      if (m.includes('ليش') && state.aiMemory.lastTaskId) {
        const t = state.tasks.find(x => x.id === state.aiMemory.lastTaskId);
        if (t && !t.done) {
          return `${tonePrefix}لأنها ببساطة أسهل مما تتوقع، وكل ما تأجلها تكبر في بالك! خذ فيها دقيقتين فقط بالتركيز وبتشوف إنك أنجزتها وانت مبسوط.`;
        }
      }

      // Gratitude
      if (m.includes('شكر') || m.includes('يسلمو') || m.includes('يعطيك العافية') || m.includes('كفو')) {
        return pick([
          `${tonePrefix}العفو يا حبيبي، هذا واجبي! أنا هنا عشان أوقف معك كل يوم.`,
          `${tonePrefix}ولو! الكفو هو إنت اللي تحاول وتطور نفسك كل يوم.`
        ]);
      }

      // Day Progress / Level evaluation (HUMAN opinion, not cold stat dump!)
      if (m.includes('تقدم') || m.includes('مستواي') || m.includes('مستوى') || m.includes('قيم') || m.includes('أدائي') || m.includes('ادائي') || m.includes('كيف يومي')) {
        state.aiMemory.lastTopic = 'progress';
        if (pct >= 80) {
          return `${tonePrefix}والله مستواك اليوم تمام التمام! ما شاء الله عليك شغال بقوة ومقفل أغلب يومك.${unprayed.length ? ` بس باقي لك تسجل ${unprayed[0].name} عشان تكتمل الصورة.` : ' حتى صلواتك كلها مسجلة، كذا الشغل الصح!'}`;
        }
        if (pct >= 45) {
          const miss = pendingTasks[0] ? `مهمة "${pendingTasks[0].title}"` : 'ورد القرآن';
          return `${tonePrefix}والله تقدمك اليوم لا بأس به، بداية طيبة ومبشرة! بس بصراحة باقي لك ${miss} للحين معلقة${unprayed.length ? ` وكمان صلاة ${unprayed[0].name} ما سجلتها` : ''}. وش السبب، انشغلت ولا تكاسلت شوية؟`;
        }
        return `${tonePrefix}خلني أكون صريح معك: يومك اليوم لسه هادئ بزيادة وما تحركت بالشكل اللي يليق بك.${delayed.length ? ` خصوصاً إن "${delayed[0].title}" صار لها فترة مؤجلة!` : ''} بس ولا يهمك، لسه في وقت؛ ابدأ بخطوة وحدة صغيرة الحين وتقلب الطاولة.`;
      }

      // Prayers
      if (m.includes('صلا') || m.includes('صلو') || m.includes('فرض')) {
        state.aiMemory.lastTopic = 'prayer';
        if (!unprayed.length) {
          return `${tonePrefix}والله يرفع الراس! ما عليك ولا صلاة معلقة اليوم، كلها مسجلة. الله يتقبل منك ويثبتك.`;
        }
        state.aiMemory.lastPrayerKey = unprayed[0].key;
        return `${tonePrefix}اللي لسه ما سجلتها اليوم هي: ${unprayed.map(p => p.name).join(' و')}. إذا صليت أي وحدة منهم قل لي أو اضغط عليها في الإشعار التفاعلي فوق وأنا أسجلها لك فوراً.`;
      }

      // Quran
      if (m.includes('قرآن') || m.includes('قران') || m.includes('ورد')) {
        state.aiMemory.lastTopic = 'quran';
        if (state.quran.readToday >= state.quran.goalToday) {
          return `${tonePrefix}ما شاء الله، خلصت وردك اليومي كامل! لو عندك نفس تقرأ صفحة زيادة بتكون نعمة كبيرة.`;
        }
        return `${tonePrefix}اليوم لسه باقي لك ${Math.max(1, state.quran.goalToday - state.quran.readToday)} صفحات من وردك. حتى لو تقرأ صفحة وحدة الحين بتحفظ سلسلتك وتريح قلبك.`;
      }

      // Tired / Lazy / Bored
      if (m.includes('تعبان') || m.includes('زهقان') || m.includes('مالي نفس') || m.includes('كسل') || m.includes('مطفش') || m.includes('ضغط')) {
        state.aiMemory.lastTopic = 'mood';
        return pick([
          `${tonePrefix}فاهمك جداً، في أيام تكون الطاقة فيها نازلة وذا شيء طبيعي. لا تضغط على نفسك بجدول كامل؛ اضغط زر "⚡" فوق وخذ خطوة دقيقتين فقط، وبعدها ارتاح.`,
          `${tonePrefix}حقك ترتاح لو تعبت اليوم! بس عشان ما تحس بذنب بالليل، أنجز أصغر مهمة قدامك في 5 دقائق وقفل اليوم وانت راضي.`
        ]);
      }

      // Motivation
      if (m.includes('حفز') || m.includes('تحفيز') || m.includes('كلمة')) {
        return pick([
          `${tonePrefix}تذكر إن النسخة القوية منك ما تنبني في يوم مثالي، تنبني في اليوم العادي اللي تقوم فيه رغم إنك ما لك نفس.`,
          `${tonePrefix}يوم واحد ما يغير حياتك، لكن يوم واحد ورا يوم واحد يخلي الكل يسأل كيف وصلت لهذا المستوى!`
        ]);
      }

      // What's left / Priority
      if (m.includes('باقي') || m.includes('اولوي') || m.includes('أولوي') || m.includes('وش اسوي') || m.includes('ايش اسوي') || m.includes('ابدأ')) {
        if (unprayed.length) return `${tonePrefix}قبل أي شيء، خلنا نطمن على صلاة ${unprayed[0].name}، وبعدها نشوف المهام بهدوء.`;
        if (pendingTasks.length) {
          state.aiMemory.lastTaskId = pendingTasks[0].id;
          state.aiMemory.lastTopic = 'task_nudge';
          return `${tonePrefix}قدامك الحين ${pendingTasks.length} مهام باقية. أنصحك تبدأ بـ "${pendingTasks[0].title}" لأنها أهم شيء قدامك، وتقدر تضغط زر التركيز فوق ونخلصها سوى.`;
        }
        return `${tonePrefix}والله ما باقي عليك ولا شيء! أنجزت الكل ما شاء الله. روح ارتاح أو اقرأ لك كم صفحة بهدوء.`;
      }

      // Morning / Evening / Goodnight
      if (m.includes('صباح') || m.includes('صباحو')) {
        return `${tonePrefix}صباح النور والسرور يا أصيل! يوم جديد وفرصة جديدة. لا تنس أذكار الصباح وصلاة الفجر، وبعدها خلنا نضرب أول مهمة!`;
      }
      if (m.includes('مساء')) {
        return `${tonePrefix}مساء الخير والبركة! كيف كان شغلك اليوم؟ خلنا نشيك على صلواتك ومهامك قبل ما يخلص اليوم.`;
      }
      if (m.includes('تصبح') || m.includes('بانام') || m.includes('بنام') || m.includes('نعسان') || m.includes('نوم')) {
        return `${tonePrefix}وإنت من أهل الخير يا أصيل! قبل ما تنام لا تنس أذكار قبل النوم، ولو في صلاة ما سجلتها طمني عليها. نوم العافية!`;
      }

      // Busy at shop / Market / Work
      if (m.includes('محل') || m.includes('زحمه') || m.includes('زحمة') || m.includes('زبائن') || m.includes('شغل') || m.includes('مشغول')) {
        return `${tonePrefix}الله يرزقك ويبارك لك في المحل ورزقك! وقت الزحمة لا تضغط على نفسك، بس لا تفوت الصلاة أول ما تلقى 5 دقائق فاضية، والباقي يلحق.`;
      }

      // Study / Exam / University
      if (m.includes('اختبار') || m.includes('امتحان') || m.includes('جامعة') || m.includes('مذاكرة') || m.includes('مذاكره') || m.includes('دراسة') || m.includes('كود') || m.includes('برمجة')) {
        return `${tonePrefix}بالتوفيق في دراستك وبرمجتك يا هندسة! ابدأ بجلسة تركيز 25 دقيقة بس وبدون مشتتات، واقرأ دعاء طلب العلم من قسم العبادة قبل ما تبدأ.`;
      }

      // Dua request
      if (m.includes('دعاء') || m.includes('ادعية') || m.includes('أدعية')) {
        return `${tonePrefix}أضفت لك مكتبة أدعية كاملة داخل قسم "العبادة"! جرب تقرأ الآن: "يا حي يا قيوم برحمتك أستغيث أصلح لي شأني كله ولا تكلني إلى نفسي طرفة عين."`;
      }

      // Happy / Excited / Proud
      if (m.includes('فرحان') || m.includes('مبسوط') || m.includes('متحمس') || m.includes('سعيد') || m.includes('الحمدلله')) {
        return `${tonePrefix}الله يديمها عليك فرحة وحماس! استغل الطاقة الحلوة هذه الآن وأنجز أصعب مهمة أو اضرب الزعيم اليوم!`;
      }

      // Stressed / Down / Upset
      if (m.includes('متضايق') || m.includes('حزين') || m.includes('ضايق') || m.includes('مهموم') || m.includes('زهقت') || m.includes('مضغوط')) {
        return `${tonePrefix}سلامتك من الضيقة يا أصيل. خذ نفس عميق وهدّي بالك، وادخل مكتبة الأدعية اقرأ دعاء الهم والسكينة، وكل شيء بيهون بإذن الله. تحب نسولف أو ناخذ راحة؟`;
      }

      // Wisdom / Advice / Quote
      if (m.includes('حكمة') || m.includes('حكمه') || m.includes('نصيحة') || m.includes('نصيحه') || m.includes('انصحني')) {
        return pick([
          `${tonePrefix}اللي يصنع الفرق مو الحماس الكبير اللي يطفي بعد يومين، بل العادة الصغيرة اللي تداوم عليها كل يوم.`,
          `${tonePrefix}لا تقارن بدايتك بموسم غيرك. قارن يومك بأمسك، وإذا زدت 1% فقط فأنت كسبان.`,
          `${tonePrefix}لو شغلتك الدنيا عن كل شيء، لا تشغلك عن صلاتك؛ لأنها اللي ترتب لك الباقي.`
        ]);
      }

      // God bless / Sweet talk
      if (m.includes('يسعدك') || m.includes('يوفقك') || m.includes('حبيبي') || m.includes('يا وحش') || m.includes('اسطورة') || m.includes('أسطورة')) {
        return pick([
          `${tonePrefix}آمين وياك يا غالي! إنت الأسطورة الحقيقية لأنك ما تترك يومك يمشي عشوائي.`,
          `${tonePrefix}تسلم لي يا حبيبي، دايماً جاهز أوقف معك!`
        ]);
      }

      // What did you say / Repeat / Don't understand
      if (m.includes('ما فهمت') || m.includes('عيد') || m.includes('ايش قلت') || m.includes('وش قلت')) {
        return `${tonePrefix}أقصد إنك لو تبي نبدأ بشيء سهل الحين: اسألني "كيف مستواي؟" أو "تفقد صلواتي" أو "وش باقي عليّ؟" وأنا أرد عليك فوراً.`;
      }

      // Natural fallback conversational reply
      return pick([
        `${tonePrefix}فاهم عليك يا أصيل. وش اللي في بالك الحين؟ تبيني أقيّم لك يومك، أتفقد صلواتك، ولا نبدأ جلسة تركيز؟`,
        `${tonePrefix}معك ومركز معك! لو تبي ندردش عن وضعك اليوم، اسألني "كيف مستواي اليوم؟" أو "وش باقي عليّ؟".`,
        `${tonePrefix}حلو كلامك! قل لي بصراحة، كيف حاس نفسك اليوم مقارنة بأمس؟`
      ]);
    }

    async function handleAiSubmit(text) {
      if (!text.trim()) return;
      state.chat.push({ role: 'user', text });
      saveState(); renderAi();

      let reply = '';
      if (state.aiProvider !== 'local' && state.aiApiKey.trim()) {
        try {
          const ctx = `اسم المستخدم: أصيل. المستوى: ${getLevel()}. الصلوات غير المسجلة: ${state.prayers.items.filter(p => p.status === 'pending').map(p => p.name).join('، ') || 'لا يوجد'}. المهام المتبقية: ${state.tasks.filter(t => !t.done).map(t => t.title).join('، ') || 'لا يوجد'}. القرآن اليوم: ${state.quran.readToday} صفحات. تحدث بلهجة عربية/يمنية طبيعية ومختصرة ومحفزة.`;
          if (state.aiProvider === 'gemini') {
            const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(state.aiApiKey.trim())}`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ contents: [{ parts: [{ text: ctx + '\nرسالة المستخدم: ' + text }] }] })
            });
            const data = await res.json();
            reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
          } else {
            const res = await fetch('https://api.openai.com/v1/chat/completions', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + state.aiApiKey.trim() },
              body: JSON.stringify({ model: 'gpt-4o-mini', messages: [{ role: 'system', content: ctx }, { role: 'user', content: text }] })
            });
            const data = await res.json();
            reply = data?.choices?.[0]?.message?.content || '';
          }
        } catch (e) {
          reply = '';
          toast('تعذر الاتصال بالذكاء السحابي — تم الرد بالعقل المحلي.', 'err');
        }
      }

      if (!reply) reply = buildLocalAiReply(text);
      state.chat.push({ role: 'ai', text: reply });
      saveState(); renderAi();
    }

    function parseMagicImport(raw, replaceAll) {
      const text = raw.trim();
      if (!text) return toast('الصق نص الجدول أولاً.', 'err');
      let parsed = [];

      // Try JSON first
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        try {
          const arr = JSON.parse(jsonMatch[0]);
          if (Array.isArray(arr)) {
            parsed = arr.map((x, idx) => ({
              id: 'imp_' + Date.now() + '_' + idx,
              title: String(x.title || x.name || x.task || 'مهمة'),
              category: String(x.category || x.cat || 'محل'),
              time: String(x.time || 'مرن'),
              difficulty: String(x.difficulty || x.level || 'متوسط'),
              xp: Math.max(10, Math.min(200, Number(x.xp) || 35)),
              done: false,
              recurring: true,
              postpones: 0
            }));
          }
        } catch (e) {}
      }

      // Fallback pipe-separated lines: time | title | category | difficulty | xp
      if (!parsed.length) {
        const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
        lines.forEach((line, idx) => {
          const parts = line.split('|').map(p => p.trim());
          if (parts.length >= 2) {
            parsed.push({
              id: 'imp_' + Date.now() + '_' + idx,
              time: parts[0] || 'مرن',
              title: parts[1] || 'مهمة',
              category: parts[2] || 'عام',
              difficulty: parts[3] || 'متوسط',
              xp: Math.max(10, Math.min(200, Number(parts[4]) || 30)),
              done: false,
              recurring: true,
              postpones: 0
            });
          } else {
            parsed.push({
              id: 'imp_' + Date.now() + '_' + idx,
              time: 'مرن',
              title: line.replace(/^[-*•\d.)\s]+/, ''),
              category: 'عام',
              difficulty: 'متوسط',
              xp: 30,
              done: false,
              recurring: true,
              postpones: 0
            });
          }
        });
      }

      if (!parsed.length) return toast('ما قدرنا نقرأ مهام واضحة من النص.', 'err');
      state.tasks = replaceAll ? parsed : [...state.tasks, ...parsed];
      celebrate(false);
      toast(`✨ تم تحويل ${parsed.length} مهام إلى جدولك بنجاح!`, 'win');
      saveState(); renderAll();
      switchTab('home');
    }

    function renderBooks() {
      const box = document.getElementById('booksList');
      if (!state.books.length) {
        box.innerHTML = `<div class="text-xs text-[var(--text-muted)] p-4">أضف أول كتاب لك عشان تتابع صفحاته وتكسب كأس القارئ.</div>`;
        return;
      }
      box.innerHTML = state.books.map(b => {
        const pct = Math.min(100, Math.round((b.current / (b.total || 1)) * 100));
        return `
          <div class="rounded-xl bg-[var(--bg-elevated)]/65 border border-[var(--border)] p-4 space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <div>
                <div class="text-sm font-extrabold">${escapeHtml(b.title)}</div>
                <div class="text-xs text-[var(--text-muted)]">${escapeHtml(b.author || '')}</div>
              </div>
              <button data-del-book="${b.id}" class="text-xs text-rose-400">✕</button>
            </div>
            <div>
              <div class="flex justify-between text-xs mb-1"><span>صفحة ${b.current} من ${b.total}</span><span class="font-bold text-[var(--accent)]">${pct}%</span></div>
              <div class="h-2 bar-track"><div class="h-full bar-fill" style="width:${pct}%"></div></div>
            </div>
            ${b.notes ? `<div class="text-[11px] text-[var(--text-muted)] bg-[var(--bg-main)]/40 rounded-lg p-2">“${escapeHtml(b.notes)}”</div>` : ''}
            <div class="flex gap-2">
              <button data-add-pages="${b.id}" class="os-btn px-3 py-1.5 text-xs">+5 صفحات (+15 XP)</button>
              <button data-edit-book-note="${b.id}" class="os-btn-ghost px-3 py-1.5 text-xs">اقتباس / ملاحظة</button>
            </div>
          </div>
        `;
      }).join('');

      box.querySelectorAll('[data-add-pages]').forEach(btn => btn.onclick = () => {
        const b = state.books.find(x => x.id === btn.dataset.addPages);
        if (!b) return;
        const wasDone = b.current >= b.total;
        b.current = Math.min(b.total, b.current + 5);
        addXp(15, `قراءة ${b.title}`);
        if (!wasDone && b.current >= b.total) {
          state.booksFinished += 1;
          celebrate(true);
          addXp(120, `إكمال كتاب ${b.title}!`);
        }
        saveState(); renderBooks();
      });
      box.querySelectorAll('[data-del-book]').forEach(btn => btn.onclick = () => {
        state.books = state.books.filter(x => x.id !== btn.dataset.delBook);
        saveState(); renderBooks();
      });
      box.querySelectorAll('[data-edit-book-note]').forEach(btn => btn.onclick = () => {
        const b = state.books.find(x => x.id === btn.dataset.editBookNote);
        if (!b) return;
        showModal('إضافة اقتباس أو فكرة', `
          <textarea id="mBookNote" rows="4" class="w-full rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] p-3 text-sm outline-none">${escapeHtml(b.notes || '')}</textarea>
          <button id="mSaveBookNote" class="os-btn w-full py-2 text-sm">حفظ الملاحظة</button>
        `);
        document.getElementById('mSaveBookNote').onclick = () => {
          b.notes = document.getElementById('mBookNote').value.trim();
          saveState(); renderBooks(); closeModal();
        };
      });
    }

    function renderTrophies() {
      document.getElementById('crateCountBig').textContent = state.crates;
      const chart = document.getElementById('weeklyChart');
      chart.innerHTML = state.history.map(h => `
        <div class="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
          <span class="text-[10px] font-bold text-[var(--text-muted)]">${h.pct}%</span>
          <div class="w-full max-w-[30px] rounded-t-lg bar-fill" style="height:${Math.max(6, h.pct)}%"></div>
          <span class="text-[10px] text-[var(--text-muted)]">${h.day}</span>
        </div>
      `).join('');

      const days = state.mirrorDays || 90;
      const dailyPages = Math.max(1, state.quran.goalToday);
      const qPages = days * dailyPages;
      const booksEst = Math.max(1, Math.floor((days * 12) / 250));
      const focusHrs = Math.round((days * 45) / 60);
      const xpEst = days * 160;
      document.getElementById('mirrorStats').innerHTML = `
        <div class="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] p-3">
          <div class="text-[11px] text-[var(--text-muted)]">صفحات قرآن</div>
          <div class="text-lg font-extrabold text-emerald-400 mt-0.5">${qPages}</div>
          <div class="text-[10px] text-[var(--text-muted)]">≈ ${(qPages / 604).toFixed(1)} ختمة</div>
        </div>
        <div class="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] p-3">
          <div class="text-[11px] text-[var(--text-muted)]">كتب متوقعة</div>
          <div class="text-lg font-extrabold text-sky-400 mt-0.5">${booksEst} كتب</div>
        </div>
        <div class="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] p-3">
          <div class="text-[11px] text-[var(--text-muted)]">ساعات تركيز</div>
          <div class="text-lg font-extrabold text-amber-400 mt-0.5">${focusHrs} ساعة</div>
        </div>
        <div class="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] p-3">
          <div class="text-[11px] text-[var(--text-muted)]">مجموع XP متوقع</div>
          <div class="text-lg font-extrabold text-rose-400 mt-0.5">+${xpEst}</div>
        </div>
      `;

      const trophies = getTrophies();
      const unlockedCount = trophies.filter(t => t.cur >= t.max).length;
      document.getElementById('trophyProgressText').textContent = `${unlockedCount} / ${trophies.length} مفتوح`;
      document.getElementById('trophyGrid').innerHTML = trophies.map(t => {
        const ok = t.cur >= t.max;
        const pct = Math.min(100, Math.round((t.cur / (t.max || 1)) * 100));
        return `
          <div class="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/65 p-3 text-center space-y-1.5 ${ok ? '' : 'locked-item'}">
            ${trophySvg(t.icon, t.color, ok)}
            <div class="text-xs font-extrabold">${t.name}</div>
            <div class="text-[10px] text-[var(--text-muted)]">${t.desc}</div>
            <div class="h-1.5 bar-track mt-1"><div class="h-full bar-fill" style="width:${pct}%"></div></div>
            <div class="text-[10px] font-bold ${ok ? 'text-emerald-400' : 'text-[var(--text-muted)]'}">${ok ? 'مفتوح ✓' : `${t.cur} / ${t.max}`}</div>
          </div>
        `;
      }).join('');
    }

    function renderSettings() {
      const lvl = getLevel();
      const unlockedTh = THEMES.filter(th => isUnlocked(th.reqType, th.reqVal)).length;
      const thBadge = document.getElementById('themesUnlockedBadge');
      if (thBadge) thBadge.textContent = `${unlockedTh} / ${THEMES.length} مفتوح`;
      document.getElementById('themesGrid').innerHTML = THEMES.map(th => {
        const ok = isUnlocked(th.reqType, th.reqVal);
        const active = state.theme === th.id;
        return `
          <button data-theme-pick="${th.id}" class="rounded-xl border p-3 text-right space-y-2 transition ${active ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]' : 'border-[var(--border)]'} ${ok ? '' : 'locked-item'} bg-[var(--bg-elevated)]/60">
            <div class="h-10 rounded-lg" style="background:${th.swatch}"></div>
            <div class="flex items-center justify-between text-xs font-bold">
              <span>${th.name}</span>
              <span>${ok ? (active ? '✓ نشط' : 'مفتوح') : '🔒'}</span>
            </div>
            <div class="text-[10px] text-[var(--text-muted)]">${th.reqLabel}</div>
          </button>
        `;
      }).join('');
      document.querySelectorAll('[data-theme-pick]').forEach(btn => btn.onclick = () => {
        const th = THEMES.find(x => x.id === btn.dataset.themePick);
        if (!th) return;
        if (!isUnlocked(th.reqType, th.reqVal)) return toast(`مقفول! شرط الفتح: ${th.reqLabel}`, 'err');
        state.theme = th.id;
        saveState(); applyAppearance(); renderSettings();
        toast(`تم تفعيل ثيم ${th.name}`);
      });

      document.getElementById('cardStylesList').innerHTML = CARD_STYLES.map(cs => {
        const ok = lvl >= cs.reqLvl;
        const active = state.cardStyle === cs.id;
        return `
          <button data-style-pick="${cs.id}" class="w-full rounded-xl border border-[var(--border)] px-3 py-2 text-xs flex items-center justify-between ${active ? 'border-[var(--accent)] text-[var(--accent)] font-bold' : ''} ${ok ? '' : 'locked-item'} bg-[var(--bg-elevated)]/60">
            <span>${cs.name}</span>
            <span>${ok ? (active ? '✓ مفعل' : 'تفعيل') : `🔒 مستوى ${cs.reqLvl}`}</span>
          </button>
        `;
      }).join('');
      document.querySelectorAll('[data-style-pick]').forEach(btn => btn.onclick = () => {
        const cs = CARD_STYLES.find(x => x.id === btn.dataset.stylePick);
        if (!cs) return;
        if (lvl < cs.reqLvl) return toast(`يُفتح في المستوى ${cs.reqLvl}`, 'err');
        state.cardStyle = cs.id;
        saveState(); applyAppearance(); renderSettings();
      });

      document.getElementById('personasList').innerHTML = PERSONAS.map(p => {
        const ok = lvl >= p.reqLvl;
        const active = state.persona === p.id;
        return `
          <button data-persona-pick="${p.id}" class="w-full rounded-xl border border-[var(--border)] p-2.5 text-right ${active ? 'border-[var(--accent)]' : ''} ${ok ? '' : 'locked-item'} bg-[var(--bg-elevated)]/60">
            <div class="flex items-center justify-between text-xs font-bold">
              <span>${p.name}</span>
              <span>${ok ? (active ? '✓ نشط' : 'اختيار') : `🔒 مستوى ${p.reqLvl}`}</span>
            </div>
            <div class="text-[10px] text-[var(--text-muted)] mt-0.5">${p.desc}</div>
          </button>
        `;
      }).join('');
      document.querySelectorAll('[data-persona-pick]').forEach(btn => btn.onclick = () => {
        const p = PERSONAS.find(x => x.id === btn.dataset.personaPick);
        if (!p) return;
        if (lvl < p.reqLvl) return toast(`تُفتح هذه الشخصية في المستوى ${p.reqLvl}`, 'err');
        state.persona = p.id;
        saveState(); renderAll(); toast(`تم تغيير شخصية الذكاء إلى: ${p.name}`);
      });

      document.getElementById('toggleGlow').checked = state.glow;
      document.getElementById('toggleSound').checked = state.sound;
      document.getElementById('toggleHardcore').checked = state.hardcoreFocus;
      document.getElementById('aiProviderSelect').value = state.aiProvider;
      document.getElementById('aiApiKeyInput').value = state.aiApiKey;
    }

    function renderAll() {
      applyAppearance();
      renderHeader();
      renderHome();
      renderWorship();
      renderAi();
      renderBooks();
      renderTrophies();
      renderSettings();
    }

    function switchTab(tabName) {
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      const target = document.getElementById(`tab-${tabName}`);
      if (target) target.classList.add('active');
      document.querySelectorAll('.nav-pill').forEach(b => b.classList.toggle('active', b.dataset.tab === tabName));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function showModal(title, html) {
      document.getElementById('modalTitle').textContent = title;
      document.getElementById('modalBody').innerHTML = html;
      document.getElementById('appModal').classList.remove('hidden');
    }
    window.closeModal = function() {
      document.getElementById('appModal').classList.add('hidden');
    };

    function escapeHtml(str) {
      return String(str || '').replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
    }

    // Focus Mode Logic
    function openFocus(title = 'جلسة تركيز', taskId = null, mins = 25) {
      focusState.taskTitle = title;
      focusState.taskId = taskId;
      focusState.total = mins * 60;
      focusState.seconds = mins * 60;
      focusState.leftCount = 0;
      focusState.running = false;
      clearInterval(focusState.timerId);
      document.getElementById('focusTaskTitle').textContent = title;
      document.getElementById('focusWarnText').textContent = '';
      document.getElementById('btnFocusToggle').textContent = 'ابدأ';
      updateFocusDisplay();
      document.getElementById('focusOverlay').classList.remove('hidden');
    }

    function updateFocusDisplay() {
      const m = String(Math.floor(focusState.seconds / 60)).padStart(2, '0');
      const s = String(focusState.seconds % 60).padStart(2, '0');
      document.getElementById('focusTimerDisplay').textContent = `${m}:${s}`;
      const circ = 326.7;
      const offset = circ * (1 - focusState.seconds / (focusState.total || 1));
      document.getElementById('focusRingCircle').style.strokeDashoffset = String(offset);
    }

    function stopFocusNoise() {
      if (focusState.noiseNode) {
        try { focusState.noiseNode.stop(); } catch (e) {}
        focusState.noiseNode = null;
      }
    }

    function completeFocusSession() {
      clearInterval(focusState.timerId);
      focusState.running = false;
      stopFocusNoise();
      document.getElementById('focusOverlay').classList.add('hidden');
      const bonus = focusState.leftCount === 0 ? 2 : 1;
      const xpGain = Math.max(20, Math.round((focusState.total / 60) * 3) * bonus);
      state.focusSessions += 1;
      state.focusMinutesTotal += Math.round(focusState.total / 60);
      if (focusState.taskId) {
        const t = state.tasks.find(x => x.id === focusState.taskId);
        if (t && !t.done) { t.done = true; damageBoss(25); }
      }
      celebrate(true);
      addXp(xpGain, bonus === 2 ? 'جلسة تركيز نظيفة 2×' : 'إكمال جلسة تركيز');
    }

    async function fetchSanaaPrayers() {
      try {
        const res = await fetch('https://api.aladhan.com/v1/timingsByCity?city=Sanaa&country=Yemen&method=4');
        const data = await res.json();
        const tm = data?.data?.timings;
        if (!tm) throw new Error('missing');
        const map = { Fajr: tm.Fajr, Dhuhr: tm.Dhuhr, Asr: tm.Asr, Maghrib: tm.Maghrib, Isha: tm.Isha };
        state.prayers.items.forEach(p => { if (map[p.key]) p.time = map[p.key].slice(0, 5); });
        state.prayers.source = `محدث مباشرة من Aladhan API • صنعاء (${data.data.date.readable})`;
        saveState(); renderWorship();
        toast('تم تحديث أوقات الصلاة لصنعاء بنجاح.');
      } catch (e) {
        toast('تعذر التحديث المباشر — تم الإبقاء على التوقيت المحلي الاحتياطي لصنعاء.', 'err');
      }
    }

    function copyTextSafe(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => toast('تم النسخ بنجاح!')).catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    }
    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); toast('تم النسخ بنجاح!'); } catch (e) { toast('انسخ النص يدوياً.', 'err'); }
      ta.remove();
    }

    function openCrateReward() {
      if (state.crates <= 0) return toast('ما معك صناديق حالياً. أنجز مهامك أو اهزم الزعيم!', 'err');
      state.crates -= 1;
      const roll = Math.random();
      let rewardHtml = '';
      if (roll < 0.35) {
        state.shields += 1;
        rewardHtml = `<div class="text-4xl">🛡️</div><div class="font-extrabold text-lg">درع تجميد سلسلة!</div><div class="text-xs text-[var(--text-muted)]">يحمي سلسلتك في الأيام الطارئة.</div>`;
      } else if (roll < 0.75) {
        state.xp += 100;
        state.todayXp += 100;
        rewardHtml = `<div class="text-4xl">⚡</div><div class="font-extrabold text-lg text-[var(--accent)]">+100 XP فورية!</div><div class="text-xs text-[var(--text-muted)]">دفعة قوية لترقية مستواك!</div>`;
      } else {
        state.boss.hp = Math.max(0, state.boss.hp - 40);
        rewardHtml = `<div class="text-4xl">💥</div><div class="font-extrabold text-lg text-rose-400">قنبلة ضرر (-40 HP)!</div><div class="text-xs text-[var(--text-muted)]">ضربة قوية مباشرة في زعيم اليوم!</div>`;
      }
      celebrate(true);
      playTone(760, 0.2, 'triangle', 0.1);
      saveState(); renderAll();
      showModal('🎁 فتحت صندوق الغنائم!', `<div class="text-center space-y-3 py-2">${rewardHtml}<button onclick="closeModal()" class="os-btn px-6 py-2 text-sm mt-2">روعة!</button></div>`);
    }

    // Event Wiring
    document.querySelectorAll('.nav-pill').forEach(b => b.onclick = () => switchTab(b.dataset.tab));
    document.querySelectorAll('.cat-filter').forEach(b => b.onclick = () => {
      activeCategory = b.dataset.cat;
      document.querySelectorAll('.cat-filter').forEach(x => {
        x.classList.remove('active', 'border-[var(--accent)]', 'text-[var(--accent)]', 'font-bold');
      });
      b.classList.add('active', 'border-[var(--accent)]', 'text-[var(--accent)]', 'font-bold');
      renderHome();
    });

    document.getElementById('modalCloseBtn').onclick = window.closeModal;
    document.getElementById('appModal').onclick = e => { if (e.target.id === 'appModal') window.closeModal(); };

    document.getElementById('btnOpenPanic').onclick = () => {
      const pending = state.tasks.find(t => !t.done);
      openFocus(pending ? `خطوة دقيقتين: ${pending.title}` : 'قراءة صفحة واحدة أو تسبيح دقيقتين', pending ? pending.id : null, 2);
      toast('⚡ طوارئ الكسل: دقيقتين فقط وتنطلق!', 'win');
    };

    document.getElementById('btnStartQuickFocus').onclick = () => openFocus('جلسة تركيز عميق', null, 25);
    document.getElementById('btnAiFocusTrigger').onclick = () => openFocus('جلسة تركيز من رفيقك الذكي', null, 25);

    document.getElementById('btnOpenAddTask').onclick = () => {
      showModal('إضافة مهمة جديدة', `
        <div class="space-y-2.5 text-xs">
          <input id="ntTitle" type="text" class="w-full rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] px-3 py-2.5 text-sm outline-none" placeholder="اسم المهمة" />
          <div class="grid grid-cols-2 gap-2">
            <select id="ntCat" class="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] px-3 py-2 outline-none">
              <option>محل</option><option>تنظيف</option><option>قراءة</option><option>قرآن</option><option>أذكار</option><option>صلاة</option><option>دراسة</option>
            </select>
            <input id="ntTime" type="text" class="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] px-3 py-2 outline-none" placeholder="الوقت (مثلاً 17:00)" />
          </div>
          <div class="grid grid-cols-2 gap-2">
            <select id="ntDiff" class="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] px-3 py-2 outline-none">
              <option>عادي</option><option selected>متوسط</option><option>صعب</option><option>ملحمي</option>
            </select>
            <input id="ntXp" type="number" min="10" max="200" value="35" class="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] px-3 py-2 outline-none" />
          </div>
          <button id="ntSave" class="os-btn w-full py-2.5 text-sm">إضافة للجدول</button>
        </div>
      `);
      document.getElementById('ntSave').onclick = () => {
        const title = document.getElementById('ntTitle').value.trim();
        if (!title) return toast('اكتب اسم المهمة أولاً.', 'err');
        state.tasks.unshift({
          id: 't_' + Date.now(),
          title,
          category: document.getElementById('ntCat').value,
          time: document.getElementById('ntTime').value.trim() || 'مرن',
          difficulty: document.getElementById('ntDiff').value,
          xp: Number(document.getElementById('ntXp').value) || 35,
          done: false,
          recurring: true,
          postpones: 0
        });
        saveState(); renderAll(); closeModal(); toast('تمت إضافة المهمة!');
      };
    };

    document.getElementById('btnHitBoss').onclick = () => {
      damageBoss(25);
      playTone(220, 0.1, 'sawtooth', 0.06);
      saveState(); renderAll();
    };

    document.getElementById('btnEditBoss').onclick = () => {
      showModal('تعديل زعيم اليوم', `
        <input id="mBossTitle" type="text" value="${escapeHtml(state.boss.title)}" class="w-full rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] px-3 py-2.5 text-sm outline-none" />
        <button id="mBossSave" class="os-btn w-full py-2 text-sm">تحديث وإعادة إحياء الزعيم</button>
      `);
      document.getElementById('mBossSave').onclick = () => {
        const t = document.getElementById('mBossTitle').value.trim();
        if (!t) return;
        state.boss = { title: t, hp: 100, maxHp: 100, defeatedToday: false };
        saveState(); renderAll(); closeModal();
      };
    };

    document.getElementById('btnOpenNightReview').onclick = () => {
      const unprayed = state.prayers.items.filter(p => p.status === 'pending').map(p => p.name);
      showModal('🌙 ملخص الليلة', `
        <div class="space-y-2.5 text-sm">
          <div class="flex justify-between"><span>نسبة إنجاز اليوم:</span><b class="text-[var(--accent)]">${calcDayPct()}%</b></div>
          <div class="flex justify-between"><span>المهام المكتملة:</span><b>${state.tasks.filter(t => t.done).length} / ${state.tasks.length}</b></div>
          <div class="flex justify-between"><span>صلوات غير مسجلة:</span><b class="${unprayed.length ? 'text-rose-400' : 'text-emerald-400'}">${unprayed.length ? unprayed.join('، ') : 'لا يوجد ما شاء الله!'}</b></div>
          <div class="flex justify-between"><span>XP اليوم:</span><b>${state.todayXp}</b></div>
          <p class="text-xs text-[var(--text-muted)] pt-2 border-t border-[var(--border)]">كل يوم تقفله بأكثر من 70% يرفع سلسلتك ويقربك من الكأس التالي.</p>
        </div>
      `);
    };

    document.getElementById('btnNewDayReset').onclick = () => {
      const pct = calcDayPct();
      state.history.shift();
      state.history.push({ day: 'أمس', pct });
      state.history[state.history.length - 1] = { day: 'اليوم', pct: 0 };
      if (pct >= 50) {
        state.streak += 1;
        if (pct >= 80) state.crates += 1;
      } else if (state.shields > 0) {
        state.shields -= 1;
        toast('🛡️ درع التجميد حمى سلسلتك اليوم!');
      } else {
        state.streak = 1;
      }
      state.todayXp = 0;
      state.tasks.forEach(t => { if (t.recurring) t.done = false; });
      state.prayers.items.forEach(p => p.status = 'pending');
      state.quran.readToday = 0;
      state.tasbeeh.totalToday = 0;
      state.adhkar.forEach(d => d.done = false);
      state.boss.hp = state.boss.maxHp;
      state.boss.defeatedToday = false;
      saveState(); renderAll();
      toast('🌅 بداية يوم جديد! موفق يا بطل.', 'win');
    };

    document.getElementById('btnRefreshPrayers').onclick = fetchSanaaPrayers;

    document.getElementById('btnAddQuranPage').onclick = () => {
      state.quran.readToday += 1;
      state.quran.totalPages += 1;
      if (state.quran.readToday === 1) state.quran.streak += 1;
      addXp(20, 'صفحة قرآن');
    };
    document.getElementById('btnSaveQuranMark').onclick = () => {
      state.quran.surah = document.getElementById('quranSurahInput').value.trim() || 'البقرة';
      state.quran.ayah = Number(document.getElementById('quranAyahInput').value) || 1;
      state.quran.goalToday = Math.max(1, Number(document.getElementById('quranGoalInput').value) || 4);
      saveState(); renderAll(); toast('تم حفظ علامة القرآن.');
    };

    document.getElementById('btnTasbeehTap').onclick = () => {
      state.tasbeeh.count += 1;
      state.tasbeeh.totalToday += 1;
      playTone(460, 0.04, 'sine', 0.04);
      if (navigator.vibrate) try { navigator.vibrate(15); } catch (e) {}
      if (state.tasbeeh.count >= state.tasbeeh.target) {
        state.tasbeeh.count = 0;
        addXp(15, `إتمام 33 ${state.tasbeeh.phrases[state.tasbeeh.phraseIndex]}`);
      } else {
        saveState();
        document.getElementById('tasbeehCount').textContent = state.tasbeeh.count;
        document.getElementById('tasbeehTotalToday').textContent = state.tasbeeh.totalToday;
      }
    };
    document.getElementById('btnTasbeehReset').onclick = () => {
      state.tasbeeh.count = 0; saveState(); renderWorship();
    };
    document.getElementById('btnAddCustomDhikr').onclick = () => {
      showModal('إضافة ذكر مخصص', `
        <input id="mDhikrTitle" type="text" class="w-full rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] px-3 py-2.5 text-sm outline-none" placeholder="مثال: الاستغفار 100 مرة" />
        <button id="mDhikrSave" class="os-btn w-full py-2 text-sm">إضافة</button>
      `);
      document.getElementById('mDhikrSave').onclick = () => {
        const title = document.getElementById('mDhikrTitle').value.trim();
        if (!title) return;
        state.adhkar.push({ id: 'd_' + Date.now(), title, done: false });
        saveState(); renderWorship(); closeModal();
      };
    };

    document.getElementById('aiChatForm').onsubmit = e => {
      e.preventDefault();
      const inp = document.getElementById('aiChatInput');
      const v = inp.value.trim();
      inp.value = '';
      handleAiSubmit(v);
    };
    document.querySelectorAll('.quick-ai').forEach(b => b.onclick = () => handleAiSubmit(b.dataset.qprompt));

    document.getElementById('btnCopyAiPrompt').onclick = () => {
      const promptTxt = `أعطني جدول يومي مرتب لي على شكل مصفوفة JSON فقط بدون شرح إضافي، يحتوي كل عنصر على: title (اسم المهمة)، category (محل/تنظيف/قراءة/قرآن/أذكار/صلاة/دراسة)، time (HH:MM)، difficulty (عادي/متوسط/صعب/ملحمي)، xp (رقم بين 15 و80).`;
      copyTextSafe(promptTxt);
    };

    document.getElementById('btnFillSampleImport').onclick = () => {
      document.getElementById('magicImportInput').value =
        '05:30 | أذكار الصباح وورد القرآن | قرآن | متوسط | 45\n09:00 | ترتيب المحل وجرد الرفوف | محل | عادي | 30\n13:30 | رفع منتجات Original Store | محل | ملحمي | 75\n17:00 | قراءة 20 دقيقة | قراءة | عادي | 25\n20:30 | مذاكرة وتطوير برمجي | دراسة | صعب | 60';
    };

    document.getElementById('btnParseMagicImport').onclick = () => {
      parseMagicImport(document.getElementById('magicImportInput').value, document.getElementById('importReplaceToggle').checked);
    };

    document.getElementById('btnOpenAddBook').onclick = () => {
      showModal('إضافة كتاب جديد', `
        <div class="space-y-2.5 text-xs">
          <input id="nbTitle" type="text" class="w-full rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] px-3 py-2.5 text-sm outline-none" placeholder="اسم الكتاب" />
          <input id="nbAuthor" type="text" class="w-full rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] px-3 py-2 outline-none" placeholder="اسم المؤلف" />
          <input id="nbTotal" type="number" min="10" value="250" class="w-full rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] px-3 py-2 outline-none" placeholder="عدد الصفحات" />
          <button id="nbSave" class="os-btn w-full py-2.5 text-sm">حفظ الكتاب</button>
        </div>
      `);
      document.getElementById('nbSave').onclick = () => {
        const title = document.getElementById('nbTitle').value.trim();
        if (!title) return;
        state.books.unshift({ id: 'b_' + Date.now(), title, author: document.getElementById('nbAuthor').value.trim(), current: 0, total: Math.max(10, Number(document.getElementById('nbTotal').value) || 200), notes: '' });
        saveState(); renderBooks(); closeModal();
      };
    };

    document.getElementById('btnOpenCrate').onclick = openCrateReward;
    document.getElementById('btnQuickCrate').onclick = openCrateReward;

    document.querySelectorAll('.mirror-btn').forEach(b => b.onclick = () => {
      state.mirrorDays = Number(b.dataset.days);
      document.querySelectorAll('.mirror-btn').forEach(x => x.classList.remove('border-[var(--accent)]', 'text-[var(--accent)]'));
      b.classList.add('border-[var(--accent)]', 'text-[var(--accent)]');
      saveState(); renderTrophies();
    });

    document.getElementById('toggleGlow').onchange = e => { state.glow = e.target.checked; saveState(); applyAppearance(); };
    document.getElementById('toggleSound').onchange = e => { state.sound = e.target.checked; saveState(); };
    document.getElementById('toggleHardcore').onchange = e => { state.hardcoreFocus = e.target.checked; saveState(); };

    document.getElementById('btnSaveAiSettings').onclick = () => {
      state.aiProvider = document.getElementById('aiProviderSelect').value;
      state.aiApiKey = document.getElementById('aiApiKeyInput').value.trim();
      saveState(); renderAi(); toast('تم حفظ إعدادات الذكاء محلياً بأمان.');
    };

    document.getElementById('btnExportJson').onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'hayati_os_backup.json'; a.click();
      URL.revokeObjectURL(url);
      toast('تم تنزيل النسخة الاحتياطية.');
    };

    document.getElementById('inputImportJson').onchange = e => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          state = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), JSON.parse(reader.result));
          saveState(); renderAll(); toast('تمت استعادة بياناتك بنجاح!');
        } catch (err) { toast('الملف غير صالح.', 'err'); }
      };
      reader.readAsText(file);
    };

    document.getElementById('btnDemoBoost').onclick = () => {
      state.streak = Math.max(state.streak, 7);
      state.crates += 2;
      addXp(300, 'تعزيز تجريبي');
    };

    document.getElementById('btnResetAllData').onclick = () => {
      showModal('تأكيد تصفير البيانات', `
        <p class="text-xs text-[var(--text-muted)]">سيتم مسح كل النقاط والمهام والنسخة المحلية وإعادة التطبيق لحالته الأولى.</p>
        <div class="flex gap-2">
          <button id="confirmResetYes" class="flex-1 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">نعم، صفّر</button>
          <button onclick="closeModal()" class="flex-1 os-btn-ghost py-2 text-xs">إلغاء</button>
        </div>
      `);
      document.getElementById('confirmResetYes').onclick = () => {
        state = JSON.parse(JSON.stringify(DEFAULT_STATE));
        saveState(); renderAll(); closeModal(); toast('تم تصفير البيانات.');
      };
    };

    // Focus Overlay Controls
    document.querySelectorAll('.focus-dur').forEach(b => b.onclick = () => {
      clearInterval(focusState.timerId);
      focusState.running = false;
      const m = Number(b.dataset.min);
      focusState.total = m * 60;
      focusState.seconds = m * 60;
      document.getElementById('btnFocusToggle').textContent = 'ابدأ';
      document.querySelectorAll('.focus-dur').forEach(x => x.classList.remove('border-[var(--accent)]', 'text-[var(--accent)]'));
      b.classList.add('border-[var(--accent)]', 'text-[var(--accent)]');
      updateFocusDisplay();
    });

    document.getElementById('btnFocusToggle').onclick = () => {
      if (focusState.running) {
        clearInterval(focusState.timerId);
        focusState.running = false;
        document.getElementById('btnFocusToggle').textContent = 'استكمال';
      } else {
        focusState.running = true;
        document.getElementById('btnFocusToggle').textContent = 'إيقاف مؤقت';
        focusState.timerId = setInterval(() => {
          focusState.seconds -= 1;
          updateFocusDisplay();
          if (focusState.seconds <= 0) completeFocusSession();
        }, 1000);
      }
    };

    document.getElementById('btnFocusNoise').onclick = () => {
      if (focusState.noiseNode) { stopFocusNoise(); toast('تم إيقاف الصوت الهادئ.'); return; }
      try {
        if (!focusState.audioCtx) focusState.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const ctx = focusState.audioCtx;
        if (ctx.state === 'suspended') ctx.resume();
        const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.04;
        const src = ctx.createBufferSource();
        src.buffer = buf; src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass'; filter.frequency.value = 420;
        src.connect(filter); filter.connect(ctx.destination);
        src.start();
        focusState.noiseNode = src;
        toast('🌧️ تم تشغيل صوت التركيز الهادئ.');
      } catch (e) {}
    };

    document.getElementById('btnFocusCompleteNow').onclick = completeFocusSession;
    document.getElementById('btnFocusClose').onclick = () => {
      clearInterval(focusState.timerId);
      focusState.running = false;
      stopFocusNoise();
      document.getElementById('focusOverlay').classList.add('hidden');
    };

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && focusState.running && state.hardcoreFocus) {
        focusState.leftCount += 1;
        document.getElementById('focusWarnText').textContent = `⚠️ خرجت من التطبيق (${focusState.leftCount}×) — ضاع بونص 2×`;
      }
    });

    // === SMART INTERACTIVE ACTION NOTIFICATIONS ===
    let snoozeTimerId = null;
    function hideActionNotif() {
      document.getElementById('actionNotifWrap').classList.add('hidden');
    }
    document.getElementById('btnDismissActionNotif').onclick = hideActionNotif;

    function triggerSmartActionNotif() {
      const wrap = document.getElementById('actionNotifWrap');
      const iconEl = document.getElementById('actionNotifIcon');
      const titleEl = document.getElementById('actionNotifTitle');
      const msgEl = document.getElementById('actionNotifMsg');
      const btnsEl = document.getElementById('actionNotifButtons');

      const pendingPrayer = state.prayers.items.find(p => p.status === 'pending');
      const pendingTask = state.tasks.find(t => !t.done);

      if (pendingPrayer) {
        iconEl.textContent = '🕌';
        titleEl.textContent = `متابعة ذكية • صلاة ${pendingPrayer.name}`;
        msgEl.textContent = `يا أصيل، صلاة ${pendingPrayer.name} لسه ما تسجلت — صليت ولا لسه؟ رد من هنا مباشرة.`;
        btnsEl.innerHTML = `
          <button id="anPrayYes" class="os-btn px-3 py-1.5 text-[11px]">✅ صليت</button>
          <button id="anPrayLate" class="os-btn-ghost px-3 py-1.5 text-[11px] font-bold">صليت لاحقاً</button>
          <button id="anSnooze" class="os-btn-ghost px-3 py-1.5 text-[11px]">⏰ ذكرني بعد شوي</button>
        `;
        wrap.classList.remove('hidden');
        playTone(540, 0.1, 'triangle', 0.06);
        document.getElementById('anPrayYes').onclick = () => {
          pendingPrayer.status = 'ontime';
          hideActionNotif();
          addXp(40, `صلاة ${pendingPrayer.name}`);
          damageBoss(15);
        };
        document.getElementById('anPrayLate').onclick = () => {
          pendingPrayer.status = 'late';
          hideActionNotif();
          addXp(25, `صلاة ${pendingPrayer.name}`);
          damageBoss(10);
        };
        document.getElementById('anSnooze').onclick = () => {
          hideActionNotif();
          toast('تمام، بذكرك بعد شوي ⏰');
          clearTimeout(snoozeTimerId);
          snoozeTimerId = setTimeout(triggerSmartActionNotif, 15000);
        };
        return;
      }

      if (pendingTask) {
        iconEl.textContent = '🤖';
        titleEl.textContent = 'متابعة ذكية للمهام';
        msgEl.textContent = `مهمة "${pendingTask.title}" لسه مفتوحة — أنجزتها ولا تبي تبدأ فيها؟`;
        btnsEl.innerHTML = `
          <button id="anTaskDone" class="os-btn px-3 py-1.5 text-[11px]">✅ أنجزتها (+${pendingTask.xp} XP)</button>
          <button id="anTaskFocus" class="os-btn-ghost px-3 py-1.5 text-[11px] font-bold">🎯 تركيز 5 د</button>
          <button id="anTaskLater" class="os-btn-ghost px-3 py-1.5 text-[11px]">لاحقاً</button>
        `;
        wrap.classList.remove('hidden');
        playTone(540, 0.1, 'triangle', 0.06);
        document.getElementById('anTaskDone').onclick = () => {
          hideActionNotif();
          toggleTask(pendingTask.id);
        };
        document.getElementById('anTaskFocus').onclick = () => {
          hideActionNotif();
          openFocus(pendingTask.title, pendingTask.id, 5);
        };
        document.getElementById('anTaskLater').onclick = () => {
          pendingTask.postpones = (pendingTask.postpones || 0) + 1;
          hideActionNotif();
          saveState(); renderAll();
          toast('تمام، بسجلها في رادار المتابعة.');
        };
        return;
      }

      toast('ما شاء الله! كل صلواتك ومهامك مسجلة اليوم 🎉', 'win');
    }

    const btnTestNotif = document.getElementById('btnTestActionNotif');
    if (btnTestNotif) btnTestNotif.onclick = triggerSmartActionNotif;

    // Light / Dark Mode Instant Switchers
    const btnMode = document.getElementById('btnToggleMode');
    if (btnMode) btnMode.onclick = () => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
      saveState(); applyAppearance();
      toast(state.mode === 'light' ? '☀️ تم تفعيل الوضع النهاري' : '🌙 تم تفعيل الوضع الليلي');
    };
    document.querySelectorAll('[data-mode-pick]').forEach(p => p.onclick = () => {
      state.mode = p.dataset.modePick;
      saveState(); applyAppearance();
    });

    // Boot
    renderAll();
    setTimeout(() => { if (state.prayers.items.some(p => p.status === "pending")) triggerSmartActionNotif(); }, 2600);

// Register PWA Service Worker
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}


// === LIVE QURAN READER (114 Surahs) & DUAS LIBRARY ===
const SURAH_NAMES = [
  'الفاتحة','البقرة','آل عمران','النساء','المائدة','الأنعام','الأعراف','الأنفال','التوبة','يونس',
  'هود','يوسف','الرعد','إبراهيم','الحجر','النحل','الإسراء','الكهف','مريم','طه',
  'الأنبياء','الحج','المؤمنون','النور','الفرقان','الشعراء','النمل','القصص','العنكبوت','الروم',
  'لقمان','السجدة','الأحزاب','سبأ','فاطر','يس','الصافات','ص','الزمر','غافر',
  'فصلت','الشورى','الزخرف','الدخان','الجاثية','الأحقاف','محمد','الفتح','الحجرات','ق',
  'الذاريات','الطور','النجم','القمر','الرحمن','الواقعة','الحديد','المجادلة','الحشر','الممتحنة',
  'الصف','الجمعة','المنافقون','التغابن','الطلاق','التحريم','الملك','القلم','الحاقة','المعارج',
  'نوح','الجن','المزمل','المدثر','القيامة','الإنسان','المرسلات','النبأ','النازعات','عبس',
  'التكوير','الانفطار','المطففين','الانشقاق','البروج','الطارق','الأعلى','الغاشية','الفجر','البلد',
  'الشمس','الليل','الضحى','الشرح','التين','العلق','القدر','البينة','الزلزلة','العاديات',
  'القارعة','التكاثر','العصر','الهمزة','الفيل','قريش','الماعون','الكوثر','الكافرون','النصر',
  'المسد','الإخلاص','الفلق','الناس'
];

let activeDuaCat = 'الكل';

function initQuranSelect() {
  const sel = document.getElementById('quranSurahSelect');
  if (!sel || sel.options.length > 0) return;
  sel.innerHTML = SURAH_NAMES.map((name, i) => `<option value="${i + 1}">${i + 1}. سورة ${name}</option>`).join('');
  sel.value = String(state.lastSurahNum || 1);
}

async function loadSurahText(num) {
  const box = document.getElementById('quranReaderBox');
  const meta = document.getElementById('quranReaderMeta');
  if (!box) return;
  box.style.fontSize = (state.quranFontSize || 20) + 'px';
  box.innerHTML = '<div class="text-xs text-[var(--text-muted)] text-center py-6">جاري تحميل السورة...</div>';
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${num}/quran-uthmani`);
    const data = await res.json();
    const surah = data?.data;
    if (!surah || !surah.ayahs) throw new Error('invalid');
    state.lastSurahNum = Number(num);
    state.quran.surah = SURAH_NAMES[num - 1] || surah.name;
    saveState();
    if (meta) {
      meta.textContent = `${surah.name} • ${surah.numberOfAyahs} آية`;
      meta.classList.remove('hidden');
    }
    const ayahsHtml = surah.ayahs.map(a =>
      `<span>${escapeHtml(a.text)}</span> <span class="inline-flex items-center justify-center text-xs font-bold px-1.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] mx-0.5">${a.numberInSurah}</span>`
    ).join(' ');
    box.innerHTML = ayahsHtml;
    addXp(5, `فتح سورة ${SURAH_NAMES[num - 1]}`);
  } catch (e) {
    box.innerHTML = '<div class="text-xs text-rose-400 text-center py-6">تعذر تحميل نص السورة. تأكد من اتصالك بالإنترنت وحاول مرة أخرى.</div>';
  }
}

function renderDuas() {
  const bar = document.getElementById('duaCatsBar');
  const list = document.getElementById('duasList');
  if (!bar || !list) return;
  if (!Array.isArray(state.duas)) state.duas = [];
  const cats = ['الكل', ...new Set(state.duas.map(d => d.cat))];
  bar.innerHTML = cats.map(c =>
    `<button data-dua-cat="${escapeHtml(c)}" class="os-btn-ghost px-3 py-1.5 text-xs whitespace-nowrap font-bold ${activeDuaCat === c ? 'border-[var(--accent)] text-[var(--accent)]' : ''}">${escapeHtml(c)}</button>`
  ).join('');
  bar.querySelectorAll('[data-dua-cat]').forEach(b => b.onclick = () => {
    activeDuaCat = b.dataset.duaCat;
    renderDuas();
  });

  const filtered = activeDuaCat === 'الكل' ? state.duas : state.duas.filter(d => d.cat === activeDuaCat);
  list.innerHTML = filtered.map(d => `
    <div class="rounded-xl bg-[var(--bg-elevated)]/65 border border-[var(--border)] p-3.5 space-y-2">
      <div class="text-sm leading-relaxed font-semibold">${escapeHtml(d.text)}</div>
      <div class="flex items-center justify-between text-[10px]">
        <span class="px-2 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] font-bold">${escapeHtml(d.cat)}</span>
        <div class="flex items-center gap-1.5">
          <button data-copy-dua="${d.id}" class="os-btn-ghost px-2 py-1 text-[10px]">نسخ</button>
          <button data-read-dua="${d.id}" class="os-btn px-2.5 py-1 text-[10px]">قرأته (+5 XP)</button>
          <button data-del-dua="${d.id}" class="os-btn-ghost px-2 py-1 text-[10px] text-rose-400">✕</button>
        </div>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('[data-copy-dua]').forEach(b => b.onclick = () => {
    const d = state.duas.find(x => x.id === b.dataset.copyDua);
    if (d) copyTextSafe(d.text);
  });
  list.querySelectorAll('[data-read-dua]').forEach(b => b.onclick = () => {
    addXp(5, 'قراءة دعاء');
  });
  list.querySelectorAll('[data-del-dua]').forEach(b => b.onclick = () => {
    state.duas = state.duas.filter(x => x.id !== b.dataset.delDua);
    saveState(); renderDuas();
  });
}

const btnLoadSurah = document.getElementById('btnLoadSurah');
if (btnLoadSurah) btnLoadSurah.onclick = () => loadSurahText(Number(document.getElementById('quranSurahSelect').value) || 1);
const btnFPlus = document.getElementById('btnQuranFontPlus');
if (btnFPlus) btnFPlus.onclick = () => { state.quranFontSize = Math.min(34, (state.quranFontSize || 20) + 2); document.getElementById('quranReaderBox').style.fontSize = state.quranFontSize + 'px'; saveState(); };
const btnFMinus = document.getElementById('btnQuranFontMinus');
if (btnFMinus) btnFMinus.onclick = () => { state.quranFontSize = Math.max(14, (state.quranFontSize || 20) - 2); document.getElementById('quranReaderBox').style.fontSize = state.quranFontSize + 'px'; saveState(); };

const btnAddDua = document.getElementById('btnAddCustomDua');
if (btnAddDua) btnAddDua.onclick = () => {
  showModal('إضافة دعاء جديد', `
    <div class="space-y-2.5 text-xs">
      <input id="ndCat" type="text" class="w-full rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] px-3 py-2 outline-none" placeholder="التصنيف (مثلاً: أدعية شخصية)" value="أدعية شخصية" />
      <textarea id="ndText" rows="3" class="w-full rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] p-3 text-sm outline-none" placeholder="اكتب الدعاء هنا..."></textarea>
      <button id="ndSave" class="os-btn w-full py-2.5 text-sm">حفظ الدعاء</button>
    </div>
  `);
  document.getElementById('ndSave').onclick = () => {
    const txt = document.getElementById('ndText').value.trim();
    if (!txt) return toast('اكتب الدعاء أولاً.', 'err');
    state.duas.unshift({ id: 'du_' + Date.now(), cat: document.getElementById('ndCat').value.trim() || 'عام', text: txt });
    saveState(); renderDuas(); closeModal(); toast('تمت إضافة الدعاء!');
  };
};

initQuranSelect();
renderDuas();


// === V3 AUTOMATION ENGINE: AUTO DAY ROLLOVER, LIVE TIMING, PENALTIES & PHONE NOTIFICATIONS ===
function getLogicalDayKey(date = new Date()) {
  const rh = Number.isFinite(Number(state.resetHour)) ? Number(state.resetHour) : 2;
  const shifted = new Date(date.getTime() - rh * 3600000);
  const y = shifted.getFullYear();
  const m = String(shifted.getMonth() + 1).padStart(2, '0');
  const d = String(shifted.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseTaskMinutes(timeStr) {
  if (!timeStr || typeof timeStr !== 'string') return null;
  const match = timeStr.match(/(\d{1,2}):(\d{2})/);
  if (!match) return null;
  let hh = Number(match[1]);
  const mm = Number(match[2]);
  if (hh > 23 || mm > 59) return null;
  const rh = Number.isFinite(Number(state.resetHour)) ? Number(state.resetHour) : 2;
  // Treat late-night hours before resetHour as continuation of current awake day
  if (hh < rh) hh += 24;
  return hh * 60 + mm;
}

function getNowLogicalMinutes() {
  const now = new Date();
  let hh = now.getHours();
  const rh = Number.isFinite(Number(state.resetHour)) ? Number(state.resetHour) : 2;
  if (hh < rh) hh += 24;
  return hh * 60 + now.getMinutes();
}

function getTaskTimeStatus(task) {
  const tm = parseTaskMinutes(task.time);
  if (tm === null) return null;
  const nowM = getNowLogicalMinutes();
  const diff = nowM - tm; // positive = past due, negative = upcoming
  if (task.done) {
    return diff < -15
      ? { label: '🚀 متقدم!', cls: 'bg-emerald-500/15 text-emerald-400', late: false }
      : { label: '✓ منجزة', cls: 'bg-emerald-500/10 text-emerald-400', late: false };
  }
  if (diff > 45) return { label: `⚠️ متأخرة ${diff} د`, cls: 'bg-rose-500/20 text-rose-400 font-bold', late: true, diff };
  if (diff >= -15) return { label: '🟢 الآن وقتها', cls: 'bg-amber-500/20 text-amber-300 font-bold', late: false, diff };
  const rem = Math.abs(diff);
  const txt = rem >= 60 ? `⏳ بعد ${Math.floor(rem / 60)} س ${rem % 60 ? (rem % 60) + ' د' : ''}` : `⏳ بعد ${rem} د`;
  return { label: txt, cls: 'bg-sky-500/15 text-sky-300', late: false, diff };
}

function sendPhoneNotification(title, body, tag = 'hayati-os') {
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
  try {
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      navigator.serviceWorker.ready.then(reg => {
        reg.showNotification(title, {
          body,
          icon: './icons/icon-192.png',
          badge: './icons/icon-192.png',
          tag,
          renotify: true,
          dir: 'rtl',
          lang: 'ar'
        });
      }).catch(() => {});
    } else {
      new Notification(title, { body, icon: './icons/icon-192.png', tag });
    }
  } catch (e) {}
}

function performAutoDayReset(oldDay, newDay) {
  const pct = calcDayPct();
  state.history.shift();
  state.history.push({ day: 'أمس', pct });
  state.history[state.history.length - 1] = { day: 'اليوم', pct: 0 };

  let streakMsg = '';
  if (pct >= 50) {
    state.streak += 1;
    if (pct >= 80) state.crates += 1;
    streakMsg = `كفو! أتممت أمس بنسبة ${pct}% وارتفعت سلسلتك إلى ${state.streak} يوم.`;
  } else if (state.shields > 0) {
    state.shields -= 1;
    streakMsg = `درع التجميد حمى سلسلتك (${state.streak} يوم) لأن نسبة أمس كانت ${pct}%.`;
  } else {
    state.streak = 1;
    streakMsg = `بداية جديدة! نسبة أمس كانت ${pct}% — خلنا اليوم أقوى.`;
  }

  state.todayXp = 0;
  state.tasks.forEach(t => { if (t.recurring) t.done = false; });
  state.prayers.items.forEach(p => { p.status = 'pending'; });
  state.quran.readToday = 0;
  state.tasbeeh.totalToday = 0;
  state.adhkar.forEach(d => { d.done = false; });
  state.boss.hp = state.boss.maxHp;
  state.boss.defeatedToday = false;
  state.penalizedToday = [];
  state.notifiedToday = [];
  state.lastLogicalDay = newDay;
  saveState();
  renderAll();
  toast(`🌅 بدأ يوم جديد تلقائياً! ${streakMsg}`, 'win');
  sendPhoneNotification('🌅 يوم جديد في حياتي OS', streakMsg, 'day-rollover');
}

function checkAutoDayAndTimings() {
  if (!Array.isArray(state.penalizedToday)) state.penalizedToday = [];
  if (!Array.isArray(state.notifiedToday)) state.notifiedToday = [];

  const todayKey = getLogicalDayKey();
  if (!state.lastLogicalDay) {
    state.lastLogicalDay = todayKey;
    saveState();
  } else if (state.lastLogicalDay !== todayKey) {
    performAutoDayReset(state.lastLogicalDay, todayKey);
    return;
  }

  const nowM = getNowLogicalMinutes();
  let changed = false;

  state.tasks.forEach(t => {
    if (t.done) return;
    const tm = parseTaskMinutes(t.time);
    if (tm === null) return;
    const diff = nowM - tm;

    // Task starts now notification (once per day)
    if (diff >= 0 && diff <= 15 && !state.notifiedToday.includes('start_' + t.id)) {
      state.notifiedToday.push('start_' + t.id);
      changed = true;
      sendPhoneNotification(`🟢 وقت مهمة: ${t.title}`, `ابدأ الآن واكسب +${t.xp} XP!`, 'task-start-' + t.id);
      toast(`🟢 حان وقت: ${t.title}`, 'info');
    }

    // Overdue penalty (> 45 mins late, once per task per day)
    if (diff > 45 && !state.penalizedToday.includes(t.id)) {
      state.penalizedToday.push(t.id);
      changed = true;
      if (state.autoPenalty) {
        const penalty = 10;
        state.xp = Math.max(0, state.xp - penalty);
        state.todayXp = Math.max(0, state.todayXp - penalty);
        toast(`⚠️ تأخرت على "${t.title}" — تم خصم ${penalty} XP`, 'err');
        sendPhoneNotification(`⚠️ مهمة متأخرة (-${penalty} XP)`, `تأخرت عن "${t.title}" — افتح التطبيق لإنجازها أو تأجيلها.`, 'task-late-' + t.id);
      } else {
        sendPhoneNotification(`⏰ تذكير بمهمة متأخرة`, `"${t.title}" ما زالت بانتظارك.`, 'task-late-' + t.id);
      }
    }
  });

  if (changed) {
    saveState();
    renderAll();
  } else {
    // Keep live countdown badges fresh without full heavy rebuilds
    renderHome();
  }
}

function updateNotifPermLabel() {
  const el = document.getElementById('notifPermStatus');
  const btn = document.getElementById('btnEnablePhoneNotif');
  if (!el || !btn) return;
  if (typeof Notification === 'undefined') {
    el.textContent = 'متصفحك الحالي لا يدعم إشعارات النظام';
    btn.disabled = true;
    return;
  }
  if (Notification.permission === 'granted') {
    el.textContent = 'مفعّلة ✓ — ستصلك تنبيهات التأخير والصلوات';
    btn.textContent = '✓ مفعّل';
  } else if (Notification.permission === 'denied') {
    el.textContent = 'مرفوضة من إعدادات المتصفح — اسمح بها من Chrome';
    btn.textContent = 'مرفوضة';
  } else {
    el.textContent = 'فعّلها لتصلك تنبيهات التأخير والصلوات';
    btn.textContent = '🔔 تفعيل';
  }
}

const elAutoPen = document.getElementById('toggleAutoPenalty');
if (elAutoPen) {
  elAutoPen.checked = state.autoPenalty !== false;
  elAutoPen.onchange = e => { state.autoPenalty = e.target.checked; saveState(); toast(state.autoPenalty ? 'تم تفعيل خصم التأخير (-10 XP)' : 'تم إيقاف خصم التأخير'); };
}
const elResetHr = document.getElementById('resetHourSelect');
if (elResetHr) {
  elResetHr.value = String(Number.isFinite(Number(state.resetHour)) ? state.resetHour : 2);
  elResetHr.onchange = e => {
    state.resetHour = Number(e.target.value);
    state.lastLogicalDay = getLogicalDayKey();
    saveState();
    toast(`سيبدأ يومك الجديد تلقائياً الساعة ${elResetHr.options[elResetHr.selectedIndex].text}`);
    renderHome();
  };
}
const btnPhoneNotif = document.getElementById('btnEnablePhoneNotif');
if (btnPhoneNotif) {
  btnPhoneNotif.onclick = async () => {
    if (typeof Notification === 'undefined') return toast('متصفحك لا يدعم إشعارات الهاتف.', 'err');
    try {
      const perm = await Notification.requestPermission();
      updateNotifPermLabel();
      if (perm === 'granted') {
        toast('🔔 تم تفعيل إشعارات الهاتف!', 'win');
        sendPhoneNotification('🎉 إشعارات حياتي OS جاهزة', 'سننبهك وقت المهام المتأخرة والصلوات وبداية كل يوم جديد.', 'test-notif');
      } else {
        toast('لم يتم منح إذن الإشعارات.', 'err');
      }
    } catch (e) {}
  };
}
updateNotifPermLabel();

// Check immediately on boot + every 60 seconds
setTimeout(checkAutoDayAndTimings, 1200);
setInterval(checkAutoDayAndTimings, 60000);
