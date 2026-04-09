<script setup lang="ts">
import { config } from '~/config'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#aides', label: 'Aides État' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#temoignages', label: 'Avis clients' },
  { href: '#contact', label: 'Devis' },
]

onMounted(() => {
  window.addEventListener('scroll', () => {
    isScrolled.value = window.scrollY > 20
  })
})
</script>

<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      isScrolled
        ? 'bg-navy-700 shadow-xl'
        : 'bg-navy-700/95 backdrop-blur-sm'
    ]"
  >
    <!-- Bandeau certifications top -->
    <div class="bg-navy-950 py-1.5">
      <div class="section-container flex items-center justify-between">
        <div class="flex items-center gap-4 overflow-x-auto scrollbar-none">
          <span
            v-for="cert in config.certifications"
            :key="cert"
            class="flex-shrink-0 text-xs font-bold px-2.5 py-0.5 rounded-full bg-white/10 text-white/90 border border-white/20"
          >
            ✓ {{ cert }}
          </span>
          <span class="hidden sm:flex items-center gap-1 text-xs text-white/60 flex-shrink-0">
            <span class="text-yellow-400">★★★★★</span>
            {{ config.noteGoogle }}/5 ({{ config.nombreAvis }} avis Google)
          </span>
        </div>
        <a
          :href="config.telephoneHref"
          class="hidden md:flex items-center gap-1.5 text-sm font-bold text-orange-400 hover:text-orange-300 transition-colors flex-shrink-0"
        >
          <svg class="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          {{ config.telephone }}
        </a>
      </div>
    </div>

    <!-- Nav principale -->
    <nav class="section-container">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <a href="#" class="flex items-center gap-3">
          <div class="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg class="size-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
            </svg>
          </div>
          <div>
            <div class="text-white font-bold text-lg leading-tight">{{ config.nom }}</div>
            <div class="text-orange-400 text-xs font-medium">{{ config.metier }} certifié RGE</div>
          </div>
        </a>

        <!-- Nav desktop -->
        <div class="hidden lg:flex items-center gap-1">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="px-3 py-2 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            {{ link.label }}
          </a>
        </div>

        <!-- CTA + mobile toggle -->
        <div class="flex items-center gap-3">
          <a
            :href="config.telephoneHref"
            class="flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm rounded-lg transition-colors shadow-orange min-h-[44px]"
          >
            <svg class="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span class="hidden sm:block">Appeler</span>
          </a>

          <!-- Mobile menu button -->
          <button
            class="lg:hidden p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            @click="isMobileMenuOpen = !isMobileMenuOpen"
            :aria-expanded="isMobileMenuOpen"
            aria-label="Menu navigation"
          >
            <svg v-if="!isMobileMenuOpen" class="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else class="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile menu -->
      <Transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div v-if="isMobileMenuOpen" class="lg:hidden py-4 border-t border-white/10">
          <div class="flex flex-col gap-1">
            <a
              v-for="link in navLinks"
              :key="link.href"
              :href="link.href"
              class="px-4 py-3 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              @click="isMobileMenuOpen = false"
            >
              {{ link.label }}
            </a>
          </div>
        </div>
      </Transition>
    </nav>
  </header>
</template>
