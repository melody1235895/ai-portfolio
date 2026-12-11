<script setup lang="ts">
import { GlassSelect, GlassSwitch } from '@thegw/liquidglass-vue'
import { computed, ref } from 'vue'
import { QUOTE_STYLES } from '../data/portfolio'

defineProps<{
  isDark: boolean
}>()

const styleKey = ref<string | null>('T-180')
const qtyKey = ref<string | null>('official')
const craftVal = ref<string | null>('0')
const isUsd = ref(false)

const styleOptions = [
  { value: 'T-180', label: 'STY-T180 · 180g 纯棉 T 恤（官方样例）' },
  { value: 'H-320', label: 'STY-H320 · 320g 重磅连帽卫衣' },
  { value: 'P-220', label: 'STY-P220 · 220g 商务 Polo 衫' },
]

const qtyOptions = [
  { value: 'official', label: '标准校验批次 · 200 件' },
  { value: 'small', label: '小单快反 · 50 件 (+38%)' },
  { value: 'mid', label: '常规中单 · 500 件' },
  { value: 'bulk', label: '外贸大单 · 2,000 件' },
]

const craftOptions = [
  { value: '0', label: '标准基础工艺 (+¥0.00)' },
  { value: '2.5', label: '胸前高密刺绣 (+¥2.50)' },
  { value: '4.2', label: '前后双面数码直喷 (+¥4.20)' },
  { value: '6.8', label: '重工水洗做旧 + 绣花 (+¥6.80)' },
]

const tierMap: Record<string, { label: string; mult: number; margin: number }> = {
  official: { label: '200 件（标准校验批次）', mult: 1.2648, margin: 1.149905 },
  small: { label: '50 件（小单快反 +38%）', mult: 1.38, margin: 1.15 },
  mid: { label: '500 件（常规中单）', mult: 1.18, margin: 1.15 },
  bulk: { label: '2,000 件（外贸大单）', mult: 1.1, margin: 1.12 },
}

const calc = computed(() => {
  const st = QUOTE_STYLES[(styleKey.value as keyof typeof QUOTE_STYLES) || 'T-180']
  const craftExtra = Number(craftVal.value ?? 0)
  const tier = tierMap[qtyKey.value ?? 'official'] ?? tierMap.official
  const baseCost = +(st.fabric + st.trim + st.labor + st.craftBase + craftExtra + st.packLoss).toFixed(2)
  const tierCost = +(baseCost * tier.mult).toFixed(2)
  const finalCny = +(tierCost * tier.margin).toFixed(2)
  const finalUsd = +(finalCny / 7.18).toFixed(2)
  const devPct = +(((finalCny - st.histAvg) / st.histAvg) * 100).toFixed(1)
  return { st, craftExtra, tier, baseCost, tierCost, finalCny, finalUsd, devPct, isWarn: Math.abs(devPct) > 15 }
})

function resetOfficial() {
  styleKey.value = 'T-180'
  qtyKey.value = 'official'
  craftVal.value = '0'
  isUsd.value = false
}
</script>

