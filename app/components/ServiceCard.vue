<script setup lang="ts">
import type { Service } from '~/types'

defineProps<{ service: Service }>()
</script>

<template>
  <NuxtLink
    :to="service.to"
    class="group card relative flex flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-card"
  >
    <div class="relative aspect-[4/3] overflow-hidden">
      <NuxtImg
        :src="service.image"
        :alt="service.imageAlt"
        :modifiers="{ fit: 'crop' }"
        width="640"
        height="480"
        sizes="sm:100vw md:50vw lg:33vw"
        loading="lazy"
        class="size-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <span
        class="absolute left-4 top-4 flex size-11 items-center justify-center rounded-full bg-white/95 text-accent-strong shadow-soft"
      >
        <AppIcon :name="service.icon" :size="22" />
      </span>
    </div>

    <div class="flex flex-1 flex-col p-6">
      <h3 class="text-xl font-bold text-brand">{{ service.title }}</h3>
      <p class="mt-2 flex-1 text-sm leading-relaxed text-brand-2">
        {{ service.excerpt }}
      </p>
      <span
        class="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors group-hover:text-accent-strong"
      >
        Learn more
        <AppIcon
          name="arrow-right"
          :size="16"
          class="transition-transform duration-300 group-hover:translate-x-1"
        />
      </span>
    </div>
  </NuxtLink>
</template>
