const textMap = {
  en: {
    title: "Prompt Writing Assistant",
    subtitle: "Fill in simple fields and get practical prompts.",
    languageLabel: "Language",
    createSectionTitle: "Create",
    resultsSectionTitle: "Results",
    savedSectionTitle: "Saved Prompts",
    savedHint: "Save useful prompts and quickly load them again later.",
    savedSearchPlaceholder: "Search saved prompts",
    stepGuide: "• Step 1: Describe what you want.\n• Step 2: Tap Generate.",
    requiredNote: "Only Task is required. Others help improve results.",
    requiredMark: "(Required)",
    presetLabel: "Quick start",
    presetPost: "Post",
    presetReply: "Reply",
    presetEmail: "Email",
    presetIdeas: "Ideas",
    personaLabel: "AI role",
    personaPlaceholder: "Example: Friendly bakery marketing assistant",
    taskLabel: "What do you want to create?",
    taskPlaceholder: "Example: Write a short social post to promote today's fresh bread",
    taskHelper: "Describe what you want in one or two simple sentences.",
    contextLabel: "Extra details",
    contextPlaceholder: "Example: Audience is local families. Keep it warm and easy to understand.",
    formatLabel: "Result style",
    formatOptionAuto: "Auto (recommended)",
    formatOptionParagraph: "Paragraph",
    formatOptionBullets: "Bullet points",
    formatOptionTable: "Table",
    formatOptionSteps: "Step-by-step list",
    targetAiLabel: "Target AI (optional)",
    targetAiAuto: "Auto",
    targetAiChatGPT: "ChatGPT",
    targetAiClaude: "Claude",
    targetAiGemini: "Gemini",
    generateButton: "Generate Prompts",
    generatingButton: "Generating...",
    resetButton: "Clear Form",
    tipText: "Tip: If unsure, fill in Task first and keep other fields simple.",
    resultsTitle: "Generated Prompt Options",
    resultsHint: "Your generated prompts will appear here.",
    emptyTask: "Please enter your task first.",
    taskTooShort: "Please add a little more detail so we can help better.",
    generatedCount: "Here are {count} prompt options for you:",
    promptOptionLabel: "Prompt Option",
    strategyConciseTitle: "Concise Version",
    strategyConciseDesc: "Fast, short, and ready to paste.",
    strategyConciseBestFor: "Best for: quick use",
    strategyStepTitle: "Step-by-step Version",
    strategyStepDesc: "Guides the model through clear stages before final output.",
    strategyStepBestFor: "Best for: structured and careful results",
    strategyChecklistTitle: "Quality Checklist Version",
    strategyChecklistDesc: "Forces quality checks before returning the final answer.",
    strategyChecklistBestFor: "Best for: higher reliability",
    strategyAudienceTitle: "Audience-first Version",
    strategyAudienceDesc: "Prioritizes reader needs, tone, and clarity.",
    strategyAudienceBestFor: "Best for: user-friendly wording",
    strategyClarifyTitle: "Clarifying Questions Version",
    strategyClarifyDesc: "Asks key questions first when information is incomplete.",
    strategyClarifyBestFor: "Best for: vague or incomplete requests",
    showFullPrompt: "Show full prompt",
    hideFullPrompt: "Hide full prompt",
    tapToCopy: "Copy this prompt:",
    copyButton: "Copy",
    saveButton: "Save",
    improveButton: "Improve",
    loadButton: "Load",
    deleteButton: "Delete",
    copiedShort: "Copied!",
    copiedMessage: "Copied! You can now paste it anywhere.",
    copyFailed: "Copy failed. Please try again.",
    assumptionsTitle: "Assumed:",
    assumptionsFormat: "Format: {value}",
    assumptionsAudience: "Audience: {value}",
    assumptionsTone: "Tone: {value}",
    assumptionsTargetAi: "Target AI: {value}",
    autoFormatLabel: "clear practical format",
    defaultAudience: "general readers",
    defaultTone: "warm and easy to understand",
    statusGenerated: "Generated",
    statusSaved: "Saved",
    statusImproved: "Improved",
    statusLoaded: "Loaded",
    statusDeleted: "Deleted",
    statusNoSaved: "No saved prompts yet.",
    statusPresetApplied: "Preset applied",
    savedItemPrefix: "Saved prompt",
  },
  "zh-TW": {
    title: "AI撰寫小幫手",
    subtitle: "填入簡單欄位，快速取得實用提示詞。",
    languageLabel: "語言",
    createSectionTitle: "建立提示詞",
    resultsSectionTitle: "結果",
    savedSectionTitle: "已儲存提示詞",
    savedHint: "把實用提示詞存起來，之後可快速載入再使用。",
    savedSearchPlaceholder: "搜尋已儲存提示詞",
    stepGuide: "• 步驟 1：描述你想要的結果。\n• 步驟 2：按下產生提示詞。",
    requiredNote: "只有任務為必填，其它欄位可幫助結果更貼近需求。",
    requiredMark: "（必填）",
    presetLabel: "快速範本",
    presetPost: "貼文",
    presetReply: "回覆",
    presetEmail: "信件",
    presetIdeas: "點子",
    personaLabel: "AI 角色",
    personaPlaceholder: "例如：親切的麵包店行銷助手",
    taskLabel: "你想要產生什麼內容？",
    taskPlaceholder: "例如：幫我寫一篇宣傳今日新鮮麵包的短貼文",
    taskHelper: "用一到兩句話描述你想完成的事情。",
    contextLabel: "補充資訊",
    contextPlaceholder: "例如：對象是附近家庭客群，語氣要溫暖好懂",
    formatLabel: "結果樣式",
    formatOptionAuto: "自動（建議）",
    formatOptionParagraph: "段落",
    formatOptionBullets: "條列重點",
    formatOptionTable: "表格",
    formatOptionSteps: "步驟清單",
    targetAiLabel: "目標 AI（可不填）",
    targetAiAuto: "自動",
    targetAiChatGPT: "ChatGPT",
    targetAiClaude: "Claude",
    targetAiGemini: "Gemini",
    generateButton: "產生提示詞",
    generatingButton: "產生中...",
    resetButton: "清空欄位",
    tipText: "小提醒：不確定時，先填任務，其它欄位保持簡單即可。",
    resultsTitle: "已產生的提示詞選項",
    resultsHint: "你產生的提示詞會顯示在這裡。",
    emptyTask: "請先填寫你想完成的任務。",
    taskTooShort: "請再多補充一點內容，結果會更貼近需求。",
    generatedCount: "已為你產生 {count} 個提示詞選項：",
    promptOptionLabel: "提示詞選項",
    strategyConciseTitle: "精簡直出版",
    strategyConciseDesc: "快速、精簡，可直接貼上使用。",
    strategyConciseBestFor: "最適合：快速完成",
    strategyStepTitle: "逐步推理版",
    strategyStepDesc: "先分步驟整理，再給完整最終內容。",
    strategyStepBestFor: "最適合：需要有條理的結果",
    strategyChecklistTitle: "品質檢核版",
    strategyChecklistDesc: "先做品質檢查，確保結果更穩定。",
    strategyChecklistBestFor: "最適合：要求品質一致",
    strategyAudienceTitle: "受眾優先版",
    strategyAudienceDesc: "優先考慮讀者需求與語氣清楚度。",
    strategyAudienceBestFor: "最適合：給一般讀者閱讀",
    strategyClarifyTitle: "先釐清問題版",
    strategyClarifyDesc: "資訊不足時先問關鍵問題再產出。",
    strategyClarifyBestFor: "最適合：需求較模糊時",
    showFullPrompt: "顯示完整提示詞",
    hideFullPrompt: "收合完整提示詞",
    tapToCopy: "複製這段提示詞：",
    copyButton: "複製",
    saveButton: "儲存",
    improveButton: "優化",
    loadButton: "載入",
    deleteButton: "刪除",
    copiedShort: "已複製！",
    copiedMessage: "已複製！你現在可以貼到任何地方。",
    copyFailed: "複製失敗，請再試一次。",
    assumptionsTitle: "已自動補齊：",
    assumptionsFormat: "格式：{value}",
    assumptionsAudience: "受眾：{value}",
    assumptionsTone: "語氣：{value}",
    assumptionsTargetAi: "目標 AI：{value}",
    autoFormatLabel: "清楚且實用的格式",
    defaultAudience: "一般讀者",
    defaultTone: "溫暖、清楚、容易理解",
    statusGenerated: "已產生",
    statusSaved: "已儲存",
    statusImproved: "已優化",
    statusLoaded: "已載入",
    statusDeleted: "已刪除",
    statusNoSaved: "目前沒有已儲存提示詞。",
    statusPresetApplied: "已套用範本",
    savedItemPrefix: "已儲存提示詞",
  },
};

