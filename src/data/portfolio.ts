export interface PortfolioMetric {
  idx: string
  value: string
  sub: string
  title: string
  desc: string
  anchor: string
}

export interface ProjectItem {
  id: string
  code: string
  category: string[]
  categoryLabel: string
  period: string
  title: string
  subtitle: string
  summary: string
  highlights: string[]
  tags: string[]
  actionAnchor: string
  actionLabel: string
  detail: {
    problem: string
    architecture: string[]
    keyDecision: string
  }
}

export interface CarouselSlide {
  id: string
  code: string
  title: string
  metric: string
  sub: string
  deep: string
  bright: string
  anchor: string
}

export interface AlphaPoint {
  alpha: number
  hit: number
  mrr: number
  easyMrr: number
  hardMrr: number
  optimal?: boolean
  cliff?: boolean
}

export interface QuoteStyleSpec {
  code: string
  name: string
  fabric: number
  trim: number
  labor: number
  craftBase: number
  packLoss: number
  histAvg: number
}

export interface CopilotPreset {
  q: string
  keywords: string[]
  a: string
  ref: string
  refLabel: string
}

export const PROFILE = {
  name: '李彦凯',
  enName: 'LI YANKAI',
  tagline: '把模糊的业务需求，交付为可验证的确定性 AI 系统。',
  roles: '前沿部署工程师（FDE） · AI 应用开发工程师',
  email: '2148913213@qq.com',
  phone: '+86 18680096080',
  school: '东莞城市学院 · 计算机科学与技术（2027 届本科）',
  internNote: 'AI 工程与 B 端现场交付实习',
  resumeUrl: './assets/李彦凯_求职简历_FDE与AI应用开发.pdf',
  photoUrl: './assets/photo.jpg',
}

export const RIBBON_ROWS = [
  ['#256cf1', '#2bbad0', '#e66654', '#50b79c', '#f3c344', '#8161d9', '#4e91f4'],
  ['#9772ec', '#e9bc53', '#327ce4', '#e96690', '#5cb99c', '#ee824c', '#5586e0'],
]

export const METRICS: PortfolioMetric[] = [
  {
    idx: '01',
    value: '99.0%',
    sub: '拒答准确率 100%',
    title: '白盒全链路 RAG 检索精度',
    desc: '不依赖 LangChain 自研 8 大环节，106 条对抗集 + 9 轮消融归因验证，Hard 难题 MRR 提升 +14.6%。',
    anchor: '#rag-lab',
  },
  {
    idx: '02',
    value: '2,700×',
    sub: '45 分钟 → <1 秒',
    title: '离线 α 权重扫描方法论',
    desc: '洞察 RRF 候选集与精排权重解耦，一次落盘双模型分数换取秒级无限次超参搜索。',
    anchor: '#rag-lab',
  },
  {
    idx: '03',
    value: '0 幻觉',
    sub: '消除 5 处口径冲突',
    title: '确定性算价多智能体引擎',
    desc: 'LLM 负责交互与边界，Python 确定性引擎按编号精确查表算价，官方样例 12.50→15.81→18.18 精确复现。',
    anchor: '#quote-sandbox',
  },
  {
    idx: '04',
    value: '<10 秒',
    sub: '原 ~20 分钟链路压缩',
    title: 'B 端 FDE 交付套件提效',
    desc: '跳过无效探测 + PDF 预提取 + 串行防限流，财务 9 类交付物纯计算压缩至 10 秒内并带硬性校验闸口。',
    anchor: '#fde-showcase',
  },
]

