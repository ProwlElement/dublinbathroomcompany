<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    beforeImage: string
    afterImage: string
    title?: string
    label?: string
    alt?: string
  }>(),
  { title: '', label: '', alt: 'Bathroom transformation before and after' },
)

const position = ref(50)
</script>

<template>
  <figure class="card overflow-hidden">
    <div class="relative aspect-[4/3] select-none">
      <!-- After (base layer) -->
      <NuxtImg
        :src="afterImage"
        :alt="`${alt} — after`"
        :modifiers="{ fit: 'crop' }"
        width="900"
        height="675"
        loading="lazy"
        class="absolute inset-0 size-full object-cover"
      />
      <span
        class="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand"
      >
        After
      </span>

      <!-- Before (clipped overlay) -->
      <div
        class="absolute inset-0 overflow-hidden"
        :style="{ width: position + '%' }"
      >
        <NuxtImg
          :src="beforeImage"
          :alt="`${alt} — before`"
          :modifiers="{ fit: 'crop', sat: -100 }"
          width="900"
          height="675"
          loading="lazy"
          class="absolute inset-0 h-full w-[100vw] max-w-none object-cover"
          style="width: 100%"
        />
        <span
          class="absolute left-4 top-4 rounded-full bg-brand/85 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white backdrop-blur"
        >
          Before
        </span>
      </div>

      <!-- Divider handle -->
      <div
        class="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white/90 shadow-[0_0_0_1px_rgba(31,41,55,0.15)]"
        :style="{ left: position + '%' }"
      >
        <span
          class="absolute top-1/2 left-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand shadow-card"
        >
          <AppIcon name="arrow-right" :size="18" class="-mr-1 rotate-180" />
          <AppIcon name="arrow-right" :size="18" class="-ml-1" />
        </span>
      </div>

      <!-- Accessible control -->
      <input
        v-model.number="position"
        type="range"
        min="0"
        max="100"
        :aria-label="`Reveal before and after of ${title || 'this project'}`"
        class="absolute inset-0 z-20 size-full cursor-ew-resize opacity-0"
      />
    </div>

    <figcaption v-if="title || label" class="flex items-center justify-between p-5">
      <span class="font-display font-bold text-brand">{{ title }}</span>
      <span v-if="label" class="text-sm text-brand-2">{{ label }}</span>
    </figcaption>
  </figure>
</template>