const presetMap = {
  en: {
    post: {
      task: "Write a warm social media post about my bakery’s fresh bread today.",
      formatValue: "paragraph",
    },
    reply: {
      task: "Write a polite and helpful reply to a customer asking about delivery times.",
      formatValue: "bullets",
    },
    email: {
      task: "Write a clear and friendly email announcing a weekend promotion.",
      formatValue: "paragraph",
    },
    ideas: {
      task: "Give me practical content ideas for promoting a small local bakery.",
      formatValue: "steps",
    },
  },
  "zh-TW": {
    post: {
      task: "幫我寫一篇溫暖的社群貼文，介紹今天新鮮出爐的麵包。",
      formatValue: "paragraph",
    },
    reply: {
      task: "幫我寫一段有禮貌、清楚的回覆，回答客人詢問外送時間。",
      formatValue: "bullets",
    },
    email: {
      task: "幫我寫一封清楚又親切的信件，公告週末優惠活動。",
      formatValue: "paragraph",
    },
    ideas: {
      task: "請給我幾個實用的內容點子，用來宣傳小型在地麵包店。",
      formatValue: "steps",
    },
  },
};

const intentHints = {
  social_post: { en: ["post", "social", "facebook", "instagram"], "zh-TW": ["貼文", "社群", "臉書"] },
  email: { en: ["email", "mail", "newsletter"], "zh-TW": ["email", "郵件", "信件"] },
  message: { en: ["reply", "message", "dm", "line"], "zh-TW": ["回覆", "訊息", "私訊", "line"] },
  promotion: { en: ["promotion", "sale", "discount", "campaign"], "zh-TW": ["促銷", "優惠", "折扣", "宣傳"] },
  guide: { en: ["guide", "steps", "how to", "explain"], "zh-TW": ["教學", "步驟", "指南", "說明"] },
};

