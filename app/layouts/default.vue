<template>
  <div class="flex min-h-screen flex-col">
    <QuoteBanner />
    <AppHeader />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