export const CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 'rag',
    code: 'LAB.01 // RAG ENGINE',
    title: '全链路白盒自研 RAG 检索系统',
    metric: 'Hit@5 99.0% · 拒答 100%',
    sub: 'PyMuPDF 标题树 · 父子分块 · 双路 RRF · 双 Reranker Ensemble · 9 轮消融',
    deep: '#092f52',
    bright: '#45e6e2',
    anchor: '#rag-lab',
  },
  {
    id: 'quote',
    code: 'LAB.02 // DETERMINISTIC AGENT',
    title: '服装外贸对话式确定性算价智能体',
    metric: '12.50 → 15.81 → 18.18',
    sub: '7 张结构化表单一真相源 · 三角色 SOP 编排 · ±15% 历史报价偏离预警',
    deep: '#231348',
    bright: '#cda8ff',
    anchor: '#quote-sandbox',
  },
  {
    id: 'thesis',
    code: 'LAB.03 // SEMANTIC WAREHOUSE & MCP',
    title: '制造业经营分析与归因全栈系统',
    metric: '6 层数仓 · 双视图闭合 · MCP',
    sub: 'PostgreSQL 16 + pgvector · 7 指标 31 维度白名单语义层 · Vue 3 + ECharts',
    deep: '#143b32',
    bright: '#94dcb0',
    anchor: '#fde-showcase',
  },
  {
    id: 'fde',
    code: 'LAB.04 // FDE B2B DELIVERY',
    title: 'B 端多行业 AI 交付套件（脱敏实战）',
    metric: '9 类交付物 <10 秒',
    sub: '科创投资尽调决策卡 · 财务 AI 工作台 v2 · 制造 ERP 订单交付风险预警 Skill',
    deep: '#522333',
    bright: '#ffc67c',
    anchor: '#fde-showcase',
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rag-cs',
    code: 'LAB.01',
    category: ['ai-dev'],
    categoryLabel: 'AI 应用开发核心',
    period: '2026.09 · 个人自研',
    title: '企业级知识库客服问答 RAG 系统',
    subtitle: '不依赖 LangChain 的全链路白盒自研与 9 轮消融归因',
    summary:
      '面向 4 家上市公司 12 份年报长文档（4,797 父块 / 11,202 子块），从零实现解析、父子分块、双路混合召回、双 Reranker Ensemble 精排与置信度拒答，建立三层自动质检评测流水线。',
    highlights: [
      'Hit@5 99.0% / MRR@5 0.750 / 拒答 100%',
      'Hard 对抗集 MRR 0.678 → 0.777 (+14.6%)',
      '离线 α 扫描较全量重跑提速约 2,700 倍',
    ],
    tags: ['Python', 'PyMuPDF', 'BGE-M3 + Qdrant', 'BM25 / RRF', '双 Reranker Ensemble', 'Golden Set'],
    actionAnchor: '#rag-lab',
    actionLabel: '进入 RAG 评测实验室',
    detail: {
      problem:
        '企业长文档客服问答面临三大痛点：PDF 标题结构丢失、口语省略与错别字（如“矛台/赖毛”）导致检索召回差、以及大模型证据不足时编造数字。',
      architecture: [
        'PyMuPDF 字号推断标题树（自动清洗目录点线噪声）',
        '父子分块（父 1000 字保上下文 / 子 300 字 + 45 字重叠建索引）',
        'BGE-M3 语义向量 + BM25 中文 bigram 零依赖双路召回（各 Top-50）',
        'RRF (k=60) 无量纲融合 → bge-reranker-v2-m3 + Qwen3-Reranker-0.6B z-score 加权精排',
        '按 parent_id 去重回捞父块 → 强制证据引用 + 置信度拒答（OpenAI 协议，一键切 Ollama）',
      ],
      keyDecision:
        '刻意不引入 LangChain，确保 8 大环节白盒可控；通过 9 轮消融实验证伪“多查询改写 / HyDE / 去章节前缀”在同构年报上的负收益（话题级段落票数碾压精确段落、稀释公司信号），果断转向双模型互补 Ensemble。',
    },
  },
  {
    id: 'quote-agent',
    code: 'LAB.02',
    category: ['fde', 'ai-dev'],
    categoryLabel: 'FDE + 多智能体核心',
    period: '2026.08 · 个人落地',
    title: '服装外贸业务报价智能体',
    subtitle: 'LLM 交互边界 + Python 确定性算价引擎全链路',
    summary:
      '针对某服装外贸企业人工查表慢、口径打架痛点，打通「模糊询价 → 澄清选款 → 确定性算价 → 中英双语 Excel/PDF 报价单」闭环，并沉淀为可复用构建 Skill。',
    highlights: [
      '7 张结构化表作单一真相源，0 金额编造',
      '消除 5 处历史口径冲突，官方样例精确复现',
      '接入定时汇率同步 + 180 条历史 ±15% 偏离预警',
    ],
    tags: ['Multi-Agent SOP', 'Tool Use', 'Python 算价引擎', 'openpyxl / fpdf2', 'Skill 工程化'],
    actionAnchor: '#quote-sandbox',
    actionLabel: '体验算价审计沙盒',
    detail: {
      problem:
        '服装外贸报价依赖老师傅经验与多张散落 Excel，面料/辅料/工价/小单加价口径冲突频发，新人无法独立报价，直接让 LLM 算钱又存在严重金额幻觉。',
      architecture: [
        '数据层：7 张结构化知识表（面料/辅料/工价/款式模板/规则/术语/历史报价）',
        '编排层：「主理人编排官 + 报价引导员 + 报价专家」三角色 SOP 协作，铁律防跳步',
        '引擎层：单一真相源 Python 确定性算价引擎，六模块成本 + 小单快反加价 + 汇率换算',
        '审计与输出层：「公式 → 代入 → 结果」透明展开 + 中英双语 Excel/PDF 自动生成 + ±15% 历史偏离预警',
      ],
      keyDecision:
        '核心原则「让 LLM 可靠地算钱」：报价数据是精确值，刻意不使用向量 RAG，而采用提示词锁定款式清单 + 工具调用按编号精确查表，配合引擎兜底与历史预警构成三道防线。',
    },
  },
  {
    id: 'thesis-bi',
    code: 'LAB.03',
    category: ['fullstack', 'ai-dev'],
    categoryLabel: '全栈数仓 & MCP',
    period: '2026.10 – 2026.12 · 毕业设计',
    title: '制造业经营数据分析与归因系统',
    subtitle: '统一指标语义层 + 双视图闭合归因 + MCP 业务工具封装',
    summary:
      '基于 PostgreSQL 16 + pgvector 打造六层数仓与版本化指标语义层，融合受限自然语言多轮分析、七项指标三级闭合归因、规则 RAG 与标准化 MCP 工具，配套 Vue 3 / ECharts 前端。',
    highlights: [
      'src/ods/dwd/meta/ads/rag 六层数仓 + 小时级增量 ETL',
      '7 项指标 + 31 维度白名单，参数化 SQL 防注入与幻觉',
      '总体/维度并列双视图各自闭合 + MCP 现场可调用',
    ],
    tags: ['PostgreSQL 16 + pgvector', 'FastAPI', '指标语义层', '闭合归因', 'MCP', 'Vue 3 + ECharts', 'Playwright'],
    actionAnchor: '#fde-showcase',
    actionLabel: '查看数仓与归因架构',
    detail: {
      problem:
        '制造业经营分析普遍存在“同一指标多张报表对不上”“只看波动不知原因”“LLM 直连数据库写错 SQL 绕开业务口径”三大难题。',
      architecture: [
        '数据仓库：PG16 + pgvector 六 schema（约 1 万单 / 2~3 万行明细，应用只读与 ETL 写账户严格物理隔离）',
        '指标语义层：版本化指标定义 + 31 条维度白名单，白名单表达式编译为参数化 SQL，禁止 eval 与任意 SQL',
        '闭合归因引擎：7 项核心指标三级归因，总体视图（分子/分母效应）与维度视图（组内/结构效应）各自闭合、禁跨视图相加',
        '服务与集成层：FastAPI + Pydantic + MCP 业务工具封装 + Vue 3 / ECharts 前端 + 四路一致性校验 / pytest / Playwright E2E',
      ],
      keyDecision:
        '坚持“同一个指标只有一个数”：看板、自然语言多轮分析、归因引擎与 MCP 工具全部共用同一套指标语义层与 ADS 观测表，从架构根源消除口径漂移。',
    },
  },
  {
    id: 'fde-suite',
    code: 'LAB.04',
    category: ['fde'],
    categoryLabel: 'B 端 FDE 交付实战',
    period: '2026.08 – 2026.12 · 实战沉淀',
    title: 'B 端多行业 AI 交付套件（脱敏）',
    subtitle: '科创投资尽调 · 财务 AI 工作台 · 制造 ERP 订单风险预警',
    summary:
      '在 FDE 现场交付中将高频企业痛点沉淀为可复用 Agent Skills：前台一页纸交互看板直给决策结论，后台可溯源证据台账与硬性校验闸口守住业务底线。',
    highlights: [
      '投资尽调：6 源并发取数 + A/B/C/D 分级证据台账',
      '财务工作台：RapidOCR + 10 行利润勾稽，纯计算 <10s',
      '制造风险预警：verification.passed 硬闸口 + 离线 ECharts',
    ],
    tags: ['Agent Skills', '多源并发', 'RapidOCR', 'pdfplumber', '验证闸口', '离线 HTML 看板'],
    actionAnchor: '#fde-showcase',
    actionLabel: '预览 4 套脱敏交付成品',
    detail: {
      problem:
        'B 端客户不关心“你调了哪个大模型”，只关心交付物能不能直接投屏汇报、数据出错谁担责、以及流程能不能稳定复现交接。',
      architecture: [
        '智能尽调决策卡：前台一页纸 HTML 决策卡（八维锚定评分）+ 后台每分挂台账编号的证据台账，跑通上市/未上市双链路',
        '财务 AI 工作台 v2：RapidOCR 真识别发票 + openpyxl 利润 10 行闭合勾稽 + pdfplumber 合同规则审查，跳过无效探测提速至 <10s',
        'ERP 订单交付风险预警 Skill：自动映射字段、规则分级跟催清单，内置 verification.passed 硬性校验闸口（不通过拒绝生成交付物）',
      ],
      keyDecision:
        '所有 B 端交付均内置“验证闸口 + 人工复核边界声明”，杜绝“AI 悄悄跳过校验出假数”的致命交付风险。',
    },
  },
  {
    id: 'echo-daily',
    code: 'LAB.05',
    category: ['app', 'fullstack'],
    categoryLabel: '独立 Side Project',
    period: '2026.12 · 独立全栈',
    title: 'EchoDaily · 全天候个人记忆 AI Agent',
    subtitle: 'React Native (Expo) + FastAPI 端云协同多模态语音伴侣',
    summary:
      '独立设计并开发的 iOS 液态玻璃风格全天候对话伴侣 App，打通端侧静音过滤与阅后即焚、定时云端 ASR、DeepSeek 私人记忆问答、语音同传及夜间声学睡眠监测。',
    highlights: [
      'React Native + TypeScript + FastAPI + SQLAlchemy',
      'GitHub Actions 免 Mac 云端自动构建独立 iOS .ipa',
      'Docker / Render + Cloudflare Tunnel 4G/5G 实时访问',
    ],
    tags: ['React Native (Expo)', 'TypeScript', 'FastAPI', 'DeepSeek', 'ASR', 'Docker', 'GitHub Actions'],
    actionAnchor: '#experience',
    actionLabel: '查看完整技术栈与履历',
    detail: {
      problem:
        '日常大量会议与碎片对话难以沉淀为可检索的个人记忆，且市面录音工具缺乏隐私阅后即焚机制与端云协同轻量化部署能力。',
      architecture: [
        '移动端（Expo / React Native）：锁屏全天候后台录音、端侧静音过滤、语音同传、低功耗夜间鼾声/梦话监测',
        '后端服务（FastAPI + SQLAlchemy）：定时切片上传、硅基流动 ASR 转写、DeepSeek 私人记忆对话窗口、原始音频阅后即焚',
        '工程交付：GitHub Actions 自动化编译独立 iOS .ipa（无需 Mac），支持 Docker 容器与 Cloudflare Tunnel 公网穿透',
      ],
      keyDecision:
        '将后端 API 地址与鉴权 Token 做成 App 内动态可配置项，一次打包即可在本地隧道、Render 云端与私有轻量服务器间无缝切换。',
    },
  },
]

