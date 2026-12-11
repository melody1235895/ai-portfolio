<script setup lang="ts">
import { GlassSlider, GlassTabs } from '@thegw/liquidglass-vue'
import { computed, ref } from 'vue'
import { RAG_ABLATION_BARS, RAG_ALPHA_SWEEP, RAG_CODE_SNIPPETS } from '../data/portfolio'

defineProps<{
  isDark: boolean
}>()

const alphaIdx = ref(4) // 0.70 optimal
const activeCode = ref<string | null>('rrf')

const codeOptions = [
  { value: 'rrf', label: 'RRF 融合' },
  { value: 'parent', label: '父子回捞' },
  { value: 'bigram', label: '中文 Bigram' },
]

const currentPoint = computed(() => RAG_ALPHA_SWEEP[alphaIdx.value] ?? RAG_ALPHA_SWEEP[4])

const codeSnippet = computed(() => {
  const key = (activeCode.value as keyof typeof RAG_CODE_SNIPPETS) || 'rrf'
  return RAG_CODE_SNIPPETS[key]
})

// Chart coordinates
const SW = 540
const SH = 200
const padL = 46
const padR = 20
const padT = 22
const padB = 28
const minY = 0.725
const maxY = 0.788

function xPos(i: number) {
  return padL + (i / (RAG_ALPHA_SWEEP.length - 1)) * (SW - padL - padR)
}

function yPos(v: number) {
  return padT + ((maxY - v) / (maxY - minY)) * (SH - padT - padB)
}

const hardPath = computed(() =>
  RAG_ALPHA_SWEEP.map((p, i) => `${i === 0 ? 'M' : 'L'}${xPos(i).toFixed(1)},${yPos(p.hardMrr).toFixed(1)}`).join(' ')
)
const overallPath = computed(() =>
  RAG_ALPHA_SWEEP.map((p, i) => `${i === 0 ? 'M' : 'L'}${xPos(i).toFixed(1)},${yPos(p.mrr).toFixed(1)}`).join(' ')
)
const easyPath = computed(() =>
  RAG_ALPHA_SWEEP.map((p, i) => `${i === 0 ? 'M' : 'L'}${xPos(i).toFixed(1)},${yPos(p.easyMrr).toFixed(1)}`).join(' ')
)
</script>

