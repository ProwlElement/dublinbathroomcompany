<script setup lang="ts">
import type { Project } from '~/types'

defineProps<{ project: Project }>()
</script>

<template>
  <article
    class="group card flex flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-card"
  >
    <div class="relative aspect-[4/3] overflow-hidden">
      <NuxtImg
        :src="project.image"
        :alt="`${project.title} — ${project.category} in ${project.location}`"
        :modifiers="{ fit: 'crop' }"
        width="720"
        height="540"
        sizes="sm:100vw md:50vw lg:33vw"
        loading="lazy"
        class="size-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <span
        class="absolute left-4 top-4 rounded-full bg-brand/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur"
      >
        {{ project.category }}
      </span>
    </div>

    <div class="flex flex-1 flex-col p-6">
      <p class="flex items-center gap-1.5 text-xs font-medium text-brand-2">
        <AppIcon name="pin" :size="14" />
        {{ project.location }}
      </p>
      <h3 class="mt-2 text-lg font-bold text-brand">{{ project.title }}</h3>
      <p class="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-brand-2">
        {{ project.overview }}
      </p>
      <div class="mt-4 flex items-center gap-2 text-xs font-medium text-brand-2">
        <AppIcon name="clock" :size="14" />
        <span>{{ project.duration }}</span>
      </div>
    </div>
  </article>
</template>
