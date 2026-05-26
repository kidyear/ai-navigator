import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const siteName = "AI Navigator";
const siteUrl = "https://ai-navigator-six.vercel.app";
const generatedDate = "2026-05-26";

const categories = {
  "工具选型": "适合搜索和对比不同 AI 工具的基础栏目",
  "写作办公": "面向内容生产、文档处理和日常办公",
  "设计创作": "面向图片、视频、音频和视觉创意",
  "开发效率": "面向程序员、产品经理和技术团队",
  "运营增长": "面向电商、营销、私域和数据分析",
  "行业应用": "面向教育、法律、财务、人力等垂直场景",
};

const topics = [
  ["AI工具导航", "工具选型", "AI工具导航怎么用：新手快速找到合适AI工具的完整指南", "新手用户", "从大量工具中快速筛选可用方案", "不知道先试哪个工具", ["ChatGPT", "Perplexity", "Notion AI"]],
  ["AI工具推荐", "工具选型", "AI工具推荐清单：个人和团队如何按场景选择工具", "个人创作者和小团队", "建立自己的 AI 工具栈", "工具太多导致选择成本高", ["Claude", "Canva AI", "Cursor"]],
  ["免费AI工具", "工具选型", "免费AI工具怎么选：低预算用户的实用筛选方法", "学生和低预算用户", "先用免费额度验证需求", "担心订阅成本过高", ["ChatGPT", "Canva AI", "Perplexity"]],
  ["AI工具网站", "工具选型", "AI工具网站收藏指南：如何搭建高效的工具发现流程", "知识工作者", "定期发现和评估新工具", "收藏很多但真正用不起来", ["AI Navigator", "Product Hunt", "Futurepedia"]],
  ["AI效率工具", "工具选型", "AI效率工具使用指南：把重复工作交给AI处理", "职场用户", "减少重复劳动", "每天被碎片任务消耗", ["Notion AI", "Gamma", "ChatGPT"]],
  ["AI写作工具", "写作办公", "AI写作工具怎么选：从选题到成稿的SEO写作流程", "内容运营", "批量生产文章初稿", "写作速度慢且结构不稳定", ["ChatGPT", "Claude", "Notion AI"]],
  ["AI文案工具", "写作办公", "AI文案工具实战：广告标题、卖点和详情页怎么写", "电商运营", "生成转化文案", "文案缺少卖点和行动引导", ["ChatGPT", "Jasper", "Copy.ai"]],
  ["AI论文工具", "写作办公", "AI论文工具指南：资料整理、摘要和提纲如何提效", "学生和研究者", "整理论文资料", "阅读资料耗时长", ["Elicit", "Perplexity", "Claude"]],
  ["AI总结工具", "写作办公", "AI总结工具推荐：会议纪要、长文和报告的整理方法", "办公人群", "快速提炼重点", "信息太长无法快速消化", ["Claude", "Notion AI", "ChatGPT"]],
  ["AI翻译工具", "写作办公", "AI翻译工具怎么用：多语言内容和商务沟通提效指南", "跨境团队", "翻译邮件、文档和页面", "译文不自然或风格不统一", ["DeepL", "ChatGPT", "Claude"]],
  ["AI改写工具", "写作办公", "AI改写工具使用技巧：让文章更自然、更适合SEO", "编辑和站长", "优化旧文章表达", "内容重复或表达生硬", ["ChatGPT", "QuillBot", "Claude"]],
  ["AI办公工具", "写作办公", "AI办公工具清单：文档、表格、PPT和会议如何提速", "企业员工", "提升日常办公效率", "办公流程分散且重复", ["Notion AI", "Gamma", "Microsoft Copilot"]],
  ["AI PPT工具", "写作办公", "AI PPT工具怎么选：从大纲到演示稿的完整流程", "销售和培训人员", "快速制作汇报材料", "做PPT耗时太长", ["Gamma", "Canva AI", "Tome"]],
  ["AI表格工具", "写作办公", "AI表格工具指南：数据清洗、公式和分析怎么提效", "运营和财务人员", "整理表格数据", "公式和数据处理门槛高", ["Excel Copilot", "ChatGPT", "Rows AI"]],
  ["AI会议工具", "写作办公", "AI会议工具推荐：录音转写、纪要和待办自动整理", "管理者和项目团队", "沉淀会议结论", "会议结束后没人整理", ["Otter", "Fireflies", "Notion AI"]],
  ["AI笔记工具", "写作办公", "AI笔记工具使用指南：打造可检索的个人知识库", "知识工作者", "整理学习和项目资料", "笔记越记越乱", ["Notion AI", "Mem", "Reflect"]],
  ["AI邮件工具", "写作办公", "AI邮件工具怎么用：商务邮件回复和跟进提效方法", "销售和客服", "快速起草专业邮件", "回复慢且语气不统一", ["ChatGPT", "Superhuman AI", "Grammarly"]],
  ["AI简历工具", "写作办公", "AI简历工具指南：优化简历关键词和项目表达", "求职者", "制作更清晰的简历", "简历缺少岗位匹配度", ["ChatGPT", "Kickresume", "Rezi"]],
  ["AI绘画工具", "设计创作", "AI绘画工具推荐：从提示词到成图的入门指南", "设计师和创作者", "生成视觉素材", "不会写提示词", ["Midjourney", "DALL-E", "Stable Diffusion"]],
  ["AI图片生成工具", "设计创作", "AI图片生成工具怎么选：海报、配图和概念图流程", "内容团队", "生成文章和营销配图", "找图成本高且版权不确定", ["Midjourney", "Canva AI", "Adobe Firefly"]],
  ["AI头像工具", "设计创作", "AI头像工具指南：个人品牌和社交账号如何做头像", "自媒体用户", "制作统一视觉头像", "头像缺少辨识度", ["Canva AI", "Midjourney", "Leonardo AI"]],
  ["AI海报工具", "设计创作", "AI海报工具实战：活动海报和社媒配图快速制作", "运营设计", "制作活动物料", "设计排期紧张", ["Canva AI", "Adobe Express", "Microsoft Designer"]],
  ["AI Logo工具", "设计创作", "AI Logo工具怎么用：品牌初期的视觉探索方法", "创业者", "快速探索品牌方向", "设计预算有限", ["Looka", "Canva AI", "Brandmark"]],
  ["AI视频工具", "设计创作", "AI视频工具推荐：短视频、广告片和口播内容怎么做", "短视频团队", "提高视频生产效率", "拍摄和剪辑成本高", ["Runway", "Pika", "CapCut AI"]],
  ["AI视频生成工具", "设计创作", "AI视频生成工具使用指南：图生视频和文生视频流程", "视频创作者", "生成视频素材", "素材不足影响更新", ["Runway", "Pika", "Luma AI"]],
  ["AI剪辑工具", "设计创作", "AI剪辑工具怎么选：字幕、切片和素材整理自动化", "视频运营", "加快剪辑后期", "剪辑细活占用大量时间", ["CapCut AI", "Descript", "Runway"]],
  ["AI字幕工具", "设计创作", "AI字幕工具指南：自动字幕、翻译字幕和口播包装", "课程和视频团队", "快速生成字幕", "字幕制作容易拖慢发布", ["Descript", "CapCut AI", "Whisper"]],
  ["AI配音工具", "设计创作", "AI配音工具推荐：短视频旁白和课程声音制作", "视频创作者", "生成自然旁白", "真人录音成本高", ["ElevenLabs", "Murf", "PlayHT"]],
  ["AI音乐生成工具", "设计创作", "AI音乐生成工具怎么用：背景音乐和原创歌曲入门", "创意用户", "生成音乐素材", "音乐版权和制作门槛高", ["Suno", "Udio", "Soundraw"]],
  ["AI音频工具", "设计创作", "AI音频工具清单：降噪、转写、配音和音乐生产", "播客和视频团队", "处理音频工作流", "音频处理流程分散", ["ElevenLabs", "Descript", "Adobe Podcast"]],
  ["AI设计工具", "设计创作", "AI设计工具推荐：非设计师也能做出专业视觉", "运营和创业者", "完成轻量设计任务", "没有专职设计支持", ["Canva AI", "Figma AI", "Adobe Firefly"]],
  ["AI修图工具", "设计创作", "AI修图工具指南：商品图、人像图和社媒图片优化", "电商和摄影用户", "快速处理图片", "修图耗时且要求高", ["Photoshop AI", "Canva AI", "Luminar Neo"]],
  ["AI抠图工具", "设计创作", "AI抠图工具怎么选：商品图和营销素材处理流程", "电商运营", "批量处理图片背景", "人工抠图效率低", ["remove.bg", "Canva AI", "Photoshop AI"]],
  ["AI编程工具", "开发效率", "AI编程工具推荐：程序员如何提升编码和调试效率", "开发者", "提升日常开发效率", "重复代码和排错耗时", ["Cursor", "GitHub Copilot", "ChatGPT"]],
  ["AI代码工具", "开发效率", "AI代码工具使用指南：补全、重构和测试生成流程", "工程团队", "提升代码交付速度", "需求变化导致返工", ["GitHub Copilot", "Cursor", "Codeium"]],
  ["AI代码编辑器", "开发效率", "AI代码编辑器怎么选：Cursor等工具适合哪些场景", "独立开发者", "让编辑器理解项目上下文", "跨文件修改容易漏细节", ["Cursor", "Windsurf", "VS Code Copilot"]],
  ["AI调试工具", "开发效率", "AI调试工具指南：错误定位、日志分析和修复建议", "后端和前端开发", "快速定位问题", "错误信息难以快速理解", ["ChatGPT", "Cursor", "Sentry AI"]],
  ["AI测试工具", "开发效率", "AI测试工具怎么用：单元测试、用例和回归验证", "测试和开发团队", "补齐测试覆盖", "测试用例维护成本高", ["CodiumAI", "ChatGPT", "GitHub Copilot"]],
  ["AI产品经理工具", "开发效率", "AI产品经理工具清单：需求、原型和PRD提效方法", "产品经理", "整理需求和方案", "需求文档产出慢", ["ChatGPT", "Notion AI", "Figma AI"]],
  ["AI原型工具", "开发效率", "AI原型工具指南：从需求描述到页面草图", "产品和设计团队", "快速验证产品想法", "原型沟通成本高", ["Figma AI", "Uizard", "v0"]],
  ["AI低代码工具", "开发效率", "AI低代码工具怎么选：业务系统和内部工具搭建指南", "运营和技术团队", "快速搭建内部应用", "排期有限但需求很多", ["Airtable AI", "Retool AI", "NocoBase"]],
  ["AI数据库工具", "开发效率", "AI数据库工具指南：SQL生成、数据查询和报表分析", "数据分析师", "降低数据查询门槛", "SQL编写效率低", ["ChatGPT", "Text2SQL", "Tableau AI"]],
  ["AI爬虫工具", "开发效率", "AI爬虫工具怎么用：资料采集和网页信息整理思路", "研究和运营人员", "采集公开信息", "人工整理网页资料慢", ["Browse AI", "Diffbot", "ChatGPT"]],
  ["AI自动化工具", "开发效率", "AI自动化工具推荐：把跨软件流程连接起来", "效率玩家和团队", "自动化重复流程", "多个系统之间反复复制粘贴", ["Zapier AI", "Make", "Bardeen"]],
  ["AI搜索工具", "运营增长", "AI搜索工具推荐：资料检索和竞品研究怎么提效", "研究和运营人员", "快速找到可信资料", "搜索结果太分散", ["Perplexity", "You.com", "ChatGPT"]],
  ["AI问答工具", "运营增长", "AI问答工具怎么选：企业知识库和客户自助服务指南", "客服和运营团队", "搭建问答入口", "重复问题占用客服时间", ["ChatGPT", "Intercom AI", "Zendesk AI"]],
  ["AI客服工具", "运营增长", "AI客服工具推荐：提升响应速度和服务一致性", "客服团队", "自动处理常见问题", "人工客服压力大", ["Zendesk AI", "Intercom AI", "ChatGPT"]],
  ["AI营销工具", "运营增长", "AI营销工具清单：获客、内容和转化全流程提效", "市场团队", "提升营销产出", "活动策划和执行分散", ["Jasper", "HubSpot AI", "Canva AI"]],
  ["AI广告工具", "运营增长", "AI广告工具怎么用：创意、受众和落地页优化方法", "投放人员", "提升广告素材效率", "广告创意迭代慢", ["ChatGPT", "Canva AI", "AdCreative.ai"]],
  ["AI SEO工具", "运营增长", "AI SEO工具指南：关键词、内容结构和内链规划", "站长和内容团队", "提升自然搜索流量", "不会系统做关键词布局", ["Surfer SEO", "ChatGPT", "Ahrefs"]],
  ["AI关键词工具", "运营增长", "AI关键词工具推荐：长尾词挖掘和内容选题方法", "SEO编辑", "发现可写选题", "选题缺少搜索需求", ["Ahrefs", "Semrush", "ChatGPT"]],
  ["AI内容工具", "运营增长", "AI内容工具怎么选：从内容计划到多平台分发", "自媒体团队", "稳定内容更新", "内容生产缺少节奏", ["Notion AI", "ChatGPT", "Buffer AI"]],
  ["AI小红书工具", "运营增长", "AI小红书工具指南：标题、笔记和配图提效方法", "种草博主", "提升笔记生产效率", "选题和标题不稳定", ["ChatGPT", "Canva AI", "Midjourney"]],
  ["AI短视频工具", "运营增长", "AI短视频工具推荐：脚本、剪辑和发布流程优化", "短视频运营", "提高更新频率", "短视频流程太碎", ["Runway", "CapCut AI", "ChatGPT"]],
  ["AI电商工具", "运营增长", "AI电商工具清单：商品图、标题和客服怎么提效", "电商卖家", "优化店铺运营", "商品上新和客服压力大", ["Canva AI", "ChatGPT", "Zendesk AI"]],
  ["AI商品图工具", "运营增长", "AI商品图工具怎么选：主图、场景图和详情页素材", "电商设计和运营", "快速产出商品视觉", "拍摄成本高", ["Canva AI", "Photoshop AI", "Pebblely"]],
  ["AI数据分析工具", "运营增长", "AI数据分析工具推荐：让运营数据更容易被看懂", "运营负责人", "提炼数据结论", "报表很多但洞察很少", ["Tableau AI", "Power BI Copilot", "ChatGPT"]],
  ["AI报表工具", "运营增长", "AI报表工具指南：自动生成周报、月报和复盘", "管理者和运营", "自动化报告产出", "报告整理耗费大量时间", ["Notion AI", "ChatGPT", "Power BI"]],
  ["AI增长工具", "运营增长", "AI增长工具怎么用：从用户洞察到实验设计", "增长团队", "规划增长实验", "增长动作缺少系统性", ["ChatGPT", "Amplitude AI", "HubSpot AI"]],
  ["AI教育工具", "行业应用", "AI教育工具推荐：备课、作业和个性化学习怎么做", "老师和教育机构", "提升教学效率", "备课和反馈工作量大", ["Khanmigo", "ChatGPT", "Quizlet AI"]],
  ["AI学习工具", "行业应用", "AI学习工具指南：学生如何用AI做计划和复习", "学生", "提升学习效率", "复习没有结构", ["ChatGPT", "Quizlet AI", "Notion AI"]],
  ["AI法律工具", "行业应用", "AI法律工具怎么选：合同审阅和法规检索注意事项", "法务和创业者", "辅助合同阅读", "法律文本理解门槛高", ["Harvey", "ChatGPT", "Spellbook"]],
  ["AI合同工具", "行业应用", "AI合同工具指南：条款摘要、风险提示和审阅流程", "企业法务", "提升合同处理效率", "合同审阅压力大", ["Spellbook", "Harvey", "ChatGPT"]],
  ["AI财务工具", "行业应用", "AI财务工具推荐：报销、预算和经营分析提效方法", "财务人员", "优化财务流程", "数据整理和报告重复", ["Ramp AI", "Excel Copilot", "ChatGPT"]],
  ["AI会计工具", "行业应用", "AI会计工具怎么用：凭证整理和财务报告辅助思路", "中小企业财务", "减少重复录入", "票据和凭证整理繁琐", ["QuickBooks AI", "Xero AI", "ChatGPT"]],
  ["AI人力资源工具", "行业应用", "AI人力资源工具清单：招聘、培训和员工问答提效", "HR团队", "提升人力资源效率", "招聘筛选和沟通耗时", ["LinkedIn AI", "Eightfold", "ChatGPT"]],
  ["AI招聘工具", "行业应用", "AI招聘工具指南：JD撰写、简历筛选和面试题生成", "招聘人员", "优化招聘流程", "简历筛选效率低", ["LinkedIn AI", "ChatGPT", "HireVue"]],
  ["AI医疗工具", "行业应用", "AI医疗工具科普：健康管理和医学资料整理怎么用", "健康管理用户", "辅助理解健康信息", "医学资料难懂", ["ChatGPT", "Ada", "Doximity GPT"]],
  ["AI心理工具", "行业应用", "AI心理工具指南：情绪记录和自我反思的安全用法", "个人用户", "记录情绪和压力", "缺少稳定的自我观察方法", ["Woebot", "Wysa", "ChatGPT"]],
  ["AI房地产工具", "行业应用", "AI房地产工具推荐：房源文案、客户跟进和数据分析", "房产经纪人", "提升房源运营效率", "客户跟进和文案重复", ["ChatGPT", "Canva AI", "CRM AI"]],
  ["AI旅游工具", "行业应用", "AI旅游工具怎么用：行程规划、预算和攻略整理", "旅行用户", "制定个性化行程", "攻略信息过载", ["ChatGPT", "Perplexity", "Google Gemini"]],
  ["AI健身工具", "行业应用", "AI健身工具指南：训练计划、饮食记录和习惯养成", "健身爱好者", "制定训练计划", "计划不够持续", ["Fitbod", "ChatGPT", "MyFitnessPal AI"]],
  ["AI家装工具", "行业应用", "AI家装工具推荐：户型灵感、效果图和预算沟通", "装修用户", "探索家装方案", "沟通设计想法困难", ["Planner 5D", "Midjourney", "Canva AI"]],
  ["ChatGPT工具", "工具选型", "ChatGPT工具使用指南：写作、学习和办公的高效方法", "通用用户", "用对通用 AI 助手", "只会简单提问", ["ChatGPT", "GPTs", "Advanced Data Analysis"]],
  ["Claude工具", "工具选型", "Claude工具怎么用：长文阅读和复杂任务拆解指南", "知识工作者", "处理长文档和复杂分析", "长资料难以快速吸收", ["Claude", "Artifacts", "Projects"]],
  ["Midjourney工具", "设计创作", "Midjourney工具指南：AI绘画提示词和风格控制方法", "视觉创作者", "生成高质量视觉草图", "提示词不可控", ["Midjourney", "Discord", "Style Reference"]],
  ["Runway工具", "设计创作", "Runway工具怎么用：AI视频素材和创意短片制作", "视频创作者", "制作视频实验素材", "视频创意落地慢", ["Runway", "Gen-3", "Image to Video"]],
  ["Cursor工具", "开发效率", "Cursor工具使用指南：AI代码编辑器如何提升开发效率", "开发者", "让 AI 理解代码库", "项目级修改容易遗漏", ["Cursor", "Composer", "Chat"]],
  ["Perplexity工具", "运营增长", "Perplexity工具指南：AI搜索如何帮助资料研究", "研究人员", "带来源地检索资料", "搜索结果需要反复核对", ["Perplexity", "Pages", "Collections"]],
  ["Notion AI工具", "写作办公", "Notion AI工具怎么用：文档整理和知识库搭建方法", "团队和个人", "沉淀知识资产", "文档分散不好检索", ["Notion AI", "Database", "Wiki"]],
  ["Gamma工具", "写作办公", "Gamma工具指南：AI生成PPT和项目汇报的流程", "职场用户", "快速做演示材料", "汇报排版耗时", ["Gamma", "Cards", "Theme"]],
  ["ElevenLabs工具", "设计创作", "ElevenLabs工具怎么用：AI配音和多语言旁白指南", "视频团队", "生成自然音频旁白", "录音成本和多语言压力", ["ElevenLabs", "Voice Library", "Text to Speech"]],
  ["Suno工具", "设计创作", "Suno工具指南：AI音乐生成和短视频配乐思路", "内容创作者", "生成音乐灵感", "配乐版权和制作困难", ["Suno", "Lyrics", "Style Prompt"]],
  ["Canva AI工具", "设计创作", "Canva AI工具怎么用：海报、简历和社媒图制作", "非设计师", "快速完成日常设计", "设计工具上手难", ["Canva AI", "Magic Design", "Templates"]],
  ["AI工具对比", "工具选型", "AI工具对比方法：功能、成本和工作流如何评估", "采购和团队负责人", "评估工具投入产出", "试用工具缺少标准", ["ChatGPT", "Claude", "Gemini"]],
  ["AI工具排行榜", "工具选型", "AI工具排行榜怎么看：别只看热度，要看真实场景", "新手和站长", "建立理性选择标准", "被榜单热度带偏", ["AI Navigator", "Product Hunt", "G2"]],
  ["AI工具合集", "工具选型", "AI工具合集整理方法：为团队建立可复用工具库", "团队负责人", "统一团队工具入口", "团队各用各的效率低", ["Notion AI", "AI Navigator", "Slack AI"]],
  ["AI工具箱", "工具选型", "AI工具箱搭建指南：个人效率系统需要哪些工具", "自由职业者", "组合多个 AI 能力", "工具散乱难复用", ["ChatGPT", "Canva AI", "Zapier AI"]],
  ["AI插件工具", "开发效率", "AI插件工具推荐：浏览器、编辑器和办公插件怎么选", "效率用户", "把 AI 嵌入常用软件", "切换工具影响效率", ["Grammarly", "Merlin", "Copilot"]],
  ["AI浏览器工具", "开发效率", "AI浏览器工具指南：网页总结、搜索和自动化使用方法", "研究和运营人员", "在浏览器里处理信息", "网页信息难整理", ["Arc Max", "Merlin", "Perplexity"]],
  ["AI知识库工具", "写作办公", "AI知识库工具怎么选：企业资料如何沉淀和检索", "企业团队", "搭建知识问答系统", "资料多但找不到答案", ["Notion AI", "Dify", "Chatbase"]],
  ["AI Agent工具", "开发效率", "AI Agent工具指南：自动执行任务的工具如何落地", "技术团队", "探索智能代理流程", "人工操作链路太长", ["Dify", "AutoGen", "LangGraph"]],
  ["AI提示词工具", "工具选型", "AI提示词工具怎么用：让输出更稳定的提示词管理方法", "AI重度用户", "管理高质量提示词", "提示词每次重写", ["PromptBase", "ChatGPT", "Notion AI"]],
  ["AI工作流工具", "开发效率", "AI工作流工具推荐：把内容、数据和自动化串起来", "运营和技术团队", "搭建端到端流程", "单点工具难形成闭环", ["Zapier AI", "Make", "Dify"]],
  ["AI数字人工具", "设计创作", "AI数字人工具指南：口播视频和虚拟主播制作思路", "视频营销团队", "生成讲解型视频", "真人出镜成本高", ["HeyGen", "Synthesia", "D-ID"]],
  ["AI直播工具", "运营增长", "AI直播工具怎么用：脚本、数字人和素材准备", "直播运营", "提升直播准备效率", "直播内容筹备压力大", ["HeyGen", "ChatGPT", "Canva AI"]],
  ["AI社媒工具", "运营增长", "AI社媒工具推荐：多平台内容排期和素材生成", "社媒运营", "管理多平台更新", "平台多导致执行混乱", ["Buffer AI", "Canva AI", "ChatGPT"]],
  ["AI品牌工具", "运营增长", "AI品牌工具指南：命名、视觉和品牌内容如何提效", "创业者和品牌团队", "统一品牌表达", "品牌初期缺少方向", ["ChatGPT", "Canva AI", "Looka"]],
  ["AI创业工具", "工具选型", "AI创业工具清单：从想法验证到产品上线的工具栈", "创业者", "快速验证业务想法", "资源少但任务多", ["ChatGPT", "Cursor", "Gamma"]],
  ["AI独立开发工具", "开发效率", "AI独立开发工具指南：一个人做产品如何提高速度", "独立开发者", "完成从代码到上线", "人手少导致周期长", ["Cursor", "Vercel", "ChatGPT"]],
  ["AI跨境工具", "运营增长", "AI跨境工具推荐：选品、翻译和营销内容提效", "跨境卖家", "优化跨境运营流程", "语言和内容压力大", ["DeepL", "ChatGPT", "Canva AI"]],
  ["AI客服机器人", "运营增长", "AI客服机器人指南：常见问题、知识库和人工转接设计", "客服负责人", "搭建自助问答", "用户等待时间长", ["Intercom AI", "Zendesk AI", "Chatbase"]],
  ["AI聊天机器人", "工具选型", "AI聊天机器人怎么选：网站、私域和企业内部场景", "站长和企业团队", "提供智能对话入口", "问答能力难以稳定", ["ChatGPT", "Dify", "Botpress"]],
  ["AI文档工具", "写作办公", "AI文档工具推荐：合同、报告和说明书整理方法", "办公团队", "提升文档处理效率", "文档版本和结构混乱", ["Notion AI", "Google Gemini", "Claude"]],
  ["AI知识管理工具", "写作办公", "AI知识管理工具指南：个人和团队如何沉淀经验", "知识工作者", "让经验可复用", "知识沉淀不成体系", ["Notion AI", "Mem", "Obsidian AI"]],
  ["AI竞品分析工具", "运营增长", "AI竞品分析工具怎么用：产品、内容和流量研究流程", "产品和市场团队", "快速理解竞争环境", "竞品资料收集分散", ["Perplexity", "Similarweb", "ChatGPT"]],
  ["AI用户画像工具", "运营增长", "AI用户画像工具指南：从评论和数据中提炼洞察", "增长和产品团队", "理解用户需求", "反馈很多但难归纳", ["ChatGPT", "Dovetail", "Amplitude AI"]],
  ["AI客服质检工具", "运营增长", "AI客服质检工具推荐：对话分析和服务质量提升", "客服管理者", "提升服务质量", "人工抽检覆盖不足", ["Zendesk AI", "Intercom AI", "ChatGPT"]],
  ["AI销售工具", "运营增长", "AI销售工具指南：线索跟进、邮件和话术生成", "销售团队", "提升跟进效率", "销售动作不够连续", ["HubSpot AI", "ChatGPT", "Apollo AI"]],
  ["AI CRM工具", "运营增长", "AI CRM工具怎么选：客户记录、预测和自动化跟进", "销售管理者", "管理客户全流程", "客户信息分散", ["Salesforce Einstein", "HubSpot AI", "Pipedrive AI"]],
  ["AI运营工具", "运营增长", "AI运营工具清单：内容、活动、数据和自动化组合", "运营团队", "搭建运营工作台", "运营事务杂且多", ["ChatGPT", "Notion AI", "Zapier AI"]],
  ["AI项目管理工具", "写作办公", "AI项目管理工具推荐：任务拆解、排期和风险提醒", "项目经理", "提升协作效率", "任务推进不透明", ["Asana AI", "Notion AI", "ClickUp AI"]],
  ["AI时间管理工具", "写作办公", "AI时间管理工具指南：日程、待办和复盘怎么自动化", "职场用户", "改善时间安排", "待办太多难排序", ["Motion", "Reclaim AI", "Notion AI"]],
  ["AI个人助理工具", "工具选型", "AI个人助理工具怎么选：日常工作和生活提效指南", "个人用户", "建立 AI 助手习惯", "不知道如何把AI用于日常", ["ChatGPT", "Gemini", "Claude"]],
];

