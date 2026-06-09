<script setup lang="ts">
import { mainNav, site } from '~/data/site'

const open = ref(false)
const scrolled = ref(false)
const route = useRoute()

function onScroll() {
  scrolled.value = window.scrollY > 12
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

watch(
  () => route.fullPath,
  () => {
    open.value = false
  },
)

watch(open, (v) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = v ? 'hidden' : ''
  }
})
</script>

<template>
  <header
    class="sticky top-0 z-50 transition-all duration-300"
    :class="scrolled ? 'border-b border-line bg-cream/90 backdrop-blur-md shadow-soft' : 'bg-cream/60 backdrop-blur-sm'"
  >
    <div class="container-px flex h-18 items-center justify-between py-3">
      <NuxtLink to="/" aria-label="Dublin Bathroom Company — home">
        <AppLogo />
      </NuxtLink>

      <nav class="hidden items-center gap-1 lg:flex" aria-label="Primary">
        <NuxtLink
          v-for="link in mainNav"
          :key="link.to"
          :to="link.to"
          class="rounded-full px-4 py-2 text-sm font-medium text-brand-2 transition-colors hover:bg-white hover:text-brand"
          active-class="text-brand! bg-white!"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="hidden items-center gap-3 lg:flex">
        <a :href="site.phoneHref" class="flex items-center gap-2 text-sm font-semibold text-brand hover:text-accent-strong">
          <AppIcon name="phone" :size="16" />
          {{ site.phone }}
        </a>
        <NuxtLink to="/contact" class="btn-primary px-5! py-2.5!">Free Quote</NuxtLink>
      </div>

      <button
        type="button"
        class="flex size-11 items-center justify-center rounded-full text-brand lg:hidden"
        :aria-expanded="open"
        aria-label="Toggle menu"
        @click="open = !open"
      >
        <AppIcon :name="open ? 'close' : 'menu'" :size="26" />
      </button>
    </div>

    <!-- Mobile menu -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      leave-active-class="transition duration-150 ease-in"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div v-if="open" class="fixed inset-0 top-[72px] z-40 bg-cream lg:hidden">
        <nav class="container-px flex flex-col gap-1 py-6" aria-label="Mobile">
          <NuxtLink
            v-for="link in mainNav"
            :key="link.to"
            :to="link.to"
            class="rounded-xl px-4 py-3.5 text-lg font-semibold text-brand transition-colors hover:bg-white"
            active-class="bg-white text-accent-strong"
          >
            {{ link.label }}
          </NuxtLink>
          <NuxtLink
            to="/contact"
            class="rounded-xl px-4 py-3.5 text-lg font-semibold text-brand transition-colors hover:bg-white"
          >
            Contact
          </NuxtLink>
          <div class="mt-4 flex flex-col gap-3">
            <NuxtLink to="/contact" class="btn-primary w-full">Get a Free Quote</NuxtLink>
            <a :href="site.phoneHref" class="btn-ghost w-full">
              <AppIcon name="phone" :size="18" />
              {{ site.phone }}
            </a>
          </div>
        </nav>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.h-18 {
  height: 4.5rem;
}
</style>
