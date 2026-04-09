<script setup lang="ts">
import { config } from '~/config'
</script>

<template>
  <section class="relative min-h-screen flex items-center bg-gradient-navy overflow-hidden pt-28">
    <!-- Motif de fond -->
    <div class="absolute inset-0 opacity-5">
      <svg class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>

    <!-- Cercles décoratifs -->
    <div class="absolute top-1/4 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute bottom-0 left-1/4 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl pointer-events-none"></div>

    <div class="section-container relative z-10 py-20">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Contenu gauche -->
        <div class="text-center lg:text-left">
          <!-- Badge RGE -->
          <div class="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm font-semibold text-white mb-6">
            <span class="flex h-2 w-2 relative">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
            </span>
            Disponible — Devis sous 48h
          </div>

          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Expert en
            <span class="text-gradient block">{{ config.metier }}</span>
            certifié RGE
          </h1>

          <p class="text-lg text-white/75 mb-8 max-w-xl mx-auto lg:mx-0">
            {{ config.description }}
          </p>

          <!-- Badges certifications -->
          <div class="flex flex-wrap gap-2 justify-center lg:justify-start mb-8">
            <span
              v-for="cert in config.certifications"
              :key="cert"
              class="cert-badge bg-white/10 text-white border-white/20 text-xs"
            >
              <svg class="size-3 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              {{ cert }}
            </span>
          </div>

          <!-- CTA buttons -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a href="#contact" class="btn-primary text-base px-8 py-4 shadow-orange">
              <svg class="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Devis gratuit
            </a>
            <a :href="config.telephoneHref" class="btn-ghost-light text-base px-8 py-4">
              <svg class="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {{ config.telephone }}
            </a>
          </div>

          <!-- Chiffres clés -->
          <div class="mt-12 grid grid-cols-3 gap-6">
            <div class="text-center lg:text-left">
              <div class="text-3xl font-bold text-white">{{ config.aidePourcentageMax }}%</div>
              <div class="text-sm text-white/60 mt-1">d'aides État</div>
            </div>
            <div class="text-center lg:text-left">
              <div class="text-3xl font-bold text-white">{{ config.noteGoogle }}</div>
              <div class="text-sm text-white/60 mt-1">note Google</div>
            </div>
            <div class="text-center lg:text-left">
              <div class="text-3xl font-bold text-white">{{ config.certifications.length }}</div>
              <div class="text-sm text-white/60 mt-1">certifications</div>
            </div>
          </div>
        </div>

        <!-- Carte droite — Simulateur économies -->
        <div class="lg:flex justify-end hidden">
          <div class="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8">
            <h3 class="text-white font-bold text-xl mb-2">
              💡 Estimez vos économies
            </h3>
            <p class="text-white/60 text-sm mb-6">Simulateur indicatif — diagnostic gratuit pour un chiffrage précis</p>
            <SimulateurEconomies />
          </div>
        </div>
      </div>

      <!-- Simulateur mobile -->
      <div class="lg:hidden mt-12">
        <div class="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
          <h3 class="text-white font-bold text-lg mb-4">💡 Estimez vos économies</h3>
          <SimulateurEconomies />
        </div>
      </div>
    </div>

    <!-- Vague de séparation -->
    <div class="absolute bottom-0 left-0 right-0">
      <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 80L1440 80L1440 30C1200 80 900 10 720 40C540 70 240 0 0 30L0 80Z" fill="white"/>
      </svg>
    </div>
  </section>
</template>