const languageSelect = document.getElementById("language");
const taskInput = document.getElementById("task");
const personaInput = document.getElementById("persona");
const contextInput = document.getElementById("context");
const formatSelect = document.getElementById("format");
const targetAiSelect = document.getElementById("targetAi");
const presetRow = document.getElementById("presetRow");
const taskError = document.getElementById("taskError");
const generateBtn = document.getElementById("generateBtn");
const resetBtn = document.getElementById("resetBtn");
const resultsHint = document.getElementById("resultsHint");
const resultsList = document.getElementById("resultsList");
const assumptionLine = document.getElementById("assumptionLine");
const statusLine = document.getElementById("statusLine");
const savedSearch = document.getElementById("savedSearch");
const savedList = document.getElementById("savedList");

const STORAGE_KEY_FORM = "prompt-helper-form-v3";
const STORAGE_KEY_SAVED = "prompt-helper-saved-prompts-v1";
const STORAGE_KEY_RECENT = "prompt-helper-recent-prompts-v1";

const appState = {
  latestGeneratedCount: 0,
  hintMode: "idle",
  copyResetTimerId: null,
  currentPrompts: [],
  statusKey: "",
  savedPrompts: [],
  savedQuery: "",
};

function getLanguage() {
  return languageSelect.value === "zh-TW" ? "zh-TW" : "en";
}

function t(lang, key, variables) {
  let value = textMap[lang][key] || "";
  if (!variables) return value;
  Object.keys(variables).forEach((name) => {
    value = value.replace(`{${name}}`, String(variables[name]));
  });
  return value;
}

function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(lang, el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.setAttribute("placeholder", t(lang, el.dataset.i18nPlaceholder));
  });
}

function setStatus(statusKey) {
  appState.statusKey = statusKey || "";
  const lang = getLanguage();
  statusLine.textContent = statusKey ? t(lang, statusKey) : "";
}

function setTaskError(message) {
  const taskField = taskInput.closest(".field");
  taskError.textContent = message || "";
  taskField.classList.toggle("field--error", Boolean(message));
}

function updateResultsHint(lang) {
  switch (appState.hintMode) {
    case "empty":
      resultsHint.textContent = t(lang, "emptyTask");
      break;
    case "tooShort":
      resultsHint.textContent = t(lang, "taskTooShort");
      break;
    case "generated":
      resultsHint.textContent = t(lang, "generatedCount", { count: appState.latestGeneratedCount });
      break;
    case "copied":
      resultsHint.textContent = t(lang, "copiedMessage");
      break;
    case "copyFailed":
      resultsHint.textContent = t(lang, "copyFailed");
      break;
    default:
      resultsHint.textContent = t(lang, "resultsHint");
  }
}

function setAssumptionText(value) {
  const text = String(value || "").trim();
  assumptionLine.textContent = text;
  assumptionLine.hidden = text.length === 0;
}

function getFormFields() {
  return {
    task: taskInput.value.trim(),
    persona: personaInput.value.trim(),
    context: contextInput.value.trim(),
    formatValue: formatSelect.value || "auto",
    targetAi: targetAiSelect.value || "auto",
  };
}

function persistForm(fields) {
  try {
    localStorage.setItem(STORAGE_KEY_FORM, JSON.stringify(fields));
  } catch (error) {
    // Ignore storage errors.
  }
}

function restoreForm() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_FORM);
    if (!raw) return;
    const saved = JSON.parse(raw);
    taskInput.value = saved.task || "";
    personaInput.value = saved.persona || "";
    contextInput.value = saved.context || "";
    formatSelect.value = saved.formatValue || "auto";
    targetAiSelect.value = saved.targetAi || "auto";
  } catch (error) {
    // Ignore malformed storage.
  }
}

function readStorageArray(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function writeStorageArray(key, items) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch (error) {
    // Ignore storage errors.
  }
}

function loadSavedPrompts() {
  appState.savedPrompts = readStorageArray(STORAGE_KEY_SAVED);
}

function updatePresetState(activeKey) {
  presetRow.querySelectorAll(".preset-btn").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.preset === activeKey);
  });
}

function applyPreset(presetKey) {
  const lang = getLanguage();
  const preset = (presetMap[lang] && presetMap[lang][presetKey]) || null;
  if (!preset) return;
  taskInput.value = preset.task;
  formatSelect.value = preset.formatValue;
  updatePresetState(presetKey);
  setTaskError("");
  persistForm(getFormFields());
  setStatus("statusPresetApplied");
}

function inferIntent(lang, task, context) {
  const source = normalizeText(`${task} ${context}`);
  let bestIntent = "general";
  let bestScore = 0;
  Object.keys(intentHints).forEach((intent) => {
    const words = intentHints[intent][lang] || [];
    let score = 0;
    words.forEach((word) => {
      if (source.indexOf(normalizeText(word)) >= 0) score += 1;
    });
    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent;
    }
  });
  return bestIntent;
}

function inferTone(lang, sourceText) {
  const text = normalizeText(sourceText);
  const warmWords = lang === "en" ? ["warm", "friendly", "kind", "gentle"] : ["溫暖", "親切", "友善", "貼心"];
  const professionalWords =
    lang === "en" ? ["professional", "formal", "business"] : ["專業", "正式", "商務"];

  if (professionalWords.some((word) => text.indexOf(normalizeText(word)) >= 0)) {
    return lang === "en" ? "professional and polite" : "專業且有禮貌";
  }
  if (warmWords.some((word) => text.indexOf(normalizeText(word)) >= 0)) {
    return lang === "en" ? "warm and friendly" : "溫暖且親切";
  }
  return t(lang, "defaultTone");
}

