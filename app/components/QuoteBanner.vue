<script setup lang="ts">
import { site } from '~/data/site'

withDefaults(
  defineProps<{ text?: string }>(),
  { text: 'Free home consultation · Fixed written quotes · Fully insured Dublin team' },
)
</script>

<template>
  <div class="bg-brand text-white">
    <div class="container-px flex flex-col items-center justify-between gap-3 py-3 text-center sm:flex-row sm:text-left">
      <p class="flex items-center gap-2 text-sm font-medium text-white/85">
        <AppIcon name="sparkles" :size="16" class="text-accent" />
        {{ text }}
      </p>
      <div class="flex items-center gap-4">
        <a :href="site.phoneHref" class="flex items-center gap-2 text-sm font-semibold hover:text-accent">
          <AppIcon name="phone" :size="16" />
          {{ site.phone }}
        </a>
        <NuxtLink
          to="/contact"
          class="rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-brand transition-colors hover:bg-accent-strong"
        >
          Free Quote
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
