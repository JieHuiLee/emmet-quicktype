const STORAGE_KEY = "emmet-quick-type-progress";

const lessons = [
  {
    id: "sibling-basics",
    lesson: 1,
    title: "Basic Sibling Elements",
    category: "Sibling +",
    difficulty: "Easy",
    focus: "Sibling selector",
    prompt: "观察这三个并排的标签，写出最短的 Emmet 缩写。",
    answer: "header+main+footer",
    syntaxTitle: "Sibling Selector",
    syntaxSymbol: "+",
    syntaxDescription: "用 + 连接同级元素。看到同一层连续出现的标签，就优先想同级关系。",
    syntaxExample: "h1+h2+p",
    tip: "脑中翻译成“旁边再来一个”。",
    commonMistake: "写成 header>main>footer 会变成一层套一层，不再是并列关系。"
  },
  {
    id: "child-chain",
    lesson: 2,
    title: "Child Selector Chain",
    category: "Child >",
    difficulty: "Easy",
    focus: "Nested children",
    prompt: "这段 HTML 是一条清晰的父子链，请写出对应 Emmet。",
    answer: "nav>ul>li",
    syntaxTitle: "Child Selector",
    syntaxSymbol: ">",
    syntaxDescription: "用 > 表示父子关系。右边的元素会被放进左边元素里面。",
    syntaxExample: "nav>ul>li",
    tip: "把 > 想成“放进去”。",
    commonMistake: "写成 nav+ul+li 只会得到三个并排标签，不会嵌套。"
  },
  {
    id: "climb-up",
    lesson: 3,
    title: "Climb Back Up",
    category: "Climb-up ^",
    difficulty: "Medium",
    focus: "Return to parent level",
    prompt: "先进入列表，再回到父层补一个段落。",
    answer: "div>ul>li^p",
    syntaxTitle: "Climb-up Operator",
    syntaxSymbol: "^",
    syntaxDescription: "用 ^ 从当前层往上跳一层，再继续写新的同级元素。",
    syntaxExample: "div>ul>li^p",
    tip: "把 ^ 记成“退一层再继续”。",
    commonMistake: "写成 div>ul>li>p 会让 p 变成 li 的孩子，而不是回到 div 下。"
  },
  {
    id: "multiply-list",
    lesson: 4,
    title: "Multiply Repeated Items",
    category: "Multiply *",
    difficulty: "Easy",
    focus: "Repeated siblings",
    prompt: "你需要一口气生成四个列表项。",
    answer: "ul>li*4",
    syntaxTitle: "Multiply Operator",
    syntaxSymbol: "*",
    syntaxDescription: "用 * 数字 快速复制元素。非常适合列表、卡片、按钮排布。",
    syntaxExample: "ul>li*3",
    tip: "看到重复数量，就想 *。",
    commonMistake: "手动写 li+li+li+li 没错，但速度会比 *4 慢很多。"
  },
  {
    id: "id-selector",
    lesson: 5,
    title: "ID Structure",
    category: "ID #",
    difficulty: "Easy",
    focus: "Single unique anchor",
    prompt: "做一个带唯一 ID 的 hero 区块。",
    answer: "section#hero>h1+p",
    syntaxTitle: "ID Selector",
    syntaxSymbol: "#",
    syntaxDescription: "用 # 直接给元素加 id，适合页面锚点或唯一容器。",
    syntaxExample: "div#app",
    tip: "一个页面里通常只有一个同名 id。",
    commonMistake: "把 #hero 写成 .hero 会变成 class，不再是唯一 id。"
  },
  {
    id: "class-selector",
    lesson: 6,
    title: "Class Based Card",
    category: "Class .",
    difficulty: "Easy",
    focus: "Reusable block styles",
    prompt: "做一个常见的 card 容器，里面有标题和说明。",
    answer: "div.card>h3+p",
    syntaxTitle: "Class Selector",
    syntaxSymbol: ".",
    syntaxDescription: "用 . 给元素加 class，适合复用样式或组件结构。",
    syntaxExample: "section.hero.dark",
    tip: "能复用的样式，多半是 class。",
    commonMistake: "写成 div#card 会把它变成唯一 id，不适合复用卡片。"
  },
  {
    id: "attributes-and-text",
    lesson: 7,
    title: "Attributes And Button Text",
    category: "Attributes []",
    difficulty: "Medium",
    focus: "Useful form markup",
    prompt: "完成一个表单输入框和发送按钮，属性也要一起写出来。",
    answer: "form>input[type=\"email\" placeholder=\"you@example.com\"]+button[type=\"submit\"]{Send}",
    syntaxTitle: "Attributes",
    syntaxSymbol: "[]",
    syntaxDescription: "用 [] 写属性，适合 input、button、link、data 属性等真实场景。",
    syntaxExample: "input[type=\"text\" name=\"username\"]",
    tip: "结构写完，再把关键属性塞进 []。",
    commonMistake: "只写 input+button 虽然结构对了，但题目需要的 type 和 placeholder 会丢失。"
  },
  {
    id: "text-node",
    lesson: 8,
    title: "Inline Text Content",
    category: "Text {}",
    difficulty: "Easy",
    focus: "Visible copy inside tags",
    prompt: "这次按钮本身要带文案。",
    answer: "a.btn{Get started}",
    syntaxTitle: "Text Node",
    syntaxSymbol: "{}",
    syntaxDescription: "用 {} 直接把可见文案塞进元素里，特别适合按钮、链接、标签。",
    syntaxExample: "button{Save changes}",
    tip: "看到标签里面有字，就想 {}。",
    commonMistake: "只写 a.btn 会少了可见文本，HTML 结构就不完整。"
  },
  {
    id: "numbering",
    lesson: 9,
    title: "Auto Numbering",
    category: "Numbering $",
    difficulty: "Medium",
    focus: "Sequential classes",
    prompt: "生成三个带序号的列表项 class。",
    answer: "ul>li.item$*3",
    syntaxTitle: "Numbering",
    syntaxSymbol: "$",
    syntaxDescription: "用 $ 自动补上序号，常用在 item1、item2、item3 这类命名。",
    syntaxExample: "li.card$$*3",
    tip: "重复元素要编号，就把 $ 放进 class 或 id。",
    commonMistake: "写成 li.item*3 不会自动得到 item1、item2、item3。"
  },
  {
    id: "grouping",
    lesson: 10,
    title: "Grouping A Full Layout",
    category: "Grouping ()",
    difficulty: "Hard",
    focus: "Compose chunks at once",
    prompt: "把页头、主体和页脚分成三块，同时页头里还有一串嵌套结构。",
    answer: "(header>nav>ul>li*3)+main+footer",
    syntaxTitle: "Grouping",
    syntaxSymbol: "()",
    syntaxDescription: "用 () 先包成一个结构块，再和别的块组合，复杂布局会非常顺手。",
    syntaxExample: "(section>h2+p)+aside",
    tip: "复杂片段先打包，再继续拼。",
    commonMistake: "不分组时很容易把 main 或 footer 错挂到 header 里面。"
  },
  {
    id: "lorem-practice",
    lesson: 11,
    title: "Lorem Shortcut",
    category: "Lorem",
    difficulty: "Medium",
    focus: "Fast filler text",
    prompt: "创建一个文章区块，段落里要快速补上 6 个 lorem 单词。",
    answer: "article>h2+p>lorem6",
    syntaxTitle: "Lorem Generator",
    syntaxSymbol: "lorem",
    syntaxDescription: "lorem 可以快速生成占位文案，后面跟数字可以控制单词数量。",
    syntaxExample: "p>lorem8",
    tip: "需要假文案时，别手打，直接 lorem。",
    commonMistake: "把 lorem6 当成普通标签会错过它的文本生成作用。"
  },
  {
    id: "practice-real-nav",
    lesson: 12,
    title: "Repeated Links In Nav",
    category: "Combine > + *",
    difficulty: "Hard",
    focus: "Nested repeated components",
    prompt: "生成一个导航列表，里面有三个项目，每个项目都包着一个链接。",
    answer: "nav>ul>li.item$*3>a.link{Open}",
    syntaxTitle: "Combination",
    syntaxSymbol: "> + *",
    syntaxDescription: "把层级、重复和 class 一起用，才能接近真实开发里的结构输入。",
    syntaxExample: "ul>li.item$*3>a{Open}",
    tip: "先搭骨架，再处理重复项，再补 class 和文字。",
    commonMistake: "如果先写 a 再想列表，很容易把链接放错层。"
  },
  {
    id: "complex-combo",
    lesson: 13,
    title: "Pricing Cards",
    category: "Complex Combination",
    difficulty: "Hard",
    focus: "Multiple repeated cards",
    prompt: "做一个 pricing 区块，里面有两张 card，每张 card 都有标题、说明和按钮。",
    answer: "section#pricing>.card*2>h3+p+button{Choose}",
    syntaxTitle: "Complex Combination",
    syntaxSymbol: "# . * >",
    syntaxDescription: "当你能把 id、class、重复和子层级一起写顺，Emmet 就真正开始提速了。",
    syntaxExample: "section#plans>.card*3>h3+p+a{Select}",
    tip: "从最大容器往里走，重复块单独处理。",
    commonMistake: "忘了 > 会让 h3、p、button 跑到 section 下，而不是每张 card 内。"
  }
];