export const RAG_ALPHA_SWEEP: AlphaPoint[] = [
  { alpha: 0.66, hit: 99.01, mrr: 0.7449, easyMrr: 0.7361, hardMrr: 0.7765 },
  { alpha: 0.67, hit: 99.01, mrr: 0.7449, easyMrr: 0.7361, hardMrr: 0.7765 },
  { alpha: 0.68, hit: 99.01, mrr: 0.7449, easyMrr: 0.7361, hardMrr: 0.7765 },
  { alpha: 0.69, hit: 99.01, mrr: 0.7498, easyMrr: 0.7424, hardMrr: 0.7765 },
  { alpha: 0.70, hit: 99.01, mrr: 0.7498, easyMrr: 0.7424, hardMrr: 0.7765, optimal: true },
  { alpha: 0.71, hit: 99.01, mrr: 0.7441, easyMrr: 0.7414, hardMrr: 0.7538, cliff: true },
  { alpha: 0.72, hit: 99.01, mrr: 0.7457, easyMrr: 0.7435, hardMrr: 0.7538 },
  { alpha: 0.73, hit: 99.01, mrr: 0.7457, easyMrr: 0.7435, hardMrr: 0.7538 },
  { alpha: 0.74, hit: 99.01, mrr: 0.7490, easyMrr: 0.7477, hardMrr: 0.7538 },
  { alpha: 0.75, hit: 99.01, mrr: 0.7490, easyMrr: 0.7477, hardMrr: 0.7538 },
  { alpha: 0.76, hit: 99.01, mrr: 0.7490, easyMrr: 0.7477, hardMrr: 0.7538 },
]

