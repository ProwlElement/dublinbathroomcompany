<script setup lang="ts">
import { fullProcess } from '~/data/process'

usePageSeo({
  title: 'Our Process',
  description:
    'How a bathroom renovation with Dublin Bathroom Company works — from free consultation and survey to design, fixed quotation, installation and completion.',
  ogImageId: 'photo-1556909212-d5b604d0c90d',
  path: '/process',
})
useBreadcrumbSchema([
  { name: 'Home', item: '/' },
  { name: 'Process', item: '/process' },
])

const promises = [
  { icon: 'tag', title: 'A fixed price, in writing', text: 'Your quote is itemised and fixed before we start. The figure we agree is the figure you pay.' },
  { icon: 'chat', title: 'Clear communication', text: 'One dedicated contact, regular updates and honest answers at every stage of your project.' },
  { icon: 'sparkles', title: 'A home treated with respect', text: 'Dust protection, tidy work areas and a spotless clean before we hand back your bathroom.' },
  { icon: 'shield', title: 'A written guarantee', text: 'Our workmanship is guaranteed and your fittings carry full manufacturer warranties.' },
]
</script>

<template>
  <div>
    <HeroSection
      eyebrow="Our process"
      title="Your Renovation Journey, Step by Step"
      subtitle="We’ve refined our process so a bathroom renovation feels calm and organised — not stressful. Here’s exactly what to expect when you work with us."
      image="photo-1556909212-d5b604d0c90d"
      image-alt="Bathroom installation in progress"
      primary-label="Start with a Free Quote"
      primary-to="/contact"
      :breadcrumbs="[{ label: 'Process', to: '/process' }]"
    />

    <section class="border-b border-line bg-surface">
      <div class="container-px py-8"><TrustBar /></div>
    </section>

    <section class="container-px py-16 sm:py-24">
      <SectionHeading
        align="center"
        eyebrow="Six clear stages"
        title="From first chat to finished bathroom"
        subtitle="A structured, well-managed journey with no guesswork and no surprises."
      />
      <div class="mt-16">
        <ProcessTimeline :steps="fullProcess" variant="timeline" />
      </div>
    </section>

    <section class="bg-brand py-16 text-white sm:py-24">
      <div class="container-px">
        <SectionHeading
          light
          align="center"
          eyebrow="Our promise"
          title="What you can count on, every time"
        />
        <AnimatedReveal :stagger="0.1" class="mt-12 grid gap-6 sm:grid-cols-2">
          <div
            v-for="p in promises"
            :key="p.title"
            class="flex gap-5 rounded-2xl border border-white/10 bg-white/5 p-7"
          >
            <span class="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-brand">
              <AppIcon :name="p.icon" :size="24" />
            </span>
            <div>
              <h3 class="text-lg font-bold text-white">{{ p.title }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-white/70">{{ p.text }}</p>
            </div>
          </div>
        </AnimatedReveal>
      </div>
    </section>

    <CTASection
      title="Ready to get started?"
      subtitle="It begins with a simple, free consultation. Let’s talk about your bathroom."
    />
  </div>
</template>