const articleTopics = topics.slice(0, 100);

if (articleTopics.length !== 100) {
  throw new Error(`Expected 100 topics, got ${articleTopics.length}`);
}

const rootDir = process.cwd();
const contentDir = path.join(rootDir, "content", "articles");
const articleDir = path.join(rootDir, "articles");

function slugify(keyword, index) {
  const map = {
    "AI工具导航": "ai-tools-directory",
    "AI工具推荐": "ai-tools-recommendation",
    "免费AI工具": "free-ai-tools",
    "AI工具网站": "ai-tools-website",
    "AI效率工具": "ai-productivity-tools",
    "AI写作工具": "ai-writing-tools",
    "AI文案工具": "ai-copywriting-tools",
    "AI论文工具": "ai-paper-tools",
    "AI总结工具": "ai-summary-tools",
    "AI翻译工具": "ai-translation-tools",
    "AI改写工具": "ai-rewriting-tools",
    "AI办公工具": "ai-office-tools",
    "AI PPT工具": "ai-ppt-tools",
    "AI表格工具": "ai-spreadsheet-tools",
    "AI会议工具": "ai-meeting-tools",
    "AI笔记工具": "ai-note-tools",
    "AI邮件工具": "ai-email-tools",
    "AI简历工具": "ai-resume-tools",
    "AI绘画工具": "ai-art-tools",
    "AI图片生成工具": "ai-image-generator-tools",
    "AI头像工具": "ai-avatar-tools",
    "AI海报工具": "ai-poster-tools",
    "AI Logo工具": "ai-logo-tools",
    "AI视频工具": "ai-video-tools",
    "AI视频生成工具": "ai-video-generator-tools",
    "AI剪辑工具": "ai-editing-tools",
    "AI字幕工具": "ai-subtitle-tools",
    "AI配音工具": "ai-voiceover-tools",
    "AI音乐生成工具": "ai-music-generator-tools",
    "AI音频工具": "ai-audio-tools",
    "AI设计工具": "ai-design-tools",
    "AI修图工具": "ai-photo-editing-tools",
    "AI抠图工具": "ai-background-remover-tools",
    "AI编程工具": "ai-coding-tools",
    "AI代码工具": "ai-code-tools",
    "AI代码编辑器": "ai-code-editor",
    "AI调试工具": "ai-debugging-tools",
    "AI测试工具": "ai-testing-tools",
    "AI产品经理工具": "ai-product-manager-tools",
    "AI原型工具": "ai-prototype-tools",
    "AI低代码工具": "ai-low-code-tools",
    "AI数据库工具": "ai-database-tools",
    "AI爬虫工具": "ai-scraping-tools",
    "AI自动化工具": "ai-automation-tools",
    "AI搜索工具": "ai-search-tools",
    "AI问答工具": "ai-qa-tools",
    "AI客服工具": "ai-customer-service-tools",
    "AI营销工具": "ai-marketing-tools",
    "AI广告工具": "ai-advertising-tools",
    "AI SEO工具": "ai-seo-tools",
    "AI关键词工具": "ai-keyword-tools",
    "AI内容工具": "ai-content-tools",
    "AI小红书工具": "ai-xiaohongshu-tools",
    "AI短视频工具": "ai-short-video-tools",
    "AI电商工具": "ai-ecommerce-tools",
    "AI商品图工具": "ai-product-image-tools",
    "AI数据分析工具": "ai-data-analysis-tools",
    "AI报表工具": "ai-reporting-tools",
    "AI增长工具": "ai-growth-tools",
    "AI教育工具": "ai-education-tools",
    "AI学习工具": "ai-learning-tools",
    "AI法律工具": "ai-legal-tools",
    "AI合同工具": "ai-contract-tools",
    "AI财务工具": "ai-finance-tools",
    "AI会计工具": "ai-accounting-tools",
    "AI人力资源工具": "ai-hr-tools",
    "AI招聘工具": "ai-recruiting-tools",
    "AI医疗工具": "ai-healthcare-tools",
    "AI心理工具": "ai-mental-health-tools",
    "AI房地产工具": "ai-real-estate-tools",
    "AI旅游工具": "ai-travel-tools",
    "AI健身工具": "ai-fitness-tools",
    "AI家装工具": "ai-home-design-tools",
    "ChatGPT工具": "chatgpt-tools",
    "Claude工具": "claude-tools",
    "Midjourney工具": "midjourney-tools",
    "Runway工具": "runway-tools",
    "Cursor工具": "cursor-tools",
    "Perplexity工具": "perplexity-tools",
    "Notion AI工具": "notion-ai-tools",
    "Gamma工具": "gamma-tools",
    "ElevenLabs工具": "elevenlabs-tools",
    "Suno工具": "suno-tools",
    "Canva AI工具": "canva-ai-tools",
    "AI工具对比": "ai-tools-comparison",
    "AI工具排行榜": "ai-tools-ranking",
    "AI工具合集": "ai-tools-collection",
    "AI工具箱": "ai-toolbox",
    "AI插件工具": "ai-plugin-tools",
    "AI浏览器工具": "ai-browser-tools",
    "AI知识库工具": "ai-knowledge-base-tools",
    "AI Agent工具": "ai-agent-tools",
    "AI提示词工具": "ai-prompt-tools",
    "AI工作流工具": "ai-workflow-tools",
    "AI数字人工具": "ai-digital-human-tools",
    "AI直播工具": "ai-live-streaming-tools",
    "AI社媒工具": "ai-social-media-tools",
    "AI品牌工具": "ai-branding-tools",
    "AI创业工具": "ai-startup-tools",
    "AI独立开发工具": "ai-indie-hacker-tools",
    "AI跨境工具": "ai-cross-border-tools",
    "AI客服机器人": "ai-customer-service-bot",
    "AI聊天机器人": "ai-chatbot",
    "AI文档工具": "ai-document-tools",
    "AI知识管理工具": "ai-knowledge-management-tools",
    "AI竞品分析工具": "ai-competitor-analysis-tools",
    "AI用户画像工具": "ai-user-persona-tools",
    "AI客服质检工具": "ai-customer-service-quality-tools",
    "AI销售工具": "ai-sales-tools",
    "AI CRM工具": "ai-crm-tools",
    "AI运营工具": "ai-operations-tools",
    "AI项目管理工具": "ai-project-management-tools",
    "AI时间管理工具": "ai-time-management-tools",
    "AI个人助理工具": "ai-personal-assistant-tools",
  };

  return `${String(index + 1).padStart(3, "0")}-${map[keyword]}`;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function articleBody(topic, index) {
  const [keyword, category, title, audience, scenario, pain, tools] = topic;
  const toolText = tools.join("、");
  const intro = `${keyword}正在成为${audience}提升效率的常用入口。真正值得收藏的工具，不只是看起来新鲜，更要能解决“${pain}”这样的具体问题。建议先明确场景，再选择工具，并把提示词和验收标准固定下来，让它变成可复用的工作方法。`;
  const value = `在“${scenario}”这个场景中，${keyword}的价值主要有三点：整理零散信息、提供备选方案、把重复动作变成模板。对${audience}来说，关键不是追热点，而是让工具在真实流程里承担清晰角色。`;
  const choose = `选择${keyword}时，可以看四个指标：输入是否简单、输出是否稳定、是否支持常用平台、结果是否方便二次编辑。比如 ${toolText} 这类工具，可以承担灵感生成、内容处理或流程自动化等任务。先用一个高频任务测试一周，再决定是否长期保留。`;
  const workflow = `可落地的流程分为五步。第一，写清楚目标。第二，补充受众、语气、平台限制和已有资料。第三，让 AI 先输出方案。第四，根据结果追问细节，补充案例和步骤。第五，由人工核对事实，统一品牌语气。`;
  const seo = `如果把${keyword}用于 SEO 内容生产，要让标题自然包含主关键词，首段说明读者能解决什么问题，正文小标题覆盖“怎么选、怎么用、适合谁、注意事项”等搜索意图。文章要提供判断标准和操作步骤，并通过内链连接相关工具页。`;
  const mistakes = `常见误区有三个：直接发布 AI 输出、只看工具热度、不沉淀提示词模板。更稳妥的做法，是给每个工具设定角色，保留可复用提示词，并定期复盘哪些工具真的节省了时间。高风险内容还要保留人工审核。`;
  const conclusion = `总体来说，${keyword}适合从一个小场景开始。先解决${pain}的问题，再扩展到更多任务。对于${audience}，最值得坚持的是“场景优先、模板沉淀、人工把关”。`;

  return [
    `# ${title}`,
    "",
    `> 摘要：本文围绕“${keyword}”介绍选择方法、使用流程、SEO布局和常见误区，帮助你把 AI 工具放进日常工作。`,
    "",
    "## 为什么需要这个工具",
    "",
    intro,
    "",
    "## 核心价值和适用场景",
    "",
    value,
    "",
    "## 怎么选择合适的工具",
    "",
    choose,
    "",
    "## 推荐工作流",
    "",
    workflow,
    "",
    "## SEO内容使用建议",
    "",
    seo,
    "",
    "## 常见误区",
    "",
    mistakes,
    "",
    "## 总结",
    "",
    conclusion,
  ].join("\n");
}

function markdownToHtml(markdown) {
  return markdown
    .split("\n")
    .map((line) => {
      if (line.startsWith("# ")) return `<h1>${escapeHtml(line.slice(2))}</h1>`;
      if (line.startsWith("## ")) return `<h2>${escapeHtml(line.slice(3))}</h2>`;
      if (line.startsWith("> ")) return `<p class="article-summary">${escapeHtml(line.slice(2))}</p>`;
      if (!line.trim()) return "";
      return `<p>${escapeHtml(line)}</p>`;
    })
    .join("\n");
}

function pageTemplate({ title, description, keywords, bodyHtml, canonicalPath, category, readingTime }) {
  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)} | ${siteName}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="keywords" content="${escapeHtml(keywords.join(","))}" />
    <link rel="canonical" href="${siteUrl}${canonicalPath}" />
    <link rel="stylesheet" href="../styles.css" />
  </head>
  <body>
    <header class="article-topbar">
      <a class="brand" href="../index.html" aria-label="${siteName} 首页">
        <span class="brand-mark">AI</span>
        <span>
          <strong>${siteName}</strong>
          <small>工具导航</small>
        </span>
      </a>
      <nav class="top-actions" aria-label="文章导航">
        <a class="nav-link" href="../index.html">工具库</a>
        <a class="nav-link" href="index.html">AI 文章</a>
      </nav>
    </header>
    <main class="article-shell">
      <div class="breadcrumb"><a href="../index.html">首页</a><span>/</span><a href="index.html">AI 工具文章</a><span>/</span><span>${escapeHtml(category)}</span></div>
      <article class="article-page">
        <div class="article-meta">
          <span>${escapeHtml(category)}</span>
          <span>${readingTime} 分钟阅读</span>
          <span>${generatedDate}</span>
        </div>
        ${bodyHtml}
      </article>
      <section class="article-related">
        <h2>继续发现 AI 工具</h2>
        <p>回到文章列表查看更多 AI 工具选型、使用教程和效率提升方法。</p>
        <a class="ghost-button" href="index.html">查看全部文章</a>
      </section>
    </main>
  </body>
