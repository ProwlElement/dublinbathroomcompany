<script setup lang="ts">
import type { Faq } from '~/types'

const props = defineProps<{ faqs: Faq[] }>()
const open = ref<number | null>(0)

function toggle(i: number) {
  open.value = open.value === i ? null : i
}
</script>

<template>
  <div class="mx-auto max-w-3xl divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
    <div v-for="(faq, i) in props.faqs" :key="i">
      <h3>
        <button
          type="button"
          class="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-cream/60"
          :aria-expanded="open === i"
          @click="toggle(i)"
        >
          <span class="font-display text-base font-semibold text-brand sm:text-lg">
            {{ faq.question }}
          </span>
          <span
            class="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent-strong transition-transform duration-300"
            :class="open === i ? 'rotate-45' : ''"
          >
            <AppIcon name="plus" :size="18" />
          </span>
        </button>
      </h3>
      <transition
        enter-active-class="transition-all duration-300 ease-out"
        leave-active-class="transition-all duration-200 ease-in"
        enter-from-class="opacity-0 max-h-0"
        enter-to-class="opacity-100 max-h-96"
        leave-from-class="opacity-100 max-h-96"
        leave-to-class="opacity-0 max-h-0"
      >
        <div v-show="open === i" class="overflow-hidden">
          <p class="px-6 pb-6 text-sm leading-relaxed text-brand-2 sm:text-base">
            {{ faq.answer }}
          </p>
        </div>
      </transition>
    </div>
  </div>
</template>
