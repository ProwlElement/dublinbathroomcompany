<script setup lang="ts">
import type { Project } from '~/types'

usePageSeo({
  title: 'Bathroom Project Gallery Dublin',
  description:
    'Browse recent bathroom renovations across Dublin — family bathrooms, ensuites, wet rooms, walk-in showers, apartment refits and small bathroom transformations.',
  ogImageId: 'photo-1600607687939-ce8a6c25118c',
  path: '/gallery',
})
useBreadcrumbSchema([
  { name: 'Home', item: '/' },
  { name: 'Gallery', item: '/gallery' },
])

const { data: projectsData } = await useAsyncData('gallery-projects', () =>
  queryCollection('projects').order('order', 'ASC').all(),
)
const projects = computed<Project[]>(() => (projectsData.value as Project[]) || [])

const categories = [
  'All',
  'Family Bathrooms',
  'Ensuites',
  'Wet Rooms',
  'Walk-In Showers',
  'Apartment Renovations',
  'Small Bathrooms',
]
const active = ref('All')

const filtered = computed(() =>
  active.value === 'All'
    ? projects.value
    : projects.value.filter((p) => p.category === active.value),
)

const showcase = computed(() => projects.value.filter((p) => p.featured).slice(0, 2))
</script>

<template>
  <div>
    <HeroSection
      eyebrow="Our work"
      title="A Gallery of Dublin Bathrooms"
      subtitle="Real projects, real homes. Explore a selection of bathrooms we’ve designed and built across Dublin city and county."
      image="photo-1600607687939-ce8a6c25118c"
      image-alt="Showcase of completed Dublin bathroom projects"
      :breadcrumbs="[{ label: 'Gallery', to: '/gallery' }]"
    />

    <!-- Before/after showcase -->
    <section class="bg-surface py-16 sm:py-24">
      <div class="container-px">
        <SectionHeading
          align="center"
          eyebrow="Transformations"
          title="Before & after"
          subtitle="Drag to reveal how far these spaces have come."
        />
        <AnimatedReveal :stagger="0.15" class="mt-12 grid gap-8 md:grid-cols-2">
          <BeforeAfterCard
            v-for="p in showcase"
            :key="p.slug"
            :before-image="p.beforeImage"
            :after-image="p.afterImage"
            :title="p.title"
            :label="p.location"
            :alt="p.title"
          />
        </AnimatedReveal>
      </div>
    </section>

    <!-- Filterable grid -->
    <section class="container-px py-16 sm:py-24">
      <SectionHeading
        eyebrow="Project categories"
        title="Browse by project type"
        subtitle="Every project includes design goals, materials and the finished result."
      />

      <div class="mt-8 flex flex-wrap gap-2.5">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="rounded-full border px-4 py-2 text-sm font-semibold transition-colors"
          :class="active === cat
            ? 'border-brand bg-brand text-white'
            : 'border-line bg-white text-brand-2 hover:border-brand/30 hover:text-brand'"
          @click="active = cat"
        >
          {{ cat }}
        </button>
      </div>

      <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <ProjectCard v-for="p in filtered" :key="p.slug" :project="p" />
      </div>

      <p v-if="!filtered.length" class="mt-10 text-center text-brand-2">
        No projects in this category yet — but we’d love to make yours the first.
      </p>
    </section>

    <CTASection
      title="Like what you see?"
      subtitle="Let’s create a bathroom you’ll be proud to show off. Book your free consultation today."
      image="photo-1564540583246-934409427776"
    />
  </div>
</template>
