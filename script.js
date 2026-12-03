const textMap = {
  en: {
    title: "Prompt Writing Assistant",
    subtitle: "Fill in simple fields and get practical prompts.",
    languageLabel: "Language",
    stepGuide: "• Step 1: Describe what you want.\n• Step 2: Tap Generate.",
    requiredNote: "Only Task is required. Others help improve results.",
    requiredMark: "(Required)",
    personaLabel: "AI role",
    personaPlaceholder: "Example: Friendly bakery marketing assistant",
    personaHelper: "",
    taskLabel: "What do you want to create?",
    taskPlaceholder: "Example: Write a short social post to promote today's fresh bread",
    taskHelper: "Describe what you want in one or two simple sentences.",
    contextLabel: "Extra details",
    contextPlaceholder:
      "Example: Audience is local families. Keep it warm and easy to understand.",
    contextHelper: "",
    formatLabel: "Result style",
    formatHelper: "",
    formatOptionAuto: "Auto (recommended)",
    formatOptionParagraph: "Paragraph",
    formatOptionBullets: "Bullet points",
    formatOptionTable: "Table",
    formatOptionSteps: "Step-by-step list",
    generateButton: "Generate Prompts",
    generatingButton: "Generating...",
    resetButton: "Clear Form",
    tipText: "Tip: If unsure, fill in Task first and keep other fields simple.",
    resultsTitle: "Results",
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
    copiedShort: "Copied!",
    copiedMessage: "Copied! You can now paste it anywhere.",
    copyFailed: "Copy failed. Please try again.",
    assumptionsTitle: "Assumed:",
    assumptionsFormat: "Format: {value}",
    assumptionsAudience: "Audience: {value}",
    assumptionsTone: "Tone: {value}",
    autoFormatLabel: "clear practical format",
    defaultAudience: "general readers",
    defaultTone: "warm and easy to understand",
  },
  "zh-TW": {
    title: "AI撰寫小幫手",
    subtitle: "填入簡單欄位，快速取得實用提示詞。",
    languageLabel: "語言",
    stepGuide: "• 步驟 1：描述你想要的結果。\n• 步驟 2：按下產生提示詞。",
    requiredNote: "只有任務為必填，其它欄位可幫助結果更貼近需求。",
    requiredMark: "（必填）",
    personaLabel: "AI 角色",
    personaPlaceholder: "例如：親切的麵包店行銷助手",
    personaHelper: "",
    taskLabel: "你想要產生什麼內容？",
    taskPlaceholder: "例如：幫我寫一篇宣傳今日新鮮麵包的短貼文",
    taskHelper: "用一到兩句話描述你想完成的事情。",
    contextLabel: "補充資訊",
    contextPlaceholder: "例如：對象是附近家庭客群，語氣要溫暖好懂",
    contextHelper: "",
    formatLabel: "結果樣式",
    formatHelper: "",
    formatOptionAuto: "自動（建議）",
    formatOptionParagraph: "段落",
    formatOptionBullets: "條列重點",
    formatOptionTable: "表格",
    formatOptionSteps: "步驟清單",
    generateButton: "產生提示詞",
    generatingButton: "產生中...",
    resetButton: "清空欄位",
    tipText: "小提醒：不確定時，先填任務，其它欄位保持簡單即可。",
    resultsTitle: "結果",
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
    copiedShort: "已複製！",
    copiedMessage: "已複製！你現在可以貼到任何地方。",
    copyFailed: "複製失敗，請再試一次。",
    assumptionsTitle: "已自動補齊：",
    assumptionsFormat: "格式：{value}",
    assumptionsAudience: "受眾：{value}",
    assumptionsTone: "語氣：{value}",
    autoFormatLabel: "清楚且實用的格式",
    defaultAudience: "一般讀者",
    defaultTone: "溫暖、清楚、容易理解",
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
const personaInput = document.getElementById("persona");
const taskInput = document.getElementById("task");
const contextInput = document.getElementById("context");
const formatSelect = document.getElementById("format");
const taskError = document.getElementById("taskError");
const generateBtn = document.getElementById("generateBtn");
const resetBtn = document.getElementById("resetBtn");
const resultsHint = document.getElementById("resultsHint");
const resultsList = document.getElementById("resultsList");
const assumptionLine = document.getElementById("assumptionLine");

const appState = { latestGeneratedCount: 0, hintMode: "idle", copyResetTimerId: null };
const STORAGE_KEY = "prompt-helper-form-v2";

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

function setTaskError(message) {
  const taskField = taskInput.closest(".field");
  taskError.textContent = message || "";
  if (message) {
    taskField.classList.add("field--error");
  } else {
    taskField.classList.remove("field--error");
  }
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
    if (rules[i].words.some((word) => text.indexOf(normalizeText(word)) >= 0)) return rules[i].value;
  }
  return t(lang, "defaultAudience");
}

function getDefaults(lang, intent) {
  const isZh = lang === "zh-TW";
  const map = {
    social_post: {
      persona: isZh ? "溫暖且有親和力的社群文案專家" : "a warm and friendly social media copywriter",
      context: isZh ? "對象是一般讀者，語氣親切好懂" : "The audience is general readers and the tone should be friendly.",
    },
    email: {
      persona: isZh ? "有禮貌的商務溝通顧問" : "a polite and practical email writing consultant",
      context: isZh ? "內容清楚、有重點，避免太艱深" : "Keep the message clear, practical, and easy to understand.",
    },
    message: {
      persona: isZh ? "親切的客服回覆助手" : "a kind customer reply assistant",
      context: isZh ? "回覆要禮貌、簡潔，並給出下一步" : "The reply should be polite, concise, and include a next step.",
    },
    promotion: {
      persona: isZh ? "懂在地客群的行銷文案助手" : "a marketing assistant who understands local customers",
      context: isZh ? "重點放在價值與吸引力，語氣自然" : "Focus on value and attraction with natural language.",
    },
    guide: {
      persona: isZh ? "耐心的教學型寫作教練" : "a patient instructional writing coach",
      context: isZh ? "內容要分步驟、容易照做" : "Use easy step-by-step guidance.",
    },
    general: {
      persona: isZh ? "親切、實用的寫作助手" : "a helpful and practical writing assistant",
      context: isZh ? "請使用清楚、自然、容易理解的語氣" : "Use clear, natural, and easy-to-understand language.",
    },
  };
  return map[intent] || map.general;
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

function getFormFields() {
  return {
    persona: personaInput.value.trim(),
    task: taskInput.value.trim(),
    context: contextInput.value.trim(),
    formatValue: formatSelect.value || "auto",
  };
}

function buildPromptCount(fields) {
  const optionalCount = [fields.persona, fields.context, fields.formatValue !== "auto" ? "x" : ""].filter(
    Boolean
  ).length;
  return Math.min(5, 3 + optionalCount);
}

function getPersonaBehavior(lang, personaText, intent) {
  const isZh = lang === "zh-TW";
  const source = normalizeText(personaText);
  const defaultBehavior = {
    expertise: isZh ? "把複雜資訊整理成容易使用的內容" : "turn complex information into practical, usable writing",
    toneStyle: isZh ? "親切、穩定、貼近生活" : "warm, calm, and practical",
    approach: isZh ? "先釐清重點，再給可直接使用版本" : "clarify priorities first, then provide ready-to-use output",
  };
  const intentBehaviors = {
    social_post: {
      expertise: isZh ? "社群貼文與短文案" : "social posts and short copywriting",
      approach: isZh ? "先抓住注意力，再提供清楚行動呼籲" : "open with a hook, then provide a clear call to action",
    },
    email: {
      expertise: isZh ? "禮貌且清楚的信件溝通" : "clear and polite email communication",
      approach: isZh ? "內容有結構，重點分明" : "keep a structured and focused message",
    },
    message: {
      expertise: isZh ? "客服與訊息回覆" : "customer message replies",
      approach: isZh ? "先同理需求，再給明確下一步" : "show empathy first, then provide next steps",
    },
    guide: {
      expertise: isZh ? "教學與步驟引導" : "instructional guidance",
      approach: isZh ? "拆解步驟並確保可執行" : "break down steps and keep them actionable",
    },
  };
  const behavior = intentBehaviors[intent] || {};

  if (source.indexOf("teacher") >= 0 || source.indexOf("老師") >= 0) {
    defaultBehavior.toneStyle = isZh ? "耐心、鼓勵、容易懂" : "patient, encouraging, and easy to understand";
  }
  if (
    source.indexOf("marketing") >= 0 ||
    source.indexOf("行銷") >= 0 ||
    source.indexOf("marketing assistant") >= 0
  ) {
    defaultBehavior.expertise = isZh ? "行銷文案與受眾溝通" : "marketing copy and audience communication";
  }

  return {
    expertise: behavior.expertise || defaultBehavior.expertise,
    toneStyle: defaultBehavior.toneStyle,
    approach: behavior.approach || defaultBehavior.approach,
  };
}

function getFormatSpecification(lang, formatValue) {
  const isZh = lang === "zh-TW";
  const specs = {
    auto: isZh
      ? "自動選擇最適合任務的格式，並確保清楚好讀"
      : "Choose the best structure for the task while keeping it clear and easy to scan",
    paragraph: isZh
      ? "使用 2-4 段短段落；每段聚焦一個重點"
      : "Use 2-4 short paragraphs with one clear idea per paragraph",
    bullets: isZh
      ? "使用條列重點，至少 4 點；每點一句完整可用敘述"
      : "Use bullet points with at least 4 actionable points and complete sentences",
    table: isZh
      ? "使用 3 欄表格：重點、建議內容、用途說明"
      : "Use a 3-column table: Key Point, Suggested Wording, Practical Use",
    steps: isZh
      ? "使用編號步驟（至少 4 步），每步有簡短說明"
      : "Use numbered steps (at least 4) and include a short explanation for each step",
  };
  return specs[formatValue] || specs.auto;
}

function decomposeTask(lang, taskText, intent) {
  const isZh = lang === "zh-TW";
  const cleanTask = taskText.trim();
  const objective = cleanTask;
  const successCriteria = isZh
    ? [
        "內容與任務直接相關，不離題",
        "語句自然、容易理解、可直接複製使用",
        "符合指定格式與受眾需求",
      ]
    : [
        "Stay directly aligned with the task goal",
        "Use natural, clear, and ready-to-use wording",
        "Match the requested format and audience needs",
      ];

  const intentExtras = {
    social_post: isZh ? "包含吸引開頭與明確行動呼籲" : "Include a strong hook and clear call to action",
    email: isZh ? "主旨與內文要一致、禮貌且有重點" : "Keep subject and body aligned, polite, and focused",
    message: isZh ? "回覆要同理、簡潔並有下一步" : "Keep replies empathetic, concise, and actionable",
    guide: isZh ? "步驟需可執行，避免抽象指令" : "Steps must be practical and easy to follow",
  };
  if (intentExtras[intent]) {
    successCriteria.push(intentExtras[intent]);
  }

  return { objective, successCriteria };
}

function summarizeContextDetails(lang, fields, defaults, tone, audience) {
  const isZh = lang === "zh-TW";
  const provided = fields.context.trim();
  const contextSummary = provided || defaults.context;

  const assumptions = [];
  if (!fields.persona) {
    assumptions.push(isZh ? `已補上角色：${defaults.persona}` : `Assumed persona: ${defaults.persona}`);
  }
  if (!provided) {
    assumptions.push(isZh ? `已補上背景：${defaults.context}` : `Assumed context: ${defaults.context}`);
  }
  assumptions.push(isZh ? `預設受眾：${audience}` : `Default audience: ${audience}`);
  assumptions.push(isZh ? `預設語氣：${tone}` : `Default tone: ${tone}`);

  return { contextSummary, assumptions };
}

function buildConstraintList(lang, formatSpec, audience, tone) {
  if (lang === "zh-TW") {
    return [
      `受眾：${audience}`,
      `語氣：${tone}`,
      "避免術語與過度複雜句型",
      "內容要具體、可執行，不只給原則",
      `格式規格：${formatSpec}`,
    ];
  }

  return [
    `Audience: ${audience}`,
    `Tone: ${tone}`,
    "Avoid jargon and overly complex sentences",
    "Provide concrete and actionable output, not abstract advice",
    `Format specification: ${formatSpec}`,
  ];
}

function isVagueInput(fields) {
  const taskLen = fields.task.trim().length;
  const hasPersona = Boolean(fields.persona.trim());
  const hasContext = Boolean(fields.context.trim());
  const hasSpecificFormat = fields.formatValue !== "auto";
  return taskLen < 24 || (!hasPersona && !hasContext && !hasSpecificFormat);
}

function buildPromptContext(lang, fields) {
  const intent = inferIntent(lang, fields.task, fields.context);
  const defaults = getDefaults(lang, intent);
  const persona = fields.persona || defaults.persona;
  const tone = inferTone(lang, `${fields.task} ${fields.context || defaults.context}`);
  const audience = inferAudience(lang, `${fields.task} ${fields.context || defaults.context}`);
  const personaBehavior = getPersonaBehavior(lang, persona, intent);
  const formatSpec = getFormatSpecification(lang, fields.formatValue);
  const taskBreakdown = decomposeTask(lang, fields.task, intent);
  const contextDetails = summarizeContextDetails(lang, fields, defaults, tone, audience);
  const constraints = buildConstraintList(lang, formatSpec, audience, tone);
  const format = resolveFormat(lang, fields.formatValue);
  return {
    persona,
    intent,
    format,
    formatSpec,
    audience,
    tone,
    objective: taskBreakdown.objective,
    successCriteria: taskBreakdown.successCriteria,
    contextSummary: contextDetails.contextSummary,
    assumptions: contextDetails.assumptions,
    personaBehavior,
    constraints,
    isVague: isVagueInput(fields),
  };
}

function buildAssumptionsText(lang, context) {
  const parts = [
    t(lang, "assumptionsFormat", { value: context.format }),
    t(lang, "assumptionsAudience", { value: context.audience }),
    t(lang, "assumptionsTone", { value: context.tone }),
  ];
  return `${t(lang, "assumptionsTitle")} ${parts.join(" · ")}`;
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

function setAssumptionText(text) {
  const clean = String(text || "").trim();
  assumptionLine.textContent = clean;
  assumptionLine.hidden = clean.length === 0;
}

function joinLines(items) {
  return items.map((item, index) => `${index + 1}. ${item}`).join("\n");
}

function buildBlueprintSections(lang, context) {
  if (lang === "zh-TW") {
    const quality = [
      "內容貼近任務且能立即使用",
      "用字自然、不空泛，避免重複",
      "格式正確且閱讀順暢",
      "必要時補上合理假設並保持一致",
    ];
    const selfCheck = [
      "是否完整覆蓋任務目標與背景需求",
      "是否符合指定格式與語氣",
      "是否可讓一般讀者一看就懂並能直接採用",
    ];
    return {
      role: `角色（Role）：${context.persona}；專長：${context.personaBehavior.expertise}；工作方式：${context.personaBehavior.approach}`,
      objective: `目標（Objective）：${context.objective}`,
      audience: `受眾（Audience）：${context.audience}`,
      contextSummary: `背景摘要（Context Summary）：${context.contextSummary}`,
      constraints: `限制條件（Constraints）：\n${joinLines(context.constraints)}`,
      formatSpec: `輸出格式規格（Output Format Specification）：${context.formatSpec}`,
      qualityCriteria: `品質標準（Quality Criteria）：\n${joinLines(quality.concat(context.successCriteria))}`,
      selfCheck: `自我檢查（Self-check）：完成前請逐項確認：\n${joinLines(selfCheck)}`,
    };
  }

  const quality = [
    "Directly useful and aligned with the task",
    "Natural wording with no fluff or repetition",
    "Format is correct and easy to scan",
    "Apply reasonable assumptions only when needed",
  ];
  const selfCheck = [
    "Does the output fully satisfy the objective and context?",
    "Does it follow the requested format and tone?",
    "Can a non-technical reader use it immediately?",
  ];
  return {
    role: `Role: ${context.persona}; Expertise: ${context.personaBehavior.expertise}; Work style: ${context.personaBehavior.approach}`,
    objective: `Objective: ${context.objective}`,
    audience: `Audience: ${context.audience}`,
    contextSummary: `Context Summary: ${context.contextSummary}`,
    constraints: `Constraints:\n${joinLines(context.constraints)}`,
    formatSpec: `Output Format Specification: ${context.formatSpec}`,
    qualityCriteria: `Quality Criteria:\n${joinLines(quality.concat(context.successCriteria))}`,
    selfCheck: `Self-check before final answer:\n${joinLines(selfCheck)}`,
  };
}

function buildPrompts(lang, context, count) {
  const blueprint = buildBlueprintSections(lang, context);

  const concisePrompt =
    lang === "zh-TW"
      ? `請依照以下完整規格直接輸出最終內容，不要說明過程：\n${blueprint.role}\n${blueprint.objective}\n${blueprint.audience}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}`
      : `Produce the final answer directly (no process explanation) using this full prompt blueprint:\n${blueprint.role}\n${blueprint.objective}\n${blueprint.audience}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}`;

  const stepByStepPrompt =
    lang === "zh-TW"
      ? `請先逐步思考，再輸出最終版本。流程：1) 先整理關鍵重點與限制，2) 產生草稿，3) 依品質標準修正，4) 輸出最終內容。\n${blueprint.role}\n${blueprint.objective}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}`
      : `Work step by step before the final answer: (1) extract key requirements and constraints, (2) draft, (3) refine against quality criteria, (4) output final version.\n${blueprint.role}\n${blueprint.objective}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}`;

  const qualityChecklistPrompt =
    lang === "zh-TW"
      ? `請以「品質檢核優先」模式完成任務。先列出檢核清單，再給最終內容。若未達標，請先修正後才輸出。\n${blueprint.role}\n${blueprint.objective}\n${blueprint.audience}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}`
      : `Use a quality-checklist-first mode. Draft internally, evaluate against the checklist, and only output the final version after all checks pass.\n${blueprint.role}\n${blueprint.objective}\n${blueprint.audience}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}`;

  const audienceFirstPrompt =
    lang === "zh-TW"
      ? `請以受眾優先方式撰寫。先用一句話定義受眾需求，再輸出最終內容，確保語氣${context.tone}且閱讀負擔低。\n${blueprint.role}\n${blueprint.objective}\n${blueprint.audience}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}`
      : `Write in an audience-first mode. Start by aligning with audience needs, then produce the final output in a ${context.tone} style with low reading complexity.\n${blueprint.role}\n${blueprint.objective}\n${blueprint.audience}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}`;

  const clarifyingPrompt =
    lang === "zh-TW"
      ? `若資訊不足，請先提出 3 個最關鍵澄清問題；若無法等待回覆，請採用最合理假設後繼續完成最終內容，並在開頭簡短列出假設。\n${blueprint.role}\n${blueprint.objective}\n${blueprint.audience}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}\n補充假設：\n${joinLines(context.assumptions)}`
      : `If information is incomplete, ask the 3 most important clarifying questions first. If answers are unavailable, proceed using the most reasonable assumptions and briefly list them before the final output.\n${blueprint.role}\n${blueprint.objective}\n${blueprint.audience}\n${blueprint.contextSummary}\n${blueprint.constraints}\n${blueprint.formatSpec}\n${blueprint.qualityCriteria}\n${blueprint.selfCheck}\nAssumptions:\n${joinLines(context.assumptions)}`;

  const variants = context.isVague
    ? [
        { strategy: "clarify", text: clarifyingPrompt },
        { strategy: "step", text: stepByStepPrompt },
        { strategy: "checklist", text: qualityChecklistPrompt },
        { strategy: "concise", text: concisePrompt },
        { strategy: "audience", text: audienceFirstPrompt },
      ]
    : [
        { strategy: "concise", text: concisePrompt },
        { strategy: "step", text: stepByStepPrompt },
        { strategy: "checklist", text: qualityChecklistPrompt },
        { strategy: "audience", text: audienceFirstPrompt },
        { strategy: "clarify", text: clarifyingPrompt },
      ];

  return variants.slice(0, count);
}

function updateResultsHint(lang) {
  switch (appState.hintMode) {
    case "empty":
      resultsHint.textContent = t(lang, "emptyTask");
      return;
    case "tooShort":
      resultsHint.textContent = t(lang, "taskTooShort");
      return;
    case "generated":
      resultsHint.textContent = t(lang, "generatedCount", { count: appState.latestGeneratedCount });
      return;
    case "copied":
      resultsHint.textContent = t(lang, "copiedMessage");
      return;
    case "copyFailed":
      resultsHint.textContent = t(lang, "copyFailed");
      return;
    default:
      resultsHint.textContent = t(lang, "resultsHint");
  }
}

function renderPrompts(prompts, lang) {
  resultsList.innerHTML = "";
  prompts.forEach((prompt, index) => {
    const item = document.createElement("li");
    item.className = "prompt-item";
    item.dataset.promptText = prompt.text;

    const strategy = getStrategyMeta(lang, prompt.strategy);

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
    preview.textContent =
      prompt.text.length > previewLimit ? `${prompt.text.slice(0, previewLimit).trim()}...` : prompt.text;

    const content = document.createElement("p");
    content.className = "prompt-item__text";
    content.textContent = prompt.text;
    content.hidden = true;

    const actions = document.createElement("div");
    actions.className = "prompt-item__actions";
    const toggleButton = document.createElement("button");
    toggleButton.type = "button";
    toggleButton.className = "toggle-btn";
    toggleButton.dataset.expanded = "false";
    toggleButton.textContent = t(lang, "showFullPrompt");
    const copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.className = "copy-btn";
    copyButton.dataset.promptText = prompt.text;
    copyButton.textContent = t(lang, "copyButton");
    actions.appendChild(toggleButton);
    actions.appendChild(copyButton);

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

function persistForm(fields) {
  const payload = JSON.stringify(fields);
  try {
    localStorage.setItem(STORAGE_KEY, payload);
  } catch (error) {
    // Ignore storage errors.
  }
}

function restoreForm() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    personaInput.value = saved.persona || "";
    taskInput.value = saved.task || "";
    contextInput.value = saved.context || "";
    formatSelect.value = saved.formatValue || "auto";
  } catch (error) {
    // Ignore malformed storage.
  }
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

function generatePrompts() {
  const lang = getLanguage();
  const fields = getFormFields();

  if (!validateFields(lang, fields)) {
    resultsList.innerHTML = "";
    setAssumptionText("");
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

  setGeneratingState(false);
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      // Fallback to legacy method.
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

function clearCopiedState() {
  document.querySelectorAll(".prompt-item").forEach((item) => {
    item.classList.remove("is-copied");
    const copiedTag = item.querySelector(".prompt-item__copied");
    if (copiedTag) copiedTag.hidden = true;
  });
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

function resetForm() {
  personaInput.value = "";
  taskInput.value = "";
  contextInput.value = "";
  formatSelect.value = "auto";
  setTaskError("");
  setAssumptionText("");
  resultsList.innerHTML = "";
  appState.latestGeneratedCount = 0;
  appState.hintMode = "idle";
  updateResultsHint(getLanguage());
  persistForm(getFormFields());
  taskInput.focus();
}

languageSelect.addEventListener("change", () => {
  const lang = getLanguage();
  applyLanguage(lang);
  updateResultsHint(lang);
  generateBtn.textContent = t(lang, "generateButton");
  resetBtn.textContent = t(lang, "resetButton");
  if (taskError.textContent) {
    const taskText = taskInput.value.trim();
    if (!taskText) {
      setTaskError(t(lang, "emptyTask"));
    } else if (taskText.split(/\s+/).join("").length < 4) {
      setTaskError(t(lang, "taskTooShort"));
    } else {
      setTaskError("");
    }
  }
  if (appState.latestGeneratedCount > 0) generatePrompts();
});

generateBtn.addEventListener("click", generatePrompts);
resetBtn.addEventListener("click", resetForm);
resultsList.addEventListener("click", (event) => {
  const toggleButton = event.target.closest(".toggle-btn");
  if (toggleButton) {
    const lang = getLanguage();
    const card = toggleButton.closest(".prompt-item");
    const preview = card.querySelector(".prompt-item__preview");
    const fullText = card.querySelector(".prompt-item__text");
    const isExpanded = toggleButton.dataset.expanded === "true";
    toggleButton.dataset.expanded = isExpanded ? "false" : "true";
    toggleButton.textContent = isExpanded ? t(lang, "showFullPrompt") : t(lang, "hideFullPrompt");
    fullText.hidden = isExpanded;
    preview.hidden = !isExpanded;
    return;
  }

  const copyButton = event.target.closest(".copy-btn");
  if (copyButton) copyPromptFromButton(copyButton);
});

[personaInput, taskInput, contextInput, formatSelect].forEach((element) => {
  element.addEventListener("input", () => {
    if (element === taskInput && taskInput.value.trim()) setTaskError("");
    persistForm(getFormFields());
  });
  element.addEventListener("change", () => {
    persistForm(getFormFields());
  });
});

restoreForm();
applyLanguage(getLanguage());
updateResultsHint(getLanguage());
setAssumptionText("");
