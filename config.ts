// ============================================================
// CONFIG — Personnalisez toutes les infos de votre artisan ici
// ============================================================

export const config = {
  // Identité
  nom: "ThermoTech Pro",
  nomCourt: "ThermoTech",
  metier: "Chauffagiste",
  metierPluriel: "Chauffagistes",
  slogan: "Expert certifié RGE — Économies garanties",
  description: "Installation, entretien et remplacement de chaudières, pompes à chaleur et systèmes de chauffage. Certifié RGE pour vous faire bénéficier de toutes les aides de l'État.",

  // Contact
  telephone: "06 XX XX XX XX",
  telephoneHref: "tel:+33600000000",
  email: "contact@thermotech-pro.fr",
  adresse: "15 rue de la Paix",
  ville: "Angers",
  codePostal: "49000",
  departement: "Maine-et-Loire",
  region: "Pays de la Loire",
  siret: "XXX XXX XXX XXXXX",

  // Certifications
  certifications: ["QualiPAC", "RGE", "Qualibat"],
  certificationDetails: [
    {
      nom: "RGE",
      nomComplet: "Reconnu Garant de l'Environnement",
      couleur: "#22C55E",
      description: "La certification RGE est indispensable pour que vos travaux ouvrent droit aux aides de l'État (MaPrimeRénov, CEE, TVA 5.5%). Nous la renouvelons chaque année.",
      benefice: "Obligatoire pour vos aides",
    },
    {
      nom: "QualiPAC",
      nomComplet: "Qualification Pompes à Chaleur",
      couleur: "#3B82F6",
      description: "Qualification spécifique pour l'installation et la maintenance des pompes à chaleur air/air, air/eau et géothermiques. Gage de qualité d'installation.",
      benefice: "Installation PAC garantie",
    },
    {
      nom: "Qualibat",
      nomComplet: "Qualibat Génie Climatique",
      couleur: "#F97316",
      description: "Certification professionnelle délivrée par Qualibat attestant de notre expertise technique et de notre fiabilité. Vérifiée et renouvelée tous les 4 ans.",
      benefice: "Expertise reconnue",
    },
  ],

  // Aides financières
  aides: ["MaPrimeRénov", "CEE", "TVA 5.5%"],
  aidePourcentageMax: 70,
  aidesDetails: [
    {
      nom: "MaPrimeRénov'",
      description: "Aide de l'ANAH pour la rénovation énergétique. Jusqu'à 10 000€ pour une pompe à chaleur selon vos revenus.",
      montantMax: "10 000€",
      conditions: "Propriétaires occupants, revenus modestes prioritaires",
      couleur: "#22C55E",
      icon: "🏠",
    },
    {
      nom: "CEE",
      description: "Certificats d'Économies d'Énergie. Primes versées par les fournisseurs d'énergie pour vos travaux d'efficacité énergétique.",
      montantMax: "4 000€",
      conditions: "Tous travaux d'efficacité énergétique",
      couleur: "#3B82F6",
      icon: "⚡",
    },
    {
      nom: "TVA 5.5%",
      description: "Taux réduit de TVA sur les travaux de rénovation énergétique. Au lieu de 20%, vous ne payez que 5.5% de TVA.",
      montantMax: "-14.5% de TVA",
      conditions: "Logements de plus de 2 ans",
      couleur: "#F97316",
      icon: "💰",
    },
  ],

  // Services
  services: [
    {
      id: "chaudiere",
      nom: "Chaudières & Chauffage Central",
      icone: "🔥",
      resume: "Installation, remplacement et entretien de chaudières gaz, fioul et bois.",
      description: "Nous installons et entretenons tous types de chaudières : gaz condensation, fioul, biomasse. Remplacement express de votre ancienne chaudière avec récupération et mise aux normes complète. Contrat d'entretien annuel disponible.",
      prestations: [
        "Installation chaudière gaz condensation",
        "Remplacement chaudière ancienne génération",
        "Entretien annuel obligatoire",
        "Dépannage 24h/48h",
        "Mise aux normes gaz",
        "Diagnostic complet du réseau",
      ],
      marques: ["Vaillant", "De Dietrich", "Viessmann", "Buderus"],
    },
    {
      id: "pac",
      nom: "Pompes à Chaleur",
      icone: "♻️",
      resume: "PAC air/eau, air/air et géothermique. Installation et mise en service.",
      description: "Spécialiste certifié QualiPAC pour l'installation de pompes à chaleur. Étude thermique gratuite, dimensionnement précis, installation soignée et mise en service par nos techniciens certifiés. COP jusqu'à 5 — faites diviser votre facture énergétique par 3.",
      prestations: [
        "Pompe à chaleur air/eau",
        "PAC air/air (climatisation réversible)",
        "Géothermie (eau/eau)",
        "Étude thermique gratuite",
        "Dimensionnement et simulation économies",
        "SAV et contrat de maintenance",
      ],
      marques: ["Daikin", "Atlantic", "Mitsubishi Electric", "Panasonic"],
    },
    {
      id: "plancher",
      nom: "Plancher Chauffant",
      icone: "🌡️",
      resume: "Plancher chauffant hydraulique et électrique. Rénovation et neuf.",
      description: "Installation de planchers chauffants hydrauliques et électriques. Travaux en rénovation (dalle flottante) ou en construction neuve. Le confort ultime avec un chauffage invisible et une chaleur parfaitement homogène dans toute la pièce.",
      prestations: [
        "Plancher chauffant hydraulique",
        "Plancher chauffant électrique",
        "Rénovation sur dalle existante",
        "Régulation par zone",
        "Compatible PAC basse température",
        "Thermostat connecté",
      ],
      marques: ["Uponor", "Rehau", "Wavin", "Giacomini"],
    },
    {
      id: "clim",
      nom: "Climatisation",
      icone: "❄️",
      resume: "Climatisation réversible mono et multisplit. Installateur certifié.",
      description: "Installation de climatisations réversibles pour le confort été comme hiver. Systèmes monosplit pour une pièce, multisplit pour plusieurs pièces avec une seule unité extérieure. Garantie installation et SAV.",
      prestations: [
        "Climatisation monosplit",
        "Système multisplit",
        "Climatisation gainable",
        "Entretien et nettoyage",
        "Recharge en gaz frigorigène",
        "Remplacement unité défaillante",
      ],
      marques: ["Daikin", "Mitsubishi Electric", "Atlantic", "Hitachi"],
    },
  ],

  // Marques partenaires
  marques: ["Daikin", "Vaillant", "Atlantic", "Viessmann", "De Dietrich", "Mitsubishi Electric", "Panasonic", "Buderus"],

  // Témoignages
  noteGoogle: 4.9,
  nombreAvis: 127,
  temoignages: [
    {
      nom: "Marie D.",
      ville: "Angers",
      note: 5,
      date: "Janvier 2024",
      texte: "Remplacement de ma vieille chaudière par une PAC air/eau. Équipe très professionnelle, devis clair, installation propre. Ma facture de chauffage a été divisée par 2,5 ! Je recommande vivement.",
      travaux: "PAC Air/Eau",
    },
    {
      nom: "Patrick M.",
      ville: "Cholet",
      note: 5,
      date: "Février 2024",
      texte: "Excellente expérience de A à Z. Ils ont géré toutes les démarches pour MaPrimeRénov, je n'ai rien eu à faire. Très à l'écoute et réactifs pour le suivi.",
      travaux: "Chaudière gaz condensation",
    },
    {
      nom: "Sophie L.",
      ville: "Saint-Nazaire",
      note: 5,
      date: "Mars 2024",
      texte: "Intervention rapide pour une panne en plein hiver. Technicien compétent, problème résolu en 2h. Tarif honnête. J'ai pris un contrat d'entretien annuel dans la foulée.",
      travaux: "Dépannage + Entretien",
    },
  ],

  // FAQ
  faq: [
    {
      question: "Quel est le montant des aides pour une pompe à chaleur ?",
      reponse: "Le montant dépend de vos revenus et du type de PAC. Pour une PAC air/eau en remplacement d'une chaudière fioul, vous pouvez cumuler MaPrimeRénov' (jusqu'à 10 000€), les CEE (jusqu'à 4 000€) et la TVA à 5.5%. Au total, jusqu'à 70% du montant des travaux peut être pris en charge. Nous calculons précisément vos aides lors de notre visite de diagnostic gratuite.",
    },
    {
      question: "Êtes-vous bien certifié RGE pour bénéficier des aides ?",
      reponse: "Oui, nous sommes certifiés RGE (Reconnu Garant de l'Environnement), QualiPAC et Qualibat. Ces certifications sont obligatoires pour que vos travaux ouvrent droit aux aides de l'État. Vous pouvez vérifier nos qualifications sur le site gouvernemental qualite-energie.gouv.fr.",
    },
    {
      question: "Combien de temps dure l'installation d'une pompe à chaleur ?",
      reponse: "L'installation d'une PAC air/eau prend généralement 2 à 3 jours selon la configuration de votre logement. Cela inclut la dépose de l'ancien équipement, l'installation de la nouvelle unité, la mise en service et les réglages. Votre chauffage est coupé le temps des travaux — nous intervenons de préférence hors période de grand froid.",
    },
    {
      question: "Proposez-vous un contrat d'entretien annuel ?",
      reponse: "Oui, nous proposons des contrats d'entretien annuel pour chaudières (obligation légale) et pompes à chaleur. L'entretien annuel garantit la performance de votre équipement, valide votre garantie fabricant et est souvent exigé par les assurances. Nos contrats incluent la visite annuelle, les petites pièces d'usure et la priorité en cas de panne.",
    },
    {
      question: "Quelle est la durée de garantie de vos installations ?",
      reponse: "Nous proposons la garantie décennale sur toutes nos installations (obligatoire). Les équipements bénéficient de la garantie fabricant (2 à 5 ans selon les marques). Nous travaillons uniquement avec des marques premium (Daikin, Vaillant, Atlantic...) dont nous sommes installateurs agréés, ce qui vous garantit des pièces disponibles pendant 10 ans.",
    },
    {
      question: "Intervenez-vous en urgence pour les pannes ?",
      reponse: "Oui, nous assurons les interventions d'urgence avec un délai d'intervention de 24 à 48h en semaine. Pour les clients sous contrat d'entretien, nous garantissons une intervention sous 24h. En période hivernale, nous mobilisons une équipe dédiée aux dépannages urgents. Appelez-nous directement pour évaluer la situation.",
    },
  ],

  // Process devis
  etapesDevis: [
    {
      numero: 1,
      titre: "Diagnostic gratuit",
      description: "Un technicien se déplace pour évaluer votre installation, mesurer les besoins thermiques et calculer précisément vos aides.",
      duree: "1h à votre domicile",
      icone: "🔍",
    },
    {
      numero: 2,
      titre: "Devis détaillé",
      description: "Vous recevez un devis transparent avec le coût total, les aides déduites et le reste à charge. Aucun coût caché.",
      duree: "Sous 48h",
      icone: "📋",
    },
    {
      numero: 3,
      titre: "Installation & suivi",
      description: "Nos techniciens certifiés installent votre équipement. Nous gérons les démarches administratives pour vos aides.",
      duree: "2 à 3 jours",
      icone: "🔧",
    },
  ],

  // SEO
  seo: {
    title: "ThermoTech Pro | Chauffagiste RGE certifié — Angers (49)",
    description: "Chauffagiste certifié RGE à Angers. Installation chaudières, pompes à chaleur, climatisation. Profitez de MaPrimeRénov' et CEE. Devis gratuit.",
    keywords: ["chauffagiste Angers", "RGE 49", "pompe à chaleur Angers", "MaPrimeRénov", "installation chaudière", "QualiPAC", "CEE", "rénovation énergétique"],
    ogImage: "/og-image.jpg",
  },

  // Légal
  legal: {
    siret: "XXX XXX XXX XXXXX",
    tva: "FR XX XXX XXX XXX",
    formeJuridique: "SARL",
    capital: "10 000€",
    rcs: "Angers B XXX XXX XXX",
    hebergeur: "Vercel Inc., 340 Pine Street, Suite 1002, San Francisco, CA 94104",
    assurance: "Décennale MAAF Pro — N° contrat XXXXXX",
  },
}

export type Config = typeof config
