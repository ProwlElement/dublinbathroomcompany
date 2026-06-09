<script setup lang="ts">
import { fullProcess } from '~/data/process'
import { renovationFaqs } from '~/data/faqs'

usePageSeo({
  title: 'Bathroom Renovations Dublin',
  description:
    'Complete bathroom renovations in Dublin from one project-managed team. Design, supply, tiling, plumbing and installation with fixed, transparent pricing.',
  ogImageId: 'photo-1584622650111-993a426fbf0a',
  path: '/bathroom-renovations',
})
useFaqSchema(renovationFaqs)
useBreadcrumbSchema([
  { name: 'Home', item: '/' },
  { name: 'Bathroom Renovations', item: '/bathroom-renovations' },
])

const included = [
  { icon: 'pencil', title: 'Design & 3D visuals', text: 'A considered layout and realistic 3D renders so you can see the result before we start.' },
  { icon: 'tools', title: 'Strip-out & disposal', text: 'Careful removal of your old bathroom and tidy disposal of all waste and debris.' },
  { icon: 'wrench', title: 'Plumbing & electrics', text: 'First and second fix plumbing and electrics by qualified, registered tradespeople.' },
  { icon: 'grid', title: 'Tiling & finishes', text: 'Precision tiling, painting and finishing to a crisp, magazine-worthy standard.' },
  { icon: 'droplet', title: 'Sanitaryware install', text: 'Supply and fit of WCs, basins, baths, showers and brassware, fully tested.' },
  { icon: 'sparkles', title: 'Snag & clean handover', text: 'A thorough snag, final clean and walkthrough before we hand back your space.' },
]

const materials = [
  'Large-format & herringbone porcelain tiling',
  'Natural stone and marble-effect surfaces',
  'Wall-hung vanities with soft-close storage',
  'Concealed cisterns & rimless WCs',
  'Thermostatic & rainfall shower systems',
  'Frameless glass shower screens',
  'Brushed brass, matt black & chrome brassware',
  'Underfloor heating & heated towel rails',
]
</script>

<template>
  <div>
    <HeroSection
      eyebrow="Complete renovations"
      title="Complete Bathroom Renovations in Dublin"
      subtitle="One team, one fixed price, beautifully managed from first sketch to final clean. We design, supply and install your entire bathroom so you never have to juggle trades."
      image="photo-1584622650111-993a426fbf0a"
      image-alt="Fully renovated modern Dublin bathroom"
      primary-label="Get a Free Quote"
      primary-to="/contact"
      secondary-label="View Our Work"
      secondary-to="/gallery"
      :breadcrumbs="[{ label: 'Bathroom Renovations', to: '/bathroom-renovations' }]"
    />

    <section class="border-b border-line bg-surface">
      <div class="container-px py-8">
        <TrustBar />
      </div>
    </section>

    <!-- Intro -->
    <section class="container-px py-16 sm:py-24">
      <div class="grid items-center gap-12 lg:grid-cols-2">
        <AnimatedReveal>
          <SectionHeading
            eyebrow="A renovation done right"
            title="From dated and tired to beautiful and built to last"
          />
          <p class="mt-5 leading-relaxed text-brand-2">
            A full bathroom renovation is a big step — so we make it feel easy. From the very first
            visit you’ll have a single point of contact who manages every stage, keeps you informed
            and protects your home throughout the works.
          </p>
          <p class="mt-4 leading-relaxed text-brand-2">
            Whether you’re modernising a family bathroom, reworking an ensuite or completely changing
            the layout, you’ll receive a detailed design, a fixed written quote and craftsmanship
            you can genuinely rely on — premium results without premium-showroom pricing.
          </p>
          <NuxtLink to="/contact" class="btn-primary mt-8">
            Start your renovation
            <AppIcon name="arrow-right" :size="18" />
          </NuxtLink>
        </AnimatedReveal>
        <AnimatedReveal :delay="0.15">
          <NuxtImg
            src="photo-1600566753086-00f18fb6b3ea"
            alt="Renovated bathroom with feature tiling and modern vanity"
            :modifiers="{ fit: 'crop' }"
            width="800"
            height="640"
            class="aspect-[5/4] w-full rounded-2xl object-cover shadow-card"
          />
        </AnimatedReveal>
      </div>
    </section>

    <!-- What's included -->
    <section class="bg-surface py-16 sm:py-24">
      <div class="container-px">
        <SectionHeading
          align="center"
          eyebrow="What’s included"
          title="Everything handled, nothing left to chance"
          subtitle="Your fixed price covers the full scope — no vague line items and no surprise extras."
        />
        <AnimatedReveal :stagger="0.1" class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="item in included" :key="item.title" class="card flex flex-col p-7">
            <span class="flex size-12 items-center justify-center rounded-full bg-accent/15 text-accent-strong">
              <AppIcon :name="item.icon" :size="24" />
            </span>
            <h3 class="mt-5 text-lg font-bold text-brand">{{ item.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-brand-2">{{ item.text }}</p>
          </div>
        </AnimatedReveal>
      </div>
    </section>

    <!-- Materials & fixtures -->
    <section class="container-px py-16 sm:py-24">
      <div class="grid items-center gap-12 lg:grid-cols-2">
        <AnimatedReveal class="order-2 lg:order-1">
          <NuxtImg
            src="photo-1616137466211-f939a420be84"
            alt="Premium tiles and bathroom materials"
            :modifiers="{ fit: 'crop' }"
            width="800"
            height="640"
            class="aspect-[5/4] w-full rounded-2xl object-cover shadow-card"
          />
        </AnimatedReveal>
        <AnimatedReveal :delay="0.15" class="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Materials & fixtures"
            title="Premium finishes, sensibly priced"
          />
          <p class="mt-5 leading-relaxed text-brand-2">
            We work with trusted suppliers to source quality tiles, sanitaryware and brassware at fair
            prices — then help you choose finishes that look high-end and stand up to everyday family life.
          </p>
          <ul class="mt-6 grid gap-3 sm:grid-cols-2">
            <li v-for="m in materials" :key="m" class="flex items-start gap-2.5 text-sm text-brand">
              <AppIcon name="check" :size="18" class="mt-0.5 shrink-0 text-accent-strong" />
              {{ m }}
            </li>
          </ul>
        </AnimatedReveal>
      </div>
    </section>

    <!-- Timeline -->
    <section class="bg-cream py-16 sm:py-24">
      <div class="container-px">
        <SectionHeading
          align="center"
          eyebrow="Timeline"
          title="A typical renovation, step by step"
          subtitle="Most full renovations are completed in 2–3 weeks on site once design is signed off."
        />
        <div class="mt-14">
          <ProcessTimeline :steps="fullProcess" variant="timeline" />
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="container-px py-16 sm:py-24">
      <SectionHeading
        align="center"
        eyebrow="Questions"
        title="Bathroom renovation FAQs"
      />
      <div class="mt-12">
        <FAQAccordion :faqs="renovationFaqs" />
      </div>
    </section>

    <CTASection
      title="Let’s design your new bathroom"
      subtitle="Book a free home consultation and we’ll turn your ideas into a clear design and a fixed price."
    />
  </div>
</template>