const ui = {
  lessonCounter: document.getElementById("lessonCounter"),
  progressValue: document.getElementById("progressValue"),
  progressFill: document.getElementById("progressFill"),
  progressCopy: document.getElementById("progressCopy"),
  accuracyValue: document.getElementById("accuracyValue"),
  accuracyCopy: document.getElementById("accuracyCopy"),
  streakValue: document.getElementById("streakValue"),
  streakCopy: document.getElementById("streakCopy"),
  reviewCount: document.getElementById("reviewCount"),
  reviewCopy: document.getElementById("reviewCopy"),
  questionTitle: document.getElementById("questionTitle"),
  questionCategory: document.getElementById("questionCategory"),
  questionDifficulty: document.getElementById("questionDifficulty"),
  questionPrompt: document.getElementById("questionPrompt"),
  questionFocus: document.getElementById("questionFocus"),
  questionCode: document.getElementById("questionCode"),
  syntaxTitle: document.getElementById("syntaxTitle"),
  syntaxSymbol: document.getElementById("syntaxSymbol"),
  syntaxDescription: document.getElementById("syntaxDescription"),
  syntaxExample: document.getElementById("syntaxExample"),
  syntaxTip: document.getElementById("syntaxTip"),
  commonMistake: document.getElementById("commonMistake"),
  expectedAnswer: document.getElementById("expectedAnswer"),
  expectedAbbreviation: document.getElementById("expectedAbbreviation"),
  submittedAbbreviation: document.getElementById("submittedAbbreviation"),
  previewStatus: document.getElementById("previewStatus"),
  previewCode: document.getElementById("previewCode"),
  practiceInput: document.getElementById("practiceInput"),
  resultBanner: document.getElementById("resultBanner"),
  differenceCopy: document.getElementById("differenceCopy"),
  wrongNotebook: document.getElementById("wrongNotebook"),
  completedCount: document.getElementById("completedCount"),
  correctCount: document.getElementById("correctCount"),
  averageTime: document.getElementById("averageTime"),
  weakSpot: document.getElementById("weakSpot"),
  mistakeHeatmap: document.getElementById("mistakeHeatmap"),
  achievementList: document.getElementById("achievementList"),
  runButton: document.getElementById("runButton"),
  validateButton: document.getElementById("validateButton"),
  clearButton: document.getElementById("clearButton"),
  nextButton: document.getElementById("nextButton"),
  resetProgress: document.getElementById("resetProgress"),
  switchReviewMode: document.getElementById("switchReviewMode"),
  modeButtons: document.querySelectorAll(".mode-button")
};