function inferAudience(lang, sourceText) {
  const text = normalizeText(sourceText);
  const rules =
    lang === "en"
      ? [
          { words: ["customer", "client"], value: "customers" },
          { words: ["parent", "mom", "mum"], value: "parents" },
          { words: ["student"], value: "students" },
        ]
      : [
          { words: ["顧客", "客人", "客戶"], value: "顧客" },
          { words: ["家長", "媽媽", "父母"], value: "家長" },
          { words: ["學生"], value: "學生" },
        ];
  for (let i = 0; i < rules.length; i += 1) {
    if (rules[i].words.some((word) => text.indexOf(normalizeText(word)) >= 0)) {
      return rules[i].value;
    }
  }
  return t(lang, "defaultAudience");
}

function resolveFormat(lang, value) {
  const formatMap = {
    auto: t(lang, "autoFormatLabel"),
    paragraph: lang === "zh-TW" ? "段落" : "paragraph",
    bullets: lang === "zh-TW" ? "條列重點" : "bullet points",
    table: lang === "zh-TW" ? "表格" : "table",
    steps: lang === "zh-TW" ? "步驟清單" : "step-by-step list",
  };
  return formatMap[value] || formatMap.auto;
}

function getTargetAiProfile(lang, targetAi) {
  const profiles = {
    auto: {
      label: t(lang, "targetAiAuto"),
      note:
        lang === "zh-TW"
          ? "以通用提示詞品質為優先，確保可跨模型使用。"
          : "Keep the prompt model-neutral and broadly compatible.",
    },
    chatgpt: {
      label: t(lang, "targetAiChatGPT"),
      note:
        lang === "zh-TW"
          ? "偏好條列清楚、步驟明確的輸出指示。"
          : "Prefer explicit steps and clearly structured outputs.",
    },
    claude: {
      label: t(lang, "targetAiClaude"),
      note:
        lang === "zh-TW"
          ? "偏好脈絡完整、理由清楚、語氣穩定。"
          : "Prefer rich context, reasoning clarity, and stable tone.",
    },
    gemini: {
      label: t(lang, "targetAiGemini"),
      note:
        lang === "zh-TW"
          ? "偏好精準任務定義與簡潔格式要求。"
          : "Prefer precise task framing and concise format constraints.",
    },
  };
  return profiles[targetAi] || profiles.auto;
}

function getDefaults(lang, intent) {
  const isZh = lang === "zh-TW";
  const map = {
    social_post: {
      persona: isZh ? "溫暖且有親和力的社群文案專家" : "a warm and friendly social media copywriter",
      context: isZh ? "對象是一般讀者，語氣親切好懂" : "Audience is general readers; keep tone friendly.",
    },
    email: {
      persona: isZh ? "有禮貌的商務溝通顧問" : "a polite and practical email writing consultant",
      context: isZh ? "內容清楚、有重點，避免太艱深" : "Keep the message clear and practical.",
    },
    message: {
      persona: isZh ? "親切的客服回覆助手" : "a kind customer reply assistant",
      context: isZh ? "回覆要禮貌、簡潔，並給出下一步" : "Keep reply polite, concise, and actionable.",
    },
    promotion: {
      persona: isZh ? "懂在地客群的行銷文案助手" : "a marketing assistant for local customers",
      context: isZh ? "重點放在價值與吸引力，語氣自然" : "Focus on value and attraction with natural language.",
    },
    guide: {
      persona: isZh ? "耐心的教學型寫作教練" : "a patient instructional writing coach",
      context: isZh ? "內容要分步驟、容易照做" : "Use easy step-by-step guidance.",
    },
    general: {
      persona: isZh ? "親切、實用的寫作助手" : "a helpful and practical writing assistant",
      context: isZh ? "請使用清楚、自然、容易理解的語氣" : "Use clear and easy-to-understand language.",
    },
  };
  return map[intent] || map.general;
}

function buildPromptCount(fields) {
  const optionalCount = [fields.persona, fields.context, fields.formatValue !== "auto" ? "x" : ""].filter(
    Boolean
  ).length;
  return Math.min(5, 3 + optionalCount);
}

function joinLines(items) {
  return items.map((item, index) => `${index + 1}. ${item}`).join("\n");
}

