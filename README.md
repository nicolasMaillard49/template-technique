# 🔥 Template Technique — Artisan certifié RGE

> Template site vitrine pour artisans techniques : **chauffagiste, climatisation, couverture/toiture**.
> Stack : **Nuxt 4 + Vue 3 + TypeScript + TailwindCSS**. Zéro backend. Deploy Vercel en 2 minutes.

---

## 🎯 À qui s'adresse ce template ?

| Métier | Exemples de personnalisation |
|--------|------------------------------|
| Chauffagiste | PAC, chaudières, plancher chauffant |
| Climatisation | Monosplit, multisplit, gainable |
| Couvreur | Toiture, isolation, zinguerie |
| Électricien | Tableau, domotique, bornes EV |
| Plombier | Installation, dépannage, rénovation |

---

## ✨ Fonctionnalités

### Design
- 🎨 Palette sérieuse : bleu nuit + blanc + gris acier
- 🟠 Orange CTA pour maximiser les conversions
- 📱 100% responsive — mobile-first
- ♿ Accessible (WCAG AA, focus visible, aria-labels)

### Sections
1. **Header** — Logo + badges certifications + tel + nav sticky
2. **Hero** — Expert certifié RGE + simulateur économies interactif
3. **Certifications** — RGE, QualiPAC, Qualibat avec explications
4. **Services** — Accordéon animé avec marques partenaires
5. **Aides financières** — MaPrimeRénov', CEE, TVA 5.5% — très visible
6. **Process devis** — 3 étapes illustrées
7. **Marques partenaires** — Daikin, Vaillant, Atlantic...
8. **Témoignages** — Avis Google avec note globale
9. **FAQ technique** — Accordéon 6 questions
10. **Formulaire devis** — Validation complète, RGPD, anti-spam

### Fonctionnalités techniques
- 🧮 **Simulateur économies** — Calcul estimatif PAC selon surface et type logement
- 📊 **JSON-LD** — Schema.org LocalBusiness + Contractor (SEO optimal)
- 🏆 **Badges certifications** — Vérifiables sur qualite-energie.gouv.fr
- 📋 **Formulaire intelligent** — Validation temps réel, étapes claires
- 🚀 **Vercel-ready** — `npm run generate` → déploiement statique

---

## 🚀 Démarrage rapide

```bash
# 1. Cloner
git clone https://github.com/nicolasMaillard49/template-technique.git
cd template-technique

# 2. Installer
npm install

# 3. Développement
npm run dev
# → http://localhost:3000

# 4. Build production
npm run generate
# → .output/public/ (à uploader sur Vercel)
```

---

## ⚙️ Configuration

**Tout est dans `config.ts`** — un seul fichier à modifier :

```typescript
export const config = {
  // Identité
  nom: "ThermoTech Pro",
  metier: "Chauffagiste",

  // Contact
  telephone: "06 XX XX XX XX",
  telephoneHref: "tel:+33600000000", // ← mettre le vrai numéro ici
  email: "contact@votre-domaine.fr",
  adresse: "15 rue de la Paix",
  ville: "Angers",

  // Certifications (adapter selon votre métier)
  certifications: ["QualiPAC", "RGE", "Qualibat"],

  // Aides (adapter selon vos travaux)
  aides: ["MaPrimeRénov", "CEE", "TVA 5.5%"],

  // SEO
  seo: {
    title: "...",
    description: "...",
    keywords: ["chauffagiste Angers", "RGE 49", ...],
  },
}
```

---

## 🚀 Déploiement Vercel

