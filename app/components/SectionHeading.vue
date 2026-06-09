<script setup lang="ts">
withDefaults(
  defineProps<{
    eyebrow?: string
    title: string
    subtitle?: string
    align?: 'left' | 'center'
    light?: boolean
  }>(),
  { align: 'left', light: false },
)
</script>

<template>
  <div
    class="max-w-2xl"
    :class="align === 'center' ? 'mx-auto text-center' : ''"
  >
    <span v-if="eyebrow" class="eyebrow" :class="light ? 'text-accent' : ''">
      <span class="h-px w-6 bg-current opacity-60" />
      {{ eyebrow }}
    </span>
    <h2
      class="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
      :class="light ? 'text-white' : 'text-brand'"
    >
      {{ title }}
    </h2>
    <p
      v-if="subtitle"
      class="mt-4 text-base leading-relaxed sm:text-lg"
      :class="light ? 'text-white/70' : 'text-brand-2'"
    >
      {{ subtitle }}
    </p>
  </div>
</template>