const lessonMap = new Map(lessons.map((lesson) => [lesson.id, lesson]));

const appState = {
  mode: "lesson",
  activeQuestionId: lessons[0].id,
  previewHtml: "",
  previewError: "",
  questionStartedAt: Date.now()
};

function deepClone(value) {
  return JSON.parse(JSON.stringify(value, (key, item) => (key === "_parent" ? undefined : item)));
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getTodayKey() {
  return new Date().toLocaleDateString("en-CA");
}

function createInitialProgress() {
  return {
    attempts: 0,
    correct: 0,
    wrong: 0,
    completedLessonIds: [],
    currentLessonIndex: 0,
    totalTimeMs: 0,
    streak: 0,
    lastPracticeDate: "",
    wrongNotebook: [],
    categoryStats: {},
    mistakeCounts: {}
  };
}

function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialProgress();
    }

    return { ...createInitialProgress(), ...JSON.parse(raw) };
  } catch (error) {
    return createInitialProgress();
  }
}

function saveProgress() {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function ensureCategory(category) {
  if (!progress.categoryStats[category]) {
    progress.categoryStats[category] = { attempts: 0, correct: 0, wrong: 0 };
  }
}

function normalizeWhitespace(text) {
  return text.replace(/\s+/g, " ").trim();
}

function replaceNumbering(text, value) {
  return String(text).replace(/\${1,}/g, (match) => String(value).padStart(match.length, "0"));
}

function generateLorem(count) {
  const words = "lorem ipsum dolor sit amet consectetur adipisicing elit".split(" ");
  return Array.from({ length: count }, (_, index) => words[index % words.length]).join(" ");
}

function parseEmmet(input) {
  const source = input.trim();

  if (!source) {
    throw new Error("Input is empty.");
  }

  let index = 0;

  function peek() {
    return source[index];
  }

  function consume(expected) {
    if (source[index] !== expected) {
      throw new Error(`Expected "${expected}" at position ${index + 1}.`);
    }
    index += 1;
  }

  function readWhile(test) {
    let value = "";
    while (index < source.length && test(source[index])) {
      value += source[index];
      index += 1;
    }
    return value;
  }

  function applyNumberingToNode(node, number) {
    if (node.type === "text") {
      node.text = replaceNumbering(node.text, number);
      return node;
    }

    node.tag = replaceNumbering(node.tag, number);

    if (node.id) {
      node.id = replaceNumbering(node.id, number);
    }

    node.classes = node.classes.map((className) => replaceNumbering(className, number));
    node.attributes = node.attributes.map((attribute) => ({
      name: replaceNumbering(attribute.name, number),
      value: attribute.value === null ? null : replaceNumbering(attribute.value, number)
    }));

    if (node.text !== null) {
      node.text = replaceNumbering(node.text, number);
    }

    node.children = node.children.map((child) => applyNumberingToNode(child, number));
    return node;
  }

  function cloneNodesWithNumbering(nodes, number) {
    return nodes.map((node) => applyNumberingToNode(deepClone(node), number));
  }

  function parseAttributes(raw) {
    const attributes = [];
    const matcher = /([:@\w-]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\s"'=\]]+)))?/g;
    let match = matcher.exec(raw);

    while (match) {
      const value = match[2] ?? match[3] ?? match[4] ?? null;
      attributes.push({
        name: match[1],
        value
      });
      match = matcher.exec(raw);
    }

    return attributes;
  }

  function parseTerm() {
    if (peek() === "(") {
      consume("(");
      const grouped = parseSequence(")");
      consume(")");
      return applyMultiplier(grouped);
    }

    return applyMultiplier([parseNode()]);
  }

  function applyMultiplier(nodes) {
    let count = 1;

    if (peek() === "*") {
      consume("*");
      const value = Number(readWhile((char) => /\d/.test(char)));

      if (!value) {
        throw new Error("Multiplier needs a number.");
      }

      count = value;
    }

    const output = [];

    for (let number = 1; number <= count; number += 1) {
      output.push(...cloneNodesWithNumbering(nodes, number));
    }

    return output;
  }

  function parseNode() {
    const tag = readWhile((char) => /[A-Za-z0-9-]/.test(char));
    const lowerTag = tag.toLowerCase();

    if (lowerTag.startsWith("lorem")) {
      const amount = Number(lowerTag.slice(5)) || 12;
      return {
        type: "text",
        text: generateLorem(amount)
      };
    }

    const node = {
      type: "element",
      tag: tag || "div",
      id: "",
      classes: [],
      attributes: [],
      text: null,
      children: [],
      _parent: null
    };

    let sawModifier = Boolean(tag);

    while (index < source.length) {
      const char = peek();

      if (char === "#") {
        sawModifier = true;
        consume("#");
        node.id = readWhile((value) => /[A-Za-z0-9\-_:$]/.test(value));
        continue;
      }

      if (char === ".") {
        sawModifier = true;
        consume(".");
        node.classes.push(readWhile((value) => /[A-Za-z0-9\-_:$]/.test(value)));
        continue;
      }

      if (char === "[") {
        sawModifier = true;
        consume("[");
        const raw = readWhile((value) => value !== "]");
        consume("]");
        node.attributes.push(...parseAttributes(raw));
        continue;
      }

      if (char === "{") {
        sawModifier = true;
        consume("{");
        node.text = readWhile((value) => value !== "}");
        consume("}");
        continue;
      }

      break;
    }

    if (!sawModifier && !tag) {
      throw new Error(`Could not parse token at position ${index + 1}.`);
    }

    return node;
  }

  function getUniqueParents(nodes) {
    const parents = [];
    const seen = new Set();

    nodes.forEach((node) => {
      if (node && node._parent && !seen.has(node._parent)) {
        seen.add(node._parent);
        parents.push(node._parent);
      }
    });

    return parents;
  }

  function attachNodes(nodes, parents, roots) {
    const attached = [];

    if (!parents.length) {
      nodes.forEach((node) => {
        node._parent = null;
        roots.push(node);
        attached.push(node);
      });

      return attached;
    }

    parents.forEach((parent, parentIndex) => {
      const batch = parentIndex === 0 ? nodes : deepClone(nodes);

      batch.forEach((node) => {
        node._parent = parent;
        parent.children.push(node);
        attached.push(node);
      });
    });

    return attached;
  }

  function parseSequence(stopChar = "") {
    const roots = [];
    let currentParents = [];

    while (index < source.length && (!stopChar || peek() !== stopChar)) {
      while (/\s/.test(peek() || "")) {
        index += 1;
      }

      if (index >= source.length || (stopChar && peek() === stopChar)) {
        break;
      }

      const nodes = parseTerm();
      const attachedNodes = attachNodes(nodes, currentParents, roots);

      while (/\s/.test(peek() || "")) {
        index += 1;
      }

      if (index >= source.length || (stopChar && peek() === stopChar)) {
        break;
      }

      if (peek() === ">") {
        consume(">");
        currentParents = attachedNodes;
        continue;
      }

      if (peek() === "+") {
        consume("+");
        continue;
      }

      if (peek() === "^") {
        let climbs = 0;

        while (peek() === "^") {
          consume("^");
          climbs += 1;
        }

        let nextParents = currentParents;

        while (climbs > 0) {
          nextParents = getUniqueParents(nextParents);
          climbs -= 1;
        }

        currentParents = nextParents;
        continue;
      }

      if (peek() !== stopChar) {
        throw new Error(`Unexpected character "${peek()}" at position ${index + 1}.`);
      }
    }

    return roots;
  }

  const tree = parseSequence();

  if (index !== source.length) {
    throw new Error(`Could not finish parsing near "${source.slice(index)}".`);
  }

  return tree;
}

function renderHtml(nodes, depth = 0) {
  return nodes.map((node) => renderNode(node, depth)).join("\n");
}

function renderNode(node, depth) {
  const indent = "  ".repeat(depth);

  if (node.type === "text") {
    return `${indent}${node.text}`;
  }

  const attrs = [];

  if (node.id) {
    attrs.push(`id="${node.id}"`);
  }

  if (node.classes.length) {
    attrs.push(`class="${node.classes.join(" ")}"`);
  }

  node.attributes.forEach((attribute) => {
    if (attribute.value === null) {
      attrs.push(attribute.name);
    } else {
      attrs.push(`${attribute.name}="${attribute.value}"`);
    }
  });

  const attrString = attrs.length ? ` ${attrs.join(" ")}` : "";

  if (!node.children.length && node.text === null) {
    return `${indent}<${node.tag}${attrString}></${node.tag}>`;
  }

  if (!node.children.length && node.text !== null) {
    return `${indent}<${node.tag}${attrString}>${node.text}</${node.tag}>`;
  }

  if (node.children.length === 1 && node.children[0].type === "text") {
    return `${indent}<${node.tag}${attrString}>${node.children[0].text}</${node.tag}>`;
  }

  const children = renderHtml(node.children, depth + 1);
  return `${indent}<${node.tag}${attrString}>\n${children}\n${indent}</${node.tag}>`;
}

function normalizeHtml(html) {
  return normalizeWhitespace(html.replace(/>\s+</g, "><"));
}

function renderCodeBlock(element, content, highlight = false) {
  const lines = String(content).split("\n");

  element.innerHTML = lines.map((line, lineIndex) => {
    const safeLine = line.length ? escapeHtml(line) : "&nbsp;";
    return `
      <div class="code-line">
        <span class="line-number">${lineIndex + 1}</span>
        <span class="line-text ${highlight ? "is-highlight" : ""}">${safeLine}</span>
      </div>
    `;
  }).join("");
}

function getExpectedHtml(lesson) {
  return renderHtml(parseEmmet(lesson.answer));
}

lessons.forEach((lesson) => {
  lesson.expectedHtml = getExpectedHtml(lesson);
});

const progress = loadProgress();

function updateStreak() {
  const today = getTodayKey();

  if (progress.lastPracticeDate === today) {
    return;
  }

  const lastDate = progress.lastPracticeDate ? new Date(progress.lastPracticeDate) : null;
  const todayDate = new Date(today);

  if (!lastDate) {
    progress.streak = 1;
  } else {
    const diffDays = Math.round((todayDate - lastDate) / 86400000);
    progress.streak = diffDays === 1 ? progress.streak + 1 : 1;
  }

  progress.lastPracticeDate = today;
}

function getActiveLesson() {
  return lessonMap.get(appState.activeQuestionId) || lessons[0];
}

function setMode(mode) {
  appState.mode = mode;
  ui.modeButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.mode === mode);
  });

  if (mode === "review") {
    const queue = getReviewLessons();
    if (queue.length) {
      appState.activeQuestionId = queue[0].id;
    }
  } else if (mode === "lesson") {
    appState.activeQuestionId = lessons[progress.currentLessonIndex] ? lessons[progress.currentLessonIndex].id : lessons[0].id;
  } else {
    appState.activeQuestionId = getRandomLesson(getActiveLesson().id).id;
  }

  appState.previewHtml = "";
  appState.previewError = "";
  loadQuestion();
}