function buildPromptContext(lang, fields, options) {
  const config = options || {};
  const intent = inferIntent(lang, fields.task, fields.context);
  const defaults = getDefaults(lang, intent);
  const persona = fields.persona || defaults.persona;
  const contextSummary = fields.context || defaults.context;
  const tone = inferTone(lang, `${fields.task} ${contextSummary}`);
  const audience = inferAudience(lang, `${fields.task} ${contextSummary}`);
  const format = resolveFormat(lang, fields.formatValue);
  const targetAi = getTargetAiProfile(lang, fields.targetAi);
  const assumptions = [];
  if (!fields.persona) assumptions.push(lang === "zh-TW" ? `已補上角色：${defaults.persona}` : `Assumed persona: ${defaults.persona}`);
  if (!fields.context) assumptions.push(lang === "zh-TW" ? `已補上背景：${defaults.context}` : `Assumed context: ${defaults.context}`);
  assumptions.push(lang === "zh-TW" ? `預設受眾：${audience}` : `Default audience: ${audience}`);
  assumptions.push(lang === "zh-TW" ? `預設語氣：${tone}` : `Default tone: ${tone}`);

  const constraints =
    lang === "zh-TW"
      ? [
          `受眾：${audience}`,
          `語氣：${tone}`,
          `格式規格：${format}`,
          `目標 AI：${targetAi.label}（${targetAi.note}）`,
          "避免術語與過度複雜句型",
        ]
      : [
          `Audience: ${audience}`,
          `Tone: ${tone}`,
          `Format requirement: ${format}`,
          `Target AI: ${targetAi.label} (${targetAi.note})`,
          "Avoid jargon and overly complex sentence structure",
        ];

  const successCriteria =
    lang === "zh-TW"
      ? [
          "內容直接對應任務目標",
          "語句自然、可立即使用",
          "符合指定格式與受眾需求",
        ]
      : [
          "Stay aligned with the task goal",
          "Use natural, ready-to-use wording",
          "Match requested format and audience needs",
        ];

  if (config.mode === "improve" && config.sourcePrompt) {
    successCriteria.push(
      lang === "zh-TW" ? "明顯優化原始提示詞的清楚度與完整性" : "Clearly improve clarity and completeness of the original prompt"
    );
  }

  return {
    intent,
    persona,
    objective: fields.task,
    contextSummary,
    format,
    audience,
    tone,
    targetAi,
    constraints,
    assumptions,
    successCriteria,
    isVague:
      fields.task.trim().length < 24 ||
      (!fields.persona.trim() && !fields.context.trim() && fields.formatValue === "auto"),
    mode: config.mode || "generate",
    sourcePrompt: config.sourcePrompt || "",
  };
}

function buildBlueprintSections(lang, context) {
  if (lang === "zh-TW") {
    const quality = [
      "內容貼近任務且能立即使用",
      "避免空泛描述並保持重點清楚",
      "格式正確且閱讀順暢",
    ];
    const selfCheck = [
      "是否完整覆蓋任務與背景",
      "是否符合格式與語氣要求",
      "是否可讓一般讀者直接使用",
    ];
    return {
      role: `角色（Role）：${context.persona}`,
      objective: `目標（Objective）：${context.objective}`,
      audience: `受眾（Audience）：${context.audience}`,
      contextSummary: `背景摘要（Context Summary）：${context.contextSummary}`,
      constraints: `限制條件（Constraints）：\n${joinLines(context.constraints)}`,
      formatSpec: `輸出格式規格（Output Format Specification）：${context.format}`,
      qualityCriteria: `品質標準（Quality Criteria）：\n${joinLines(quality.concat(context.successCriteria))}`,
      selfCheck: `自我檢查（Self-check）：\n${joinLines(selfCheck)}`,
    };
  }

  const quality = [
    "Directly useful and aligned with the task",
    "Clear wording without fluff",
    "Format is easy to scan and consistent",
  ];
  const selfCheck = [
    "Does it fully address the objective and context?",
    "Does it follow format and tone requirements?",
    "Can a non-technical user use it immediately?",
  ];
  return {
    role: `Role: ${context.persona}`,
    objective: `Objective: ${context.objective}`,
    audience: `Audience: ${context.audience}`,
    contextSummary: `Context Summary: ${context.contextSummary}`,
    constraints: `Constraints:\n${joinLines(context.constraints)}`,
    formatSpec: `Output Format Specification: ${context.format}`,
    qualityCriteria: `Quality Criteria:\n${joinLines(quality.concat(context.successCriteria))}`,
    selfCheck: `Self-check before final answer:\n${joinLines(selfCheck)}`,
  };
}

function getStrategyMeta(lang, strategy) {
  const map = {
    concise: {
      title: t(lang, "strategyConciseTitle"),
      desc: t(lang, "strategyConciseDesc"),
      bestFor: t(lang, "strategyConciseBestFor"),
    },
    step: {
      title: t(lang, "strategyStepTitle"),
      desc: t(lang, "strategyStepDesc"),
      bestFor: t(lang, "strategyStepBestFor"),
    },
    checklist: {
      title: t(lang, "strategyChecklistTitle"),
      desc: t(lang, "strategyChecklistDesc"),
      bestFor: t(lang, "strategyChecklistBestFor"),
    },
    audience: {
      title: t(lang, "strategyAudienceTitle"),
      desc: t(lang, "strategyAudienceDesc"),
      bestFor: t(lang, "strategyAudienceBestFor"),
    },
    clarify: {
      title: t(lang, "strategyClarifyTitle"),
      desc: t(lang, "strategyClarifyDesc"),
      bestFor: t(lang, "strategyClarifyBestFor"),
    },
  };
  return map[strategy] || map.concise;
}