</html>
`;
}

function listPageTemplate(items) {
  const categoryButtons = Object.keys(categories)
    .map((category) => `<a href="#${escapeHtml(category)}">${escapeHtml(category)}</a>`)
    .join("");

  const cards = items
    .map(
      (item) => `<article class="article-card" data-category="${escapeHtml(item.category)}">
        <span>${escapeHtml(item.category)}</span>
        <h3><a href="${item.slug}.html">${escapeHtml(item.title)}</a></h3>
        <p>${escapeHtml(item.description)}</p>
        <div class="article-card-footer">
          <small>${item.readingTime} 分钟阅读</small>
          <a href="${item.slug}.html">阅读全文</a>
        </div>
      </article>`,
    )
    .join("\n");

  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>AI工具文章：100篇SEO友好的AI工具教程 | ${siteName}</title>
    <meta name="description" content="浏览100篇AI工具文章，覆盖AI写作工具、AI绘画工具、AI编程工具、AI营销工具、AI办公工具等SEO友好内容。" />
    <meta name="keywords" content="AI工具文章,AI工具教程,AI工具推荐,AI写作工具,AI绘画工具,AI编程工具" />
    <link rel="canonical" href="${siteUrl}/articles/" />
    <link rel="stylesheet" href="../styles.css" />
  </head>
  <body>
    <header class="article-topbar">
      <a class="brand" href="../index.html" aria-label="${siteName} 首页">
        <span class="brand-mark">AI</span>
        <span>
          <strong>${siteName}</strong>
          <small>工具导航</small>
        </span>
      </a>
      <nav class="top-actions" aria-label="文章导航">
        <a class="nav-link" href="../index.html">工具库</a>
        <a class="nav-link" href="index.html">AI 文章</a>
      </nav>
    </header>
    <main class="articles-page">
      <section class="articles-hero">
        <p class="eyebrow">AI Articles</p>
        <h1>AI工具文章：100篇SEO友好的AI工具教程</h1>
        <p>覆盖工具选型、写作办公、设计创作、开发效率、运营增长和行业应用，适合站长、创作者、团队和企业用户长期更新内容。</p>
        <div class="article-category-pills">${categoryButtons}</div>
      </section>
      ${Object.keys(categories)
        .map((category) => {
          const group = items.filter((item) => item.category === category);
          return `<section class="article-group" id="${escapeHtml(category)}">
        <div class="section-head">
          <div>
            <p class="eyebrow">${escapeHtml(categories[category])}</p>
            <h2>${escapeHtml(category)}</h2>
          </div>
          <span>${group.length} 篇</span>
        </div>
        <div class="article-grid">${group.map((item) => cardsForItem(item)).join("\n")}</div>
      </section>`;
        })
        .join("\n")}
    </main>
  </body>
</html>
`;
}

