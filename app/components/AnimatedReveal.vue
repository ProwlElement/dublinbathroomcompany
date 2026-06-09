<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    as?: string
    y?: number
    delay?: number
    duration?: number
    stagger?: number
    once?: boolean
  }>(),
  {
    as: 'div',
    y: 28,
    delay: 0,
    duration: 0.85,
    stagger: 0,
    once: true,
  },
)

const root = ref<HTMLElement | null>(null)
let ctx: { revert: () => void } | null = null

onMounted(() => {
  if (typeof window === 'undefined' || !root.value) return

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced) return

  const { $gsap } = useNuxtApp() as unknown as { $gsap: typeof import('gsap').gsap }
  if (!$gsap) return

  ctx = $gsap.context(() => {
    const targets =
      props.stagger > 0 && root.value
        ? Array.from(root.value.children)
        : root.value

    $gsap.from(targets as gsap.TweenTarget, {
      opacity: 0,
      y: props.y,
      duration: props.duration,
      delay: props.delay,
      ease: 'power3.out',
      stagger: props.stagger,
      scrollTrigger: {
        trigger: root.value as Element,
        start: 'top 85%',
        toggleActions: props.once ? 'play none none none' : 'play none none reverse',
      },
    })
  }, root.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>

<template>
  <component :is="as" ref="root">
    <slot />
  </component>
</template>
