<script setup lang="ts">
import { services } from '~/data/services'

const form = reactive({
  name: '',
  email: '',
  phone: '',
  area: '',
  service: '',
  message: '',
})

const submitted = ref(false)
const error = ref('')

const serviceOptions = services.map((s) => s.title)

function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function submit() {
  error.value = ''
  if (!form.name.trim() || !form.phone.trim() || !validEmail(form.email)) {
    error.value = 'Please add your name, a valid email and a phone number so we can reach you.'
    return
  }
  // Static site: in production wire this to Formspree, Netlify Forms or an email API.
  submitted.value = true
}
</script>

<template>
  <div class="card p-6 sm:p-8">
    <transition name="page" mode="out-in">
      <div v-if="submitted" key="done" class="py-10 text-center">
        <span class="mx-auto flex size-16 items-center justify-center rounded-full bg-accent/20 text-accent-strong">
          <AppIcon name="check" :size="32" />
        </span>
        <h3 class="mt-6 text-2xl font-bold text-brand">Thank you, {{ form.name.split(' ')[0] }}!</h3>
        <p class="mx-auto mt-3 max-w-md text-brand-2">
          Your request has been received. A member of our Dublin team will be in touch within one
          working day to arrange your free consultation.
        </p>
      </div>

      <form v-else key="form" novalidate class="space-y-5" @submit.prevent="submit">
        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label for="name" class="mb-1.5 block text-sm font-semibold text-brand">Full name *</label>
            <input
              id="name"
              v-model="form.name"
              type="text"
              autocomplete="name"
              placeholder="Jane Murphy"
              class="w-full rounded-xl border border-line bg-cream/50 px-4 py-3 text-sm text-ink outline-none transition focus:border-brand focus:bg-white"
            />
          </div>
          <div>
            <label for="phone" class="mb-1.5 block text-sm font-semibold text-brand">Phone *</label>
            <input
              id="phone"
              v-model="form.phone"
              type="tel"
              autocomplete="tel"
              placeholder="087 123 4567"
              class="w-full rounded-xl border border-line bg-cream/50 px-4 py-3 text-sm text-ink outline-none transition focus:border-brand focus:bg-white"
            />
          </div>
        </div>

        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label for="email" class="mb-1.5 block text-sm font-semibold text-brand">Email *</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              autocomplete="email"
              placeholder="jane@example.ie"
              class="w-full rounded-xl border border-line bg-cream/50 px-4 py-3 text-sm text-ink outline-none transition focus:border-brand focus:bg-white"
            />
          </div>
          <div>
            <label for="area" class="mb-1.5 block text-sm font-semibold text-brand">Area / Suburb</label>
            <input
              id="area"
              v-model="form.area"
              type="text"
              placeholder="e.g. Rathmines, Dublin 6"
              class="w-full rounded-xl border border-line bg-cream/50 px-4 py-3 text-sm text-ink outline-none transition focus:border-brand focus:bg-white"
            />
          </div>
        </div>

        <div>
          <label for="service" class="mb-1.5 block text-sm font-semibold text-brand">What can we help with?</label>
          <select
            id="service"
            v-model="form.service"
            class="w-full rounded-xl border border-line bg-cream/50 px-4 py-3 text-sm text-ink outline-none transition focus:border-brand focus:bg-white"
          >
            <option value="" disabled>Select a service…</option>
            <option v-for="opt in serviceOptions" :key="opt" :value="opt">{{ opt }}</option>
            <option value="Not sure yet">Not sure yet — I’d like advice</option>
          </select>
        </div>

        <div>
          <label for="message" class="mb-1.5 block text-sm font-semibold text-brand">Tell us about your project</label>
          <textarea
            id="message"
            v-model="form.message"
            rows="4"
            placeholder="A few details about your bathroom, your ideas and rough timing…"
            class="w-full resize-none rounded-xl border border-line bg-cream/50 px-4 py-3 text-sm text-ink outline-none transition focus:border-brand focus:bg-white"
          />
        </div>

        <p v-if="error" class="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{{ error }}</p>

        <button type="submit" class="btn-primary w-full">
          Request My Free Quote
          <AppIcon name="arrow-right" :size="18" />
        </button>
        <p class="text-center text-xs text-muted">
          We’ll only use your details to respond to your enquiry. No spam, ever.
        </p>
      </form>
    </transition>
  </div>
</template>