function getReviewLessons() {
  return progress.wrongNotebook
    .map((entry) => lessonMap.get(entry.questionId))
    .filter(Boolean);
}

function getRandomLesson(excludeId = "") {
  const pool = lessons.filter((lesson) => lesson.id !== excludeId);
  return pool[Math.floor(Math.random() * pool.length)] || lessons[0];
}

function formatSeconds(milliseconds) {
  return `${(milliseconds / 1000).toFixed(1)}s`;
}

function findWeakSpot() {
  const entries = Object.entries(progress.categoryStats).filter(([, stats]) => stats.attempts > 0);

  if (!entries.length) {
    return "None yet";
  }

  entries.sort((left, right) => {
    const leftAccuracy = left[1].correct / left[1].attempts;
    const rightAccuracy = right[1].correct / right[1].attempts;
    return leftAccuracy - rightAccuracy;
  });

  return entries[0][0];
}

function buildAchievements() {
  const accuracy = progress.attempts ? Math.round((progress.correct / progress.attempts) * 100) : 0;
  const achievements = [];

  if (progress.completedLessonIds.length >= 1) {
    achievements.push("First Lesson");
  }

  if (progress.correct >= 10) {
    achievements.push("10 Correct");
  }

  if (progress.correct >= 30) {
    achievements.push("30 Correct");
  }

  if (accuracy >= 90 && progress.attempts >= 5) {
    achievements.push("Accuracy 90%");
  }

  if (progress.streak >= 3) {
    achievements.push("3-Day Streak");
  }

  if (progress.streak >= 7) {
    achievements.push("7-Day Streak");
  }

  if (progress.completedLessonIds.length === lessons.length) {
    achievements.push("Emmet Ninja");
  }

  return achievements;
}