export const RAG_ABLATION_BARS = [
  { name: '单模型 bge-reranker-v2-m3', hardMrr: 0.678, easyHit: 100.0, tag: '基线：字面强、语义弱', type: 'base' as const },
  { name: '查询扩展 (Multi-Query / HyDE)', hardMrr: 0.635, easyHit: 96.2, tag: '证伪：同构年报稀释公司信号', type: 'negative' as const },
  { name: '单模型 Qwen3-Reranker-0.6B', hardMrr: 0.741, easyHit: 97.5, tag: '语义强，但 Easy 召回略掉', type: 'mid' as const },
  { name: '双模型 z-score Ensemble (α=0.70)', hardMrr: 0.777, easyHit: 100.0, tag: '最优：互补增益 +0.099 (+14.6%)', type: 'best' as const },
]

export const RAG_CODE_SNIPPETS: Record<'rrf' | 'parent' | 'bigram', string> = {
  rrf: `def rrf(rank_lists: list[list[str]], k: int = 60) -> list[tuple[str, float]]:
    """无量纲排名融合：规避向量相似度(0~1)与BM25无上界分数的量纲差异"""
    scores: dict[str, float] = {}
    for ranks in rank_lists:
        for rank, doc_id in enumerate(ranks, start=1):
            scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    return sorted(scores.items(), key=lambda x: x[1], reverse=True)`,
  parent: `for cid, sc in ranked:  # 精排后的子块序列 (300字索引)
    child = self.ix.get_child(cid)
    pid = child["parent_id"]
    if pid in seen:     # 同一父块只保留得分最高的命中，防止浪费上下文预算
        continue
    seen.add(pid)
    parent = self.ix.get_parent(pid)  # O(1) 查表回捞 1000字完整父块
    evidences.append({"parent_text": parent["text"], "snippet": child["text"], "score": sc})`,
  bigram: `def tokenize(text: str) -> list[str]:
    """零依赖中文 bigram 滑窗：对年报专有名词/型号更鲁棒，召回优先"""
    t = re.sub(r"\\s+", "", text)
    return [t[i : i + 2] for i in range(len(t) - 1)]`,
}

