<script setup lang="ts">
import { GlassDialog, GlassTabs } from '@thegw/liquidglass-vue'
import { ArrowRight, Layers } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { CAROUSEL_SLIDES, PROJECTS, type ProjectItem } from '../data/portfolio'

const filterOptions = [
  { value: 'all', label: '全部 (5)' },
  { value: 'ai-dev', label: 'AI 应用开发' },
  { value: 'fde', label: 'FDE 交付' },
  { value: 'fullstack', label: '全栈与 MCP' },
  { value: 'app', label: '独立 App' },
]

const activeFilter = ref<string | null>('all')
const dialogOpen = ref(false)
const activeProject = ref<ProjectItem | null>(null)

const filteredProjects = computed(() => {
  if (!activeFilter.value || activeFilter.value === 'all') return PROJECTS
  return PROJECTS.filter((p) => p.category.includes(activeFilter.value!))
})

function openDetail(item: ProjectItem) {
  activeProject.value = item
  dialogOpen.value = true
}

function jumpTo(anchor: string) {
  document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section id="projects" class="scroll-mt-20 py-12">
    <div class="mx-auto max-w-6xl px-5">
      <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div class="mono mb-1 text-xs font-semibold tracking-widest text-[#1d6dcd] dark:text-sky-300">
            01 / SELECTED SYSTEMS
          </div>
          <h2 class="text-2xl font-semibold tracking-tight sm:text-3xl">五大核心工程作品</h2>
          <p class="mt-1 text-sm opacity-75">
            覆盖白盒 RAG、确定性算价多智能体、六层数仓语义层与 MCP、B 端脱敏交付套件及独立端云 App
          </p>
        </div>

        <!-- Genuine WebGL2 GlassTabs with sliding GlassTravelLens -->
        <GlassTabs
          v-model="activeFilter"
          :options="filterOptions"
          label="按能力方向筛选作品"
          size="md"
        />
      </div>

      <!-- Instant-loading Aurora Highlight Strip (zero WebGL2 frame stall) -->
      <div class="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <a
          v-for="slide in CAROUSEL_SLIDES"
          :key="slide.id"
          :href="slide.anchor"
          class="group relative flex min-h-[126px] flex-col justify-between overflow-hidden rounded-[22px] p-4 text-white shadow-md transition-transform duration-200 hover:-translate-y-0.5"
          :style="{
            background: `linear-gradient(0deg, rgba(0,0,0,0.42), transparent 58%), radial-gradient(ellipse at 82% 10%, ${slide.bright}, transparent 64%), repeating-linear-gradient(128deg, transparent 0 22px, rgba(255,255,255,0.10) 23px 24px, transparent 25px 44px), ${slide.deep}`,
          }"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="mono text-[10px] tracking-wider text-white/75">{{ slide.code }}</span>
          </div>
          <div class="mt-3">
            <div class="mono text-xs font-semibold text-white/95">{{ slide.metric }}</div>
            <h3 class="mt-0.5 text-sm font-semibold leading-snug">{{ slide.title }}</h3>
          </div>
        </a>
      </div>

      <!-- GPU Liquid Glass Project Cards Grid -->
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <article
          v-for="(p, idx) in filteredProjects"
          :key="p.id"
          class="lg-panel lg-panel-hover flex flex-col justify-between p-5 sm:p-6"
          :class="{ 'md:col-span-2': activeFilter === 'all' && idx === 0 }"
        >
          <div :class="activeFilter === 'all' && idx === 0 ? 'grid gap-5 md:grid-cols-[1.2fr_0.9fr] md:items-center' : ''">
            <div>
              <div class="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span class="mono font-semibold text-[#1d6dcd] dark:text-sky-300">
                  {{ p.code }} · {{ p.categoryLabel }}
                </span>
                <span class="mono opacity-60">{{ p.period }}</span>
              </div>
              <h3 class="text-lg font-semibold tracking-tight sm:text-xl">{{ p.title }}</h3>
              <p class="mt-0.5 text-xs font-medium opacity-75 sm:text-[13px]">{{ p.subtitle }}</p>
              <p class="mt-2.5 text-[13px] leading-relaxed opacity-85">{{ p.summary }}</p>

              <div class="mt-3 flex flex-wrap gap-1.5">
                <span
                  v-for="t in p.tags"
                  :key="t"
                  class="mono rounded-full border border-black/10 bg-black/[0.04] px-2.5 py-0.5 text-[11px] font-medium dark:border-white/15 dark:bg-white/[0.06]"
                >
                  {{ t }}
                </span>
              </div>
            </div>

            <div class="mt-4 flex flex-col justify-between md:mt-0">
              <ul class="space-y-1.5 text-[13px]">
                <li v-for="h in p.highlights" :key="h" class="flex items-start gap-2">
                  <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1d6dcd] dark:bg-sky-400" />
                  <span class="leading-snug opacity-90">{{ h }}</span>
                </li>
              </ul>

              <div class="mt-4 flex flex-wrap items-center gap-2.5">
                <button type="button" class="lg-pill-btn" @click="openDetail(p)">
                  <Layers class="size-3.5" aria-hidden="true" />
                  <span>查看架构复盘</span>
                </button>
                <button
                  type="button"
                  class="inline-flex cursor-pointer items-center gap-1 px-2 py-1 text-xs font-semibold text-[#1d6dcd] transition-opacity hover:opacity-80 dark:text-sky-300"
                  @click="jumpTo(p.actionAnchor)"
                >
                  <span>{{ p.actionLabel }}</span>
                  <ArrowRight class="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>

    <!-- Genuine WebGL2 GlassDialog (only mounts optics when opened) -->
    <GlassDialog
      v-model="dialogOpen"
      :title="activeProject?.title ?? '项目架构复盘'"
      :description="activeProject?.subtitle"
      confirm-label="关闭"
    >
      <div v-if="activeProject" class="thin-scroll my-1 max-h-[48vh] space-y-3 overflow-y-auto pr-1 text-[13px] leading-relaxed">
        <div>
          <div class="mono mb-1 text-[11px] font-semibold uppercase tracking-wider text-[#1d6dcd] dark:text-sky-300">
            01 / 业务痛点与边界
          </div>
          <p class="opacity-85">{{ activeProject.detail.problem }}</p>
        </div>

        <div>
          <div class="mono mb-1 text-[11px] font-semibold uppercase tracking-wider text-[#1d6dcd] dark:text-sky-300">
            02 / 系统架构与核心链路
          </div>
          <ul class="space-y-1.5">
            <li v-for="step in activeProject.detail.architecture" :key="step" class="flex items-start gap-2">
              <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1d6dcd] dark:bg-sky-400" />
              <span class="opacity-90">{{ step }}</span>
            </li>
          </ul>
        </div>

        <div>
          <div class="mono mb-1 text-[11px] font-semibold uppercase tracking-wider text-[#1d6dcd] dark:text-sky-300">
            03 / 关键工程取舍
          </div>
          <p class="opacity-90">{{ activeProject.detail.keyDecision }}</p>
        </div>
      </div>
    </GlassDialog>
  </section>
</template>
