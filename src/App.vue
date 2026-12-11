<script setup lang="ts">
import {
  GlassTabs,
  GlassToaster,
  createToaster,
  sweepFrom,
  sweepPage,
} from '@thegw/liquidglass-vue'
import { FileText, MessageSquare, Moon, Sun } from 'lucide-vue-next'
import { ref, watch } from 'vue'
import AiCopilotDrawer from './components/AiCopilotDrawer.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import FdeShowcaseSection from './components/FdeShowcaseSection.vue'
import HeroSection from './components/HeroSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import QuoteSandboxSection from './components/QuoteSandboxSection.vue'
import RagLabSection from './components/RagLabSection.vue'
import { PROFILE } from './data/portfolio'

const isDark = ref(false)
const copilotOpen = ref(false)
const navSection = ref<string | null>('#hero')
const toaster = createToaster()

const navOptions = [
  { value: '#hero', label: '概览' },
  { value: '#projects', label: '核心作品' },
  { value: '#rag-lab', label: 'RAG 实验室' },
  { value: '#quote-sandbox', label: '算价沙盒' },
  { value: '#fde-showcase', label: 'FDE 展厅' },
  { value: '#experience', label: '履历' },
]

watch(navSection, (sel) => {
  if (!sel) return
  document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' })
})

function applyThemeToggle() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
}

function onToggleTheme(event: MouseEvent) {
  const el = event.currentTarget as HTMLElement | null
  if (el) {
    const ok = sweepPage({
      ...sweepFrom(el),
      work: Promise.resolve(),
      change: applyThemeToggle,
    })
    if (!ok) applyThemeToggle()
  } else {
    applyThemeToggle()
  }
}

function openResume() {
  window.open(PROFILE.resumeUrl, '_blank', 'noopener')
}

function notifyEmailCopied() {
  toaster.success('已复制联系邮箱', {
    description: `${PROFILE.email} · 欢迎预约 FDE / AI 应用开发面试`,
  })
}
</script>

<template>
  <div class="relative min-h-screen">
    <!-- Top Sticky Liquid Glass Header -->
    <header class="sticky top-0 z-40 border-b border-black/5 bg-white/55 backdrop-blur-xl dark:border-white/10 dark:bg-[#0e1117]/65">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-2.5">
        <a href="#hero" class="flex items-center gap-2 text-sm font-semibold tracking-tight whitespace-nowrap">
          <span class="inline-block h-2.5 w-2.5 rounded-full bg-[#1d6dcd]" />
          <span>李彦凯 · AI</span>
        </a>

        <div class="hidden min-[780px]:block">
          <GlassTabs v-model="navSection" :options="navOptions" label="页面导航" size="sm" />
        </div>

        <div class="flex items-center gap-2">
          <button
            type="button"
            class="lg-pill-btn"
            :aria-label="isDark ? '切换到日间水晶主题' : '切换到夜间极光主题'"
            @click="onToggleTheme"
          >
            <Sun v-if="isDark" class="size-3.5" aria-hidden="true" />
            <Moon v-else class="size-3.5" aria-hidden="true" />
            <span class="hidden sm:inline">{{ isDark ? '日间' : '夜色' }}</span>
          </button>

          <button type="button" class="lg-pill-btn" @click="copilotOpen = !copilotOpen">
            <MessageSquare class="size-3.5" aria-hidden="true" />
            <span>AI 问答</span>
          </button>

          <button
            type="button"
            class="lg-pill-btn !border-transparent !bg-[#1d6dcd] !text-white"
            @click="openResume"
          >
            <FileText class="size-3.5" aria-hidden="true" />
            <span class="hidden sm:inline">查看简历</span>
            <span class="sm:hidden">简历</span>
          </button>
        </div>
      </div>
    </header>

    <main>
      <HeroSection @copied="notifyEmailCopied" />
      <ProjectsSection />
      <RagLabSection :is-dark="isDark" />
      <QuoteSandboxSection :is-dark="isDark" />
      <FdeShowcaseSection />
      <ExperienceSection @copied="notifyEmailCopied" />
    </main>

    <AiCopilotDrawer v-model="copilotOpen" />
    <GlassToaster
      :toaster="toaster"
      side="bottom"
      align="end"
      :labels="{ less: '收起', clear: '清空' }"
      title="通知"
    />
  </div>
</template>
