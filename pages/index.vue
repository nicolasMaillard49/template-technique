<script setup lang="ts">
import { config } from '~/config'

// JSON-LD Schema.org — LocalBusiness + Contractor
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
      '@id': `https://www.thermotech-pro.fr/#business`,
      name: config.nom,
      description: config.description,
      url: 'https://www.thermotech-pro.fr',
      telephone: config.telephone,
      email: config.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: config.adresse,
        addressLocality: config.ville,
        postalCode: config.codePostal,
        addressCountry: 'FR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 47.4784,
        longitude: -0.5632,
      },
      areaServed: {
        '@type': 'AdministrativeArea',
        name: config.departement,
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: config.noteGoogle,
        reviewCount: config.nombreAvis,
        bestRating: 5,
        worstRating: 1,
      },
      hasCredential: config.certifications.map(cert => ({
        '@type': 'EducationalOccupationalCredential',
        name: cert,
      })),
      priceRange: '€€',
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '08:00',
          closes: '18:00',
        },
      ],
      sameAs: [
        'https://www.qualite-energie.gouv.fr/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.thermotech-pro.fr/#website',
      url: 'https://www.thermotech-pro.fr',
      name: config.nom,
      description: config.seo.description,
      inLanguage: 'fr-FR',
    },
  ],
}

useHead({
  title: config.seo.title,
  meta: [
    { name: 'description', content: config.seo.description },
    { name: 'keywords', content: config.seo.keywords.join(', ') },
    { property: 'og:title', content: config.seo.title },
    { property: 'og:description', content: config.seo.description },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(jsonLd),
    },
  ],
})
</script>

<template>
  <div class="min-h-screen">
    <!-- Header sticky -->
    <SiteHeader />

    <!-- Sections -->
    <main>
      <!-- 1. Hero + simulateur -->
      <HeroSection />

      <!-- 2. Certifications -->
      <CertificationsSection />

      <!-- 3. Services avec accordéon -->
      <ServicesSection />

      <!-- 4. Aides financières -->
      <AidesSection />

      <!-- 5. Process devis -->
      <ProcessDevis />

      <!-- 6. Marques partenaires -->
      <MarquesSection />

      <!-- 7. Témoignages -->
      <TemoignagesSection />

      <!-- 8. FAQ technique -->
      <FaqSection />

      <!-- 9. CTA final + formulaire -->
      <ContactSection />
    </main>

    <!-- Footer -->
    <SiteFooter />

    <!-- Bouton flottant mobile -->
    <div class="fixed bottom-6 right-6 z-40 flex flex-col gap-3 md:hidden">
      <a
        :href="config.telephoneHref"
        class="w-14 h-14 bg-orange-500 hover:bg-orange-600 rounded-full flex items-center justify-center shadow-orange text-white transition-all duration-200 active:scale-95"
        aria-label="Appeler maintenant"
      >
        <svg class="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      </a>
    </div>
  </div>
</template>
