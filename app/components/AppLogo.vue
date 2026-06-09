<script setup lang="ts">
withDefaults(defineProps<{ light?: boolean }>(), { light: false })
</script>

<template>
  <span class="flex items-center gap-2.5">
    <span
      class="flex size-9 items-center justify-center rounded-xl bg-brand text-accent"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 11h16M5 11v6a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-6M8 11V6.5A2.5 2.5 0 0 1 10.5 4h0A2.5 2.5 0 0 1 13 6.5"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </span>
    <span class="flex flex-col leading-none">
      <span
        class="font-display text-[15px] font-extrabold tracking-tight"
        :class="light ? 'text-white' : 'text-brand'"
      >
        Dublin Bathroom
      </span>
      <span
        class="font-display text-[11px] font-semibold uppercase tracking-[0.22em]"
        :class="light ? 'text-accent' : 'text-accent-strong'"
      >
        Company
      </span>
    </span>
  </span>
</template>
