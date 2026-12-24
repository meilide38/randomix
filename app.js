/* =========================================================
   Randomix Web — full port of the Android random decision app
   ========================================================= */
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const STORAGE_KEY = "randomix_web_v1";

  /* -------------------- i18n -------------------- */
  const I18N = {
    zh: {
      title_roulette: "轮盘",
      title_coin: "硬币",
      title_dice: "骰子",
      title_magic_ball: "魔力球",
      share_invalid: "分享链接无效或格式不受支持",
      title_settings: "设置",
      name_roulette: "轮盘模式",
      name_coin: "硬币模式",
      name_dice: "骰子模式",
      name_magic_ball: "魔力球",
      description_roulette:
        "需要做出选择吗？厌倦了投票和专横的朋友？轮盘会帮你做决定！长按中心轮盘可快速填充或清空选项。",
      description_coin:
        "掷个硬币很容易，却能帮你决定一件事要不要做。只有正面和反面，让硬币替你说话吧！",
      description_dice:
        "桌游时的好帮手！可选择 1 到 10 颗骰子，以及不同面数，还有 3 对 3 对战模式。祝你好运！",
      description_magic_ball:
        "魔力球会告诉你答案！心里想着一个问题，点一下它，就能得到一个回答。还可以在设置里让它变得粗鲁哦！",
      roulette_mode_options: "选项",
      range: "范围",
      min: "Min",
      max: "Max",
      insert_roulette_hint: "输入一个选项……",
      spin_roulette: "转动轮盘吧！",
      hint_coin: "点击硬币掷一次！",
      hint_dice: "点击骰子掷一次！",
      recent_title: "最近的选项组",
      recent_description: "点击预设或最近选项组来恢复；可置顶或删除。",
      bottom_sheet_no_option:
        "还没有最近的选项组，转动一次轮盘就会自动保存当前选项！",
      letters_shortcut: "A–Z 字母",
      numbers_shortcut: "1–100",
      cards_shortcut: "扑克牌",
      no_entry_roulette: "请至少加入两个选项来转动轮盘！",
      too_much_entries_roulette: "最多只能添加 30 个选项！",
      wrong_range_roulette: "范围错误或为空，请正确输入两个值（0–99999）！",
      delete_all_roulette: "删除所有选项",
      delete_all_roulette_confirmation: "确定要删除所有已输入的选项吗？",
      result_head: "正面！",
      result_tail: "反面！",
      streak_3: "🔥 连续三次！",
      streak_5: "🤯 连续五次！",
      streak_10: "十连？认真的吗？",
      streak_20: "这不可能……你一定是看了源码：给原仓库点个星吧！",
      generic_result: "结果是：",
      custom_answers: "自定义答案",
      custom_answers_title: "自定义魔力球答案",
      use_custom_answers: "使用自定义答案",
      custom_answers_note: "至少添加 2 条答案才能启用。点击下方答案即可删除。",
      insert_answer_hint: "输入一个答案……",
      no_answers_magic_ball: "还没有自定义答案，在上方输入框添加吧。",
      app_behavior: "应用行为",
      customization: "自定义",
      about_title: "关于",
      shake_name: "摇一摇启动",
      shake_description_on: "摇动设备即可触发当前页面的随机动作",
      shake_description_off: "摇动设备不会触发动作",
      rude_answers_name: "粗鲁的答案",
      rude_answers_description_on: "粗鲁的答案已启用，傻瓜",
      rude_answers_description_off: "只有友善又礼貌的答案",
      hide_descriptions_name: "隐藏模式说明",
      hide_descriptions_description_on: "模式说明已隐藏",
      hide_descriptions_description_off: "模式说明可见",
      allow_equals_name: "相同的轮盘选项",
      allow_equals_description_on: "允许添加重复的选项",
      allow_equals_description_off: "不允许添加重复的选项",
      remove_last_name: "删除最后选择",
      remove_last_description_on: "抽中后自动从轮盘移除该选项",
      remove_last_description_off: "抽中后保留所有选项",
      sound_name: "音效",
      sound_description_on: "按下按钮时播放原版音效",
      sound_description_off: "静音",
      vibration_name: "振动",
      vibration_description_on: "点击、随机过程与揭晓都有节奏反馈",
      vibration_description_off: "不振动",
      theme_name: "应用主题",
      theme_description: "选择浅色、深色或跟随系统，当前：%s",
      system_theme: "系统默认",
      dark_theme: "暗色调",
      light_theme: "亮色调",
      amoled_theme: "AMOLED 纯黑",
      amoled_description_on: "深色主题使用纯黑背景",
      amoled_description_off: "深色主题使用常规深色背景",
      accent_name: "强调色",
      accent_description: "改变主题强调色，当前：%s",
      blue: "蓝色",
      aqua: "水色",
      green: "绿色",
      orange: "橙色",
      yellow: "黄色",
      teal: "蓝绿色",
      violet: "紫色",
      pink: "粉色",
      light_blue: "天蓝色",
      red: "红色",
      lime: "青黄色",
      crimson: "深红色",
      blob_name: "流动背景",
      blob_description: "柔和移动的彩色光斑背景",
      language_name: "语言",
      language_description: "选择界面语言",
      version: "随机实验室 2.0",
      about_desc:
        "基于 Randomix 开源 Android 应用移植的纯网页版，无需安装，打开即用。",
      source_code: "查看原项目源码",
      share_app: "分享这个网页",
      about_credits: "原应用由 m.i.n.a.r. 开发，采用 GPL-3.0 开源协议。",
      back: "返回",
      throw_dice: "掷骰子！",
      about_share_summary: "把这个网页分享给朋友",
      cancel_button: "取消",
      ok: "确定",
      pin: "置顶",
      unpin: "取消置顶",
      delete: "删除",
      share_text: "Randomix，让随机来决定：",
      link_copied: "链接已复制到剪贴板",
      shake_perm: "已开启摇一摇：摇动设备即可触发随机动作",
      answers: [
        "不是。",
        "是的！",
        "我不这么认为。",
        "可能吧！",
        "这没道理。",
        "大概吧……",
        "你确定吗？",
        "大概是的。",
        "大概不是。",
        "当然。",
        "问你自己。",
        "不，荒谬。",
        "当然好啦！",
        "想想看。",
        "谁知道呢。",
        "你在开玩笑吗？",
        "就我看来，是的。",
        "这很确定。",
        "肯定是这样。",
        "前景不错。",
        "迹象显示，是。",
        "无需犹豫。",
        "回应模糊不清，再试一次吧。",
        "现在最好别告诉你。",
        "现在无法预测！",
        "集中精神再问一遍。",
        "别指望它。",
        "我的信息来源指出，不是。",
        "非常可疑。",
        "去问你最好的朋友吧。",
      ],
      rude: [
        "不，傻逼。",
        "当然啦，混蛋。",
        "你是傻子吗？",
        "哈！真蠢。",
        "你他妈疯了吧。",
        "去死吧。",
      ],
      option_word: "选项",
      risk: "3 vs 3",
    },
    en: {
      title_roulette: "Roulette",
      title_coin: "Coin",
      title_dice: "Dice",
      title_magic_ball: "Magic Ball",
      share_invalid: "This share link is invalid or uses an unsupported format",
      title_settings: "Settings",
      name_roulette: "Roulette mode",
      name_coin: "Coin mode",
      name_dice: "Dice mode",
      name_magic_ball: "Magic Ball",
      description_roulette:
        "Do you have to choose something? Are you tired of polls and bossy friends? A roulette will decide for you! Long press the wheel to fill or clear options.",
      description_coin:
        "Flipping a coin is easy, but can help you decide between doing something or not. Just heads or tails. Let the coin talk!",
      description_dice:
        "Dice can be useful in a table game! Throw one to ten dice, choose the type, or play 3 vs 3. Good luck!",
      description_magic_ball:
        "The magic ball will tell you the answers! Just ask something, and it will help you with a generic answer. You can activate its rudeness in settings!",
      roulette_mode_options: "Options",
      range: "Range",
      min: "Min",
      max: "Max",
      insert_roulette_hint: "Enter an option…",
      spin_roulette: "Spin the roulette!",
      hint_coin: "Press the coin to flip!",
      hint_dice: "Press the dice to throw!",
      recent_title: "Recent options",
      recent_description:
        "Tap a preset or a recent set to restore it. Pin or remove sets as you like.",
      bottom_sheet_no_option:
        "No recent option yet. Spin the roulette to save the current set!",
      letters_shortcut: "A–Z Letters",
      numbers_shortcut: "1–100",
      cards_shortcut: "Cards",
      no_entry_roulette:
        "Please, enter 2 or more options to spin the roulette!",
      too_much_entries_roulette: "You can’t enter more than 30 options!",
      wrong_range_roulette:
        "The range is wrong or empty, please enter both values (0–99999)!",
      delete_all_roulette: "Delete all the options",
      delete_all_roulette_confirmation:
        "Are you sure you want to delete all the entered options?",
      result_head: "Heads!",
      result_tail: "Tails!",
      streak_3: "🔥 Three in a row!",
      streak_5: "🤯 FIVE IN A ROW!",
      streak_10: "TEN? Seriously? Are you mad bro?",
      streak_20:
        "This is literally impossible. You can only see this easter egg in the source code. Star the repo!",
      generic_result: "The result is:",
      custom_answers: "Custom answers",
      custom_answers_title: "Custom magic ball answers",
      use_custom_answers: "Use custom answers",
      custom_answers_note:
        "Add at least 2 answers to enable them. Tap an answer to delete it.",
      insert_answer_hint: "Insert an answer…",
      no_answers_magic_ball: "No custom answers. Add one from the field above.",
      app_behavior: "App behavior",
      customization: "Customization",
      about_title: "About",
      shake_name: "Shake to launch",
      shake_description_on: "Shaking the device acts like the center button",
      shake_description_off: "Shaking the device won’t have any effect",
      rude_answers_name: "Rude answers",
      rude_answers_description_on: "Rude answers activated, idiot",
      rude_answers_description_off: "Just kind and polite answers",
      hide_descriptions_name: "Hide descriptions",
      hide_descriptions_description_on: "Descriptions hidden",
      hide_descriptions_description_off: "Descriptions visible",
      allow_equals_name: "Allow equal options",
      allow_equals_description_on: "Equal options in roulette allowed",
      allow_equals_description_off: "Equal options in roulette not allowed",
      remove_last_name: "Remove last chosen",
      remove_last_description_on: "Remove the last chosen option automatically",
      remove_last_description_off: "Don’t remove the last chosen option",
      sound_name: "Sounds",
      sound_description_on: "Play a sound when a button is pressed",
      sound_description_off: "No sound when a button is pressed",
      vibration_name: "Vibration",
      vibration_description_on: "Vibrate when a button is pressed",
      vibration_description_off: "No vibrations when a button is pressed",
      theme_name: "App theme",
      theme_description:
        "Use a dark, light or automatic app theme. Currently %s",
      system_theme: "System default",
      dark_theme: "Dark",
      light_theme: "Light",
      amoled_theme: "Amoled",
      amoled_description_on:
        "The dark theme uses pure black, ideal for OLED screens",
      amoled_description_off: "The dark theme uses standard dark surfaces",
      accent_name: "Accent color",
      accent_description: "Change the default accent color. Currently %s",
      blue: "Blue",
      aqua: "Aqua",
      green: "Green",
      orange: "Orange",
      yellow: "Yellow",
      teal: "Teal",
      violet: "Violet",
      pink: "Pink",
      light_blue: "Light blue",
      red: "Red",
      lime: "Lime",
      crimson: "Crimson",
      blob_name: "Random Blobs background",
      blob_description: "A random moving background, for aesthetic purposes",
      language_name: "Language",
      language_description: "Pick the language used by Randomix",
      version: "Random Lab 2.0",
      about_desc:
        "A pure web port of the open source Randomix Android app. No install needed.",
      source_code: "Original source code",
      share_app: "Share this page",
      about_credits: "Original app by m.i.n.a.r., licensed under GPL-3.0.",
      back: "Back",
      throw_dice: "Throw the dice!",
      about_share_summary: "Tell a friend about Randomix",
      cancel_button: "Cancel",
      ok: "OK",
      pin: "Pin",
      unpin: "Unpin",
      delete: "Delete",
      share_text: "Randomix, let the randomness talk: ",
      link_copied: "Link copied to clipboard",
      shake_perm:
        "Shake to launch enabled: shake your device to trigger a random action",
      answers: [
        "No.",
        "Yes!",
        "I don’t think so.",
        "Maybe!",
        "This makes no sense.",
        "Probably…",
        "Are you sure?",
        "Probably yes.",
        "Probably no.",
        "Of course.",
        "Ask it yourself.",
        "No, absurd.",
        "Hell yeah!",
        "Think about it.",
        "Who knows.",
        "Are you kidding?",
        "As I see it, yes.",
        "It is certain.",
        "It is decidedly so.",
        "Outlook good.",
        "Signs point to yes.",
        "Without a doubt.",
        "Reply hazy, try again.",
        "Better not tell you now.",
        "Cannot predict now!",
        "Concentrate and ask again.",
        "Don’t count on it.",
        "My sources say no.",
        "Very doubtful.",
        "Ask your best friend.",
      ],
      rude: [
        "No, idiot.",
        "Of course, dammit.",
        "Are you stupid?",
        "Lol! How stupid.",
        "You’re crazy.",
        "Go to hell.",
      ],
      option_word: "Option",
      risk: "3 vs 3",
    },
  };

  const ACCENTS = {
    blue: { hex: "#3b82f6", rgb: "59,130,246", light: false },
    aqua: { hex: "#00bcd4", rgb: "0,188,212", light: false },
    green: { hex: "#4caf50", rgb: "76,175,80", light: false },
    orange: { hex: "#ff9800", rgb: "255,152,0", light: true },
    yellow: { hex: "#ffc107", rgb: "255,193,7", light: true },
    teal: { hex: "#009688", rgb: "0,150,136", light: false },
    violet: { hex: "#9c27b0", rgb: "156,39,176", light: false },
    pink: { hex: "#e91e63", rgb: "233,30,99", light: false },
    lightBlue: { hex: "#03a9f4", rgb: "3,169,244", light: false },
    red: { hex: "#f44336", rgb: "244,67,54", light: false },
    lime: { hex: "#d5ff5f", rgb: "213,255,95", light: true },
    crimson: { hex: "#d81b60", rgb: "216,27,96", light: false },
  };
  const DICE_TYPES = { D4: 4, D6: 6, D8: 8, D10: 10, D12: 12, D20: 20 };

  const defaultSettings = {
    shake: false,
    rude_answers: false,
    hide_descriptions: false,
    allow_equals: false,
    remove_last: false,
    sound: false,
    vibration: true,
    haptic_level: "standard",
    theme_color: "dark",
    amoled_dark: false,
    accent_color: "lime",
    blob: true,
    language: "zh",
  };

  const defaultState = {
    page: "roulette",
    rouletteMode: "options",
    options: [],
    rangeMin: "",
    rangeMax: "",
    recent: [],
    diceType: "D6",
    diceCount: 1,
    customAnswers: [],
    custom_answers_active: false,
    settings: { ...defaultSettings },
  };

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!raw) return structuredClone(defaultState);
      return {
        ...structuredClone(defaultState),
        ...raw,
        settings: { ...defaultSettings, ...(raw.settings || {}) },
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function decodeShareCode(code) {
    if (!code) return null;
    const candidates = [code];
    try {
      candidates.push(decodeURIComponent(code));
    } catch {}
    for (const candidate of [...candidates]) {
      try {
        const normalized = candidate
          .replace(/ /g, "+")
          .replace(/-/g, "+")
          .replace(/_/g, "/");
        const binary = atob(
          normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "="),
        );
        const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
        candidates.push(new TextDecoder().decode(bytes));
      } catch {}
    }
    for (const candidate of candidates) {
      try {
        const parsed = JSON.parse(candidate);
        if (Array.isArray(parsed)) return { options: parsed };
        if (parsed && typeof parsed === "object") {
          if (typeof parsed.data === "string") {
            try {
              const nested = JSON.parse(parsed.data);
              if (nested && typeof nested === "object") return nested;
            } catch {}
          }
          return parsed;
        }
      } catch {}
    }
    return null;
  }

  function applySharedState(target) {
    const params = new URLSearchParams(location.search);
    const code = params.get("sharecode");
    if (!code) return false;
    const shared = decodeShareCode(code);
    if (!shared) {
      setTimeout(() => toast(t("share_invalid")), 0);
      return false;
    }
    const options = shared.options ?? shared.rouletteOptions ?? shared.items;
    if (Array.isArray(options)) {
      target.options = options
        .filter((item) => typeof item === "string" && item.trim())
        .slice(0, 30);
    }
    const mode = shared.rouletteMode ?? shared.mode;
    if (mode === "range" || mode === "options") target.rouletteMode = mode;
    if (shared.rangeMin !== undefined || shared.min !== undefined)
      target.rangeMin = String(shared.rangeMin ?? shared.min ?? "");
    if (shared.rangeMax !== undefined || shared.max !== undefined)
      target.rangeMax = String(shared.rangeMax ?? shared.max ?? "");
    target.page = "roulette";
    return true;
  }

  const state = loadState();
  const sharedStateApplied = applySharedState(state);
  const saveState = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* quota */
    }
  };

  const cur = () => I18N[state.settings.language] || I18N.zh;
  const t = (key) => cur()[key] ?? I18N.zh[key] ?? key;

  /* -------------------- random & feedback -------------------- */
  function randInt(min, max) {
    // inclusive
    const span = max - min + 1;
    if (span <= 0) return min;
    const arr = new Uint32Array(1);
    const limit = Math.floor(0x100000000 / span) * span;
    let x;
    do {
      crypto.getRandomValues(arr);
      x = arr[0];
    } while (x >= limit);
    return min + (x % span);
  }
  const pick = (arr) => arr[randInt(0, arr.length - 1)];

  function vibrate(kind = "tap") {
    if (!activeRun) haptics.tap(kind);
  }
  function playSound(which) {
    if (!state.settings.sound) return;
    const file = {
      1: "roulette_sound.mp3",
      2: "coin_sound.wav",
      3: "magicball_sound.mp3",
      4: "dice_sound.wav",
    }[which];
    if (!file) return;
    const audio = new Audio(`assets/${file}`);
    audio.play().catch(() => {});
  }

  let snackTimer = null;
  function toast(msg, ms = 2400) {
    const el = $("snackbar");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(snackTimer);
    snackTimer = setTimeout(() => el.classList.remove("show"), ms);
  }

  function setResult(el, text, extraClass = "") {
    el.classList.add("fading");
    setTimeout(() => {
      el.textContent = text;
      el.className = `result ${extraClass}`.trim();
    }, 380);
  }

  let modalOpener = null;
  const focusableSelector =
    'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function focusModal(overlay) {
    modalOpener = document.activeElement;
    $("app").inert = true;
    $("app").setAttribute("inert", "");
    overlay.querySelector(focusableSelector)?.focus();
  }
  function releaseModalFocus() {
    if (!$("sheetOverlay").hidden || !$("dialogOverlay").hidden) return;
    $("app").inert = false;
    $("app").removeAttribute("inert");
    if (modalOpener?.isConnected) modalOpener.focus();
    modalOpener = null;
  }
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const overlay = !$("dialogOverlay").hidden
      ? $("dialogOverlay")
      : !$("sheetOverlay").hidden
        ? $("sheetOverlay")
        : null;
    if (!overlay) return;
    const items = [...overlay.querySelectorAll(focusableSelector)].filter(
      (el) => !el.closest("[hidden]"),
    );
    const first = items[0],
      last = items[items.length - 1];
    if (!first) {
      e.preventDefault();
      return;
    }
    if (
      e.shiftKey &&
      (document.activeElement === first ||
        !overlay.contains(document.activeElement))
    ) {
      e.preventDefault();
      last.focus();
    } else if (
      !e.shiftKey &&
      (document.activeElement === last ||
        !overlay.contains(document.activeElement))
    ) {
      e.preventDefault();
      first.focus();
    }
  });

  function confirmDialog(title, message, onOk) {
    $("dialogTitle").textContent = title;
    $("dialogMessage").textContent = message;
    $("dialogOverlay").hidden = false;
    focusModal($("dialogOverlay"));
    $("dialogOk").onclick = () => {
      closeDialog();
      onOk();
    };
  }
  function closeDialog() {
    if ($("dialogOverlay").hidden) return;
    $("dialogOverlay").hidden = true;
    releaseModalFocus();
  }
  $("dialogCancel").addEventListener("click", closeDialog);
  $("dialogOverlay").addEventListener("click", (e) => {
    if (e.target === $("dialogOverlay")) closeDialog();
  });

  function openSheet(title, html, setup) {
    $("sheetTitle").textContent = title;
    $("sheetBody").innerHTML = html;
    $("sheetOverlay").hidden = false;
    if (setup) setup($("sheetBody"));
    focusModal($("sheetOverlay"));
  }
  function closeSheet() {
    if ($("sheetOverlay").hidden) return;
    $("sheetOverlay").hidden = true;
    releaseModalFocus();
  }
  $("sheetClose").addEventListener("click", closeSheet);
  $("sheetOverlay").addEventListener("click", (e) => {
    if (e.target === $("sheetOverlay")) closeSheet();
  });

  /* -------------------- theme & language -------------------- */
  function systemDark() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function applyTheme() {
    const s = state.settings;
    let theme = s.theme_color;
    if (theme === "system") theme = systemDark() ? "dark" : "light";
    if (theme === "dark" && s.amoled_dark) theme = "amoled";
    document.body.dataset.theme = theme;
    const accent =
      theme === "light" && s.accent_color === "lime"
        ? { hex: "#476a0d", rgb: "71,106,13", light: false }
        : ACCENTS[s.accent_color] || ACCENTS.blue;
    document.documentElement.style.setProperty("--accent", accent.hex);
    document.documentElement.style.setProperty("--accent-rgb", accent.rgb);
    document.documentElement.style.setProperty(
      "--on-accent",
      accent.light ? "#1b1b21" : "#ffffff",
    );
    $("blobLayer").classList.toggle("off", !s.blob);
    document
      .querySelector('meta[name="theme-color"]')
      .setAttribute(
        "content",
        theme === "light"
          ? "#fdfbff"
          : theme === "amoled"
            ? "#000000"
            : "#141519",
      );
  }

  function applyLang() {
    document.documentElement.lang =
      state.settings.language === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll(".nav-tab").forEach((el) => {
      const key =
        el.dataset.target === "magic"
          ? "title_magic_ball"
          : `title_${el.dataset.target}`;
      el.setAttribute("aria-label", t(key));
    });
    $("navAction").setAttribute("aria-label", t("title_settings"));
    $("addOptionBtn").setAttribute("aria-label", t("ok"));
    $("clearOptionsBtn").setAttribute("aria-label", t("delete_all_roulette"));
    $("spinBtn").setAttribute("aria-label", t("spin_roulette"));
    $("flipBtn").setAttribute("aria-label", t("title_coin"));
    $("diceThrowBtn").setAttribute(
      "aria-label",
      t("throw_dice") || t("title_dice"),
    );
    $("shakeBallBtn").setAttribute("aria-label", t("title_magic_ball"));
    renderDescriptions();
    renderDiceCounts();
    renderSettings();
    applyLabLanguage();
  }

  function renderDescriptions() {
    const hidden = state.settings.hide_descriptions;
    document
      .querySelectorAll(".desc")
      .forEach((el) => el.classList.toggle("off", hidden));
  }

  /* -------------------- navigation -------------------- */
  const PAGES = ["roulette", "coin", "dice", "magic"];
  let settingsOpen = false;
  let aboutOpen = false;

  function navigate(page) {
    cancelRun();
    if (PAGES.includes(page)) {
      settingsOpen = false;
      aboutOpen = false;
    } else if (page === "settings") {
      settingsOpen = true;
      aboutOpen = false;
    } else if (page === "about") {
      settingsOpen = true;
      aboutOpen = true;
    }
    if (PAGES.includes(page)) state.page = page;
    saveState();
    const visiblePage = settingsOpen ? "settings" : state.page;
    document.querySelectorAll(".page").forEach((sec) => {
      sec.hidden = sec.dataset.page !== visiblePage;
    });
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.classList.toggle(
        "active",
        tab.dataset.target === state.page && !settingsOpen,
      );
      if (tab.dataset.target === state.page && !settingsOpen)
        tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    });
    $("navActionIcon").innerHTML = aboutOpen
      ? '<path d="M19 12H5M12 19l-7-7 7-7"/>'
      : settingsOpen
        ? '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>'
        : '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>';
    $("navAction").setAttribute(
      "aria-label",
      aboutOpen
        ? t("back") || "Back"
        : settingsOpen
          ? t("about_title")
          : t("title_settings"),
    );
    $("pages").scrollTop = 0;
    const hash = "#" + visiblePage;
    if (location.hash !== hash) history.replaceState(null, "", hash);
  }

  document.querySelectorAll(".nav-tab").forEach((tab) =>
    tab.addEventListener("click", () => {
      navigate(tab.dataset.target);
      vibrate("select");
    }),
  );
  $("navAction").addEventListener("click", () => {
    if (aboutOpen) navigate(state.page);
    else if (settingsOpen) navigate("about");
    else navigate("settings");
    vibrate("select");
  });

  /* -------------------- Roulette -------------------- */
  let wheelRotation = 0;
  let spinning = false;

  function setRouletteMode(mode) {
    if (spinning || activeRun) return;
    state.rouletteMode = mode;
    saveState();
    document.querySelectorAll("[data-roulette-mode]").forEach((btn) => {
      const active = btn.dataset.rouletteMode === mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    $("rouletteOptionsWrap").hidden = mode !== "options";
    $("rouletteRangeWrap").hidden = mode !== "range";
    $("rouletteResult").classList.toggle("range-result", mode === "range");
    renderWheel();
  }

  function renderWheel() {
    const svg = $("wheelSvg");
    const cx = 100,
      cy = 100,
      r = 88;
    let out = `<circle cx="100" cy="100" r="98" fill="var(--bg)" stroke="var(--border)" stroke-width=".6"/><circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="none" stroke="var(--accent)" stroke-width=".8" opacity=".7"/>`;
    if (state.rouletteMode === "options" && state.options.length >= 2) {
      const n = state.options.length;
      const step = 360 / n;
      for (let i = 0; i < n; i++) {
        const a0 = ((-90 + i * step) * Math.PI) / 180;
        const a1 = ((-90 + (i + 1) * step) * Math.PI) / 180;
        const x0 = cx + r * Math.cos(a0),
          y0 = cy + r * Math.sin(a0);
        const x1 = cx + r * Math.cos(a1),
          y1 = cy + r * Math.sin(a1);
        const color = [
          "rgba(var(--accent-rgb),.25)",
          "var(--surface)",
          "rgba(var(--accent-rgb),.08)",
          "var(--surface-2)",
        ][i % 4];
        out += `<path d="M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1} Z" fill="${color}" stroke="var(--bg)" stroke-width="1.2"/>`;
        if (n <= 16) {
          const mid = (a0 + a1) / 2;
          const text = state.options[i].slice(0, n > 8 ? 5 : 8).replace(
            /[&<>"']/g,
            (ch) =>
              ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&apos;",
              })[ch],
          );
          const tx = cx + 58 * Math.cos(mid),
            ty = cy + 58 * Math.sin(mid);
          out += `<text class="wheel-label" x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="central" transform="rotate(${(mid * 180) / Math.PI + 90},${tx},${ty})">${text}</text>`;
        }
      }
    } else {
      // Decorative 8-spoke wheel (range mode or empty options)
      out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--tint)"/>`;
      for (let i = 0; i < 8; i++) {
        const a = (i * 45 * Math.PI) / 180;
        out += `<line x1="${cx + 22 * Math.cos(a)}" y1="${cy + 22 * Math.sin(a)}" x2="${cx + (r - 8) * Math.cos(a)}" y2="${cy + (r - 8) * Math.sin(a)}" stroke="var(--on-surface)" stroke-width="1" stroke-linecap="round" opacity="${i % 2 === 0 ? ".72" : ".45"}"/>`;
      }
    }
    out += `<circle cx="${cx}" cy="${cy}" r="23" fill="var(--bg)" stroke="var(--accent)" stroke-width="1"/><text x="100" y="100" dominant-baseline="central" text-anchor="middle" fill="var(--accent)" font-family="sans-serif" font-size="11" font-weight="700">GO</text>`;
    svg.innerHTML = out;
    svg.style.transform = `rotate(${wheelRotation}deg)`;
  }

  function renderOptionChips() {
    const wrap = $("optionChipsRow");
    const box = $("optionChips");
    box.innerHTML = "";
    state.options.forEach((opt, idx) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip";
      chip.textContent = opt;
      chip.title = t("delete");
      chip.addEventListener("click", () => {
        if (spinning || activeRun) return;
        vibrate();
        state.options.splice(idx, 1);
        saveState();
        renderOptionChips();
        renderWheel();
      });
      box.appendChild(chip);
    });
    wrap.hidden =
      state.options.length === 0 || state.rouletteMode !== "options";
  }

  function addOption(raw) {
    const typed = (raw ?? $("optionInput").value).trim().replace(/\s+/g, " ");
    if (activeRun || !typed) return;
    if (state.options.length >= 30) {
      toast(t("too_much_entries_roulette"));
      return;
    }
    if (!state.settings.allow_equals && state.options.includes(typed)) return;
    if (raw === undefined) $("optionInput").value = "";
    state.options.push(typed);
    saveState();
    renderOptionChips();
    renderWheel();
    if (raw === undefined) {
      vibrate();
      playSound(1);
    }
  }

  function restoreOptions(list) {
    if (spinning || activeRun) return;
    state.rouletteMode = "options";
    state.options = list.filter((x) => x !== "__PIN__").slice(0, 30);
    saveState();
    setRouletteMode("options");
    renderOptionChips();
  }

  function addRecent(options) {
    if (options.length < 2) return;
    const sorted = [...options].sort();
    if (
      state.recent.some(
        (item) =>
          [...item.options].sort().join("\u0000") === sorted.join("\u0000"),
      )
    )
      return;
    if (state.recent.length >= 10) {
      const idx = state.recent.findIndex((item) => !item.pinned);
      if (idx === -1) return;
      state.recent.splice(idx, 1);
    }
    state.recent.push({ options: [...options], pinned: false });
    saveState();
  }

  function spinRoulette() {
    if (spinning || activeRun) return;
    let result, targetDeg;
    if (state.rouletteMode === "options") {
      if (state.options.length < 2) {
        haptics.tap("error");
        toast(t("no_entry_roulette"));
        return;
      }
      const n = state.options.length;
      const idx = randInt(0, n - 1);
      result = state.options[idx];
      addRecent(state.options);
      const centerAngle = -90 + (idx + 0.5) * (360 / n);
      // Pointer sits at 90deg (bottom); rotate wheel so selected sector center lands there
      const goal = (((90 - centerAngle) % 360) + 360) % 360;
      const currentMod = ((wheelRotation % 360) + 360) % 360;
      const delta = (((goal - currentMod) % 360) + 360) % 360;
      wheelRotation += 360 * 3 + delta;
    } else {
      const min = parseInt($("rangeMin").value, 10);
      const max = parseInt($("rangeMax").value, 10);
      if (
        !Number.isFinite(min) ||
        !Number.isFinite(max) ||
        min < 0 ||
        max > 99999 ||
        min >= max
      ) {
        haptics.tap("error");
        toast(t("wrong_range_roulette"));
        return;
      }
      result = String(randInt(min, max));
      wheelRotation += 360 * 3 + randInt(0, 359);
    }
    spinning = true;
    beginRun("roulette", 1500);
    wheelRotation = Math.round(wheelRotation);
    $("wheelSvg").style.transform = `rotate(${wheelRotation}deg)`;
    vibrate();
    playSound(1);
    $("rouletteResult").classList.add("fading");
    scheduleResult("roulette", 1500, () => {
      spinning = false;
      $("rouletteResult").textContent = result;
      $("rouletteResult").className =
        "result" + (state.rouletteMode === "range" ? " range-result" : "");
      if (state.rouletteMode === "options" && state.settings.remove_last) {
        const idx = state.options.indexOf(result);
        if (idx !== -1) {
          state.options.splice(idx, 1);
          saveState();
          renderOptionChips();
          renderWheel();
        }
      }
    });
  }

  function fillOrClearRoulette() {
    if (spinning || activeRun) return;
    if (state.rouletteMode === "range") {
      if (!$("rangeMin").value && !$("rangeMax").value) {
        $("rangeMin").value = "1";
        $("rangeMax").value = "10";
        state.rangeMin = "1";
        state.rangeMax = "10";
        saveState();
      } else {
        $("rangeMin").value = "";
        $("rangeMax").value = "";
        state.rangeMin = "";
        state.rangeMax = "";
        saveState();
      }
    } else if (state.options.length === 0) {
      for (let i = 1; i <= 3; i++) addOption(`${t("option_word")}${i}`);
    } else {
      confirmDialog(
        t("delete_all_roulette"),
        t("delete_all_roulette_confirmation"),
        () => {
          if (spinning || activeRun) return;
          state.options = [];
          saveState();
          renderOptionChips();
          renderWheel();
        },
      );
    }
  }

  function longPress(el, onLong, onClick) {
    let timer = null,
      fired = false,
      startX = 0,
      startY = 0;
    el.addEventListener("pointerdown", (e) => {
      fired = false;
      startX = e.clientX;
      startY = e.clientY;
      timer = setTimeout(() => {
        fired = true;
        vibrate();
        onLong();
      }, 550);
    });
    const cancel = () => clearTimeout(timer);
    el.addEventListener("pointermove", (e) => {
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 10) cancel();
    });
    el.addEventListener("pointerup", cancel);
    el.addEventListener("pointercancel", cancel);
    el.addEventListener("pointerleave", cancel);
    el.addEventListener("click", (e) => {
      if (fired) {
        e.preventDefault();
        fired = false;
        return;
      }
      onClick();
    });
  }

  function showRecentSheet() {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    const numbers = Array.from({ length: 100 }, (_, i) => String(i + 1));
    const cards = ["♠", "♥", "♦", "♣"].flatMap((suit) =>
      ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"].map(
        (v) => `${v}${suit}`,
      ),
    );
    const html = `
      <p class="sheet-note">${t("recent_description")}</p>
      <div class="preset-row">
        <button class="preset-chip" data-preset="letters">${t("letters_shortcut")}</button>
        <button class="preset-chip" data-preset="numbers">${t("numbers_shortcut")}</button>
        <button class="preset-chip" data-preset="cards">${t("cards_shortcut")}</button>
      </div>
      <div id="recentList"></div>
    `;
    openSheet(t("recent_title"), html, (body) => {
      body.querySelectorAll("[data-preset]").forEach((btn) =>
        btn.addEventListener("click", () => {
          const preset = { letters, numbers, cards }[btn.dataset.preset];
          restoreOptions(preset);
          closeSheet();
        }),
      );
      renderRecentList(body.querySelector("#recentList"));
    });
  }

  function renderRecentList(container) {
    container.innerHTML = "";
    if (!state.recent.length) {
      container.innerHTML = `<div class="empty-note">${t("bottom_sheet_no_option")}</div>`;
      return;
    }
    state.recent.forEach((item, idx) => {
      const row = document.createElement("div");
      row.className = "recent-item";
      const main = document.createElement("button");
      main.type = "button";
      main.className = "recent-main";
      const label = document.createElement("span");
      label.className = "recent-text";
      label.textContent = item.options.join(" | ");
      const count = document.createElement("span");
      count.className = "recent-count";
      count.textContent = `${item.options.length} ${t("roulette_mode_options")}`;
      main.append(label, count);
      main.addEventListener("click", () => {
        restoreOptions(item.options);
        closeSheet();
      });

      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "recent-pin" + (item.pinned ? " pinned" : "");
      pin.textContent = item.pinned ? "★" : "☆";
      pin.title = item.pinned ? t("unpin") : t("pin");
      pin.addEventListener("click", () => {
        item.pinned = !item.pinned;
        saveState();
        renderRecentList(container);
      });

      const del = document.createElement("button");
      del.type = "button";
      del.className = "recent-del";
      del.textContent = "✕";
      del.title = t("delete");
      del.addEventListener("click", () => {
        state.recent.splice(idx, 1);
        saveState();
        renderRecentList(container);
      });

      row.append(main, pin, del);
      container.appendChild(row);
    });
  }

  $("optionInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") addOption();
  });
  $("addOptionBtn").addEventListener("click", () => addOption());
  $("clearOptionsBtn").addEventListener("click", () => {
    if (spinning || activeRun) return;
    confirmDialog(
      t("delete_all_roulette"),
      t("delete_all_roulette_confirmation"),
      () => {
        if (spinning || activeRun) return;
        state.options = [];
        saveState();
        renderOptionChips();
        renderWheel();
      },
    );
  });
  document
    .querySelectorAll("[data-roulette-mode]")
    .forEach((btn) =>
      btn.addEventListener("click", () =>
        setRouletteMode(btn.dataset.rouletteMode),
      ),
    );
  $("rangeMin").addEventListener("input", (e) => {
    state.rangeMin = e.target.value;
    saveState();
  });
  $("rangeMax").addEventListener("input", (e) => {
    state.rangeMax = e.target.value;
    saveState();
  });
  longPress($("spinBtn"), fillOrClearRoulette, spinRoulette);
  longPress(
    $("recentBtn"),
    () => {
      const last = state.recent[state.recent.length - 1];
      if (last) restoreOptions(last.options);
    },
    showRecentSheet,
  );

  /* -------------------- Coin -------------------- */
  let coinFlipping = false,
    coinAngle = 0,
    completedCoinAngle = 0,
    lastHead = false,
    streak = 0;

  function flipCoin() {
    if (coinFlipping || activeRun) return;
    coinFlipping = true;
    beginRun("coin", 1150);
    vibrate();
    playSound(2);
    const isHead = randInt(0, 1) === 0;
    $("coinResult").classList.add("fading");
    coinAngle = (Math.floor(coinAngle / 360) + 3) * 360 + (isHead ? 0 : 180);
    $("coin3d").style.transform = `rotateY(${coinAngle}deg)`;
    scheduleResult("coin", 1150, () => {
      coinFlipping = false;
      completedCoinAngle = coinAngle;
      streak = streak > 0 && isHead === lastHead ? streak + 1 : 1;
      lastHead = isHead;
      $("coinResult").textContent = isHead
        ? t("result_head")
        : t("result_tail");
      $("coinResult").className = "result";
      const msg = t(`streak_${streak}`);
      if (msg && !msg.startsWith("streak_")) toast(msg, 3500);
    });
  }
  $("flipBtn").addEventListener("click", flipCoin);

  /* -------------------- Dice -------------------- */
  const POLY = {
    D4: "M12 3 22 20H2Z",
    D6: "M4 4h16v16H4z",
    D8: "M12 2 21 12 12 22 3 12Z",
    D10: "M12 2 21 9 18 20H6L3 9Z",
    D12: "M12 2 20 6 22 14 17 21H7L2 14 4 6Z",
    D20: "M12 2 20 6.5 21 16 12 22 3 16 4 6.5Z",
  };
  const PIP_MAP = {
    1: [5],
    2: [1, 9],
    3: [1, 5, 9],
    4: [1, 3, 7, 9],
    5: [1, 3, 5, 7, 9],
    6: [1, 3, 4, 6, 7, 9],
  };
  let diceRolling = false;

  function pipDieHTML(value, mini = false) {
    const cells = Array.from({ length: 9 }, (_, i) =>
      PIP_MAP[value].includes(i + 1)
        ? '<span class="pip"></span>'
        : "<span></span>",
    );
    return `<div class="${mini ? "mini-pip-die" : "die-glyph pip-die"}">${cells.join("")}</div>`;
  }
  function polyDieHTML(type) {
    return `<div class="die-glyph"><svg viewBox="0 0 24 24"><path d="${POLY[type]}"/><text x="12" y="15.5" text-anchor="middle" font-size="7" fill="currentColor" stroke="none" font-family="sans-serif" font-weight="700">${type.slice(1)}</text></svg></div>`;
  }

  function renderDiceCounts() {
    const box = $("diceCounts");
    box.innerHTML = "";
    for (let i = 1; i <= 10; i++) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "count-chip" + (state.diceCount === i ? " active" : "");
      b.textContent = String(i);
      b.addEventListener("click", () => {
        if (diceRolling || activeRun) return;
        state.diceCount = i;
        saveState();
        renderDiceCounts();
        renderDiceDisplay();
      });
      box.appendChild(b);
    }
    const risk = document.createElement("button");
    risk.type = "button";
    risk.className =
      "count-chip risk" + (state.diceCount === 0 ? " active" : "");
    risk.textContent = t("risk");
    risk.addEventListener("click", () => {
      if (diceRolling || activeRun) return;
      state.diceCount = 0;
      saveState();
      renderDiceCounts();
      renderDiceDisplay();
    });
    box.appendChild(risk);
  }

  function renderDiceDisplay() {
    document.querySelectorAll("[data-dice-type]").forEach((b) => {
      const active = b.dataset.diceType === state.diceType;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
      b.disabled = state.diceCount === 0;
    });
    const isRisk = state.diceCount === 0;
    $("diceSingle").hidden = isRisk;
    $("risikoDice").hidden = !isRisk;
    if (isRisk) {
      $("risikoDice").innerHTML = `
        <div class="risiko-row">${[0, 1, 2].map(() => pipDieHTML(1, true)).join("")}</div>
        <div class="risiko-vs">⚡</div>
        <div class="risiko-row">${[0, 1, 2].map(() => pipDieHTML(1, true)).join("")}</div>`;
    } else {
      $("diceSingle").innerHTML =
        state.diceType === "D6" && state.diceCount === 1
          ? pipDieHTML(1)
          : polyDieHTML(state.diceType);
    }
    $("diceChips").innerHTML = "";
  }

  function throwDice() {
    if (diceRolling || activeRun) return;
    diceRolling = true;
    beginRun("dice", 1100);
    vibrate();
    playSound(4);
    const target = state.diceCount === 0 ? $("risikoDice") : $("diceSingle");
    target.classList.remove("dice-rolling");
    void target.offsetWidth;
    target.classList.add("dice-rolling");
    $("diceResult").classList.add("fading");
    scheduleResult("dice", 1100, () => {
      diceRolling = false;
      const chips = $("diceChips");
      chips.innerHTML = "";
      if (state.diceCount === 0) {
        const rolls = Array.from({ length: 6 }, () => randInt(1, 6));
        $("risikoDice").innerHTML = `
          <div class="risiko-row">${rolls
            .slice(0, 3)
            .map((v) => pipDieHTML(v, true))
            .join("")}</div>
          <div class="risiko-vs">⚡</div>
          <div class="risiko-row">${rolls
            .slice(3, 6)
            .map((v) => pipDieHTML(v, true))
            .join("")}</div>`;
        const a = rolls.slice(0, 3).reduce((x, y) => x + y, 0);
        const b = rolls.slice(3, 6).reduce((x, y) => x + y, 0);
        $("diceResult").textContent = `${t("generic_result")} ${a} — ${b}`;
        $("diceResult").className = "result";
      } else {
        const sides = DICE_TYPES[state.diceType];
        const rolls = Array.from({ length: state.diceCount }, () =>
          randInt(1, sides),
        );
        if (state.diceType === "D6" && state.diceCount === 1) {
          $("diceSingle").innerHTML = pipDieHTML(rolls[0]);
          $("diceResult").textContent = `${t("generic_result")} ${rolls[0]}`;
        } else {
          $("diceSingle").innerHTML = polyDieHTML(state.diceType);
          $("diceResult").textContent =
            `${t("generic_result")} ${rolls.reduce((x, y) => x + y, 0)}`;
          if (rolls.length > 1) {
            rolls.forEach((v, i) => {
              const chip = document.createElement("span");
              chip.className = "die-result-chip" + (v === sides ? " max" : "");
              chip.textContent = String(v);
              chip.style.animationDelay = `${i * 45}ms`;
              chips.appendChild(chip);
            });
          }
        }
        $("diceResult").className = "result";
      }
    });
  }

  document.querySelectorAll("[data-dice-type]").forEach((b) =>
    b.addEventListener("click", () => {
      if (diceRolling || activeRun) return;
      state.diceType = b.dataset.diceType;
      saveState();
      renderDiceDisplay();
    }),
  );
  $("diceThrowBtn").addEventListener("click", throwDice);

  /* -------------------- Magic Ball -------------------- */
  let magicThrowing = false;
  function pickAnswer() {
    const custom = state.customAnswers;
    if (state.settings.custom_answers_active && custom.length >= 2)
      return pick(custom);
    const pool = state.settings.rude_answers
      ? [...cur().answers, ...cur().rude]
      : cur().answers;
    return pick(pool);
  }
  function shakeBall() {
    if (magicThrowing || activeRun) return;
    magicThrowing = true;
    beginRun("magic", 1500);
    vibrate();
    playSound(3);
    const ball = $("shakeBallBtn");
    ball.classList.remove("ball-shaking");
    void ball.offsetWidth;
    ball.classList.add("ball-shaking");
    $("magicResult").classList.add("fading");
    const answer = pickAnswer();
    scheduleResult("magic", 1500, () => {
      magicThrowing = false;
      $("magicResult").textContent = answer;
      $("magicResult").className = "result";
    });
  }
  $("shakeBallBtn").addEventListener("click", shakeBall);

  function showCustomAnswersSheet() {
    const html = `
      <p class="sheet-note">${t("custom_answers_note")}</p>
      <div class="input-row">
        <input id="customAnswerInput" class="text-input" type="text" maxlength="120" placeholder="${t("insert_answer_hint")}">
        <button class="icon-btn" id="addCustomAnswer" aria-label="${t("ok")}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
        </button>
      </div>
      <div class="setting-card" style="margin:14px 0;">
        <div class="setting-row" id="toggleCustomAnswers">
          <div class="setting-text"><div class="setting-title">${t("use_custom_answers")}</div></div>
          <div class="switch ${state.settings.custom_answers_active ? "on" : ""}" id="customAnswersSwitch"></div>
        </div>
      </div>
      <div class="chips" id="customAnswerList"></div>
    `;
    openSheet(t("custom_answers_title"), html, (body) => {
      const input = body.querySelector("#customAnswerInput");
      const list = body.querySelector("#customAnswerList");
      const renderList = () => {
        list.innerHTML = "";
        if (!state.customAnswers.length) {
          list.innerHTML = `<div class="empty-note" style="width:100%">${t("no_answers_magic_ball")}</div>`;
          return;
        }
        state.customAnswers.forEach((ans, idx) => {
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "chip";
          chip.textContent = ans;
          chip.title = t("delete");
          chip.addEventListener("click", () => {
            state.customAnswers.splice(idx, 1);
            saveState();
            renderList();
          });
          list.appendChild(chip);
        });
      };
      const add = () => {
        const val = input.value.trim();
        if (!val) return;
        state.customAnswers.push(val);
        saveState();
        input.value = "";
        renderList();
      };
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") add();
      });
      body.querySelector("#addCustomAnswer").addEventListener("click", add);
      body
        .querySelector("#toggleCustomAnswers")
        .addEventListener("click", () => {
          state.settings.custom_answers_active =
            !state.settings.custom_answers_active;
          saveState();
          body
            .querySelector("#customAnswersSwitch")
            .classList.toggle("on", state.settings.custom_answers_active);
        });
      renderList();
    });
  }
  $("customAnswersBtn").addEventListener("click", showCustomAnswersSheet);

  /* -------------------- Settings -------------------- */
  function settingCard({ title, summary, type, key, options, onClick }) {
    const card = document.createElement("div");
    card.className = "setting-card";
    if (type === "switch") {
      const on = !!state.settings[key];
      card.innerHTML = `
        <div class="setting-row" role="switch" aria-checked="${on}" tabindex="0">
          <div class="setting-text"><div class="setting-title">${title}</div><div class="setting-summary">${on ? summary[1] : summary[0]}</div></div>
          <div class="switch ${on ? "on" : ""}"></div>
        </div>`;
      const row = card.querySelector(".setting-row");
      const toggle = () => {
        state.settings[key] = !state.settings[key];
        saveState();
        afterSettingChange(key);
        renderSettings();
      };
      row.addEventListener("click", toggle);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    } else if (type === "choice") {
      const current = state.settings[key];
      const currentLabel =
        options.find((o) => o.value === current)?.label || "";
      card.innerHTML = `
        <div class="setting-title">${title}</div>
        <div class="setting-summary">${summary.replace("%s", currentLabel)}</div>
        <div class="choice-row"></div>`;
      const row = card.querySelector(".choice-row");
      options.forEach((opt) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className =
          "choice-chip" + (opt.value === current ? " active" : "");
        chip.innerHTML = opt.swatch
          ? `<span class="swatch" style="--c:${opt.swatch}"></span>${opt.label}`
          : opt.label;
        chip.addEventListener("click", () => {
          state.settings[key] = opt.value;
          saveState();
          afterSettingChange(key);
          renderSettings();
        });
        row.appendChild(chip);
      });
    } else if (type === "link") {
      card.innerHTML = `
        <div class="setting-row">
          <div class="setting-text"><div class="setting-title">${title}</div><div class="setting-summary">${summary}</div></div>
          <span style="color:var(--accent);font-size:18px">›</span>
        </div>`;
      card.querySelector(".setting-row").addEventListener("click", onClick);
    }
    return card;
  }

  function afterSettingChange(key) {
    if (["theme_color", "amoled_dark", "accent_color", "blob"].includes(key))
      applyTheme();
    if (key === "hide_descriptions") renderDescriptions();
    if (key === "language") applyLang();
    if (key === "allow_equals") renderOptionChips();
    if (key === "shake") setupShake();
    if (key === "vibration" || key === "haptic_level") syncHaptics();
  }

  function renderSettings() {
    const b = $("behaviorGroup");
    b.innerHTML = "";
    const switches = [
      ["shake", "shake_name", "shake_description"],
      ["rude_answers", "rude_answers_name", "rude_answers_description"],
      [
        "hide_descriptions",
        "hide_descriptions_name",
        "hide_descriptions_description",
      ],
      ["allow_equals", "allow_equals_name", "allow_equals_description"],
      ["remove_last", "remove_last_name", "remove_last_description"],
      ["sound", "sound_name", "sound_description"],
      ["vibration", "vibration_name", "vibration_description"],
    ];
    switches.forEach(([key, titleKey, descKey]) =>
      b.appendChild(
        settingCard({
          type: "switch",
          key,
          title: t(titleKey),
          summary: [t(`${descKey}_off`), t(`${descKey}_on`)],
        }),
      ),
    );

    const c = $("customGroup");
    c.innerHTML = "";
    c.appendChild(
      settingCard({
        type: "choice",
        key: "theme_color",
        title: t("theme_name"),
        summary: t("theme_description"),
        options: [
          ["system", "system_theme"],
          ["light", "light_theme"],
          ["dark", "dark_theme"],
        ].map(([value, k]) => ({ value, label: t(k) })),
      }),
    );
    c.appendChild(
      settingCard({
        type: "switch",
        key: "amoled_dark",
        title: t("amoled_theme"),
        summary: [t("amoled_description_off"), t("amoled_description_on")],
      }),
    );
    c.appendChild(
      settingCard({
        type: "choice",
        key: "accent_color",
        title: t("accent_name"),
        summary: t("accent_description"),
        options: Object.entries(ACCENTS).map(([value, a]) => ({
          value,
          label: t(value === "lightBlue" ? "light_blue" : value),
          swatch: a.hex,
        })),
      }),
    );
    c.appendChild(
      settingCard({
        type: "switch",
        key: "blob",
        title: t("blob_name"),
        summary: [t("blob_description"), t("blob_description")],
      }),
    );
    c.appendChild(
      settingCard({
        type: "choice",
        key: "language",
        title: t("language_name"),
        summary: t("language_description"),
        options: [
          { value: "zh", label: "简体中文" },
          { value: "en", label: "English" },
        ],
      }),
    );

    const a = $("aboutGroup");
    a.innerHTML = "";
    const info = document.createElement("div");
    info.className = "setting-card";
    info.innerHTML = `<div class="setting-title">Randomix · ${t("version")}</div><div class="setting-summary">${t("about_desc")}<br>${t("about_credits")}</div>`;
    a.appendChild(info);
    a.appendChild(
      settingCard({
        type: "link",
        title: t("source_code"),
        summary: "github.com/m-i-n-a-r/randomix",
        onClick: () =>
          window.open(
            "https://github.com/m-i-n-a-r/randomix",
            "_blank",
            "noopener",
          ),
      }),
    );
    a.appendChild(
      settingCard({
        type: "link",
        title: t("share_app"),
        summary: t("about_share_summary") || t("share_text"),
        onClick: sharePage,
      }),
    );
  }

  function encodeShareCode(payload) {
    const bytes = new TextEncoder().encode(JSON.stringify(payload));
    let binary = "";
    bytes.forEach((byte) => {
      binary += String.fromCharCode(byte);
    });
    return btoa(binary)
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");
  }

  async function sharePage() {
    const url = new URL(location.href);
    const payload = {
      version: 1,
      mode: state.rouletteMode,
      options: state.options,
      rangeMin: $("rangeMin").value || state.rangeMin || "",
      rangeMax: $("rangeMax").value || state.rangeMax || "",
    };
    url.searchParams.set("sharecode", encodeShareCode(payload));
    const shareUrl = url.toString();
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Randomix",
          text: t("share_text"),
          url: shareUrl,
        });
        return;
      } catch {
        /* cancelled or unavailable */
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast(t("link_copied"));
    } catch {
      toast(shareUrl, 5000);
    }
  }

  /* -------------------- Shake to launch -------------------- */
  let shakeHandler = null,
    lastShake = 0;
  function currentThrow() {
    return (
      {
        roulette: spinRoulette,
        coin: flipCoin,
        dice: throwDice,
        magic: shakeBall,
      }[state.page] || (() => {})
    );
  }
  function setupShake() {
    if (shakeHandler) {
      window.removeEventListener("devicemotion", shakeHandler);
      shakeHandler = null;
    }
    if (!state.settings.shake) return;
    const attach = () => {
      shakeHandler = (e) => {
        const a = e.accelerationIncludingGravity;
        if (!a) return;
        const mag = Math.hypot(a.x || 0, a.y || 0, a.z || 0);
        const now = Date.now();
        if (mag > 20 && now - lastShake > 1200) {
          lastShake = now;
          currentThrow()();
        }
      };
      window.addEventListener("devicemotion", shakeHandler);
    };
    if (
      typeof DeviceMotionEvent !== "undefined" &&
      typeof DeviceMotionEvent.requestPermission === "function"
    ) {
      DeviceMotionEvent.requestPermission()
        .then((res) => {
          if (res === "granted") {
            attach();
            toast(t("shake_perm"));
          }
        })
        .catch(() => {});
    } else attach();
  }

  /* -------------------- Randomix Lab experience -------------------- */
  const labEn = () => state.settings.language === "en";
  const labText = (zh, en) => (labEn() ? en : zh);
  const motionReduced = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const actionDuration = (ms) => (motionReduced() ? 160 : ms);
  let activeRun = null;
  let pulseTimer = null;
  let runSequence = 0;
  const sessionResults = [];
  const haptics = RandomixHaptics.createHaptics({
    navigator,
    document,
    isSecureContext: window.isSecureContext,
    setTimeout: window.setTimeout.bind(window),
    clearTimeout: window.clearTimeout.bind(window),
    onStatus: () => setTimeout(updateHapticsStatus, 0),
    onPulse: () => {
      document.querySelectorAll(".haptic-panel").forEach((el) => {
        el.classList.remove("pulse");
        void el.offsetWidth;
        el.classList.add("pulse");
      });
      clearTimeout(pulseTimer);
      pulseTimer = setTimeout(
        () =>
          document
            .querySelectorAll(".haptic-panel")
            .forEach((el) => el.classList.remove("pulse")),
        650,
      );
    },
  });

  function syncHaptics() {
    haptics.configure({
      enabled: state.settings.vibration,
      level: state.settings.haptic_level,
    });
    renderHaptics();
    updateHapticsStatus();
  }
  function updateHapticsStatus() {
    const status = haptics.status();
    const enabled = state.settings.vibration;
    let text = !enabled
      ? labText(
          "震动已关闭，随时可以重新开启。",
          "Haptics are off. Switch on whenever you like.",
        )
      : !haptics.supported()
        ? labText(
            "此浏览器不支持震动。视觉反馈与随机功能照常可用。建议在 Android Chrome 打开。",
            "Vibration unavailable here. Visual feedback still works. Try Android Chrome.",
          )
        : status === "blocked"
          ? labText(
              "震动请求被浏览器阻止。请在手机浏览器中直接打开原站。",
              "Browser blocked vibration. Open the live site directly on your phone.",
            )
          : labText(
              "浏览器提供震动接口，点击试听体验。实际触感取决于设备。",
              "Vibration API available. Tap to try; actual feel depends on your device.",
            );
    document
      .querySelectorAll("[data-haptic-status]")
      .forEach((el) => (el.textContent = text));
    document
      .querySelectorAll(".haptic-panel")
      .forEach((el) => el.classList.toggle("haptic-off", !enabled));
    const open = $("openHaptics");
    if (open) open.classList.toggle("haptic-off", !enabled);
  }
  function hapticMarkup() {
    const level = state.settings.haptic_level;
    const bars = Array.from(
      { length: 35 },
      (_, i) =>
        `<span style="--h:${8 + Math.round(Math.abs(Math.sin(i * 1.93)) * (1 - Math.abs(i - 17) / 22) * 62)}px;--i:${i}"></span>`,
    ).join("");
    const levels = [
      ["gentle", labText("轻柔", "Gentle")],
      ["standard", labText("标准", "Standard")],
      ["boost", labText("澎湃", "Boost")],
    ];
    return `<div class="haptic-title-row"><div><h2>${labText("指尖，有点意思。", "Feel the unexpected.")}</h2><small>HAPTIC FEEDBACK</small></div><button class="haptic-toggle" data-haptic-toggle role="switch" aria-label="${labText("震动反馈", "Haptic feedback")}" aria-checked="${state.settings.vibration}"></button></div>
      <div class="waveform" aria-hidden="true">${bars}</div>
      <div class="haptic-levels" role="group" aria-label="${labText("震动节奏等级", "Haptic rhythm level")}">${levels.map(([v, l]) => `<button data-haptic-level="${v}" class="${level === v ? "active" : ""}" aria-pressed="${level === v}">${l}</button>`).join("")}</div>
      <p class="haptic-description">${level === "boost" ? labText("密集起步，层层减速，落定时更有分量。", "Fast ticks, a slowing rhythm, a satisfying finale.") : level === "gentle" ? labText("轻轻点到，为每次操作留一点回应。", "Light, short pulses for a subtle response.") : labText("清晰的点击、流动的过程、干脆的揭晓。", "Crisp taps, flowing motion, a decisive reveal.")}${labText("调整的是时长和节奏，不是马达振幅。", "Controls timing and rhythm, not motor amplitude.")}</p>
      <button class="haptic-play" data-haptic-preview><span>▷</span>${labText("试听一下震动", "Try the haptic rhythm")}</button>
      <button class="haptic-stop" data-haptic-stop>${labText("停止震动", "Stop vibration")}</button>
      <p class="haptic-support" data-haptic-status></p>`;
  }
  function wireHapticControls(container) {
    container
      .querySelector("[data-haptic-toggle]")
      .addEventListener("click", () => {
        state.settings.vibration = !state.settings.vibration;
        saveState();
        syncHaptics();
        renderSettings();
        if (state.settings.vibration) haptics.tap("confirm");
      });
    container.querySelectorAll("[data-haptic-level]").forEach((btn) =>
      btn.addEventListener("click", () => {
        state.settings.haptic_level = btn.dataset.hapticLevel;
        saveState();
        syncHaptics();
        haptics.tap("select");
      }),
    );
    container
      .querySelector("[data-haptic-preview]")
      .addEventListener("click", () => {
        if (!state.settings.vibration) {
          toast(
            labText(
              "先打开震动开关，再来体验。",
              "Switch haptics on to try the rhythm.",
            ),
          );
          return;
        }
        if (activeRun) {
          toast(
            labText(
              "等这次随机结束，再试听。",
              "Wait for the current experiment to finish.",
            ),
          );
          return;
        }
        haptics.preview();
        updateHapticsStatus();
        toast(
          haptics.supported() && haptics.status() !== "blocked"
            ? labText(
                "已发送震动请求，感受一下节奏。",
                "Haptic request sent. Feel the rhythm.",
              )
            : labText(
                "此环境无法震动，波形会展示节奏。",
                "Vibration unavailable here. Watch the rhythm instead.",
              ),
        );
      });
    container
      .querySelector("[data-haptic-stop]")
      .addEventListener("click", () => {
        haptics.cancel();
        if (activeRun) activeRun.muted = true;
        document
          .querySelectorAll(".haptic-panel")
          .forEach((el) => el.classList.remove("pulse"));
        toast(labText("震动已停止。", "Vibration stopped."));
      });
  }
  function renderHaptics() {
    const panel = $("hapticPanel");
    if (panel) {
      panel.innerHTML = hapticMarkup();
      wireHapticControls(panel);
    }
    const sheetPanel = document.querySelector("#sheetBody .haptic-panel");
    if (sheetPanel) {
      sheetPanel.innerHTML = hapticMarkup();
      wireHapticControls(sheetPanel);
    }
  }
  function showHapticsSheet() {
    openSheet(
      labText("触感控制台", "Haptic control room"),
      '<div class="haptic-panel">' + hapticMarkup() + "</div>",
      (body) => wireHapticControls(body),
    );
    updateHapticsStatus();
  }
  function updateLaunchButtons() {
    const names = {
      roulette: labText("转动轮盘", "Spin the wheel"),
      coin: labText("抛出硬币", "Flip the coin"),
      dice: labText("掷出骰子", "Roll the dice"),
      magic: labText("问问魔力球", "Ask the ball"),
    };
    document.querySelectorAll("[data-launch]").forEach((btn) => {
      btn.disabled = !!activeRun;
      btn.querySelector("[data-launch-label]").textContent =
        activeRun?.mode === btn.dataset.launch
          ? labText("随机进行中…", "Finding your answer…")
          : names[btn.dataset.launch];
    });
    document.querySelectorAll("[data-run-status]").forEach((el) => {
      el.textContent =
        activeRun?.mode === el.dataset.runStatus
          ? "IN MOTION / DECIDING"
          : "READY TO PLAY";
    });
  }
  function beginRun(mode, duration) {
    activeRun = { mode, id: ++runSequence, timer: null, muted: false };
    $("app").dataset.running = mode;
    haptics.start(mode, actionDuration(duration));
    updateLaunchButtons();
  }
  function scheduleResult(mode, duration, callback) {
    const run = activeRun;
    run.timer = setTimeout(() => {
      if (activeRun !== run) return;
      callback();
      const el = $(
        {
          roulette: "rouletteResult",
          coin: "coinResult",
          dice: "diceResult",
          magic: "magicResult",
        }[mode],
      );
      if (!run.muted) haptics.finish(mode);
      else haptics.cancel();
      el.classList.add("revealed");
      addSessionResult(mode, el.textContent);
      activeRun = null;
      delete $("app").dataset.running;
      updateLaunchButtons();
    }, actionDuration(duration));
  }
  function cancelRun() {
    if (activeRun?.mode === "coin") {
      const coin = $("coin3d");
      coin.style.transition = "none";
      coinAngle = completedCoinAngle;
      coin.style.transform = `rotateY(${coinAngle}deg)`;
      void coin.offsetWidth;
      coin.style.transition = "";
    }
    if (activeRun) clearTimeout(activeRun.timer);
    activeRun = null;
    spinning = coinFlipping = diceRolling = magicThrowing = false;
    haptics.cancel();
    delete $("app").dataset.running;
    document
      .querySelectorAll(".result")
      .forEach((el) => el.classList.remove("fading"));
    updateLaunchButtons();
  }
  function addSessionResult(mode, result) {
    sessionResults.unshift({ mode, result, index: runSequence });
    sessionResults.splice(4);
    const log = $("sessionLog");
    log.innerHTML = "";
    sessionResults.forEach((item) => {
      const row = document.createElement("div");
      row.className = "log-item";
      const num = document.createElement("span");
      num.className = "log-num";
      num.textContent = String(item.index).padStart(2, "0");
      const content = document.createElement("div");
      content.className = "log-content";
      const label = document.createElement("small");
      label.textContent = item.mode.toUpperCase();
      const value = document.createElement("strong");
      value.textContent = item.result;
      value.title = item.result;
      const mark = document.createElement("span");
      mark.className = "log-mark";
      mark.textContent = "↗";
      content.append(label, value);
      row.append(num, content, mark);
      log.append(row);
    });
  }
  function applyLabLanguage() {
    const copy = {
      roulette: labText(
        "选择困难？交给随机。",
        "Too many choices? Let chance decide.",
      ),
      coin: labText("两种可能，一个答案。", "Two possibilities. One answer."),
      dice: labText("让好运，落在这一面。", "Let good luck land on your side."),
      magic: labText(
        "心里那个问题，问问宇宙。",
        "That question in your mind? Ask the universe.",
      ),
    };
    document
      .querySelectorAll("[data-lab-copy]")
      .forEach((el) => (el.textContent = copy[el.dataset.labCopy]));
    renderHaptics();
    updateHapticsStatus();
    updateLaunchButtons();
  }
  function initLab() {
    syncHaptics();
    $("openHaptics").addEventListener("click", showHapticsSheet);
    $("headerShare").addEventListener("click", sharePage);
    $("headerSettings").addEventListener("click", () => {
      navigate(settingsOpen ? state.page : "settings");
      vibrate("select");
    });
    document
      .querySelectorAll("[data-launch]")
      .forEach((btn) => btn.addEventListener("click", () => currentThrow()()));
    document.querySelectorAll("[data-quick]").forEach((btn) =>
      btn.addEventListener("click", () => {
        if (activeRun) return;
        const presets = {
          food: labEn()
            ? ["Hot pot", "BBQ", "Sushi", "Pizza", "Noodles", "Salad"]
            : ["火锅", "烤肉", "寿司", "披萨", "面馆", "轻食"],
          yesno: labEn() ? ["Go", "Stay"] : ["去", "不去"],
          weekend: labEn()
            ? ["Hiking", "Movie", "Coffee", "At home", "Museum", "Road trip"]
            : ["徒步", "电影", "咖啡", "宅家", "看展", "短途旅行"],
          party: labEn()
            ? ["Truth or dare", "Sing a song", "Tell a story", "Imitate someone", "Choose the next game", "Take a funny photo"]
            : ["真心话", "大冒险", "唱一首歌", "讲个故事", "模仿一个人", "指定下一轮游戏"],
        };
        restoreOptions(presets[btn.dataset.quick]);
        vibrate("confirm");
      }),
    );
    document.querySelectorAll("[data-go-page]").forEach((btn) =>
      btn.addEventListener("click", () => {
        navigate(btn.dataset.goPage);
        vibrate("select");
      }),
    );
    $("heroStart").addEventListener("click", () => {
      const input = $("optionInput");
      input.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "center",
      });
      input.focus({ preventScroll: true });
      vibrate("select");
    });
    $("heroShare").addEventListener("click", sharePage);
    document.addEventListener("click", (e) => {
      if (
        e.target.closest(
          ".seg-btn,.type-btn,.count-chip,.pill-btn,.choice-chip,.preset-chip,.recent-pin,.recent-del,.text-btn",
        )
      )
        vibrate("select");
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelRun();
    });
    window.addEventListener("pagehide", cancelRun);
    window.addEventListener("hashchange", () => {
      const p = location.hash.slice(1);
      if (PAGES.includes(p) || p === "settings") navigate(p);
    });
    updateLaunchButtons();
  }

  /* -------------------- init -------------------- */
  function init() {
    applyTheme();
    setRouletteMode(state.rouletteMode);
    $("rangeMin").value = state.rangeMin || "";
    $("rangeMax").value = state.rangeMax || "";
    renderOptionChips();
    renderWheel();
    renderDiceDisplay();
    applyLang();
    const requestedPage = location.hash.slice(1);
    navigate(
      !sharedStateApplied &&
        (PAGES.includes(requestedPage) || requestedPage === "settings")
        ? requestedPage
        : state.page,
    ); // stable mode links
    // Settings page is not persisted as a tool page; keep tool page on reload
    setupShake();
    initLab();
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", applyTheme);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeSheet();
        closeDialog();
      }
    });
  }
  init();
})();