export const QUOTE_STYLES: Record<'T-180' | 'H-320' | 'P-220', QuoteStyleSpec> = {
  'T-180': {
    code: 'STY-T180',
    name: '180g 精梳纯棉圆领 T 恤（官方校验样例）',
    fabric: 5.4,
    trim: 1.15,
    labor: 3.8,
    craftBase: 0.95,
    packLoss: 1.2,
    histAvg: 18.1,
  },
  'H-320': {
    code: 'STY-H320',
    name: '320g 重磅毛圈落肩连帽卫衣',
    fabric: 19.6,
    trim: 4.2,
    labor: 11.5,
    craftBase: 2.8,
    packLoss: 2.4,
    histAvg: 57.5,
  },
  'P-220': {
    code: 'STY-P220',
    name: '220g 珠地网眼商务翻领 Polo 衫',
    fabric: 11.2,
    trim: 3.1,
    labor: 7.4,
    craftBase: 1.9,
    packLoss: 1.6,
    histAvg: 36.2,
  },
}

export const TIMELINE = [
  {
    period: '2026.08 – 2026.12',
    org: '前沿部署工程师（FDE）实习生',
    role: 'AI 解决方案与 B 端现场交付',
    badge: '客户现场交付 · Skill 工程化',
    points: [
      '深入制造、科创投资、财务及政企场景完成需求调研、验收口径对齐与 POC 交付（一页纸决策看板 HTML、可溯源证据台账、多表 Excel/PDF）。',
      '将财务关账、智能尽调、ERP 交付风险预警等高频流程沉淀为标准化 Agent Skills；通过跳过无效探测与预提取优化，将财务 9 类交付物链路从 ~20 分钟压缩至纯计算 <10 秒。',
      '参与客户应用侧联调、ERP 接入部署方案编写与问题排查，输出操作手册与现场演练剧本，协同工程侧缩短闭环周期。',
    ],
  },
  {
    period: '2026.07 – 2026.08',
    org: 'AI 数据采集师实习生',
    role: '训练数据工程与自动化处理',
    badge: '数据工程 · 强化学习供给',
    points: [
      '使用 Python 编写自动化采集、预扫描与校验脚本，批量采集开源硬件社区 PCB/原理图工程数据，完成去重、路径规范化与缺失核对。',
      '在 Ubuntu 宿主机搭建 KiCad 10.0.4 与 pcbnew 批量处理链路，解决中文路径编码与 API 兼容问题，完成百余个 PCB 工程的自动化转换与单层 PDF 导出。',
    ],
  },
  {
    period: '2023.09 – 2027.06',
    org: '东莞城市学院',
    role: '计算机科学与技术（本科）',
    badge: 'CET-4 · WorkBuddy OPC 从业者',
    points: [
      '主修数据结构、操作系统、计算机网络、数据库系统原理、人工智能原理及应用、自然语言处理、计算机视觉、软件工程 UML。',
      '毕业设计独立完成《基于统一指标口径的制造业经营数据分析与归因系统》（PG16 + pgvector + FastAPI + MCP + Vue 3）。',
    ],
  },
]

