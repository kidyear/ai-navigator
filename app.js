const tools = [
  {
    name: "ChatGPT",
    category: "通用助手",
    description: "通用型 AI 助手，适合写作、编程、分析、翻译和创意协作。",
    tags: ["对话", "写作", "编程"],
    url: "https://chat.openai.com/",
    featured: true,
    color: "#2563eb",
  },
  {
    name: "Claude",
    category: "通用助手",
    description: "长文本理解和知识工作表现优秀，适合阅读、总结、方案推演。",
    tags: ["长文本", "研究", "总结"],
    url: "https://claude.ai/",
    featured: true,
    color: "#c15f3c",
  },
  {
    name: "Midjourney",
    category: "图像创作",
    description: "高质量 AI 图像生成工具，适合概念图、视觉探索和创意海报。",
    tags: ["绘图", "海报", "灵感"],
    url: "https://www.midjourney.com/",
    featured: true,
    color: "#111827",
  },
  {
    name: "Runway",
    category: "视频创作",
    description: "AI 视频生成与编辑平台，支持文生视频、图生视频和素材处理。",
    tags: ["视频", "剪辑", "生成"],
    url: "https://runwayml.com/",
    featured: true,
    color: "#18a999",
  },
  {
    name: "Cursor",
    category: "编程开发",
    description: "面向开发者的 AI 代码编辑器，支持项目级理解和智能补全。",
    tags: ["代码", "IDE", "开发"],
    url: "https://cursor.com/",
    featured: true,
    color: "#3f3f46",
  },
  {
    name: "GitHub Copilot",
    category: "编程开发",
    description: "AI 编程辅助工具，适合代码补全、解释、测试和日常开发提效。",
    tags: ["代码", "补全", "协作"],
    url: "https://github.com/features/copilot",
    featured: false,
    color: "#24292f",
  },
  {
    name: "Roblox GUI Maker",
    category: "编程开发",
    description: "免费的 Roblox GUI 生成工具，适合规划 ScreenGui 界面、按钮面板和 Lua 可用的 UI 组件。",
    tags: ["Roblox", "GUI", "Lua"],
    url: "https://robloxguimaker.dev/",
    featured: false,
    color: "#00a2ff",
  },
  {
    name: "Perplexity",
    category: "搜索研究",
    description: "带引用来源的 AI 搜索与问答工具，适合资料检索和快速调研。",
    tags: ["搜索", "引用", "研究"],
    url: "https://www.perplexity.ai/",
    featured: true,
    color: "#1b8a8f",
  },
  {
    name: "Notion AI",
    category: "办公效率",
    description: "嵌入 Notion 的 AI 写作和整理能力，适合文档、知识库和项目记录。",
    tags: ["文档", "知识库", "办公"],
    url: "https://www.notion.so/product/ai",
    featured: false,
    color: "#111111",
  },
  {
    name: "Gamma",
    category: "办公效率",
    description: "快速生成演示文稿、网页和文档，适合提案、课程和项目汇报。",
    tags: ["PPT", "文档", "演示"],
    url: "https://gamma.app/",
    featured: false,
    color: "#7c3aed",
  },
  {
    name: "ElevenLabs",
    category: "音频语音",
    description: "AI 语音生成、配音和音色克隆平台，适合视频旁白和播客制作。",
    tags: ["配音", "TTS", "音频"],
    url: "https://elevenlabs.io/",
    featured: false,
    color: "#111827",
  },
  {
    name: "Suno",
    category: "音频语音",
    description: "AI 音乐生成工具，可根据歌词、风格和提示词生成歌曲。",
    tags: ["音乐", "歌曲", "创作"],
    url: "https://suno.com/",
    featured: false,
    color: "#f97316",
  },
  {
    name: "Canva AI",
    category: "设计工具",
    description: "集成 AI 文案、图片和设计能力的在线设计平台，适合轻量视觉制作。",
    tags: ["设计", "海报", "模板"],
    url: "https://www.canva.com/ai/",
    featured: false,
    color: "#00a6b7",
  },
];

