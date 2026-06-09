<script setup lang="ts">
import { homeProcess } from '~/data/process'
import { generalFaqs } from '~/data/faqs'
import { whyChooseUs as whyCards } from '~/data/services'
import type { Project } from '~/types'

usePageSeo({
  title: 'Bathroom Renovations Dublin',
  description:
    'Dublin Bathroom Company designs and installs premium bathrooms at sensible prices. Renovations, walk-in showers and wet rooms across Dublin with fixed pricing and a free consultation.',
  ogImageId: 'photo-1584622650111-993a426fbf0a',
  path: '/',
})
useBusinessSchema()
useFaqSchema(generalFaqs)

const { data: projects } = await useAsyncData('home-projects', () =>
  queryCollection('projects').order('order', 'ASC').all(),
)
const featured = computed<Project[]>(() =>
  ((projects.value as Project[]) || []).filter((p) => p.featured).slice(0, 3),
)
const beforeAfter = computed<Project[]>(() =>
  ((projects.value as Project[]) || []).slice(0, 2),
)
</script>

<template>
  <div>
    <HeroSection
      variant="home"
      title="Bathrooms Designed Around Real Life."
      subtitle="Premium bathroom renovations across Dublin. Beautiful designs, transparent pricing, expert installation."
      image="photo-1584622650111-993a426fbf0a"
      image-alt="Bright modern Dublin bathroom with warm neutral finishes"
      primary-label="Get a Free Quote"
      primary-to="/contact"
      secondary-label="View Recent Projects"
      secondary-to="/gallery"
    />

    <!-- Trust bar -->
    <section class="border-y border-line bg-surface">
      <div class="container-px py-8">
        <TrustBar />
      </div>
    </section>

    <!-- Services -->
    <section class="container-px py-16 sm:py-24">
      <SectionHeading
        eyebrow="What we do"
        title="Everything your bathroom needs, from one trusted team"
        subtitle="Design, supply and installation handled under one roof — so your project runs smoothly from first idea to final clean."
      />
      <div class="mt-12">
        <ServiceGrid />
      </div>
    </section>

    <!-- Before & After -->
    <section class="bg-surface py-16 sm:py-24">
      <div class="container-px">
        <SectionHeading
          align="center"
          eyebrow="Real transformations"
          title="See the difference good design makes"
          subtitle="Drag the slider to reveal the before and after of recent Dublin projects."
        />
        <AnimatedReveal
          :stagger="0.15"
          class="mt-12 grid gap-8 md:grid-cols-2"
        >
          <BeforeAfterCard
            v-for="project in beforeAfter"
            :key="project.slug"
            :before-image="project.beforeImage"
            :after-image="project.afterImage"
            :title="project.title"
            :label="project.category"
            :alt="project.title"
          />
        </AnimatedReveal>
      </div>
    </section>

    <!-- Why choose us -->
    <section class="container-px py-16 sm:py-24">
      <SectionHeading
        eyebrow="Why Dublin homeowners choose us"
        title="The bathroom company that does things properly"
        subtitle="We built Dublin Bathroom Company to fix everything homeowners dread about renovations — vague quotes, poor communication and rushed workmanship."
      />
      <AnimatedReveal :stagger="0.1" class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="card in whyCards"
          :key="card.title"
          class="card flex flex-col p-7"
        >
          <span class="flex size-12 items-center justify-center rounded-full bg-accent/15 text-accent-strong">
            <AppIcon :name="card.icon" :size="24" />
          </span>
          <h3 class="mt-5 text-lg font-bold text-brand">{{ card.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-brand-2">{{ card.description }}</p>
        </div>
      </AnimatedReveal>
    </section>

    <!-- Process -->
    <section class="bg-brand py-16 text-white sm:py-24">
      <div class="container-px">
        <SectionHeading
          light
          eyebrow="How it works"
          title="A simple, well-managed process"
          subtitle="Four clear stages, one dedicated point of contact, and no surprises along the way."
        />
        <div class="mt-12">
          <ProcessTimeline :steps="homeProcess" variant="cards" />
        </div>
        <div class="mt-12 text-center">
          <NuxtLink to="/process" class="btn-accent">
            See our full process
            <AppIcon name="arrow-right" :size="18" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Recent projects -->
    <section class="container-px py-16 sm:py-24">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Recent projects"
          title="Bathrooms we’re proud of"
          subtitle="A selection of recent renovations across Dublin city and county."
        />
        <NuxtLink to="/gallery" class="btn-ghost shrink-0">
          View full gallery
          <AppIcon name="arrow-right" :size="16" />
        </NuxtLink>
      </div>
      <AnimatedReveal :stagger="0.12" class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <ProjectCard v-for="project in featured" :key="project.slug" :project="project" />
      </AnimatedReveal>
    </section>

    <!-- Testimonials -->
    <section class="bg-surface py-16 sm:py-24">
      <div class="container-px">
        <SectionHeading
          align="center"
          eyebrow="What our clients say"
          title="Trusted in homes across Dublin"
        />
        <div class="mt-12">
          <TestimonialSlider />
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="container-px py-16 sm:py-24">
      <SectionHeading
        align="center"
        eyebrow="Good to know"
        title="Frequently asked questions"
        subtitle="Everything you need to know before starting your bathroom project."
      />
      <div class="mt-12">
        <FAQAccordion :faqs="generalFaqs" />
      </div>
    </section>

    <CTASection />
  </div>
</template>