### Option 1 — Interface Vercel (recommandé)
1. Pusher le code sur GitHub
2. Aller sur [vercel.com](https://vercel.com) → New Project
3. Importer le repo → Deploy
4. ✅ Vercel détecte Nuxt automatiquement

### Option 2 — CLI Vercel
```bash
npm i -g vercel
vercel --prod
```

### Option 3 — Build manuel
```bash
npm run generate
# Uploader .output/public/ sur n'importe quel hébergeur statique
```

---

## 📋 Formulaire de contact

Par défaut, le formulaire simule un envoi. Pour le connecter :

### Netlify Forms (gratuit)
```html
<!-- Ajouter à la balise <form> dans ContactSection.vue -->
<form data-netlify="true" name="devis">
  <input type="hidden" name="form-name" value="devis" />
  ...
</form>
```

### Formspree (gratuit jusqu'à 50 soumissions/mois)
```typescript
// Dans ContactSection.vue, handleSubmit()
const response = await fetch('https://formspree.io/f/VOTRE_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form),
})
```

### EmailJS (gratuit jusqu'à 200 emails/mois)
```bash
npm install @emailjs/browser
```

---

## 🔍 SEO — Checklist

- [ ] Modifier `config.seo.title` avec ville et département
- [ ] Adapter `config.seo.keywords` avec votre localité
- [ ] Mettre à jour le SIRET dans `config.legal.siret`
- [ ] Ajouter votre vrai numéro de téléphone
- [ ] Configurer `Google My Business` pour la note réelle
- [ ] Ajouter une vraie photo hero (remplacer le dégradé)
- [ ] Vérifier le JSON-LD sur [schema.org validator](https://validator.schema.org/)

---

## 📁 Structure du projet

```
template-technique/
├── config.ts                 ← ⭐ Config unique — tout personnaliser ici
├── nuxt.config.ts            ← Config Nuxt
├── tailwind.config.ts        ← Design system et tokens
├── assets/
│   └── css/
│       └── main.css          ← Classes globales et composants Tailwind
├── components/
│   ├── SiteHeader.vue        ← Navigation sticky + certifications
│   ├── HeroSection.vue       ← Hero + simulateur
│   ├── SimulateurEconomies.vue ← Calcul économies interactif
│   ├── CertificationsSection.vue ← RGE, QualiPAC, Qualibat
│   ├── ServicesSection.vue   ← Accordéon services
│   ├── AidesSection.vue      ← MaPrimeRénov, CEE, TVA
│   ├── ProcessDevis.vue      ← 3 étapes diagnostic → devis → install
│   ├── MarquesSection.vue    ← Logos marques
│   ├── TemoignagesSection.vue ← Avis Google
│   ├── FaqSection.vue        ← FAQ accordéon technique
│   ├── ContactSection.vue    ← Formulaire devis complet
│   └── SiteFooter.vue        ← Footer complet
└── pages/
    ├── index.vue             ← Page principale + JSON-LD
    └── mentions-legales.vue  ← Page légale RGPD
```

---

## 🎨 Personnalisation design

### Palette couleurs (`tailwind.config.ts`)
```
Bleu nuit :    #1E3A5F  → navy-700
Blanc :        #FFFFFF
Gris acier :   #64748B  → steel-500
Orange CTA :   #F97316  → orange-500
```

### Adapter pour couvreur/électricien
- Changer `metier: "Chauffagiste"` → `"Couvreur"`, `"Électricien"`, etc.
- Adapter les services dans `config.services`
- Modifier les certifications (`RGE`, `Qualibat`, `Qualifelec`...)
- Changer le simulateur pour votre cas d'usage

---

## ⚖️ Conformité légale

Le template inclut :
- ✅ Page mentions légales (LCEN conforme)
- ✅ Formulaire avec case RGPD obligatoire
- ✅ Notice protection des données
- ✅ Mention médiateur consommation
- ✅ Renvoi vérification certifications (qualite-energie.gouv.fr)

**À compléter obligatoirement :**
- SIRET réel dans `config.legal.siret`
- Assurance décennale réelle dans `config.legal.assurance`
- Médiateur consommation (obtenir via votre chambre des métiers)
- CGV (à ajouter si vente en ligne)

---

## 📞 Support & personnalisation

Template livré tel quel. Pour une personnalisation complète, contacter le développeur.

---

*Généré avec OpenClaw × Claude — Template artisan technique v1.0*
