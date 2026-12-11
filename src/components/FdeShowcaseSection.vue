<script setup lang="ts">
import { GlassTabs } from '@thegw/liquidglass-vue'
import { ref } from 'vue'
import { RIBBON_ROWS } from '../data/portfolio'

const showcaseOptions = [
  { value: 'dd', label: '01 投资尽调卡' },
  { value: 'finance', label: '02 财务工作台 v2' },
  { value: 'erp', label: '03 ERP 交付风险' },
  { value: 'thesis', label: '04 毕设数仓 + MCP' },
]

const activeTab = ref<string | null>('dd')

const ddRubric = [
  ['技术壁垒与专利', 88],
  ['核心赛道景气度', 85],
  ['财务营收质量', 82],
  ['股权治理清晰度', 90],
  ['合规与涉诉风险', 78],
  ['估值安全边际', 74],
] as const

const financeTasks = [
  ['发票报销', 'RapidOCR 5 张识别 + 判重置信度', '~5s'],
  ['报表分析', 'openpyxl 直读 + 10 行勾稽 + ±10% 异常', '<1s'],
  ['预算编制', '4 部门表动态换算 + 科目映射表', '<1s'],
  ['合同审核', 'pdfplumber 预提取 + 规则条款标色', '<1s'],
  ['经营看板', '12 月口径重算 + 内联 SVG 趋势图', '<1s'],
] as const

const warehouseLayers = [
  ['SRC', '14 上游表 · ~1 万订单'],
  ['ODS', '批次审计层 · 小时级增量'],
  ['DWD', '7 维 + 10 事实 · 多原因关联'],
  ['META', '7 指标 + 31 维 · 版本语义层'],
  ['ADS', '预聚合观测 · __ALL__ 哨兵'],
  ['RAG / MCP', 'pgvector 1024d · 标准化工具'],
] as const
</script>