export const SKILL_MATRIX = [
  {
    group: '大模型与智能体工程',
    items: ['Multi-Agent SOP 编排', 'Function Calling / Tool Use', 'MCP 业务工具封装', 'Prompt 边界约束与防幻觉', 'Agent Skills 工程化沉淀', 'WorkBuddy / Claude Code'],
  },
  {
    group: 'RAG 与评测归因',
    items: ['全链路白盒 RAG（无框架）', 'PyMuPDF 版面结构解析', '父子分块策略', 'BGE-M3 + BM25 RRF 融合', '双 Reranker z-score Ensemble', 'Golden Set / 消融归因'],
  },
  {
    group: '数据仓库与全栈开发',
    items: ['Python / FastAPI / Pydantic', 'PostgreSQL 16 + pgvector', '可执行版本化指标语义层', 'Vue 3 / ECharts', 'React Native (Expo) / TS', 'Docker / GitHub Actions / pytest'],
  },
  {
    group: 'FDE B 端现场交付',
    items: ['需求澄清与业务口径对齐', '确定性校验闸口设计', 'RapidOCR / pdfplumber / openpyxl', '离线单文件 HTML 看板', 'ERP 集成与部署交接文档', '客户现场 POC 演示'],
  },
]

export const COPILOT_PRESETS: CopilotPreset[] = [
  {
    q: '30 秒介绍一下你自己',
    keywords: ['介绍', '自己', '是谁', '背景', '定位', '优势'],
    a: '你好！我是李彦凯（2027 届计算机本科），主攻前沿部署工程师（FDE）与 AI 应用开发工程师两条线。核心标签是「把模糊业务需求交付为可验证的确定性 AI 系统」：既有制造/科创投资/财务/政企一线 B 端交付与 Skill 沉淀经验，也有白盒自研 RAG（99.0% Hit@5）、确定性算价多智能体与 PG16+MCP 全栈毕设的扎实工程底子。',
    ref: '#hero',
    refLabel: '查看核心指标',
  },
  {
    q: 'RAG 项目为什么不用 LangChain？',
    keywords: ['langchain', '框架', '自研', '白盒', 'rag'],
    a: '选型匹配任务边界。在年报客服问答中，我需要对 PyMuPDF 字号标题树解析、父子分块、BM25 中文 bigram 与 BGE-M3 的 RRF 融合、以及双 Reranker z-score 加权做逐层消融。全链路白盒自研避免了框架黑盒遮蔽调优空间，并让我通过落盘分数实现 α 离线秒级扫描（提速 2,700×），最终做到 Hit@5 99.0%、拒答 100%。',
    ref: '#rag-lab',
    refLabel: '打开 RAG 实验室',
  },
  {
    q: '怎么防止大模型在报价时编造金额？',
    keywords: ['报价', '编造', '幻觉', '算价', '金额', '确定性'],
    a: '坚持「LLM 负责理解交互，Python 确定性引擎负责算钱」三道防线：1）7 张结构化 Excel 表作单一真相源，锁定款式清单并按编号调工具查表；2）六模块成本 + 阶梯加价 + 汇率全在 Python 引擎透明计算（12.50 → 15.81 → 18.18 精确复现）；3）180 条历史报价自动归档，超 ±15% 触发偏离预警。',
    ref: '#quote-sandbox',
    refLabel: '体验算价沙盒',
  },
  {
    q: '讲一个你失败的实验和归因复盘',
    keywords: ['失败', '归因', '消融', '查询扩展', 'hyde', '坑'],
    a: '在 RAG 的 9 轮消融中，我尝试了多查询改写、HyDE 两步法、去章节前缀等查询扩展技巧，结果全线负收益。逐条归因 MISS 后发现：4 家公司年报结构高度同构，泛化召回出的大量话题级段落会在 RRF 投票中票数碾压精确段落，稀释公司信号。证伪后我果断转向 bge-reranker-v2-m3 + Qwen3-Reranker-0.6B 双模型互补 Ensemble，把 Hard MRR 从 0.678 拉到 0.777（+14.6%）。',
    ref: '#rag-lab',
    refLabel: '查看消融对比图',
  },
  {
    q: 'FDE 实习最硬核的交付和提效是什么？',
    keywords: ['fde', '实习', '财务', '尽调', '提效', '交付', '客户'],
    a: '在 FDE 实习期间（2026.08–2026.12），我重点把 Demo 变成客户敢验收的确定性交付件：财务 AI 工作台 v2 通过跳过无效探测、pdfplumber 预提取与串行防限流，将 9 类交付物从 ~20 分钟压至纯计算 <10 秒；科创投资尽调按「前台一页纸决策卡 + 后台 A/B/C/D 证据台账」双形态交付；制造 ERP 风险预警强制嵌入 verification.passed 硬闸口。',
    ref: '#fde-showcase',
    refLabel: '查看 FDE 交付展厅',
  },
  {
    q: '毕设里的指标语义层和 MCP 是怎么设计的？',
    keywords: ['毕设', '数仓', '语义层', 'mcp', '归因', 'postgresql', '全栈'],
    a: '毕设《制造业经营数据分析与归因系统》基于 PG16 + pgvector 搭建 src/ods/dwd/meta/ads/rag 六层数仓（读写账户物理隔离）。在 meta 层固化 7 项核心指标与 31 条维度白名单，白名单表达式编译为参数化 SQL；总体分子/分母效应与维度组内/结构效应双视图各自闭合，并将查询与归因能力封装为标准化 MCP 业务工具供外部 Agent 调用。',
    ref: '#fde-showcase',
    refLabel: '查看毕设架构',
  },
  {
    q: '为什么适合同时投 FDE 和 AI 应用开发？',
    keywords: ['匹配', '适合', '双线', '岗位', '竞争力', '招聘'],
    a: '因为我同时站在「懂业务交付」与「能写硬核工程」的交集上：投 FDE 岗，我熟悉客户调研、口径对齐、POC 原型、脱敏看板交付与运维交接；投 AI 应用开发，我能独立写出白盒 RAG、评测消融流水线、确定性算价引擎、PG16+FastAPI+Vue3 全栈与 MCP 工具封装。',
    ref: '#experience',
    refLabel: '查看完整履历',
  },
]

export const FAQ_ACCORDION_ITEMS = COPILOT_PRESETS.map((p, idx) => ({
  value: `faq-${idx}`,
  title: p.q,
  content: p.a,
}))
