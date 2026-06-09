<script setup lang="ts">
import type { ProcessStep } from '~/types'

withDefaults(
  defineProps<{ steps: ProcessStep[]; variant?: 'cards' | 'timeline' }>(),
  { variant: 'cards' },
)
</script>

<template>
  <!-- Card grid layout -->
  <AnimatedReveal
    v-if="variant === 'cards'"
    :stagger="0.12"
    class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
  >
    <div
      v-for="step in steps"
      :key="step.step"
      class="card relative flex flex-col p-6"
    >
      <span class="font-display text-4xl font-extrabold text-accent/40">{{ step.step }}</span>
      <span
        class="mt-4 flex size-12 items-center justify-center rounded-full bg-brand text-accent"
      >
        <AppIcon :name="step.icon" :size="22" />
      </span>
      <h3 class="mt-5 text-lg font-bold text-brand">{{ step.title }}</h3>
      <p class="mt-2 text-sm leading-relaxed text-brand-2">{{ step.description }}</p>
    </div>
  </AnimatedReveal>

  <!-- Vertical timeline layout -->
  <div v-else class="relative mx-auto max-w-3xl">
    <span
      class="absolute left-[27px] top-2 bottom-2 w-px bg-line md:left-1/2 md:-translate-x-1/2"
      aria-hidden="true"
    />
    <ol class="space-y-10 md:space-y-0">
      <AnimatedReveal
        v-for="(step, i) in steps"
        :key="step.step"
        as="li"
        class="relative md:grid md:grid-cols-2 md:gap-12"
        :class="i % 2 === 1 ? 'md:[&>*:first-child]:col-start-2' : ''"
      >
        <div
          class="relative pl-20 md:pl-0"
          :class="i % 2 === 1 ? 'md:pl-16 md:text-left' : 'md:pr-16 md:text-right'"
        >
          <span
            class="absolute left-0 top-0 flex size-14 items-center justify-center rounded-full border-4 border-cream bg-brand text-accent md:left-auto"
            :class="i % 2 === 1 ? 'md:-left-7' : 'md:-right-7'"
          >
            <AppIcon :name="step.icon" :size="22" />
          </span>
          <span class="eyebrow">Step {{ step.step }}</span>
          <h3 class="mt-2 text-xl font-bold text-brand">{{ step.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-brand-2">{{ step.description }}</p>
        </div>
        <div class="hidden md:block" />
      </AnimatedReveal>
    </ol>
  </div>
</template>
