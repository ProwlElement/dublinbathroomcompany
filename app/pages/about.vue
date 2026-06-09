<script setup lang="ts">
import { stats } from '~/data/site'

usePageSeo({
  title: 'About Us',
  description:
    'Dublin Bathroom Company is a local, design-led bathroom renovation team delivering premium bathrooms at sensible prices across Dublin. Meet the company behind the work.',
  ogImageId: 'photo-1564540583246-934409427776',
  path: '/about',
})
useBusinessSchema()
useBreadcrumbSchema([
  { name: 'Home', item: '/' },
  { name: 'About', item: '/about' },
])

const values = [
  { icon: 'tag', title: 'Honesty', text: 'Fair, transparent pricing and straight answers — even when it’s not what you hoped to hear.' },
  { icon: 'pencil', title: 'Design first', text: 'We believe great bathrooms start with great design, not just good plumbing.' },
  { icon: 'sparkles', title: 'Craftsmanship', text: 'We sweat the details others skip, because the finish is what you live with every day.' },
  { icon: 'chat', title: 'Communication', text: 'You’ll always know what’s happening, when, and who to call. No chasing required.' },
  { icon: 'pin', title: 'Local accountability', text: 'We’re a settled Dublin team and our reputation travels by word of mouth.' },
  { icon: 'shield', title: 'Reliability', text: 'We turn up, we finish what we start, and we stand over our work in writing.' },
]
</script>

<template>
  <div>
    <HeroSection
      eyebrow="About us"
      title="A Modern Bathroom Company, Built on Trust"
      subtitle="We started Dublin Bathroom Company to give homeowners a genuinely better renovation experience — premium design and proper workmanship, without the showroom price tag."
      image="photo-1564540583246-934409427776"
      image-alt="Beautifully finished modern bathroom"
      :breadcrumbs="[{ label: 'About', to: '/about' }]"
    />

    <!-- Story -->
    <section class="container-px py-16 sm:py-24">
      <div class="grid items-center gap-12 lg:grid-cols-2">
        <AnimatedReveal>
          <SectionHeading eyebrow="Our story" title="Born from a simple frustration" />
          <p class="mt-5 leading-relaxed text-brand-2">
            Like a lot of people, we’d seen renovations go wrong — vague quotes, poor communication,
            jobs dragging on and finishes that didn’t match the promise. We knew bathrooms could be
            done far better, so we built a company around getting the basics right.
          </p>
          <p class="mt-4 leading-relaxed text-brand-2">
            Over a decade of hands-on experience later, Dublin Bathroom Company has grown by doing
            exactly that: designing bathrooms people love, pricing them fairly and installing them to
            a standard we’re proud to put our name to. Most of our work now comes from neighbours,
            friends and repeat clients — which is the highest compliment we could ask for.
          </p>
          <NuxtLink to="/contact" class="btn-primary mt-8">
            Work with us
            <AppIcon name="arrow-right" :size="18" />
          </NuxtLink>
        </AnimatedReveal>
        <AnimatedReveal :delay="0.15">
          <NuxtImg
            src="photo-1600210492486-724fe5c67fb0"
            alt="Modern bathroom designed by Dublin Bathroom Company"
            :modifiers="{ fit: 'crop' }"
            width="800"
            height="640"
            class="aspect-[5/4] w-full rounded-2xl object-cover shadow-card"
          />
        </AnimatedReveal>
      </div>
    </section>

    <!-- Mission + stats -->
    <section class="bg-brand py-16 text-white sm:py-24">
      <div class="container-px grid gap-12 lg:grid-cols-2 lg:items-center">
        <AnimatedReveal>
          <span class="eyebrow text-accent">
            <span class="h-px w-6 bg-current opacity-60" />
            Our mission
          </span>
          <h2 class="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Premium bathrooms within reach of everyday homeowners.
          </h2>
          <p class="mt-5 leading-relaxed text-white/70">
            We exist to make beautifully designed, professionally installed bathrooms accessible to
            ordinary Dublin homes — not just high-end showroom clients. Better design, better
            workmanship and fair, honest pricing for everyone.
          </p>
        </AnimatedReveal>
        <AnimatedReveal :delay="0.1" :stagger="0.1" class="grid grid-cols-2 gap-6">
          <div
            v-for="s in stats"
            :key="s.label"
            class="rounded-2xl border border-white/10 bg-white/5 p-6 text-center"
          >
            <p class="font-display text-3xl font-extrabold text-accent sm:text-4xl">{{ s.value }}</p>
            <p class="mt-2 text-sm text-white/70">{{ s.label }}</p>
          </div>
        </AnimatedReveal>
      </div>
    </section>

    <!-- Values -->
    <section class="container-px py-16 sm:py-24">
      <SectionHeading
        align="center"
        eyebrow="What we value"
        title="The principles behind every project"
      />
      <AnimatedReveal :stagger="0.08" class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="v in values" :key="v.title" class="card flex flex-col p-7">
          <span class="flex size-12 items-center justify-center rounded-full bg-accent/15 text-accent-strong">
            <AppIcon :name="v.icon" :size="24" />
          </span>
          <h3 class="mt-5 text-lg font-bold text-brand">{{ v.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-brand-2">{{ v.text }}</p>
        </div>
      </AnimatedReveal>
    </section>

    <CTASection />
  </div>
</template>
