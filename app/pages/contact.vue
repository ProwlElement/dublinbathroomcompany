<script setup lang="ts">
import { site, serviceAreas } from '~/data/site'
import { contactFaqs } from '~/data/faqs'

usePageSeo({
  title: 'Contact & Free Quote',
  description:
    'Request a free, no-obligation bathroom renovation quote in Dublin. Call us or send a message and our local team will be in touch within one working day.',
  ogImageId: 'photo-1571508601891-ca5e7a713859',
  path: '/contact',
})
useBusinessSchema()
useFaqSchema(contactFaqs)
useBreadcrumbSchema([
  { name: 'Home', item: '/' },
  { name: 'Contact', item: '/contact' },
])

const contactCards = [
  { icon: 'phone', label: 'Call us', value: site.phone, href: site.phoneHref },
  { icon: 'chat', label: 'Mobile / WhatsApp', value: site.mobile, href: site.mobileHref },
  { icon: 'mail', label: 'Email', value: site.email, href: site.emailHref },
]
</script>

<template>
  <div>
    <HeroSection
      eyebrow="Get in touch"
      title="Let’s Plan Your New Bathroom"
      subtitle="Tell us a little about your project and we’ll arrange a free home consultation. Expect a friendly reply within one working day."
      image="photo-1571508601891-ca5e7a713859"
      image-alt="Bright, finished modern bathroom"
      :breadcrumbs="[{ label: 'Contact', to: '/contact' }]"
    />

    <section class="container-px py-16 sm:py-24">
      <div class="grid gap-12 lg:grid-cols-5 lg:gap-16">
        <!-- Form -->
        <div class="lg:col-span-3">
          <SectionHeading
            eyebrow="Request a quote"
            title="Tell us about your project"
            subtitle="The more detail you share, the more accurate your quote will be."
          />
          <div class="mt-8">
            <ContactForm />
          </div>
        </div>

        <!-- Info -->
        <div class="lg:col-span-2">
          <div class="space-y-4">
            <a
              v-for="c in contactCards"
              :key="c.label"
              :href="c.href"
              class="card flex items-center gap-4 p-5 transition-all hover:-translate-y-0.5 hover:shadow-card"
            >
              <span class="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent-strong">
                <AppIcon :name="c.icon" :size="22" />
              </span>
              <span>
                <span class="block text-xs font-semibold uppercase tracking-wide text-brand-2">{{ c.label }}</span>
                <span class="block font-display font-bold text-brand">{{ c.value }}</span>
              </span>
            </a>
          </div>

          <div class="card mt-6 p-6">
            <h3 class="flex items-center gap-2 font-display font-bold text-brand">
              <AppIcon name="clock" :size="20" class="text-accent-strong" />
              Opening hours
            </h3>
            <p class="mt-2 text-sm text-brand-2">{{ site.hours }}</p>
            <h3 class="mt-6 flex items-center gap-2 font-display font-bold text-brand">
              <AppIcon name="pin" :size="20" class="text-accent-strong" />
              Where we’re based
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-brand-2">
              {{ site.address.line1 }}<br />
              {{ site.address.line2 }}, {{ site.address.city }}<br />
              {{ site.address.country }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Service areas -->
    <section class="bg-surface py-16 sm:py-24">
      <div class="container-px">
        <SectionHeading
          align="center"
          eyebrow="Service areas"
          title="Proudly serving Dublin city & county"
          subtitle="If you don’t see your area listed, get in touch — chances are we cover it."
        />
        <AnimatedReveal :stagger="0.04" class="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2.5">
          <span
            v-for="area in serviceAreas"
            :key="area"
            class="rounded-full border border-line bg-cream px-4 py-2 text-sm font-medium text-brand"
          >
            {{ area }}
          </span>
        </AnimatedReveal>
      </div>
    </section>

    <!-- FAQ -->
    <section class="container-px py-16 sm:py-24">
      <SectionHeading align="center" eyebrow="Before you ask" title="Quick answers" />
      <div class="mt-12"><FAQAccordion :faqs="contactFaqs" /></div>
    </section>
  </div>
</template>
