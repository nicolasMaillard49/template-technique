<script setup lang="ts">
import { config } from '~/config'

const form = reactive({
  nom: '',
  telephone: '',
  email: '',
  surface: '',
  typeLogement: '',
  typeService: '',
  message: '',
  acceptRgpd: false,
})

const isSubmitting = ref(false)
const isSuccess = ref(false)
const errors = reactive<Record<string, string>>({})

function validate() {
  Object.keys(errors).forEach(k => delete errors[k])
  if (!form.nom.trim()) errors.nom = 'Votre nom est requis'
  if (!form.telephone.trim()) errors.telephone = 'Votre téléphone est requis'
  if (!form.email.trim()) errors.email = 'Votre email est requis'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Email invalide'
  if (!form.acceptRgpd) errors.rgpd = 'Vous devez accepter la politique de confidentialité'
  return Object.keys(errors).length === 0
}

async function handleSubmit() {
  if (!validate()) return
  isSubmitting.value = true

  // Simulation envoi (à remplacer par votre endpoint — Netlify Forms, Formspree, etc.)
  await new Promise(resolve => setTimeout(resolve, 1500))

  isSubmitting.value = false
  isSuccess.value = true

  // Reset form
  Object.assign(form, {
    nom: '', telephone: '', email: '', surface: '',
    typeLogement: '', typeService: '', message: '', acceptRgpd: false,
  })
}
</script>

