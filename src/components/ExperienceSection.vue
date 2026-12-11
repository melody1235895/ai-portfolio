<script setup lang="ts">
import { GlassAccordion, GlassSlideToConfirm } from '@thegw/liquidglass-vue'
import { FileText } from 'lucide-vue-next'
import { ref } from 'vue'
import { FAQ_ACCORDION_ITEMS, PROFILE, SKILL_MATRIX, TIMELINE } from '../data/portfolio'

const emit = defineEmits<{
  copied: []
}>()

const openedFaq = ref<string[]>(['faq-0'])

async function handleSlideConfirm() {
  if (navigator.clipboard) {
    await navigator.clipboard.writeText(PROFILE.email)
  }
  emit('copied')
}

function openResume() {
  window.open(PROFILE.resumeUrl, '_blank', 'noopener')
}
</script>

<template>
  <section id="experience" class="scroll-mt-20 py-14 pb-24">
    <div class="mx-auto max-w-6xl px-5">
      <div class="mb-6">
        <div class="mono mb-1 text-xs font-semibold tracking-widest text-[#1d6dcd] dark:text-sky-300">
          05 / EXPERIENCE, SKILLS &amp; INTERVIEW Q&amp;A
        </div>
        <h2 class="text-2xl font-semibold tracking-tight sm:text-3xl">实战履历 · 技术矩阵 · 面试高频问答</h2>
      </div>

      <div class="grid grid-cols-1 gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <!-- Left: Timeline + Skill Matrix -->
        <div class="space-y-4">
          <div
            v-for="item in TIMELINE"
            :key="item.period"
            class="lg-panel p-5"
          >
            <div class="mb-1 flex flex-wrap items-baseline justify-between gap-2">
              <h3 class="text-base font-semibold">{{ item.org }}</h3>
              <span class="mono text-xs font-semibold text-[#1d6dcd] dark:text-sky-300">{{ item.period }}</span>
            </div>
            <div class="mb-2.5 text-xs opacity-75">
              {{ item.role }} · <span class="mono">{{ item.badge }}</span>
            </div>
            <ul class="space-y-1.5 text-[13px] leading-relaxed">
              <li v-for="pt in item.points" :key="pt" class="flex items-start gap-2">
                <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1d6dcd] dark:bg-sky-400" />
                <span class="opacity-90">{{ pt }}</span>
              </li>
            </ul>
          </div>

          <div class="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div
              v-for="(grp, idx) in SKILL_MATRIX"
              :key="grp.group"
              class="lg-panel p-4"
            >
              <div class="mb-2.5 flex items-center justify-between">
                <h4 class="text-[13px] font-semibold">{{ grp.group }}</h4>
                <span class="mono text-[11px] opacity-55">0{{ idx + 1 }}</span>
              </div>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="tag in grp.items"
                  :key="tag"
                  class="rounded-full border border-black/10 bg-black/[0.04] px-2.5 py-0.5 text-[11px] font-medium dark:border-white/15 dark:bg-white/[0.06]"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: GlassAccordion Interview FAQ + SlideToConfirm Contact -->
        <div class="space-y-4">
          <div class="lg-panel p-5">
            <div class="mb-3 flex items-center justify-between">
              <div>
                <h3 class="text-base font-semibold">面试官高频追问（STAR 实录）</h3>
                <p class="mt-0.5 text-xs opacity-65">点击展开技术取舍、归因复盘与架构问答</p>
              </div>
            </div>

            <GlassAccordion v-model="openedFaq" :items="FAQ_ACCORDION_ITEMS" />
          </div>

          <!-- Slide to Confirm Contact Card -->
          <div class="lg-panel p-5">
            <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="text-base font-semibold">联系李彦凯 · 2027 届求职</h3>
                <p class="mono mt-0.5 text-xs opacity-75">{{ PROFILE.email }} · {{ PROFILE.phone }}</p>
              </div>
              <button type="button" class="lg-pill-btn" @click="openResume">
                <FileText class="size-3.5" aria-hidden="true" />
                <span>查看简历</span>
              </button>
            </div>

            <GlassSlideToConfirm
              label="滑动复制邮箱 2148913213@qq.com"
              pending-label="正在复制邮箱"
              success-label="已复制邮箱，期待面试沟通"
              :on-confirm="handleSlideConfirm"
              :reset-after="3000"
              size="md"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
