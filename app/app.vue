<script setup lang="ts">
import { site } from '~/data/site'

useHead({
  titleTemplate: (title) =>
    title ? `${title} | ${site.name}` : `${site.name} — ${site.tagline}`,
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
