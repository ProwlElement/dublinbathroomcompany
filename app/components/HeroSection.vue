<script setup lang="ts">
import type { NavLink } from '~/types'
import { stats } from '~/data/site'

withDefaults(
  defineProps<{
    variant?: 'home' | 'page'
    eyebrow?: string
    title: string
    subtitle?: string
    image: string
    imageAlt?: string
    primaryLabel?: string
    primaryTo?: string
    secondaryLabel?: string
    secondaryTo?: string
    breadcrumbs?: NavLink[]
  }>(),
  {
    variant: 'page',
    imageAlt: 'Beautifully renovated modern bathroom',
  },
)
</script>

<template>
  <!-- HOME HERO -->
  <section v-if="variant === 'home'" class="relative overflow-hidden bg-cream">
    <div class="container-px grid items-center gap-12 py-14 lg:grid-cols-2 lg:gap-16 lg:py-24">
      <AnimatedReveal :y="20" class="max-w-xl">
        <span class="eyebrow">
          <span class="h-px w-6 bg-current opacity-60" />
          {{ eyebrow || 'Premium bathrooms at sensible prices' }}
        </span>
        <h1 class="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-brand sm:text-5xl lg:text-6xl">
          {{ title }}
        </h1>
        <p v-if="subtitle" class="mt-6 max-w-lg text-lg leading-relaxed text-brand-2">
          {{ subtitle }}
        </p>
        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <NuxtLink v-if="primaryTo" :to="primaryTo" class="btn-primary">
            {{ primaryLabel }}
            <AppIcon name="arrow-right" :size="18" />
          </NuxtLink>
          <NuxtLink v-if="secondaryTo" :to="secondaryTo" class="btn-ghost">
            {{ secondaryLabel }}
          </NuxtLink>
        </div>

        <dl class="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-8">
          <div v-for="s in stats.slice(0, 3)" :key="s.label">
            <dt class="font-display text-2xl font-extrabold text-brand sm:text-3xl">{{ s.value }}</dt>
            <dd class="mt-1 text-xs leading-tight text-brand-2">{{ s.label }}</dd>
          </div>
        </dl>
      </AnimatedReveal>

      <AnimatedReveal :y="28" :delay="0.15" class="relative">
        <div class="relative overflow-hidden rounded-2xl shadow-card">
          <NuxtImg
            :src="image"
            :alt="imageAlt"
            :modifiers="{ fit: 'crop' }"
            width="900"
            height="1080"
            sizes="sm:100vw lg:50vw"
            preload
            class="aspect-[4/5] size-full object-cover"
          />
        </div>
        <!-- Floating trust badge -->
        <div class="absolute -bottom-5 -left-2 hidden rounded-2xl border border-line bg-white/95 p-4 shadow-card backdrop-blur sm:flex sm:items-center sm:gap-3 lg:-left-6">
          <span class="flex size-11 items-center justify-center rounded-full bg-accent/20 text-accent-strong">
            <AppIcon name="star" :size="22" />
          </span>
          <div>
            <p class="font-display text-sm font-bold text-brand">4.9/5 from 200+ homes</p>
            <p class="text-xs text-brand-2">Rated by Dublin homeowners</p>
          </div>
        </div>
        <div class="absolute -right-2 -top-4 hidden rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-card backdrop-blur md:block lg:-right-6">
          <p class="flex items-center gap-2 font-display text-sm font-bold text-brand">
            <AppIcon name="tag" :size="18" class="text-accent-strong" />
            Fixed pricing
          </p>
        </div>
      </AnimatedReveal>
    </div>
  </section>

  <!-- PAGE HERO -->
  <section v-else class="relative overflow-hidden bg-brand">
    <NuxtImg
      :src="image"
      :alt="imageAlt"
      :modifiers="{ fit: 'crop' }"
      width="1600"
      height="700"
      sizes="100vw"
      preload
      class="absolute inset-0 size-full object-cover opacity-35"
    />
    <div class="absolute inset-0 bg-gradient-to-t from-brand via-brand/80 to-brand/50" aria-hidden="true" />

    <div class="container-px relative py-20 sm:py-28">
      <AnimatedReveal :y="20" class="max-w-3xl">
        <nav v-if="breadcrumbs?.length" aria-label="Breadcrumb" class="mb-5">
          <ol class="flex flex-wrap items-center gap-2 text-sm text-white/60">
            <li><NuxtLink to="/" class="hover:text-accent">Home</NuxtLink></li>
            <li v-for="crumb in breadcrumbs" :key="crumb.to" class="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              <NuxtLink :to="crumb.to" class="hover:text-accent">{{ crumb.label }}</NuxtLink>
            </li>
          </ol>
        </nav>
        <span v-if="eyebrow" class="eyebrow text-accent">
          <span class="h-px w-6 bg-current opacity-60" />
          {{ eyebrow }}
        </span>
        <h1 class="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl">
          {{ title }}
        </h1>
        <p v-if="subtitle" class="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
          {{ subtitle }}
        </p>
        <div v-if="primaryTo || secondaryTo" class="mt-8 flex flex-col gap-3 sm:flex-row">
          <NuxtLink v-if="primaryTo" :to="primaryTo" class="btn-accent">
            {{ primaryLabel }}
            <AppIcon name="arrow-right" :size="18" />
          </NuxtLink>
          <NuxtLink
            v-if="secondaryTo"
            :to="secondaryTo"
            class="btn-ghost border-white/25 bg-white/5 text-white hover:bg-white/10"
          >
            {{ secondaryLabel }}
          </NuxtLink>
        </div>
      </AnimatedReveal>
    </div>
  </section>
</template>