function buildPrompts(lang, context, count) {
  const blueprint = buildBlueprintSections(lang, context);

  const concisePrompt =
    lang === "zh-TW"
      ? `請依照以下規格直接輸出最終內容：\n${blueprint.role}\n${blueprint.objective}\n${blueprint.audience}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}`
      : `Produce the final answer directly using this blueprint:\n${blueprint.role}\n${blueprint.objective}\n${blueprint.audience}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}`;

  const stepPrompt =
    lang === "zh-TW"
      ? `請先逐步整理需求，再輸出最終內容。\n${blueprint.role}\n${blueprint.objective}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}`
      : `Work step by step before the final output.\n${blueprint.role}\n${blueprint.objective}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}`;

  const checklistPrompt =
    lang === "zh-TW"
      ? `請用品質檢核模式完成任務，確認達標後才輸出。\n${blueprint.role}\n${blueprint.objective}\n${blueprint.audience}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}`
      : `Use a quality-checklist-first mode and output only after all checks pass.\n${blueprint.role}\n${blueprint.objective}\n${blueprint.audience}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}`;

  const audiencePrompt =
    lang === "zh-TW"
      ? `請以受眾優先方式撰寫，語氣保持${context.tone}。\n${blueprint.role}\n${blueprint.objective}\n${blueprint.audience}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}`
      : `Write in an audience-first mode with a ${context.tone} style.\n${blueprint.role}\n${blueprint.objective}\n${blueprint.audience}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}`;

  const clarifyPrompt =
    lang === "zh-TW"
      ? `若資訊不足，先提出 3 個關鍵問題；若無法等候回覆，請以最合理假設完成。\n${blueprint.role}\n${blueprint.objective}\n${blueprint.audience}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}\n假設：\n${joinLines(context.assumptions)}`
      : `If details are incomplete, ask 3 key clarifying questions first. If answers are unavailable, proceed with reasonable assumptions.\n${blueprint.role}\n${blueprint.objective}\n${blueprint.audience}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}\nAssumptions:\n${joinLines(context.assumptions)}`;

  let variants = [
    { strategy: "concise", text: concisePrompt },
    { strategy: "step", text: stepPrompt },
    { strategy: "checklist", text: checklistPrompt },
    { strategy: "audience", text: audiencePrompt },
    { strategy: "clarify", text: clarifyPrompt },
  ];

  if (context.isVague) {
    variants = [variants[4], variants[1], variants[2], variants[0], variants[3]];
  }

  if (context.mode === "improve" && context.sourcePrompt) {
    const improvedText =
      lang === "zh-TW"
        ? `請先優化這段原始提示詞，再輸出新版：\n原始提示詞：${context.sourcePrompt}\n\n優化要求：\n1. 提升清楚度與完整性\n2. 補上缺少限制與格式要求\n3. 保留原始目的但更易操作\n\n${variants[2].text}`
        : `Improve this original prompt, then output the improved version:\nOriginal prompt: ${context.sourcePrompt}\n\nImprovement goals:\n1. Improve clarity and completeness\n2. Add missing constraints and output formatting\n3. Keep the original intent but make it easier to execute\n\n${variants[2].text}`;
    return [{ strategy: "checklist", text: improvedText }];
  }

  return variants.slice(0, count);
}

function buildAssumptionsText(lang, context) {
  const parts = [
    t(lang, "assumptionsFormat", { value: context.format }),
    t(lang, "assumptionsAudience", { value: context.audience }),
    t(lang, "assumptionsTone", { value: context.tone }),
    t(lang, "assumptionsTargetAi", { value: context.targetAi.label }),
  ];
  return `${t(lang, "assumptionsTitle")} ${parts.join(" · ")}`;
}

function addToRecent(prompts) {
  const existing = readStorageArray(STORAGE_KEY_RECENT);
  const next = prompts.concat(existing).slice(0, 20);
  writeStorageArray(STORAGE_KEY_RECENT, next);
}

function renderSavedPrompts(lang) {
  savedList.innerHTML = "";
  const query = normalizeText(appState.savedQuery);
  const filtered = appState.savedPrompts.filter((item) => normalizeText(item.text).indexOf(query) >= 0);

  if (filtered.length === 0) {
    const empty = document.createElement("li");
    empty.className = "saved-item";
    const text = document.createElement("p");
    text.className = "saved-item__text";
    text.textContent = t(lang, "statusNoSaved");
    empty.appendChild(text);
    savedList.appendChild(empty);
    return;
  }

  filtered.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "saved-item";
    li.dataset.id = item.id;

    const text = document.createElement("p");
    text.className = "saved-item__text";
    const preview = item.text.length > 180 ? `${item.text.slice(0, 180).trim()}...` : item.text;
    text.textContent = `${t(lang, "savedItemPrefix")} ${index + 1}: ${preview}`;

    const actions = document.createElement("div");
    actions.className = "saved-item__actions";
    const loadBtn = document.createElement("button");
    loadBtn.type = "button";
    loadBtn.className = "saved-load-btn";
    loadBtn.dataset.action = "load";
    loadBtn.dataset.id = item.id;
    loadBtn.textContent = t(lang, "loadButton");

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "saved-delete-btn";
    deleteBtn.dataset.action = "delete";
    deleteBtn.dataset.id = item.id;
    deleteBtn.textContent = t(lang, "deleteButton");

    actions.appendChild(loadBtn);
    actions.appendChild(deleteBtn);
    li.appendChild(text);
    li.appendChild(actions);
    savedList.appendChild(li);
  });
}

function savePrompt(prompt) {
  const now = new Date().toISOString();
  const exists = appState.savedPrompts.find((item) => item.text === prompt.text);
  if (exists) {
    exists.updatedAt = now;
  } else {
    appState.savedPrompts.unshift({
      id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
      text: prompt.text,
      strategy: prompt.strategy,
      updatedAt: now,
    });
  }
  appState.savedPrompts = appState.savedPrompts.slice(0, 80);
  writeStorageArray(STORAGE_KEY_SAVED, appState.savedPrompts);
  renderSavedPrompts(getLanguage());
  setStatus("statusSaved");
}

