<script setup lang="ts">
import { config } from '~/config'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="bg-navy-950 text-white">
    <!-- Footer principal -->
    <div class="section-container py-12">
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Colonne 1: Identité -->
        <div class="lg:col-span-2">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg class="size-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
              </svg>
            </div>
            <div>
              <div class="font-bold text-lg">{{ config.nom }}</div>
              <div class="text-orange-400 text-sm">{{ config.metier }} certifié RGE</div>
            </div>
          </div>
          <p class="text-white/50 text-sm leading-relaxed mb-4 max-w-sm">
            {{ config.description }}
          </p>
          <!-- Certifications footer -->
          <div class="flex flex-wrap gap-2">
            <span
              v-for="cert in config.certifications"
              :key="cert"
              class="px-2.5 py-1 bg-white/10 border border-white/20 rounded-full text-xs font-semibold"
            >
              ✓ {{ cert }}
            </span>
          </div>
        </div>

        <!-- Colonne 2: Services -->
        <div>
          <h3 class="font-bold mb-4 text-white">Services</h3>
          <ul class="space-y-2">
            <li v-for="service in config.services" :key="service.id">
              <a
                :href="`#services`"
                class="text-white/50 hover:text-white text-sm transition-colors flex items-center gap-2"
              >
                <span>{{ service.icone }}</span>
                {{ service.nom }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Colonne 3: Contact -->
        <div>
          <h3 class="font-bold mb-4 text-white">Contact</h3>
          <ul class="space-y-3">
            <li>
              <a :href="config.telephoneHref" class="flex items-center gap-2 text-white/50 hover:text-orange-400 text-sm transition-colors">
                <svg class="size-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {{ config.telephone }}
              </a>
            </li>
            <li>
              <a :href="`mailto:${config.email}`" class="flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors">
                <svg class="size-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {{ config.email }}
              </a>
            </li>
            <li class="flex items-start gap-2 text-white/50 text-sm">
              <svg class="size-4 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              {{ config.adresse }}<br/>{{ config.codePostal }} {{ config.ville }}
            </li>
            <li class="flex items-start gap-2 text-white/50 text-sm">
              <svg class="size-4 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              SIRET : {{ config.legal.siret }}
            </li>
          </ul>

          <!-- Aides -->
          <div class="mt-6">
            <h4 class="text-white/60 text-xs font-semibold uppercase tracking-wider mb-3">Aides éligibles</h4>
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="aide in config.aides"
                :key="aide"
                class="px-2 py-1 bg-green-500/20 border border-green-500/30 rounded text-xs text-green-400 font-medium"
              >
                {{ aide }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Barre légale -->
    <div class="border-t border-white/10">
      <div class="section-container py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
        <p>© {{ currentYear }} {{ config.nom }} — Tous droits réservés</p>
        <div class="flex items-center gap-4">
          <a href="/mentions-legales" class="hover:text-white transition-colors">Mentions légales</a>
          <a href="/politique-confidentialite" class="hover:text-white transition-colors">Confidentialité</a>
          <a href="/cgv" class="hover:text-white transition-colors">CGV</a>
        </div>
        <p class="text-white/20">{{ config.legal.assurance }}</p>
      </div>
    </div>
  </footer>
</template>
