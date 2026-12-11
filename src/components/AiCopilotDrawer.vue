<script setup lang="ts">
import { GlassButton, GlassCard, GlassInput } from '@thegw/liquidglass-vue'
import { Send, X } from 'lucide-vue-next'
import { nextTick, ref, watch } from 'vue'
import { COPILOT_PRESETS, PROFILE } from '../data/portfolio'

const open = defineModel<boolean>({ required: true })

interface ChatMsg {
  role: 'user' | 'bot'
  text: string
  ref?: string
  refLabel?: string
}

const chatInput = ref('')
const msgContainer = ref<HTMLElement | null>(null)
const messages = ref<ChatMsg[]>([
  {
    role: 'bot',
    text: '你好，我是李彦凯的 AI 简历分身。你可以点击下方预设面试问题，或输入想了解的技术细节（RAG 消融、报价防幻觉、FDE 提效、毕设 MCP 等）。',
  },
])

function scrollToBottom() {
  nextTick(() => {
    if (msgContainer.value) {
      msgContainer.value.scrollTop = msgContainer.value.scrollHeight
    }
  })
}

watch(open, (val) => {
  if (val) scrollToBottom()
})

function askQuestion(raw: string) {
  const q = raw.trim()
  if (!q) return
  messages.value.push({ role: 'user', text: q })
  scrollToBottom()

  const low = q.toLowerCase()
  let best = null
  let bestScore = 0
  for (const item of COPILOT_PRESETS) {
    let sc = item.q === q ? 100 : 0
    for (const kw of item.keywords) {
      if (low.includes(kw)) sc += 3
    }
    if (sc > bestScore) {
      bestScore = sc
      best = item
    }
  }

  setTimeout(() => {
    if (best && bestScore > 0) {
      messages.value.push({
        role: 'bot',
        text: best.a,
        ref: best.ref,
        refLabel: best.refLabel,
      })
    } else if (low.includes('联系') || low.includes('邮箱') || low.includes('电话')) {
      messages.value.push({
        role: 'bot',
        text: `你可以直接联系李彦凯：邮箱 ${PROFILE.email}，电话 ${PROFILE.phone}。`,
        ref: '#experience',
        refLabel: '查看履历与联系方式',
      })
    } else {
      messages.value.push({
        role: 'bot',
        text: '我的核心工程围绕五大方向：白盒自研 RAG（99.0% Hit@5）、确定性算价多智能体、PG16 指标语义层与 MCP 毕设、B 端 FDE 多行业交付套件（纯计算 <10s）及 EchoDaily 独立 App。欢迎点击下方预设追问查看详情！',
        ref: '#projects',
        refLabel: '查看五大作品',
      })
    }
    scrollToBottom()
  }, 150)
}

function submitChat() {
  if (!chatInput.value.trim()) return
  const q = chatInput.value
  chatInput.value = ''
  askQuestion(q)
}

function jumpRef(selector: string) {
  open.value = false
  document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div
    v-if="open"
    class="fixed right-4 bottom-4 z-50 w-[min(420px,calc(100vw-2rem))]"
    role="dialog"
    aria-label="AI 简历分身问答"
  >
    <GlassCard :tint="0.82" :blur="14" class="flex h-[520px] flex-col overflow-hidden rounded-[28px] p-0 shadow-2xl">
      <!-- Header -->
      <div class="flex items-center justify-between border-b border-black/8 px-5 py-3.5 dark:border-white/12">
        <div>
          <div class="text-sm font-semibold">AI Resume Copilot</div>
          <div class="mono text-[10px] opacity-60">GROUNDED ON VERIFIED PORTFOLIO DATA</div>
        </div>
        <button
          type="button"
          class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/10 transition-colors hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
          aria-label="关闭对话"
          @click="open = false"
        >
          <X class="size-4" aria-hidden="true" />
        </button>
      </div>

      <!-- Messages -->
      <div ref="msgContainer" class="thin-scroll flex-1 space-y-2.5 overflow-y-auto p-4 text-[13px] leading-relaxed">
        <div
          v-for="(m, idx) in messages"
          :key="idx"
          class="max-w-[90%] rounded-2xl px-3.5 py-2.5"
          :class="
            m.role === 'user'
              ? 'ml-auto bg-[#1d6dcd] text-white'
              : 'mr-auto border border-black/8 bg-black/[0.04] dark:border-white/12 dark:bg-white/[0.06]'
          "
        >
          <p class="whitespace-pre-wrap">{{ m.text }}</p>
          <button
            v-if="m.ref && m.refLabel"
            type="button"
            class="mt-1.5 inline-block cursor-pointer text-xs font-semibold text-[#1d6dcd] underline dark:text-sky-300"
            @click="jumpRef(m.ref)"
          >
            → {{ m.refLabel }}
          </button>
        </div>
      </div>

      <!-- Presets -->
      <div class="thin-scroll flex gap-1.5 overflow-x-auto border-t border-black/8 px-3 py-2 dark:border-white/10">
        <button
          v-for="p in COPILOT_PRESETS"
          :key="p.q"
          type="button"
          class="shrink-0 cursor-pointer rounded-full border border-black/10 bg-black/[0.04] px-2.5 py-1 text-[11px] font-medium transition-colors hover:border-[#1d6dcd]/40 dark:border-white/15 dark:bg-white/[0.06]"
          @click="askQuestion(p.q)"
        >
          {{ p.q }}
        </button>
      </div>

      <!-- Input Form using GlassInput + GlassButton -->
      <form class="flex items-end gap-2 border-t border-black/8 p-3 dark:border-white/10" @submit.prevent="submitChat">
        <div class="min-w-0 flex-1">
          <GlassInput
            v-model="chatInput"
            size="md"
            label="向 AI 简历分身提问"
            clear-label="清空"
            placeholder="问：为什么不用 LangChain？"
            class="w-full"
          />
        </div>
        <GlassButton type="submit" size="md" class="mb-1 shrink-0" aria-label="发送">
          <template #icon><Send class="size-3.5" aria-hidden="true" /></template>
          发送
        </GlassButton>
      </form>
    </GlassCard>
  </div>
</template>