function deleteSavedPrompt(id) {
  appState.savedPrompts = appState.savedPrompts.filter((item) => item.id !== id);
  writeStorageArray(STORAGE_KEY_SAVED, appState.savedPrompts);
  renderSavedPrompts(getLanguage());
  setStatus("statusDeleted");
}

function loadSavedPrompt(id) {
  const found = appState.savedPrompts.find((item) => item.id === id);
  if (!found) return;
  taskInput.value = found.text;
  taskInput.focus();
  setTaskError("");
  persistForm(getFormFields());
  setStatus("statusLoaded");
}

function setGeneratingState(isGenerating) {
  const lang = getLanguage();
  generateBtn.disabled = isGenerating;
  resetBtn.disabled = isGenerating;
  generateBtn.textContent = isGenerating ? t(lang, "generatingButton") : t(lang, "generateButton");
}

function validateFields(lang, fields) {
  if (!fields.task) {
    setTaskError(t(lang, "emptyTask"));
    appState.hintMode = "empty";
    updateResultsHint(lang);
    taskInput.focus();
    return false;
  }
  if (fields.task.split(/\s+/).join("").length < 4) {
    setTaskError(t(lang, "taskTooShort"));
    appState.hintMode = "tooShort";
    updateResultsHint(lang);
    taskInput.focus();
    return false;
  }
  setTaskError("");
  return true;
}

function clearCopiedState() {
  document.querySelectorAll(".prompt-item").forEach((item) => {
    item.classList.remove("is-copied");
    const copiedTag = item.querySelector(".prompt-item__copied");
    if (copiedTag) copiedTag.hidden = true;
  });
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      // Fallback below.
    }
  }
  const helper = document.createElement("textarea");
  helper.value = text;
  helper.style.position = "fixed";
  helper.style.opacity = "0";
  document.body.appendChild(helper);
  helper.focus();
  helper.select();
  const copied = document.execCommand("copy");
  document.body.removeChild(helper);
  return copied;
}

async function copyPromptFromButton(button) {
  const lang = getLanguage();
  const text = button.dataset.promptText || "";
  if (!text) return;

  const copied = await copyTextToClipboard(text);
  if (!copied) {
    appState.hintMode = "copyFailed";
    updateResultsHint(lang);
    return;
  }

  const card = button.closest(".prompt-item");
  clearCopiedState();
  card.classList.add("is-copied");
  const copiedTag = card.querySelector(".prompt-item__copied");
  if (copiedTag) copiedTag.hidden = false;
  appState.hintMode = "copied";
  updateResultsHint(lang);

  if (appState.copyResetTimerId) window.clearTimeout(appState.copyResetTimerId);
  appState.copyResetTimerId = window.setTimeout(() => {
    card.classList.remove("is-copied");
    if (copiedTag) copiedTag.hidden = true;
    appState.hintMode = appState.latestGeneratedCount > 0 ? "generated" : "idle";
    updateResultsHint(getLanguage());
  }, 1800);
}

function renderPrompts(prompts, lang) {
  appState.currentPrompts = prompts.slice();
  resultsList.innerHTML = "";

  prompts.forEach((prompt, index) => {
    const strategy = getStrategyMeta(lang, prompt.strategy);
    const item = document.createElement("li");
    item.className = "prompt-item";
    item.dataset.index = String(index);

    const title = document.createElement("h3");
    title.className = "prompt-item__title";
    title.textContent = `${t(lang, "promptOptionLabel")} ${index + 1} · ${strategy.title}`;

    const strategyDesc = document.createElement("p");
    strategyDesc.className = "prompt-item__strategy";
    strategyDesc.textContent = strategy.desc;

    const difference = document.createElement("p");
    difference.className = "prompt-item__difference";
    difference.textContent = strategy.bestFor;

    const meta = document.createElement("p");
    meta.className = "prompt-item__meta";
    meta.textContent = t(lang, "tapToCopy");

    const copied = document.createElement("span");
    copied.className = "prompt-item__copied";
    copied.textContent = t(lang, "copiedShort");
    copied.hidden = true;

    const preview = document.createElement("p");
    preview.className = "prompt-item__preview";
    const previewLimit = 170;
    preview.textContent = prompt.text.length > previewLimit ? `${prompt.text.slice(0, previewLimit).trim()}...` : prompt.text;

    const content = document.createElement("p");
    content.className = "prompt-item__text";
    content.textContent = prompt.text;
    content.hidden = true;

    const actions = document.createElement("div");
    actions.className = "prompt-item__actions";

    const toggleButton = document.createElement("button");
    toggleButton.type = "button";
    toggleButton.className = "toggle-btn";
    toggleButton.dataset.action = "toggle";
    toggleButton.dataset.expanded = "false";
    toggleButton.textContent = t(lang, "showFullPrompt");

    const copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.className = "copy-btn";
    copyButton.dataset.action = "copy";
    copyButton.dataset.promptText = prompt.text;
    copyButton.textContent = t(lang, "copyButton");

    const improveButton = document.createElement("button");
    improveButton.type = "button";
    improveButton.className = "improve-btn";
    improveButton.dataset.action = "improve";
    improveButton.dataset.index = String(index);
    improveButton.textContent = t(lang, "improveButton");

    const saveButton = document.createElement("button");
    saveButton.type = "button";
    saveButton.className = "save-btn";
    saveButton.dataset.action = "save";
    saveButton.dataset.index = String(index);
    saveButton.textContent = t(lang, "saveButton");

    actions.appendChild(toggleButton);
    actions.appendChild(copyButton);
    actions.appendChild(improveButton);
    actions.appendChild(saveButton);

    item.appendChild(title);
    item.appendChild(strategyDesc);
    item.appendChild(difference);
    item.appendChild(meta);
    item.appendChild(copied);
    item.appendChild(preview);
    item.appendChild(content);
    item.appendChild(actions);
    resultsList.appendChild(item);
  });
}

