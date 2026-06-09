<script setup lang="ts">
import { showerFaqs } from '~/data/faqs'

usePageSeo({
  title: 'Walk-In Showers Dublin',
  description:
    'Modern frameless walk-in showers installed across Dublin. Low and level-access options, easy-clean glass and contemporary finishes that open up your bathroom.',
  ogImageId: 'photo-1620626011761-996317b8d101',
  path: '/walk-in-showers',
})
useFaqSchema(showerFaqs)
useBreadcrumbSchema([
  { name: 'Home', item: '/' },
  { name: 'Walk-In Showers', item: '/walk-in-showers' },
])

const benefits = [
  { icon: 'expand', title: 'Space-saving design', text: 'Removing a bath or bulky enclosure for a walk-in instantly makes a bathroom feel larger and more open.' },
  { icon: 'sparkles', title: 'Frameless & modern', text: 'Slimline frameless glass and large-format tiling create a clean, contemporary, high-end look.' },
  { icon: 'shield', title: 'Safe, level access', text: 'Low-profile and fully level-access options reduce trip hazards — great for all ages and abilities.' },
  { icon: 'droplet', title: 'Powerful, reliable showering', text: 'Thermostatic valves and rainfall heads deliver a consistent, comfortable shower every time.' },
  { icon: 'grid', title: 'Easy to keep clean', text: 'Coated easy-clean glass and minimal grout lines mean less scrubbing and more sparkle.' },
  { icon: 'check', title: 'Built to last', text: 'Quality trays, proper waterproofing and precise tiling so your shower performs for years.' },
]

const finishes = [
  'Frameless & walk-in glass screens',
  'Low-profile slimline shower trays',
  'Level-access tiled shower floors',
  'Rainfall + handset shower systems',
  'Matt black, brushed brass & chrome',
  'Large-format & feature wall tiling',
  'Recessed shelving niches',
  'Linear & concealed drainage',
]
</script>

<template>
  <div>
    <HeroSection
      eyebrow="Walk-in showers"
      title="Modern Walk-In Showers, Beautifully Installed"
      subtitle="Open, frameless and effortlessly clean. Our walk-in showers modernise your bathroom, make daily life easier and create a sense of space — all at a sensible price."
      image="photo-1620626011761-996317b8d101"
      image-alt="Frameless walk-in shower with stone-effect tiling"
      primary-label="Get a Free Quote"
      primary-to="/contact"
      secondary-label="See Examples"
      secondary-to="/gallery"
      :breadcrumbs="[{ label: 'Walk-In Showers', to: '/walk-in-showers' }]"
    />

    <section class="border-b border-line bg-surface">
      <div class="container-px py-8"><TrustBar /></div>
    </section>

    <section class="container-px py-16 sm:py-24">
      <div class="grid items-center gap-12 lg:grid-cols-2">
        <AnimatedReveal>
          <SectionHeading
            eyebrow="Why a walk-in shower"
            title="The single best upgrade for a modern bathroom"
          />
          <p class="mt-5 leading-relaxed text-brand-2">
            Swapping a tired bath or dated cubicle for a sleek walk-in shower is the change our Dublin
            clients love most. It opens up the room, looks instantly contemporary and makes everyday
            showering more comfortable and accessible.
          </p>
          <p class="mt-4 leading-relaxed text-brand-2">
            We design each shower around your space and how you live — getting the layout, drainage and
            glass exactly right — then install it cleanly with quality fittings and a flawless finish.
          </p>
          <NuxtLink to="/contact" class="btn-primary mt-8">
            Design my walk-in shower
            <AppIcon name="arrow-right" :size="18" />
          </NuxtLink>
        </AnimatedReveal>
        <AnimatedReveal :delay="0.15">
          <NuxtImg
            src="photo-1631889993959-41b4e9c6e3c5"
            alt="Contemporary frameless walk-in shower"
            :modifiers="{ fit: 'crop' }"
            width="800"
            height="640"
            class="aspect-[5/4] w-full rounded-2xl object-cover shadow-card"
          />
        </AnimatedReveal>
      </div>
    </section>

    <section class="bg-surface py-16 sm:py-24">
      <div class="container-px">
        <SectionHeading
          align="center"
          eyebrow="The benefits"
          title="Why Dublin homeowners choose walk-in showers"
        />
        <AnimatedReveal :stagger="0.1" class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="b in benefits" :key="b.title" class="card flex flex-col p-7">
            <span class="flex size-12 items-center justify-center rounded-full bg-accent/15 text-accent-strong">
              <AppIcon :name="b.icon" :size="24" />
            </span>
            <h3 class="mt-5 text-lg font-bold text-brand">{{ b.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-brand-2">{{ b.text }}</p>
          </div>
        </AnimatedReveal>
      </div>
    </section>

    <section class="container-px py-16 sm:py-24">
      <div class="grid items-center gap-12 lg:grid-cols-2">
        <AnimatedReveal class="order-2 lg:order-1">
          <NuxtImg
            src="photo-1610701596007-11502861dcfa"
            alt="Walk-in shower finishes and brassware"
            :modifiers="{ fit: 'crop' }"
            width="800"
            height="640"
            class="aspect-[5/4] w-full rounded-2xl object-cover shadow-card"
          />
        </AnimatedReveal>
        <AnimatedReveal :delay="0.15" class="order-1 lg:order-2">
          <SectionHeading eyebrow="Finishes & options" title="Tailored to your style and space" />
          <p class="mt-5 leading-relaxed text-brand-2">
            From compact ensuites to large family bathrooms, we’ll specify the right tray, glass and
            brassware for your room — and help you choose finishes that feel premium without overspending.
          </p>
          <ul class="mt-6 grid gap-3 sm:grid-cols-2">
            <li v-for="f in finishes" :key="f" class="flex items-start gap-2.5 text-sm text-brand">
              <AppIcon name="check" :size="18" class="mt-0.5 shrink-0 text-accent-strong" />
              {{ f }}
            </li>
          </ul>
        </AnimatedReveal>
      </div>
    </section>

    <section class="bg-cream py-16 sm:py-24">
      <div class="container-px">
        <SectionHeading align="center" eyebrow="Questions" title="Walk-in shower FAQs" />
        <div class="mt-12"><FAQAccordion :faqs="showerFaqs" /></div>
      </div>
    </section>

    <CTASection
      title="Ready for a sleek walk-in shower?"
      subtitle="Book a free consultation and we’ll design the perfect walk-in shower for your bathroom."
      image="photo-1620626011761-996317b8d101"
    />
  </div>
</template>