function renderAnalytics() {
  const completed = progress.completedLessonIds.length;
  const accuracy = progress.attempts ? Math.round((progress.correct / progress.attempts) * 100) : 0;

  ui.progressValue.textContent = `${Math.round((completed / lessons.length) * 100)}%`;
  ui.progressFill.style.width = `${(completed / lessons.length) * 100}%`;
  ui.progressCopy.textContent = `${completed} / ${lessons.length} lessons cleared`;
  ui.accuracyValue.textContent = `${accuracy}%`;
  ui.accuracyCopy.textContent = progress.attempts ? `${progress.correct} correct out of ${progress.attempts} validations` : "Validate to start tracking your hit rate.";
  ui.streakValue.textContent = `${progress.streak} day${progress.streak === 1 ? "" : "s"}`;
  ui.streakCopy.textContent = progress.lastPracticeDate ? `Last practice: ${progress.lastPracticeDate}` : "Practice today to start your streak.";
  ui.reviewCount.textContent = `${progress.wrongNotebook.length} item${progress.wrongNotebook.length === 1 ? "" : "s"}`;
  ui.reviewCopy.textContent = progress.wrongNotebook.length ? "Review mode will only serve these mistakes." : "Wrong answers are collected automatically.";
  ui.completedCount.textContent = String(completed);
  ui.correctCount.textContent = String(progress.correct);
  ui.averageTime.textContent = progress.attempts ? formatSeconds(progress.totalTimeMs / progress.attempts) : "0.0s";
  ui.weakSpot.textContent = findWeakSpot();

  const sortedMistakes = Object.entries(progress.mistakeCounts)
    .sort((left, right) => right[1] - left[1])
    .slice(0, 6);

  ui.mistakeHeatmap.innerHTML = sortedMistakes.length
    ? sortedMistakes.map(([category, count]) => `<span class="tag-pill is-danger">${escapeHtml(category)} x${count}</span>`).join("")
    : `<span class="tag-pill is-accent">No repeated mistakes yet</span>`;

  const achievements = buildAchievements();
  ui.achievementList.innerHTML = achievements.length
    ? achievements.map((achievement) => `<span class="tag-pill">${escapeHtml(achievement)}</span>`).join("")
    : `<span class="tag-pill is-accent">First win unlocks your badges</span>`;
}

