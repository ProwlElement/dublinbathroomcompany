<script setup lang="ts">
import { testimonials } from '~/data/testimonials'

const active = ref(0)
const count = testimonials.length
let timer: ReturnType<typeof setInterval> | null = null

function go(i: number) {
  active.value = (i + count) % count
}
function next() {
  go(active.value + 1)
}
function prev() {
  go(active.value - 1)
}

function startAuto() {
  if (typeof window === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  stopAuto()
  timer = setInterval(next, 6500)
}
function stopAuto() {
  if (timer) clearInterval(timer)
  timer = null
}

onMounted(startAuto)
onBeforeUnmount(stopAuto)
</script>

<template>
  <div
    class="relative mx-auto max-w-3xl"
    @mouseenter="stopAuto"
    @mouseleave="startAuto"
  >
    <div class="overflow-hidden">
      <div
        class="flex transition-transform duration-700 ease-out"
        :style="{ transform: `translateX(-${active * 100}%)` }"
      >
        <figure
          v-for="t in testimonials"
          :key="t.name"
          class="w-full shrink-0 px-2"
        >
          <div class="card flex flex-col items-center p-8 text-center sm:p-12">
            <AppIcon name="quote" :size="36" class="text-accent" />
            <div class="mt-5 flex gap-1 text-accent">
              <AppIcon v-for="n in t.rating" :key="n" name="star" :size="18" />
            </div>
            <blockquote class="mt-5 text-lg font-medium leading-relaxed text-brand sm:text-xl">
              “{{ t.quote }}”
            </blockquote>
            <figcaption class="mt-6">
              <p class="font-display font-bold text-brand">{{ t.name }}</p>
              <p class="text-sm text-brand-2">{{ t.location }} · {{ t.project }}</p>
            </figcaption>
          </div>
        </figure>
      </div>
    </div>

    <div class="mt-8 flex items-center justify-center gap-4">
      <button
        type="button"
        class="flex size-11 items-center justify-center rounded-full border border-line bg-white text-brand transition-colors hover:border-brand/30 hover:text-accent-strong"
        aria-label="Previous testimonial"
        @click="prev"
      >
        <AppIcon name="arrow-right" :size="18" class="rotate-180" />
      </button>

      <div class="flex items-center gap-2">
        <button
          v-for="(t, i) in testimonials"
          :key="t.name"
          type="button"
          class="h-2 rounded-full transition-all duration-300"
          :class="i === active ? 'w-6 bg-accent' : 'w-2 bg-brand/20 hover:bg-brand/40'"
          :aria-label="`Go to testimonial ${i + 1}`"
          :aria-current="i === active"
          @click="go(i)"
        />
      </div>

      <button
        type="button"
        class="flex size-11 items-center justify-center rounded-full border border-line bg-white text-brand transition-colors hover:border-brand/30 hover:text-accent-strong"
        aria-label="Next testimonial"
        @click="next"
      >
        <AppIcon name="arrow-right" :size="18" />
      </button>
    </div>
  </div>
</template>