function generatePrompts() {
  const lang = getLanguage();
  const fields = getFormFields();

  if (!validateFields(lang, fields)) {
    resultsList.innerHTML = "";
    setAssumptionText("");
    appState.currentPrompts = [];
    appState.latestGeneratedCount = 0;
    return;
  }

  setGeneratingState(true);
  persistForm(fields);
  const count = buildPromptCount(fields);
  const context = buildPromptContext(lang, fields);
  const prompts = buildPrompts(lang, context, count);
  renderPrompts(prompts, lang);
  setAssumptionText(buildAssumptionsText(lang, context));
  appState.latestGeneratedCount = prompts.length;
  appState.hintMode = "generated";
  updateResultsHint(lang);
  setStatus("statusGenerated");
  addToRecent(prompts);
  setGeneratingState(false);
}

function improvePromptAt(index) {
  const lang = getLanguage();
  const current = appState.currentPrompts[index];
  if (!current) return;
  const fields = getFormFields();
  if (!validateFields(lang, fields)) return;

  const context = buildPromptContext(lang, fields, { mode: "improve", sourcePrompt: current.text });
  const improved = buildPrompts(lang, context, 1)[0];
  appState.currentPrompts[index] = { strategy: improved.strategy, text: improved.text };
  renderPrompts(appState.currentPrompts, lang);
  setAssumptionText(buildAssumptionsText(lang, context));
  setStatus("statusImproved");
}

function resetForm() {
  taskInput.value = "";
  personaInput.value = "";
  contextInput.value = "";
  formatSelect.value = "auto";
  targetAiSelect.value = "auto";
  updatePresetState("");
  setTaskError("");
  setAssumptionText("");
  resultsList.innerHTML = "";
  appState.currentPrompts = [];
  appState.latestGeneratedCount = 0;
  appState.hintMode = "idle";
  updateResultsHint(getLanguage());
  setStatus("");
  persistForm(getFormFields());
  taskInput.focus();
}

function handleResultsAction(event) {
  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset.action;

  if (action === "toggle") {
    const lang = getLanguage();
    const card = button.closest(".prompt-item");
    const preview = card.querySelector(".prompt-item__preview");
    const fullText = card.querySelector(".prompt-item__text");
    const expanded = button.dataset.expanded === "true";
    button.dataset.expanded = expanded ? "false" : "true";
    button.textContent = expanded ? t(lang, "showFullPrompt") : t(lang, "hideFullPrompt");
    fullText.hidden = expanded;
    preview.hidden = !expanded;
    return;
  }

  if (action === "copy") {
    copyPromptFromButton(button);
    return;
  }

  if (action === "save") {
    const index = Number(button.dataset.index);
    const prompt = appState.currentPrompts[index];
    if (prompt) savePrompt(prompt);
    return;
  }

  if (action === "improve") {
    const index = Number(button.dataset.index);
    improvePromptAt(index);
  }
}

function handleSavedListAction(event) {
  const button = event.target.closest("button");
  if (!button) return;
  const id = button.dataset.id;
  const action = button.dataset.action;
  if (!id) return;
  if (action === "load") {
    loadSavedPrompt(id);
    return;
  }
  if (action === "delete") {
    deleteSavedPrompt(id);
  }
}

function refreshLocalizedUI() {
  const lang = getLanguage();
  updateResultsHint(lang);
  generateBtn.textContent = t(lang, "generateButton");
  resetBtn.textContent = t(lang, "resetButton");
  if (appState.statusKey) {
    setStatus(appState.statusKey);
  } else {
    statusLine.textContent = "";
  }
  renderSavedPrompts(lang);
  if (appState.currentPrompts.length > 0) {
    renderPrompts(appState.currentPrompts, lang);
    const context = buildPromptContext(lang, getFormFields());
    setAssumptionText(buildAssumptionsText(lang, context));
  }
}

languageSelect.addEventListener("change", () => {
  applyLanguage(getLanguage());
  refreshLocalizedUI();
  persistForm(getFormFields());
});

presetRow.addEventListener("click", (event) => {
  const btn = event.target.closest(".preset-btn");
  if (!btn) return;
  applyPreset(btn.dataset.preset);
});

generateBtn.addEventListener("click", generatePrompts);
resetBtn.addEventListener("click", resetForm);
resultsList.addEventListener("click", handleResultsAction);
savedList.addEventListener("click", handleSavedListAction);

[taskInput, personaInput, contextInput, formatSelect, targetAiSelect].forEach((element) => {
  element.addEventListener("input", () => {
    if (element === taskInput && taskInput.value.trim()) setTaskError("");
    persistForm(getFormFields());
  });
  element.addEventListener("change", () => {
    persistForm(getFormFields());
  });
});

savedSearch.addEventListener("input", () => {
  appState.savedQuery = savedSearch.value.trim();
  renderSavedPrompts(getLanguage());
});

restoreForm();
loadSavedPrompts();
applyLanguage(getLanguage());
updateResultsHint(getLanguage());
setAssumptionText("");
renderSavedPrompts(getLanguage());