<template>
  <section id="rag-lab" class="scroll-mt-20 py-14">
    <div class="mx-auto max-w-6xl px-5">
      <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div class="mono mb-1 text-xs font-semibold tracking-widest text-[#1d6dcd] dark:text-sky-300">
            02 / RAG EVALUATION LAB
          </div>
          <h2 class="text-2xl font-semibold tracking-tight sm:text-3xl">白盒 RAG 评测与归因实验室</h2>
        </div>
        <p class="max-w-lg text-xs leading-relaxed opacity-75 sm:text-sm">
          数据提取自本地 <code class="mono">alpha_sweep.json</code>（106 条对抗集、9 轮消融实验）。拖动 Liquid Glass 滑杆，观察双 Reranker 融合的最优平台与悬崖跌落点。
        </p>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <!-- Left: GlassSlider + Alpha Sweep Chart -->
        <div class="lg-panel p-5 sm:p-6">
          <div class="mb-4 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 class="text-base font-semibold">双 Reranker Ensemble · 离线 α 权重扫描</h3>
              <p class="mono mt-0.5 text-[11px] opacity-65">
                score = α · z(bge-reranker-v2-m3) + (1 - α) · z(Qwen3-Reranker-0.6B)
              </p>
            </div>
            <button type="button" class="lg-pill-btn" @click="alphaIdx = 4">定位最优 α = 0.70</button>
          </div>

          <!-- Genuine LiquidGlass GlassSlider -->
          <div class="mb-4 rounded-2xl border border-black/8 bg-black/[0.025] px-4 py-3 dark:border-white/10 dark:bg-white/[0.04]">
            <GlassSlider
              v-model="alphaIdx"
              :min="0"
              :max="10"
              :step="1"
              :show-value="false"
              :label="`双 Reranker 权重 α（bge-reranker-v2-m3 占比 = ${currentPoint.alpha.toFixed(2)}）`"
              :theme="isDark ? 'dark' : 'light'"
              size="md"
            />
          </div>

          <!-- 4 Metric Readouts -->
          <div class="mono mb-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div class="rounded-2xl border border-black/8 bg-white/50 p-2.5 dark:border-white/10 dark:bg-white/[0.04]">
              <div class="text-[11px] opacity-60">Hit@5</div>
              <div class="mt-0.5 text-base font-bold text-emerald-600 dark:text-emerald-400">
                {{ currentPoint.hit.toFixed(2) }}%
              </div>
            </div>
            <div class="rounded-2xl border border-black/8 bg-white/50 p-2.5 dark:border-white/10 dark:bg-white/[0.04]">
              <div class="text-[11px] opacity-60">Overall MRR@5</div>
              <div class="mt-0.5 text-base font-bold text-[#1d6dcd] dark:text-sky-300">
                {{ currentPoint.mrr.toFixed(4) }}
              </div>
            </div>
            <div class="rounded-2xl border border-black/8 bg-white/50 p-2.5 dark:border-white/10 dark:bg-white/[0.04]">
              <div class="text-[11px] opacity-60">Easy MRR</div>
              <div class="mt-0.5 text-base font-bold">{{ currentPoint.easyMrr.toFixed(4) }}</div>
            </div>
            <div class="rounded-2xl border border-black/8 bg-white/50 p-2.5 dark:border-white/10 dark:bg-white/[0.04]">
              <div class="text-[11px] opacity-60">Hard 难题 MRR</div>
              <div
                class="mt-0.5 text-base font-bold"
                :class="currentPoint.hardMrr >= 0.77 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'"
              >
                {{ currentPoint.hardMrr.toFixed(4) }}
              </div>
            </div>
          </div>

          <!-- Interactive SVG Curve (No height="auto" attribute) -->
          <div class="rounded-2xl border border-black/8 bg-slate-900/95 p-3 text-slate-200 dark:border-white/10">
            <svg
              :viewBox="`0 0 ${SW} ${SH}`"
              style="width: 100%; height: auto; display: block;"
              role="img"
              aria-label="α 权重离线扫描曲线"
            >
              <rect
                :x="xPos(0)"
                :y="padT"
                :width="xPos(4) - xPos(0)"
                :height="SH - padT - padB"
                fill="rgba(30, 107, 255, 0.14)"
              />
              <text
                :x="(xPos(0) + xPos(4)) / 2"
                :y="padT + 12"
                text-anchor="middle"
                fill="#93C5FD"
                font-size="9.5"
                font-family="monospace"
              >
                最优平台 (0.66–0.70)
              </text>

              <template v-for="gy in [0.73, 0.75, 0.77, 0.785]" :key="gy">
                <line
                  :x1="padL"
                  :y1="yPos(gy)"
                  :x2="SW - padR"
                  :y2="yPos(gy)"
                  stroke="rgba(255,255,255,0.10)"
                  stroke-dasharray="3 3"
                />
                <text
                  :x="padL - 7"
                  :y="yPos(gy) + 3"
                  text-anchor="end"
                  fill="#94A3B8"
                  font-size="10"
                  font-family="monospace"
                >
                  {{ gy.toFixed(3) }}
                </text>
              </template>

              <line
                :x1="xPos(alphaIdx)"
                :y1="padT"
                :x2="xPos(alphaIdx)"
                :y2="SH - padB"
                stroke="#60A5FA"
                stroke-width="1.2"
                stroke-dasharray="4 3"
              />
              <path :d="easyPath" fill="none" stroke="rgba(148,163,184,0.65)" stroke-width="1.5" stroke-dasharray="4 3" />
              <path :d="overallPath" fill="none" stroke="#3B82F6" stroke-width="2.1" />
              <path :d="hardPath" fill="none" stroke="#34D399" stroke-width="2.5" />

              <circle
                v-for="(p, i) in RAG_ALPHA_SWEEP"
                :key="p.alpha"
                :cx="xPos(i)"
                :cy="yPos(p.hardMrr)"
                :r="i === alphaIdx ? 5.5 : 3.2"
                :fill="p.optimal ? '#34D399' : p.cliff ? '#FB7185' : '#60A5FA'"
                style="cursor: pointer"
                @click="alphaIdx = i"
              />

              <text
                v-for="(p, i) in RAG_ALPHA_SWEEP"
                :key="'t-' + p.alpha"
                :x="xPos(i)"
                :y="SH - 7"
                text-anchor="middle"
                :fill="i === alphaIdx ? '#BAE6FD' : '#94A3B8'"
                :font-weight="i === alphaIdx ? '700' : '400'"
                font-size="10"
                font-family="monospace"
              >
                {{ p.alpha.toFixed(2) }}
              </text>
            </svg>
          </div>

          <div
            class="mt-3 rounded-xl border-l-3 px-3.5 py-2.5 text-xs leading-relaxed"
            :class="
              currentPoint.alpha >= 0.71
                ? 'border-rose-500 bg-rose-500/10 text-rose-700 dark:text-rose-200'
                : 'border-emerald-500 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100'
            "
          >
            <template v-if="currentPoint.alpha === 0.7 || currentPoint.alpha === 0.69">
              <strong>✓ 最优定参（α = {{ currentPoint.alpha.toFixed(2) }}）：</strong>同时吃到 Easy 100% 召回与 Hard MRR 峰值
              <strong>0.7765</strong>；利用 RRF 与精排解耦落盘双模型分数，离线扫描 &lt;1 秒（较 45 分钟全量重跑提速约 2,700×）。
            </template>
            <template v-else-if="currentPoint.alpha >= 0.71">
              <strong>⚠ 悬崖跌落区（α = {{ currentPoint.alpha.toFixed(2) }}）：</strong>bge-reranker-v2-m3 字面权重过高，压制 Qwen3 语义意图优势，Hard 难题 MRR 跌至
              <strong>{{ currentPoint.hardMrr.toFixed(4) }}</strong>。
            </template>
            <template v-else>
              <strong>✓ 稳定平台区（α = {{ currentPoint.alpha.toFixed(2) }}）：</strong>Hard 难题维持峰值 0.7765，但 Easy MRR（{{ currentPoint.easyMrr.toFixed(4) }}）略低于 0.69–0.70 区间。
            </template>
          </div>
        </div>

        <!-- Right: Ablation Bars + Real Code Tabs -->
        <div class="lg-panel flex flex-col justify-between p-5 sm:p-6">
          <div>
            <h3 class="text-base font-semibold">消融对比与失败归因</h3>
            <p class="mt-0.5 text-xs opacity-65">为什么放弃查询扩展 / HyDE？（106 条评测集实测归因）</p>

            <div class="mt-4 space-y-3.5">
              <div v-for="b in RAG_ABLATION_BARS" :key="b.name">
                <div class="mb-1 flex items-baseline justify-between gap-2 text-xs">
                  <span class="font-medium">{{ b.name }}</span>
                  <span
                    class="mono font-semibold"
                    :class="
                      b.type === 'best'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : b.type === 'negative'
                          ? 'text-rose-500'
                          : 'opacity-75'
                    "
                  >
                    Hard {{ b.hardMrr.toFixed(3) }} · Easy {{ b.easyHit.toFixed(1) }}%
                  </span>
                </div>
                <div class="h-2 overflow-hidden rounded-full bg-black/8 dark:bg-white/10">
                  <div
                    class="h-full rounded-full transition-all duration-500"
                    :class="{
                      'bg-slate-400': b.type === 'base',
                      'bg-rose-500': b.type === 'negative',
                      'bg-amber-400': b.type === 'mid',
                      'bg-gradient-to-r from-[#256cf1] to-emerald-400': b.type === 'best',
                    }"
                    :style="{ width: `${(b.hardMrr / 0.85) * 100}%` }"
                  />
                </div>
                <div class="mt-0.5 text-[11px] opacity-65">{{ b.tag }}</div>
              </div>
            </div>
          </div>

          <div class="mt-5">
            <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span class="mono text-[11px] font-semibold opacity-65">CORE PYTHON IMPLEMENTATION</span>
              <GlassTabs v-model="activeCode" :options="codeOptions" label="核心源码切换" size="sm" />
            </div>
            <pre class="mono thin-scroll overflow-x-auto rounded-2xl bg-slate-950 p-3.5 text-[11px] leading-relaxed text-slate-200">{{ codeSnippet }}</pre>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
