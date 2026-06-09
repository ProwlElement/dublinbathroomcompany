<script setup lang="ts">
import { services } from '~/data/services'

withDefaults(defineProps<{ limit?: number }>(), { limit: 0 })
</script>

<template>
  <AnimatedReveal
    :stagger="0.12"
    class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
  >
    <ServiceCard
      v-for="service in (limit ? services.slice(0, limit) : services)"
      :key="service.slug"
      :service="service"
    />
  </AnimatedReveal>
</template>
