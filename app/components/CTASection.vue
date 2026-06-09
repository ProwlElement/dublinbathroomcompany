<script setup lang="ts">
import { site } from '~/data/site'

withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    image?: string
  }>(),
  {
    title: 'Ready to transform your bathroom?',
    subtitle:
      'Book your free, no-obligation consultation today. We’ll visit your home, talk through ideas and send you a clear, fixed-price quote.',
    image: 'photo-1507652313519-d4e9174996dd',
  },
)
</script>

<template>
  <section class="container-px py-16 sm:py-24">
    <AnimatedReveal
      class="relative overflow-hidden rounded-2xl bg-brand px-6 py-14 sm:px-12 sm:py-20"
    >
      <NuxtImg
        :src="image"
        alt=""
        aria-hidden="true"
        :modifiers="{ fit: 'crop' }"
        width="1400"
        height="700"
        loading="lazy"
        class="absolute inset-0 size-full object-cover opacity-20"
      />
      <div
        class="absolute inset-0 bg-gradient-to-r from-brand via-brand/95 to-brand/70"
        aria-hidden="true"
      />

      <div class="relative mx-auto max-w-2xl text-center">
        <span class="eyebrow text-accent">
          <span class="h-px w-6 bg-current opacity-60" />
          Free consultation
        </span>
        <h2 class="mt-4 text-3xl font-bold text-white sm:text-4xl">{{ title }}</h2>
        <p class="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">{{ subtitle }}</p>
        <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <NuxtLink to="/contact" class="btn-accent w-full sm:w-auto">
            Get a Free Quote
            <AppIcon name="arrow-right" :size="18" />
          </NuxtLink>
          <a :href="site.phoneHref" class="btn-ghost w-full border-white/25 bg-white/5 text-white hover:bg-white/10 sm:w-auto">
            <AppIcon name="phone" :size="18" />
            {{ site.phone }}
          </a>
        </div>
      </div>
    </AnimatedReveal>
  </section>
</template>