const searchInput = document.querySelector("#searchInput");
const categoryList = document.querySelector("#categoryList");
const toolGrid = document.querySelector("#toolGrid");
const emptyState = document.querySelector("#emptyState");
const activeFilter = document.querySelector("#activeFilter");
const clearFilter = document.querySelector("#clearFilter");
const sortSelect = document.querySelector("#sortSelect");
const toolCount = document.querySelector("#toolCount");
const categoryCount = document.querySelector("#categoryCount");
const featuredName = document.querySelector("#featuredName");
const featuredDesc = document.querySelector("#featuredDesc");
const featuredLink = document.querySelector("#featuredLink");

let activeCategory = "全部";

const categories = ["全部", ...new Set(tools.map((tool) => tool.category))];

function getInitials(name) {
  return name
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function normalizeText(value) {
  return value.toLowerCase().trim();
}

function getFilteredTools() {
  const keyword = normalizeText(searchInput.value);

  return tools
    .filter((tool) => {
      const matchesCategory = activeCategory === "全部" || tool.category === activeCategory;
      const haystack = normalizeText([tool.name, tool.category, tool.description, ...tool.tags].join(" "));
      return matchesCategory && haystack.includes(keyword);
    })
    .sort((a, b) => {
      if (sortSelect.value === "name") {
        return a.name.localeCompare(b.name);
      }

      if (sortSelect.value === "category") {
        return a.category.localeCompare(b.category) || a.name.localeCompare(b.name);
      }

      return Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name);
    });
}

function renderCategories() {
  categoryList.innerHTML = categories
    .map((category) => {
      const count = category === "全部" ? tools.length : tools.filter((tool) => tool.category === category).length;
      const isActive = category === activeCategory ? " is-active" : "";

      return `
        <button class="category-button${isActive}" type="button" data-category="${category}">
          <span>${category}</span>
          <span>${count}</span>
        </button>
      `;
    })
    .join("");
}

function renderTools() {
  const filteredTools = getFilteredTools();

  toolGrid.innerHTML = filteredTools
    .map(
      (tool) => `
        <article class="tool-card">
          <div class="tool-top">
            <div class="tool-logo" style="background:${tool.color}">${getInitials(tool.name)}</div>
            <span class="tool-category">${tool.category}</span>
          </div>
          <div>
            <h3>${tool.name}</h3>
            <p>${tool.description}</p>
            <div class="tag-row">
              ${tool.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
            </div>
          </div>
          <a class="tool-link" href="${tool.url}" target="_blank" rel="noreferrer">打开官网</a>
        </article>
      `,
    )
    .join("");

  emptyState.hidden = filteredTools.length > 0;
  activeFilter.textContent =
    activeCategory === "全部"
      ? `显示全部工具，共 ${filteredTools.length} 个`
      : `当前分类：${activeCategory}，共 ${filteredTools.length} 个`;
}

function renderFeaturedTool() {
  const featuredTools = tools.filter((tool) => tool.featured);
  const index = new Date().getDate() % featuredTools.length;
  const tool = featuredTools[index];

  featuredName.textContent = tool.name;
  featuredDesc.textContent = tool.description;
  featuredLink.href = tool.url;
}

function updateStats() {
  toolCount.textContent = tools.length;
  categoryCount.textContent = categories.length - 1;
}

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;
  renderCategories();
  renderTools();
});

clearFilter.addEventListener("click", () => {
  activeCategory = "全部";
  searchInput.value = "";
  sortSelect.value = "featured";
  renderCategories();
  renderTools();
  searchInput.focus();
});

searchInput.addEventListener("input", renderTools);
sortSelect.addEventListener("change", renderTools);

renderCategories();
renderTools();
renderFeaturedTool();
updateStats();
