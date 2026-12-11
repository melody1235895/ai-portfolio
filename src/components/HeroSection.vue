<script setup lang="ts">
import { GlassActionButton, GlassBadge, GlassButton, GlassCard } from '@thegw/liquidglass-vue'
import { ArrowDown, FileText } from 'lucide-vue-next'
import { METRICS, PROFILE, RIBBON_ROWS } from '../data/portfolio'

const emit = defineEmits<{
  copied: []
}>()

function scrollTo(selector: string) {
  document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
}

function openResume() {
  window.open(PROFILE.resumeUrl, '_blank', 'noopener')
}

async function copyEmailAction() {
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(PROFILE.email)
  }
  emit('copied')
}
</script>

<template>
  <section id="hero" class="relative isolate overflow-hidden pt-16 pb-8 md:pt-20 md:pb-10">
    <div class="mx-auto max-w-6xl px-5">
      <!-- Centered modest-typography WebGL2 GlassCard with optical ribbons right behind its bevels -->
      <div class="relative isolate mx-auto max-w-3xl pt-2">
        <div class="static-ribbons" aria-hidden="true">
          <div v-for="(row, rIdx) in RIBBON_ROWS" :key="rIdx" class="ribbon-track">
            <span v-for="color in row" :key="color" :style="{ backgroundColor: color }" />
          </div>
        </div>

        <GlassCard :tint="0.60" :blur="6" class="relative px-6 py-6 text-center sm:px-8 sm:py-7">
          <GlassBadge
            text="求职中"
            class="absolute -top-2.5 right-5 z-10 bg-[#1d6dcd] text-white"
          />

          <div class="flex flex-col items-center">
            <div class="mb-2.5 flex items-center justify-center gap-3">
              <div class="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-white/60 shadow-sm dark:border-white/30">
                <img
                  :src="PROFILE.photoUrl"
                  alt="李彦凯"
                  width="44"
                  height="44"
                  class="h-11 w-11 object-cover object-top"
                />
              </div>
              <div class="text-left">
                <div class="flex items-baseline gap-2">
                  <h1 class="text-2xl font-semibold tracking-tight sm:text-[28px]">{{ PROFILE.name }}</h1>
                  <span class="mono text-xs tracking-widest opacity-60">{{ PROFILE.enName }}</span>
                </div>
                <p class="text-[13px] font-medium text-[#1d6dcd] dark:text-sky-300">
                  {{ PROFILE.roles }}
                </p>
              </div>
            </div>

            <p class="mx-auto mb-1.5 max-w-xl text-[13px] leading-relaxed opacity-85 sm:text-sm">
              {{ PROFILE.school }}
            </p>
            <p class="mx-auto mb-4 max-w-xl text-xs leading-relaxed opacity-70">
              专注确定性 AI 系统工程：白盒自研 RAG、多智能体算价引擎、指标语义层与 MCP 全栈落地
              <span class="mono ml-2 inline-block opacity-85">{{ PROFILE.email }} · {{ PROFILE.phone }}</span>
            </p>

            <div class="flex flex-wrap items-center justify-center gap-2.5">
              <GlassButton size="sm" icon-position="end" @click="scrollTo('#projects')">
                <template #icon><ArrowDown class="size-3.5" aria-hidden="true" /></template>
                浏览五大作品
              </GlassButton>

              <GlassActionButton
                label="复制联系邮箱"
                pending-label="正在复制"
                success-label="邮箱已复制"
                :reset-after="2200"
                :action="copyEmailAction"
              />

              <GlassButton size="sm" icon-position="start" @click="openResume">
                <template #icon><FileText class="size-3.5" aria-hidden="true" /></template>
                查看简历
              </GlassButton>
            </div>
          </div>
        </GlassCard>
      </div>

      <!-- 4-Column GPU Liquid Glass Metric Strip (01-04) -->
      <div class="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <a
          v-for="m in METRICS"
          :key="m.idx"
          :href="m.anchor"
          class="lg-panel lg-panel-hover flex h-full flex-col justify-between rounded-[22px] p-4 outline-none"
        >
          <div class="mb-1.5 flex items-baseline justify-between gap-2">
            <span class="mono text-[11px] font-semibold text-[#1d6dcd] dark:text-sky-300">{{ m.idx }}</span>
            <span class="mono truncate text-[11px] opacity-65">{{ m.sub }}</span>
          </div>
          <div class="mono text-xl font-bold tracking-tight sm:text-2xl">{{ m.value }}</div>
          <div class="mt-1 text-[13px] font-semibold leading-snug">{{ m.title }}</div>
          <p class="mt-1 line-clamp-2 text-[11px] leading-relaxed opacity-70">{{ m.desc }}</p>
        </a>
      </div>
    </div>
  </section>
</template>
