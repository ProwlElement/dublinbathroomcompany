<script setup lang="ts">
import { trustItems } from '~/data/site'

withDefaults(defineProps<{ variant?: 'light' | 'plain' }>(), { variant: 'plain' })
</script>

<template>
  <div
    class="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-5"
    :class="variant === 'light' ? 'text-white' : 'text-brand'"
  >
    <div
      v-for="item in trustItems"
      :key="item.label"
      class="flex items-center gap-3"
    >
      <span
        class="flex size-10 shrink-0 items-center justify-center rounded-full"
        :class="variant === 'light' ? 'bg-white/10 text-accent' : 'bg-accent/15 text-accent-strong'"
      >
        <AppIcon :name="item.icon" :size="20" />
      </span>
      <span class="text-sm font-semibold leading-tight">{{ item.label }}</span>
    </div>
  </div>
</template>