<template>
  <section id="quote-sandbox" class="scroll-mt-20 py-14">
    <div class="mx-auto max-w-6xl px-5">
      <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div class="mono mb-1 text-xs font-semibold tracking-widest text-[#1d6dcd] dark:text-sky-300">
            03 / DETERMINISTIC QUOTATION AGENT
          </div>
          <h2 class="text-2xl font-semibold tracking-tight sm:text-3xl">服装外贸算价智能体 · 透明审计台</h2>
          <p class="mt-1 text-sm opacity-75">
            LLM 只负责交互与参数澄清，所有金额强制走 Python 单一引擎查表计算，每步公式可审计，超 ±15% 自动预警。
          </p>
        </div>

        <button type="button" class="lg-pill-btn" @click="resetOfficial">
          一键复现官方校验样例 12.50 → 15.81 → 18.18
        </button>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <!-- Left: Liquid Glass Controls + Multi-Agent SOP Trace -->
        <div class="lg-panel space-y-4 p-5 sm:p-6">
          <div>
            <h3 class="text-base font-semibold">询价参数输入（锁定 7 张结构化表）</h3>
            <p class="mt-0.5 text-xs opacity-65">强制从知识库编号取值，彻底杜绝大模型凭感觉报数</p>
          </div>

          <div class="grid grid-cols-1 gap-3.5">
            <GlassSelect
              v-model="styleKey"
              label="款式编号（单一真相源）"
              :options="styleOptions"
              class="[&>div]:w-full"
            />

            <div class="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <GlassSelect
                v-model="qtyKey"
                label="订单批次（阶梯系数）"
                :options="qtyOptions"
                class="[&>div]:w-full"
              />
              <GlassSelect
                v-model="craftVal"
                label="附加工艺（查工价表）"
                :options="craftOptions"
                class="[&>div]:w-full"
              />
            </div>
          </div>

          <div class="rounded-2xl border border-black/8 bg-black/[0.025] px-4 py-2.5 dark:border-white/10 dark:bg-white/[0.04]">
            <GlassSwitch
              v-model="isUsd"
              label="输出 USD 外贸双语报价（实时汇率 7.18）"
              :theme="isDark ? 'dark' : 'light'"
              size="md"
            />
          </div>

          <!-- 3-Role SOP Execution Trace -->
          <div class="space-y-2 pt-1 text-xs">
            <div class="flex items-start gap-2.5 rounded-xl border border-black/8 bg-white/45 px-3 py-2 dark:border-white/10 dark:bg-white/[0.04]">
              <span class="mono shrink-0 rounded-md bg-[#1d6dcd]/12 px-2 py-0.5 text-[11px] font-semibold text-[#1d6dcd] dark:text-sky-300">编排官</span>
              <span class="opacity-85">锁定 SOP 铁律：禁用自由估价，派发选款核验 → 确定性引擎 → 偏离审计。</span>
            </div>
            <div class="flex items-start gap-2.5 rounded-xl border border-black/8 bg-white/45 px-3 py-2 dark:border-white/10 dark:bg-white/[0.04]">
              <span class="mono shrink-0 rounded-md bg-[#1d6dcd]/12 px-2 py-0.5 text-[11px] font-semibold text-[#1d6dcd] dark:text-sky-300">引导员</span>
              <span class="opacity-85">命中款式库 {{ calc.st.code }}，批次「{{ calc.tier.label }}」，工艺 +¥{{ calc.craftExtra.toFixed(2) }}。</span>
            </div>
            <div class="flex items-start gap-2.5 rounded-xl border border-black/8 bg-white/45 px-3 py-2 dark:border-white/10 dark:bg-white/[0.04]">
              <span class="mono shrink-0 rounded-md bg-[#1d6dcd]/12 px-2 py-0.5 text-[11px] font-semibold text-[#1d6dcd] dark:text-sky-300">报价专家</span>
              <span class="mono opacity-85">Python 引擎查 7 表：base={{ calc.baseCost.toFixed(2) }} → step2={{ calc.tierCost.toFixed(2) }} → final={{ calc.finalCny.toFixed(2) }}</span>
            </div>
          </div>
        </div>

        <!-- Right: 6-Module Audit Table -->
        <div class="lg-panel flex flex-col justify-between p-5 sm:p-6">
          <div>
            <div class="mb-3 flex items-baseline justify-between gap-2">
              <h3 class="text-base font-semibold">六模块公式审计单</h3>
              <span class="mono text-[11px] opacity-60">FORMULA → SUBSTITUTION → RESULT</span>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full border-collapse text-xs">
                <thead>
                  <tr class="border-b border-black/10 text-left opacity-60 dark:border-white/12">
                    <th class="py-2 pr-2 font-medium">核算模块</th>
                    <th class="py-2 pr-2 font-medium">知识库查表口径</th>
                    <th class="py-2 text-right font-medium">金额 (CNY)</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-black/6 dark:divide-white/8">
                  <tr>
                    <td class="py-2.5 pr-2 font-medium">01 面料成本</td>
                    <td class="py-2.5 pr-2 opacity-75">《面料单价表》按克重/幅宽单耗</td>
                    <td class="mono py-2.5 text-right font-semibold">¥{{ calc.st.fabric.toFixed(2) }}</td>
                  </tr>
                  <tr>
                    <td class="py-2.5 pr-2 font-medium">02 辅料成本</td>
                    <td class="py-2.5 pr-2 opacity-75">《辅料表》（织带/领标/拉链/钮扣）</td>
                    <td class="mono py-2.5 text-right font-semibold">¥{{ calc.st.trim.toFixed(2) }}</td>
                  </tr>
                  <tr>
                    <td class="py-2.5 pr-2 font-medium">03 车缝工价</td>
                    <td class="py-2.5 pr-2 opacity-75">《标准工价表》按款式工序核定</td>
                    <td class="mono py-2.5 text-right font-semibold">¥{{ calc.st.labor.toFixed(2) }}</td>
                  </tr>
                  <tr>
                    <td class="py-2.5 pr-2 font-medium">04 印绣花工艺</td>
                    <td class="py-2.5 pr-2 opacity-75">基础 ¥{{ calc.st.craftBase.toFixed(2) }} + 附加 ¥{{ calc.craftExtra.toFixed(2) }}</td>
                    <td class="mono py-2.5 text-right font-semibold">¥{{ (calc.st.craftBase + calc.craftExtra).toFixed(2) }}</td>
                  </tr>
                  <tr>
                    <td class="py-2.5 pr-2 font-medium">05 包装损耗</td>
                    <td class="py-2.5 pr-2 opacity-75">《包材损耗规则表》固定口径</td>
                    <td class="mono py-2.5 text-right font-semibold">¥{{ calc.st.packLoss.toFixed(2) }}</td>
                  </tr>
                  <tr>
                    <td class="py-2.5 pr-2 font-semibold">06 梯级与利润</td>
                    <td class="py-2.5 pr-2 opacity-75">× {{ calc.tier.mult }} × {{ calc.tier.margin.toFixed(2) }}</td>
                    <td class="mono py-2.5 text-right font-bold text-[#1d6dcd] dark:text-sky-300">¥{{ calc.finalCny.toFixed(2) }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#1d6dcd]/25 bg-[#1d6dcd]/10 px-4 py-3">
            <div>
              <div class="text-[11px] opacity-75">确定性三段演进（基础成本 → 阶梯含工费 → 含利报价）</div>
              <div class="mono mt-0.5 text-base font-bold sm:text-lg">
                ¥{{ calc.baseCost.toFixed(2) }} → ¥{{ calc.tierCost.toFixed(2) }} → ¥{{ calc.finalCny.toFixed(2) }}
                <span v-if="isUsd" class="text-[#1d6dcd] dark:text-sky-300"> / ${{ calc.finalUsd.toFixed(2) }} USD</span>
              </div>
            </div>
            <span
              class="mono rounded-full px-3 py-1 text-xs font-semibold"
              :class="
                calc.isWarn
                  ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                  : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              "
            >
              {{ calc.isWarn ? `⚠ 偏离 ${calc.devPct > 0 ? '+' : ''}${calc.devPct}% · 触发复核` : `✓ 偏离 ${calc.devPct > 0 ? '+' : ''}${calc.devPct}% · 正常区间` }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