<template>
  <section id="contact" class="py-20 bg-gradient-navy relative overflow-hidden">
    <!-- Motif fond -->
    <div class="absolute inset-0 opacity-5">
      <svg class="w-full h-full">
        <defs>
          <pattern id="grid2" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid2)" />
      </svg>
    </div>

    <div class="section-container relative z-10">
      <!-- En-tête -->
      <div class="text-center mb-12">
        <div class="inline-flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-full text-sm font-bold mb-6">
          📝 Devis gratuit sans engagement
        </div>
        <h2 class="text-4xl md:text-5xl font-black text-white mb-4">
          Demandez votre devis
        </h2>
        <p class="text-white/70 text-lg">
          Réponse sous 48h — Diagnostic gratuit à domicile
        </p>
      </div>

      <div class="grid lg:grid-cols-3 gap-8">
        <!-- Infos contact -->
        <div class="space-y-6">
          <div class="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
            <h3 class="text-white font-bold text-lg mb-4">Contact direct</h3>
            <div class="space-y-4">
              <a
                :href="config.telephoneHref"
                class="flex items-center gap-4 text-white hover:text-orange-400 transition-colors group"
              >
                <div class="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-orange-400 transition-colors">
                  <svg class="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <div class="text-white/60 text-xs">Téléphone</div>
                  <div class="font-bold text-lg">{{ config.telephone }}</div>
                </div>
              </a>
              <a
                :href="`mailto:${config.email}`"
                class="flex items-center gap-4 text-white hover:text-orange-400 transition-colors"
              >
                <div class="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg class="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div class="text-white/60 text-xs">Email</div>
                  <div class="font-semibold">{{ config.email }}</div>
                </div>
              </a>
              <div class="flex items-center gap-4 text-white">
                <div class="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg class="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div class="text-white/60 text-xs">Zone d'intervention</div>
                  <div class="font-semibold">{{ config.ville }} et {{ config.departement }}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Engagements -->
          <div class="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
            <h3 class="text-white font-bold mb-4">Nos engagements</h3>
            <ul class="space-y-3">
              <li v-for="item in [
                'Devis gratuit et sans engagement',
                'Réponse sous 48h ouvrées',
                'Diagnostic technique gratuit',
                'Gestion des aides de l\'État',
                'Devis transparent, prix TTC',
              ]" :key="item" class="flex items-start gap-2 text-white/80 text-sm">
                <svg class="size-4 text-green-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                </svg>
                {{ item }}
              </li>
            </ul>
          </div>
        </div>

        <!-- Formulaire -->
        <div class="lg:col-span-2">
          <!-- Succès -->
          <Transition
            enter-active-class="transition-all duration-500 ease-out"
            enter-from-class="opacity-0 scale-95"
            enter-to-class="opacity-100 scale-100"
          >
            <div v-if="isSuccess" class="bg-white rounded-2xl p-12 text-center">
              <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg class="size-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-navy-700 mb-3">Demande reçue !</h3>
              <p class="text-steel-600 mb-6">
                Nous vous recontactons sous 48h pour planifier votre diagnostic gratuit.
              </p>
              <button
                class="btn-secondary"
                @click="isSuccess = false"
              >
                Nouvelle demande
              </button>
            </div>
          </Transition>

          <div v-if="!isSuccess" class="bg-white rounded-2xl p-8">
            <form @submit.prevent="handleSubmit" novalidate>
              <div class="grid sm:grid-cols-2 gap-4 mb-4">
                <!-- Nom -->
                <div>
                  <label for="nom" class="form-label">
                    Votre nom <span class="text-error">*</span>
                  </label>
                  <input
                    id="nom"
                    v-model="form.nom"
                    type="text"
                    autocomplete="name"
                    placeholder="Jean Dupont"
                    class="form-input"
                    :class="errors.nom ? 'border-error focus:ring-error' : ''"
                    :aria-describedby="errors.nom ? 'nom-error' : undefined"
                  />
                  <p v-if="errors.nom" id="nom-error" class="text-error text-xs mt-1" role="alert">
                    {{ errors.nom }}
                  </p>
                </div>

                <!-- Téléphone -->
                <div>
                  <label for="telephone" class="form-label">
                    Téléphone <span class="text-error">*</span>
                  </label>
                  <input
                    id="telephone"
                    v-model="form.telephone"
                    type="tel"
                    autocomplete="tel"
                    placeholder="06 XX XX XX XX"
                    class="form-input"
                    :class="errors.telephone ? 'border-error focus:ring-error' : ''"
                  />
                  <p v-if="errors.telephone" class="text-error text-xs mt-1" role="alert">
                    {{ errors.telephone }}
                  </p>
                </div>
              </div>

              <div class="mb-4">
                <label for="email" class="form-label">
                  Email <span class="text-error">*</span>
                </label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  autocomplete="email"
                  placeholder="jean@exemple.fr"
                  class="form-input"
                  :class="errors.email ? 'border-error focus:ring-error' : ''"
                />
                <p v-if="errors.email" class="text-error text-xs mt-1" role="alert">{{ errors.email }}</p>
              </div>

              <div class="grid sm:grid-cols-2 gap-4 mb-4">
                <!-- Surface -->
                <div>
                  <label for="surface" class="form-label">Surface (m²)</label>
                  <input
                    id="surface"
                    v-model="form.surface"
                    type="number"
                    min="10"
                    max="1000"
                    placeholder="ex: 120"
                    class="form-input"
                  />
                </div>

                <!-- Type logement -->
                <div>
                  <label for="typeLogement" class="form-label">Type de logement</label>
                  <select
                    id="typeLogement"
                    v-model="form.typeLogement"
                    class="form-input"
                  >
                    <option value="">Sélectionnez...</option>
                    <option value="maison">Maison individuelle</option>
                    <option value="appartement">Appartement</option>
                    <option value="local_commercial">Local commercial</option>
                  </select>
                </div>
              </div>

              <!-- Type de service -->
              <div class="mb-4">
                <label for="typeService" class="form-label">Service souhaité</label>
                <select
                  id="typeService"
                  v-model="form.typeService"
                  class="form-input"
                >
                  <option value="">Sélectionnez un service...</option>
                  <option v-for="service in config.services" :key="service.id" :value="service.id">
                    {{ service.nom }}
                  </option>
                  <option value="depannage">Dépannage urgent</option>
                  <option value="entretien">Contrat d'entretien</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <!-- Message -->
              <div class="mb-6">
                <label for="message" class="form-label">Décrivez votre projet</label>
                <textarea
                  id="message"
                  v-model="form.message"
                  rows="4"
                  placeholder="Ex: Je souhaite remplacer ma chaudière fioul de 1998 par une pompe à chaleur. Maison de 140m², construction 1975..."
                  class="form-input resize-none"
                ></textarea>
              </div>

              <!-- RGPD -->
              <div class="mb-6">
                <label class="flex items-start gap-3 cursor-pointer">
                  <input
                    v-model="form.acceptRgpd"
                    type="checkbox"
                    class="mt-1 w-4 h-4 text-orange-500 border-steel-300 rounded focus:ring-orange-500 flex-shrink-0"
                  />
                  <span class="text-sm text-steel-600">
                    J'accepte que mes données soient utilisées pour traiter ma demande de devis.
                    <a href="/mentions-legales" class="text-navy-700 hover:text-orange-500 underline">
                      Politique de confidentialité
                    </a>
                    <span class="text-error"> *</span>
                  </span>
                </label>
                <p v-if="errors.rgpd" class="text-error text-xs mt-1" role="alert">{{ errors.rgpd }}</p>
              </div>

              <!-- Submit -->
              <button
                type="submit"
                class="btn-primary w-full text-lg py-4"
                :disabled="isSubmitting"
              >
                <svg v-if="isSubmitting" class="size-5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <svg v-else class="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                {{ isSubmitting ? 'Envoi en cours...' : 'Envoyer ma demande de devis' }}
              </button>

              <p class="text-center text-steel-400 text-xs mt-4">
                Réponse garantie sous 48h — Diagnostic gratuit à domicile — Aucun engagement
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