function renderNotebook() {
  if (!progress.wrongNotebook.length) {
    ui.wrongNotebook.innerHTML = `<div class="empty-state">还没有错题。答错的题会自动出现在这里，方便你回炉重练。</div>`;
    return;
  }

  ui.wrongNotebook.innerHTML = progress.wrongNotebook.map((entry) => {
    const lesson = lessonMap.get(entry.questionId);

    if (!lesson) {
      return "";
    }

    return `
      <article class="notebook-item">
        <strong>${escapeHtml(lesson.title)}</strong>
        <div class="notebook-meta">
          <span>${escapeHtml(lesson.category)}</span>
          <span>Wrong x${entry.count}</span>
        </div>
        <p>Last input: <code>${escapeHtml(entry.lastUserAnswer || "(empty)")}</code></p>
        <button class="link-button" type="button" data-review-id="${lesson.id}">Retry This Question</button>
      </article>
    `;
  }).join("");
}

function updatePreview(content, error = "") {
  appState.previewHtml = content;
  appState.previewError = error;

  if (error) {
    ui.previewStatus.textContent = "Syntax error";
    ui.previewStatus.classList.remove("is-success");
    ui.previewStatus.classList.add("is-error");
    renderCodeBlock(ui.previewCode, `// ${error}`, true);
    return;
  }

  ui.previewStatus.textContent = content ? "Preview ready" : "Waiting for input";
  ui.previewStatus.classList.remove("is-error");
  ui.previewStatus.classList.toggle("is-success", Boolean(content));
  renderCodeBlock(ui.previewCode, content || "// No output yet.", true);
}

