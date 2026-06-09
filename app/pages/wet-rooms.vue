<script setup lang="ts">
import { wetRoomFaqs } from '~/data/faqs'

usePageSeo({
  title: 'Wet Rooms Dublin',
  description:
    'Fully tanked, waterproof wet rooms designed and installed across Dublin. Level-access, accessible and premium — perfect for modern living and small spaces.',
  ogImageId: 'photo-1604709177225-055f99402ea3',
  path: '/wet-rooms',
})
useFaqSchema(wetRoomFaqs)
useBreadcrumbSchema([
  { name: 'Home', item: '/' },
  { name: 'Wet Rooms', item: '/wet-rooms' },
])

const features = [
  { icon: 'shield', title: 'Certified waterproofing', text: 'Full tanking with a certified system and correct floor falls — the steps that prevent leaks and that we never skip.' },
  { icon: 'expand', title: 'Maximises small spaces', text: 'No tray or enclosure step means you reclaim the whole footprint — ideal for compact or awkward rooms.' },
  { icon: 'check', title: 'Level, step-free access', text: 'Seamless entry suits every age and ability and future-proofs your home beautifully.' },
  { icon: 'sparkles', title: 'Premium, minimal look', text: 'Open, continuous tiling and concealed drainage give a calm, high-end, hotel-style finish.' },
  { icon: 'droplet', title: 'Concealed drainage', text: 'Discreet linear channels and point drains keep the floor clean, modern and easy to maintain.' },
  { icon: 'tools', title: 'Underfloor heating ready', text: 'Add warm, quick-drying floors for comfort and a touch of everyday luxury.' },
]

const ideal = [
  'Compact bathrooms & ensuites',
  'Accessible & mobility-friendly homes',
  'Converting an unused box room',
  'Second bathrooms & utility showers',
  'Modern, minimal design lovers',
  'Future-proofing a family home',
]
</script>

<template>
  <div>
    <HeroSection
      eyebrow="Wet rooms"
      title="Waterproof Wet Rooms, Done Properly"
      subtitle="Fully tanked, level-access wet rooms that look stunning and last. Perfect for modern living, accessibility and making the most of small or awkward spaces."
      image="photo-1604709177225-055f99402ea3"
      image-alt="Contemporary wet room with concealed drainage"
      primary-label="Get a Free Quote"
      primary-to="/contact"
      secondary-label="See Examples"
      secondary-to="/gallery"
      :breadcrumbs="[{ label: 'Wet Rooms', to: '/wet-rooms' }]"
    />

    <section class="border-b border-line bg-surface">
      <div class="container-px py-8"><TrustBar /></div>
    </section>

    <section class="container-px py-16 sm:py-24">
      <div class="grid items-center gap-12 lg:grid-cols-2">
        <AnimatedReveal>
          <SectionHeading
            eyebrow="What is a wet room"
            title="Open, seamless and built to stay watertight"
          />
          <p class="mt-5 leading-relaxed text-brand-2">
            A wet room is a fully waterproofed bathroom where the shower area is open and the floor is
            gently sloped to a discreet drain. There’s no tray and no step — just a sleek, continuous,
            easy-to-clean space.
          </p>
          <p class="mt-4 leading-relaxed text-brand-2">
            Done well, a wet room is one of the smartest upgrades you can make. The secret is in the
            preparation: proper tanking, accurate falls and quality drainage. That’s exactly where our
            experience pays off — and where cheaper installs fall short.
          </p>
          <NuxtLink to="/contact" class="btn-primary mt-8">
            Plan my wet room
            <AppIcon name="arrow-right" :size="18" />
          </NuxtLink>
        </AnimatedReveal>
        <AnimatedReveal :delay="0.15">
          <NuxtImg
            src="photo-1617103996702-96ff29b1c467"
            alt="Modern tiled wet room"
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
          eyebrow="Why a wet room"
          title="The benefits of a professionally built wet room"
        />
        <AnimatedReveal :stagger="0.1" class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="f in features" :key="f.title" class="card flex flex-col p-7">
            <span class="flex size-12 items-center justify-center rounded-full bg-accent/15 text-accent-strong">
              <AppIcon :name="f.icon" :size="24" />
            </span>
            <h3 class="mt-5 text-lg font-bold text-brand">{{ f.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-brand-2">{{ f.text }}</p>
          </div>
        </AnimatedReveal>
      </div>
    </section>

    <section class="container-px py-16 sm:py-24">
      <div class="grid items-center gap-12 lg:grid-cols-2">
        <AnimatedReveal class="order-2 lg:order-1">
          <NuxtImg
            src="photo-1599619351208-3e6c839d6828"
            alt="Accessible level-access wet room"
            :modifiers="{ fit: 'crop' }"
            width="800"
            height="640"
            class="aspect-[5/4] w-full rounded-2xl object-cover shadow-card"
          />
        </AnimatedReveal>
        <AnimatedReveal :delay="0.15" class="order-1 lg:order-2">
          <SectionHeading eyebrow="Is it right for you" title="Wet rooms are ideal for…" />
          <p class="mt-5 leading-relaxed text-brand-2">
            Wet rooms suit far more homes than people expect. Whether you’re tight on space, planning
            ahead for accessibility, or simply love a clean modern look, we’ll advise honestly on
            whether a wet room is the right choice for your room.
          </p>
          <ul class="mt-6 grid gap-3 sm:grid-cols-2">
            <li v-for="i in ideal" :key="i" class="flex items-start gap-2.5 text-sm text-brand">
              <AppIcon name="check" :size="18" class="mt-0.5 shrink-0 text-accent-strong" />
              {{ i }}
            </li>
          </ul>
        </AnimatedReveal>
      </div>
    </section>

    <section class="bg-cream py-16 sm:py-24">
      <div class="container-px">
        <SectionHeading align="center" eyebrow="Questions" title="Wet room FAQs" />
        <div class="mt-12"><FAQAccordion :faqs="wetRoomFaqs" /></div>
      </div>
    </section>

    <CTASection
      title="Considering a wet room?"
      subtitle="Book a free consultation and we’ll tell you honestly what’s possible in your space — and what it will cost."
      image="photo-1604709177225-055f99402ea3"
    />
  </div>
</template>
