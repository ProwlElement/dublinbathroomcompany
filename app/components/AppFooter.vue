<script setup lang="ts">
import { site, footerNav, serviceAreas } from '~/data/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-brand text-white">
    <div class="container-px py-16">
      <div class="grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <AppLogo light />
          <p class="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
            Premium bathroom renovations across Dublin — beautiful designs, transparent fixed
            pricing and expert installation by a settled, fully insured local team.
          </p>
          <div class="mt-6 flex gap-3">
            <a
              :href="site.social.instagram"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              class="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-accent hover:text-brand"
            >
              <AppIcon name="instagram" :size="20" />
            </a>
            <a
              :href="site.social.facebook"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              class="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-accent hover:text-brand"
            >
              <AppIcon name="facebook" :size="20" />
            </a>
            <a
              :href="site.social.pinterest"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest"
              class="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-accent hover:text-brand"
            >
              <AppIcon name="pinterest" :size="20" />
            </a>
          </div>
        </div>

        <div
          v-for="col in footerNav"
          :key="col.title"
          class="lg:col-span-2"
        >
          <h3 class="font-display text-sm font-bold uppercase tracking-wider text-white">{{ col.title }}</h3>
          <ul class="mt-4 space-y-2.5">
            <li v-for="link in col.links" :key="link.label + link.to">
              <NuxtLink :to="link.to" class="text-sm text-white/65 transition-colors hover:text-accent">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="lg:col-span-4">
          <h3 class="font-display text-sm font-bold uppercase tracking-wider text-white">Get in touch</h3>
          <ul class="mt-4 space-y-3 text-sm text-white/70">
            <li class="flex items-start gap-3">
              <AppIcon name="phone" :size="18" class="mt-0.5 shrink-0 text-accent" />
              <a :href="site.phoneHref" class="hover:text-accent">{{ site.phone }}</a>
            </li>
            <li class="flex items-start gap-3">
              <AppIcon name="mail" :size="18" class="mt-0.5 shrink-0 text-accent" />
              <a :href="site.emailHref" class="hover:text-accent">{{ site.email }}</a>
            </li>
            <li class="flex items-start gap-3">
              <AppIcon name="pin" :size="18" class="mt-0.5 shrink-0 text-accent" />
              <span>
                {{ site.address.line1 }}, {{ site.address.line2 }},<br />
                {{ site.address.city }}, {{ site.address.country }}
              </span>
            </li>
            <li class="flex items-start gap-3">
              <AppIcon name="clock" :size="18" class="mt-0.5 shrink-0 text-accent" />
              <span>{{ site.hours }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-12 border-t border-white/10 pt-8">
        <p class="text-xs font-semibold uppercase tracking-wider text-white/50">Areas we serve</p>
        <p class="mt-3 text-sm leading-relaxed text-white/60">
          {{ serviceAreas.join(' · ') }}
        </p>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="container-px flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/50 sm:flex-row">
        <p>© {{ year }} {{ site.name }}. All rights reserved.</p>
        <p>{{ site.tagline }}</p>
      </div>
    </div>
  </footer>
</template>