function cardsForItem(item) {
  return `<article class="article-card" data-category="${escapeHtml(item.category)}">
    <span>${escapeHtml(item.category)}</span>
    <h3><a href="${item.slug}.html">${escapeHtml(item.title)}</a></h3>
    <p>${escapeHtml(item.description)}</p>
    <div class="article-card-footer">
      <small>${item.readingTime} 分钟阅读</small>
      <a href="${item.slug}.html">阅读全文</a>
    </div>
  </article>`;
}

function frontmatter(item) {
  return `---
title: "${item.title}"
description: "${item.description}"
keywords: ${JSON.stringify(item.keywords)}
category: "${item.category}"
slug: "${item.slug}"
date: "${generatedDate}"
readingTime: ${item.readingTime}
---

`;
}

await mkdir(contentDir, { recursive: true });
await mkdir(articleDir, { recursive: true });

const index = [];

for (const [idx, topic] of articleTopics.entries()) {
  const [keyword, category, title, audience, scenario, pain, tools] = topic;
  const slug = slugify(keyword, idx);
  const body = articleBody(topic, idx);
  const description = `围绕${keyword}介绍适合${audience}的工具选择、使用流程、SEO布局和常见误区，帮助解决${pain}。`;
  const keywords = [keyword, `${keyword}推荐`, `${keyword}怎么用`, "AI工具", category, ...tools.slice(0, 3)];
  const readingTime = 4;
  const item = {
    id: idx + 1,
    title,
    slug,
    category,
    keyword,
    description,
    keywords,
    date: generatedDate,
    readingTime,
    tools,
  };
  index.push(item);

  await writeFile(path.join(contentDir, `${slug}.md`), frontmatter(item) + body, "utf8");
  await writeFile(
    path.join(articleDir, `${slug}.html`),
    pageTemplate({
      title,
      description,
      keywords,
      category,
      readingTime,
      canonicalPath: `/articles/${slug}`,
      bodyHtml: markdownToHtml(body),
    }),
    "utf8",
  );
}

await writeFile(path.join(contentDir, "index.json"), `${JSON.stringify(index, null, 2)}\n`, "utf8");
await writeFile(path.join(articleDir, "index.html"), listPageTemplate(index), "utf8");

console.log(`Generated ${index.length} articles.`);