<template>
  <section id="fde-showcase" class="relative isolate scroll-mt-20 overflow-hidden py-14">
    <div class="mx-auto max-w-6xl px-5">
      <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div class="mono mb-1 text-xs font-semibold tracking-widest text-[#1d6dcd] dark:text-sky-300">
            04 / ENTERPRISE FDE DELIVERABLES
          </div>
          <h2 class="text-2xl font-semibold tracking-tight sm:text-3xl">B 端现场交付成品展厅（严格脱敏）</h2>
        </div>

        <GlassTabs v-model="activeTab" :options="showcaseOptions" label="切换交付成品" size="md" />
      </div>

      <!-- Static optical color band behind LiquidGlass showcase panel (zero continuous repaint cost) -->
      <div class="relative overflow-hidden rounded-[32px] p-3 sm:p-5">
        <div class="static-ribbons opacity-55 dark:opacity-40" aria-hidden="true">
          <div v-for="(row, rIdx) in RIBBON_ROWS" :key="rIdx" class="ribbon-track">
            <span v-for="color in row" :key="color" :style="{ backgroundColor: color }" />
          </div>
        </div>

        <div class="lg-panel p-5 sm:p-7">
          <!-- 01: Investment DD Decision Card -->
          <div v-if="activeTab === 'dd'" class="space-y-4">
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 class="text-lg font-semibold">某精密电子制造标的 · 一页纸智能尽调决策卡（脱敏）</h3>
                <p class="mt-0.5 text-xs opacity-75">前台 5 秒呈递结论，后台证据台账逐条溯源，服务国资/科创投尽职合规留痕</p>
              </div>
              <span class="mono rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                立项建议 · 82 / 100
              </span>
            </div>

            <div class="mono grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div class="rounded-2xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                <div class="text-[11px] opacity-60">六源覆盖度</div>
                <div class="mt-0.5 text-lg font-bold text-emerald-600 dark:text-emerald-400">6 / 6</div>
              </div>
              <div class="rounded-2xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                <div class="text-[11px] opacity-60">A 级双源互证</div>
                <div class="mt-0.5 text-lg font-bold text-[#1d6dcd] dark:text-sky-300">13 条</div>
              </div>
              <div class="rounded-2xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                <div class="text-[11px] opacity-60">B 级权威单源</div>
                <div class="mt-0.5 text-lg font-bold">21 条</div>
              </div>
              <div class="rounded-2xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                <div class="text-[11px] opacity-60">C 级待现场核验</div>
                <div class="mt-0.5 text-lg font-bold text-amber-600 dark:text-amber-300">3 条</div>
              </div>
            </div>

            <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div class="rounded-2xl border border-black/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h4 class="mb-3 flex justify-between text-xs font-semibold">
                  <span>八维锚定评分（每分绑定台账编号）</span>
                  <span class="mono text-[#1d6dcd] dark:text-sky-300">ANCHORED</span>
                </h4>
                <div v-for="[k, v] in ddRubric" :key="k" class="mb-2 grid grid-cols-[105px_1fr_32px] items-center gap-2 text-xs">
                  <span class="opacity-85">{{ k }}</span>
                  <div class="h-1.5 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                    <div class="h-full rounded-full bg-gradient-to-r from-[#256cf1] to-sky-400" :style="{ width: `${v}%` }" />
                  </div>
                  <span class="mono text-right font-semibold">{{ v }}</span>
                </div>
              </div>

              <div class="rounded-2xl border border-black/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h4 class="mb-3 flex justify-between text-xs font-semibold">
                  <span>反方论证与合规闸口</span>
                  <span class="mono opacity-60">DEVIL'S ADVOCATE</span>
                </h4>
                <ul class="space-y-2 text-xs leading-relaxed opacity-85">
                  <li><strong>[CLM-019 · C级]</strong> 前五大客户集中度偏高，需在现场访谈核验框架协议续签条款。</li>
                  <li><strong>[CLM-028 · B级]</strong> 新建产线资本开支放大，建议测算产能爬坡不及预期时的现金流承压边界。</li>
                  <li><strong>[合规闸口]</strong> 关键主体状态、高管与重大诉讼若缺官方/公告源，强制降级进入「待核实」，禁止编造。</li>
                </ul>
              </div>
            </div>

            <div class="mono flex flex-wrap justify-between gap-2 rounded-xl bg-emerald-500/12 px-3.5 py-2 text-[11px] font-medium text-emerald-800 dark:text-emerald-200">
              <span>✓ 已固化为 Skill (dd-decision-card) · 支持 5 家批量 6 分钟体检 + 每周一 09:00 定时巡检</span>
              <span>A/B/C/D VERIFIED</span>
            </div>
          </div>

          <!-- 02: Finance Workbench v2 -->
          <div v-else-if="activeTab === 'finance'" class="space-y-4">
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 class="text-lg font-semibold">财务 AI 工作台 v2 · 五大场景全量实测（脱敏）</h3>
                <p class="mt-0.5 text-xs opacity-75">跳过无效探测 + pdfplumber 预提取 + 串行错峰调度，原 ~20 分钟链路压至纯计算 &lt;10 秒</p>
              </div>
              <span class="mono rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                9 / 9 交付物通过勾稽
              </span>
            </div>

            <div class="mono grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div class="rounded-2xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                <div class="text-[11px] opacity-60">年度模拟收入</div>
                <div class="mt-0.5 text-lg font-bold text-[#1d6dcd] dark:text-sky-300">¥1,490.1 万</div>
              </div>
              <div class="rounded-2xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                <div class="text-[11px] opacity-60">年度净利润</div>
                <div class="mt-0.5 text-lg font-bold text-emerald-600 dark:text-emerald-400">¥349.8 万</div>
              </div>
              <div class="rounded-2xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                <div class="text-[11px] opacity-60">纯计算耗时</div>
                <div class="mt-0.5 text-lg font-bold text-emerald-600 dark:text-emerald-400">~8 秒</div>
              </div>
              <div class="rounded-2xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                <div class="text-[11px] opacity-60">利润勾稽闭合</div>
                <div class="mt-0.5 text-lg font-bold">10 / 10 行</div>
              </div>
            </div>

            <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div class="rounded-2xl border border-black/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h4 class="mb-2 text-xs font-semibold">五大子任务实测耗时</h4>
                <table class="w-full text-xs">
                  <tbody class="divide-y divide-black/6 dark:divide-white/8">
                    <tr v-for="[task, chain, time] in financeTasks" :key="task">
                      <td class="py-1.5 pr-2 font-medium">{{ task }}</td>
                      <td class="py-1.5 pr-2 opacity-75">{{ chain }}</td>
                      <td class="mono py-1.5 text-right font-semibold">{{ time }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div class="rounded-2xl border border-black/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h4 class="mb-2 text-xs font-semibold">v1 → v2 工程排雷实录</h4>
                <ul class="space-y-2 text-xs leading-relaxed opacity-85">
                  <li><strong>剔除伪造埋点：</strong>v1 发票05被硬编码，v2 经 RapidOCR 真识别出 ¥215.50，修正总额至 ¥2,460.50。</li>
                  <li><strong>修复口径漂移：</strong>发现源表“毛利率”实为净利率，按标准口径重算并双指标声明。</li>
                  <li><strong>修正异常指标：</strong>改用利润环比精准定位 2 月（-45.0%）与 10 月（-44.4%）骤降节点。</li>
                </ul>
              </div>
            </div>

            <div class="mono flex flex-wrap justify-between gap-2 rounded-xl bg-emerald-500/12 px-3.5 py-2 text-[11px] font-medium text-emerald-800 dark:text-emerald-200">
              <span>⚠ 全部 9 类交付物均自动注入「需财务/法务复核」警示边界，绝不自动付款</span>
              <span>ZERO 429 RETRIES</span>
            </div>
          </div>

          <!-- 03: Manufacturing ERP Risk Skill -->
          <div v-else-if="activeTab === 'erp'" class="space-y-4">
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 class="text-lg font-semibold">制造业 ERP 订单交付风险预警 Skill（v1.5.0）</h3>
                <p class="mt-0.5 text-xs opacity-75">自动映射 ERP 字段、剔除合计行、按销售单号去重计算交期风险，严禁 AI 心算与编造日期</p>
              </div>
              <span class="mono rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                verification.passed = TRUE
              </span>
            </div>

            <div class="mono grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div class="rounded-2xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                <div class="text-[11px] opacity-60">已逾期未交</div>
                <div class="mt-0.5 text-lg font-bold text-rose-500">12 单</div>
              </div>
              <div class="rounded-2xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                <div class="text-[11px] opacity-60">今日到期急催</div>
                <div class="mt-0.5 text-lg font-bold text-amber-600 dark:text-amber-300">6 单</div>
              </div>
              <div class="rounded-2xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                <div class="text-[11px] opacity-60">1–3 天高风险</div>
                <div class="mt-0.5 text-lg font-bold text-[#1d6dcd] dark:text-sky-300">19 单</div>
              </div>
              <div class="rounded-2xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                <div class="text-[11px] opacity-60">数据异常待核</div>
                <div class="mt-0.5 text-lg font-bold">4 条</div>
              </div>
            </div>

            <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div class="rounded-2xl border border-black/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h4 class="mb-2 text-xs font-semibold">硬性验证闸口与两件套交付</h4>
                <ul class="space-y-2 text-xs leading-relaxed opacity-85">
                  <li>全部数量汇总、天数与去重统计强制由 <code class="mono">delivery_risk_calc.py</code> 输出结构化 JSON。</li>
                  <li>校验锚点合计行与明细汇总，<code class="mono">verification.passed == false</code> 时拒绝渲染报告。</li>
                  <li>默认输出 Excel 五表 + 内联 <code class="mono">echarts.min.js</code> 离线单文件 HTML 看板。</li>
                </ul>
              </div>
              <div class="rounded-2xl border border-black/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h4 class="mb-2 text-xs font-semibold">新鲜度检测与停止边界</h4>
                <ul class="space-y-2 text-xs leading-relaxed opacity-85">
                  <li>分析基准日与数据最新订单日期相差超过 7 天时，强制输出快照过期提醒。</li>
                  <li>缺失销售单号/数量/交期任意两个核心字段即主动停止，绝不硬算。</li>
                  <li>支持完整报告模式与快问模式双路由。</li>
                </ul>
              </div>
            </div>

            <div class="mono flex flex-wrap justify-between gap-2 rounded-xl bg-emerald-500/12 px-3.5 py-2 text-[11px] font-medium text-emerald-800 dark:text-emerald-200">
              <span>✓ 已封装为便携 Skill 包 · 工厂跟单员拖入 ERP Excel 秒出跟催清单</span>
              <span>OFFLINE ECHARTS READY</span>
            </div>
          </div>

          <!-- 04: Thesis Semantic Warehouse & MCP -->
          <div v-else class="space-y-4">
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 class="text-lg font-semibold">毕业设计 · 基于统一指标口径的制造业经营分析与归因系统</h3>
                <p class="mt-0.5 text-xs opacity-75">统一指标语义层保证“同一个指标只有一个数”，并列双视图闭合归因回答“为什么变了”</p>
              </div>
              <span class="mono rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                4-WAY CONSISTENCY PASSED
              </span>
            </div>

            <div class="mono grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              <div
                v-for="[layer, desc] in warehouseLayers"
                :key="layer"
                class="rounded-2xl border border-[#1d6dcd]/20 bg-[#1d6dcd]/8 p-2.5 text-center"
              >
                <div class="text-xs font-bold text-[#1d6dcd] dark:text-sky-300">{{ layer }}</div>
                <div class="mt-1 text-[10px] leading-snug opacity-80">{{ desc }}</div>
              </div>
            </div>

            <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div class="rounded-2xl border border-black/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h4 class="mb-2 text-xs font-semibold">并列双视图闭合归因</h4>
                <ul class="space-y-2 text-xs leading-relaxed opacity-85">
                  <li>总体视图采用分子/分母效应分解，维度视图采用组内/结构效应分解，各自独立闭合、严禁跨视图相加。</li>
                  <li>白名单表达式编译为参数化 SQL，应用只读账户 <code class="mono">thesis_app</code> 与 ETL 写账户物理隔离。</li>
                </ul>
              </div>
              <div class="rounded-2xl border border-black/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h4 class="mb-2 text-xs font-semibold">工程验收闭环</h4>
                <ul class="space-y-2 text-xs leading-relaxed opacity-85">
                  <li>内置 21 个已知异常（7 指标 × 3）与 <code class="mono">ground_truth.json</code> 自动核验归因准确率。</li>
                  <li>FastAPI + Vue 3 / ECharts 全栈实现，配套 <code class="mono">pytest</code>、四路一致性脚本与 Playwright E2E 验收。</li>
                </ul>
              </div>
            </div>

            <div class="mono flex flex-wrap justify-between gap-2 rounded-xl bg-emerald-500/12 px-3.5 py-2 text-[11px] font-medium text-emerald-800 dark:text-emerald-200">
              <span>✓ 看板 / 受限多轮自然语言分析 / 归因引擎 / MCP 共用同一指标语义层</span>
              <span>READ-ONLY GUARDED</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