function updateResultBanner(kind, title, detail) {
  ui.resultBanner.classList.remove("is-correct", "is-wrong");

  if (kind === "correct") {
    ui.resultBanner.classList.add("is-correct");
  }

  if (kind === "wrong") {
    ui.resultBanner.classList.add("is-wrong");
  }

  ui.resultBanner.innerHTML = `<strong>${escapeHtml(title)}</strong><span>${escapeHtml(detail)}</span>`;
}

function buildDifferenceCopy(expectedHtml, actualHtml, actualInput) {
  if (!actualInput.trim()) {
    return "你还没有输入答案。";
  }

  if (!actualHtml) {
    return "当前输入无法成功展开成 HTML，请先修正 Emmet 语法。";
  }

  const expectedLines = expectedHtml.split("\n");
  const actualLines = actualHtml.split("\n");
  const total = Math.max(expectedLines.length, actualLines.length);

  for (let line = 0; line < total; line += 1) {
    const expectedLine = expectedLines[line] || "";
    const actualLine = actualLines[line] || "";

    if (normalizeWhitespace(expectedLine) !== normalizeWhitespace(actualLine)) {
      return `第 ${line + 1} 行开始出现差异。Expected: ${expectedLine.trim() || "(empty)"} | Your result: ${actualLine.trim() || "(empty)"}`;
    }
  }

  return "结构一致，准备进入下一题。";
}

function recordWrongAnswer(lesson, userInput) {
  const existing = progress.wrongNotebook.find((entry) => entry.questionId === lesson.id);

  if (existing) {
    existing.count += 1;
    existing.lastUserAnswer = userInput;
    return;
  }

  progress.wrongNotebook.unshift({
    questionId: lesson.id,
    count: 1,
    lastUserAnswer: userInput
  });
}

function clearWrongAnswer(questionId) {
  progress.wrongNotebook = progress.wrongNotebook.filter((entry) => entry.questionId !== questionId);
}

function runPreview() {
  const input = ui.practiceInput.value.replace(/&gt;/g, ">");

  try {
    const html = renderHtml(parseEmmet(input));
    updatePreview(html);
    ui.submittedAbbreviation.textContent = input || "Nothing yet";
    return html;
  } catch (error) {
    updatePreview("", error.message);
    ui.submittedAbbreviation.textContent = input || "Nothing yet";
    return "";
  }
}

function validateAnswer() {
  const lesson = getActiveLesson();
  const input = ui.practiceInput.value.replace(/&gt;/g, ">");
  const currentHtml = runPreview();
  const elapsed = Date.now() - appState.questionStartedAt;

  updateStreak();
  ensureCategory(lesson.category);
  progress.attempts += 1;
  progress.totalTimeMs += elapsed;
  progress.categoryStats[lesson.category].attempts += 1;

  ui.expectedAnswer.textContent = `Expected: ${lesson.answer}`;
  ui.expectedAbbreviation.textContent = lesson.answer;
  ui.submittedAbbreviation.textContent = input || "Nothing yet";

  if (currentHtml && normalizeHtml(currentHtml) === normalizeHtml(lesson.expectedHtml)) {
    progress.correct += 1;
    progress.categoryStats[lesson.category].correct += 1;

    if (!progress.completedLessonIds.includes(lesson.id)) {
      progress.completedLessonIds.push(lesson.id);
    }

    clearWrongAnswer(lesson.id);
    updateResultBanner("correct", "Correct.", "结构完全一致。");
    ui.differenceCopy.textContent = buildDifferenceCopy(lesson.expectedHtml, currentHtml, input);

    if (appState.mode === "lesson") {
      progress.currentLessonIndex = Math.min(lesson.lesson, lessons.length - 1);
    }
  } else {
    progress.wrong += 1;
    progress.categoryStats[lesson.category].wrong += 1;
    progress.mistakeCounts[lesson.category] = (progress.mistakeCounts[lesson.category] || 0) + 1;
    recordWrongAnswer(lesson, input);
    updateResultBanner("wrong", "Incorrect.", "已加入错题本。");
    ui.differenceCopy.textContent = buildDifferenceCopy(lesson.expectedHtml, currentHtml, input);
  }

  saveProgress();
  renderAnalytics();
  renderNotebook();
}

function loadQuestion() {
  const lesson = getActiveLesson();

  appState.questionStartedAt = Date.now();
  ui.practiceInput.value = "";
  ui.lessonCounter.textContent = `Lesson ${lesson.lesson} / ${lessons.length}`;
  ui.questionTitle.textContent = lesson.title;
  ui.questionCategory.textContent = lesson.category;
  ui.questionDifficulty.textContent = lesson.difficulty;
  ui.questionPrompt.textContent = lesson.prompt;
  ui.questionFocus.textContent = lesson.focus;
  ui.syntaxTitle.textContent = lesson.syntaxTitle;
  ui.syntaxSymbol.textContent = lesson.syntaxSymbol;
  ui.syntaxDescription.textContent = lesson.syntaxDescription;
  ui.syntaxExample.textContent = lesson.syntaxExample;
  ui.syntaxTip.textContent = lesson.tip;
  ui.commonMistake.textContent = lesson.commonMistake;
  ui.expectedAnswer.textContent = "Answer hidden until Validate";
  ui.expectedAbbreviation.textContent = "Hidden until validate";
  ui.submittedAbbreviation.textContent = "Nothing yet";
  ui.differenceCopy.textContent = "No validation yet.";

  renderCodeBlock(ui.questionCode, lesson.expectedHtml);
  updatePreview("", "");
  updateResultBanner("idle", "Ready.", "Waiting for answer.");

  if (appState.mode === "review" && !getReviewLessons().length) {
    updateResultBanner("idle", "Review queue empty.", "先去 Lesson 或 Random 模式做题，错题才会自动加入复习区。");
  }
}

function goToNextQuestion() {
  if (appState.mode === "lesson") {
    const activeIndex = lessons.findIndex((lesson) => lesson.id === appState.activeQuestionId);
    const nextIndex = (activeIndex + 1) % lessons.length;
    appState.activeQuestionId = lessons[nextIndex].id;
  } else if (appState.mode === "review") {
    const queue = getReviewLessons();

    if (!queue.length) {
      updateResultBanner("idle", "Review queue empty.", "当前没有待复习错题。");
      return;
    }

    const activeIndex = queue.findIndex((lesson) => lesson.id === appState.activeQuestionId);
    const nextIndex = activeIndex === -1 ? 0 : (activeIndex + 1) % queue.length;
    appState.activeQuestionId = queue[nextIndex].id;
  } else {
    appState.activeQuestionId = getRandomLesson(appState.activeQuestionId).id;
  }

  loadQuestion();
}

ui.runButton.addEventListener("click", () => {
  runPreview();
});

ui.validateButton.addEventListener("click", () => {
  validateAnswer();
});

ui.clearButton.addEventListener("click", () => {
  ui.practiceInput.value = "";
  ui.submittedAbbreviation.textContent = "Nothing yet";
  updatePreview("", "");
  updateResultBanner("idle", "Cleared.", "Waiting for answer.");
});

ui.nextButton.addEventListener("click", () => {
  goToNextQuestion();
});

ui.resetProgress.addEventListener("click", () => {
  const confirmed = window.confirm("Reset all local progress, mistakes, and streak data?");

  if (!confirmed) {
    return;
  }

  Object.assign(progress, createInitialProgress());
  saveProgress();
  renderAnalytics();
  renderNotebook();
  setMode("lesson");
});

ui.switchReviewMode.addEventListener("click", () => {
  setMode("review");
});

ui.modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setMode(button.dataset.mode);
  });
});

ui.wrongNotebook.addEventListener("click", (event) => {
  const target = event.target.closest("[data-review-id]");

  if (!target) {
    return;
  }

  const lesson = lessonMap.get(target.dataset.reviewId);

  if (!lesson) {
    return;
  }

  appState.mode = "review";
  ui.modeButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.mode === "review");
  });
  appState.activeQuestionId = lesson.id;
  loadQuestion();
});

ui.practiceInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    validateAnswer();
    return;
  }

  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    runPreview();
    return;
  }

  if (event.key === "Escape") {
    event.preventDefault();
    ui.practiceInput.value = "";
    updatePreview("", "");
    updateResultBanner("idle", "Cleared.", "Waiting for answer.");
    return;
  }

  if (event.key === "Tab") {
    event.preventDefault();
    goToNextQuestion();
  }
});

renderAnalytics();
renderNotebook();

if (progress.currentLessonIndex > 0 && lessons[progress.currentLessonIndex]) {
  appState.activeQuestionId = lessons[progress.currentLessonIndex].id;
}

loadQuestion();
