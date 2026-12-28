// Each item: [anchor id, English name, English benefit, French name, French benefit]
export type Item = readonly [string, string, string, string, string];

export type Division = {
  slug: string;
  en: { title: string; summary: string; benefits: string[] };
  fr: { title: string; summary: string; benefits: string[] };
  items: readonly Item[];
};

export const divisions: Division[] = [
  {
    slug: "telecom-infrastructure",
    en: { title: "Telecommunications Infrastructure", summary: "Deployment, testing and maintenance of the fibre, radio and satellite links that carry your traffic.", benefits: ["Fewer and shorter outages", "Faults located by measurement, not guesswork", "Documented work ready for acceptance"] },
    fr: { title: "Infrastructures de télécommunications", summary: "Déploiement, tests et maintenance des liaisons fibre, radio et satellite qui transportent votre trafic.", benefits: ["Des coupures moins fréquentes et plus courtes", "Des pannes localisées par la mesure", "Des travaux documentés, prêts pour la réception"] },
    items: [
      ["fibre-deployment", "Fibre-optic deployment and maintenance", "Build and maintain fibre routes that deliver capacity you can depend on.", "Déploiement et maintenance de fibre optique", "Construire et entretenir des liaisons fibre offrant une capacité fiable."],
      ["otdr-testing", "Fibre testing, OTDR and troubleshooting", "Find losses, breaks and weak splices quickly, with traces you can keep on file.", "Tests fibre, mesures OTDR et dépannage", "Détecter rapidement pertes, ruptures et épissures faibles, avec des traces à archiver."],
      ["microwave", "Microwave transmission", "Connect sites where fibre is slow or costly to lay, and keep links performing.", "Transmission par faisceaux hertziens", "Relier les sites où la fibre est lente ou coûteuse à poser, et maintenir les performances."],
      ["vsat", "VSAT installation and maintenance", "Bring connectivity to remote locations beyond the reach of terrestrial networks.", "Installation et maintenance VSAT", "Connecter les sites isolés hors de portée des réseaux terrestres."],
      ["infrastructure-audits", "Telecom infrastructure audits", "Know the real condition of your assets before you invest or repair.", "Audits d’infrastructures télécoms", "Connaître l’état réel de vos actifs avant d’investir ou de réparer."],
      ["transmission-optimisation", "Transmission network optimisation", "Get more performance and stability from the network you already own.", "Optimisation des réseaux de transmission", "Tirer plus de performance et de stabilité du réseau existant."],
      ["capacity-management", "Capacity management", "Plan upgrades before congestion affects your customers.", "Gestion de la capacité", "Planifier les extensions avant que la saturation ne touche vos clients."],
      ["network-troubleshooting", "Network troubleshooting", "Restore service faster with a structured diagnosis of root causes.", "Dépannage réseau", "Rétablir le service plus vite grâce à un diagnostic structuré des causes."],
      ["equipment-installation", "Equipment installation and configuration", "Commission equipment correctly the first time and avoid costly rework.", "Installation et configuration d’équipements", "Mettre en service correctement dès la première fois et éviter les reprises."],
      ["maintenance", "Preventive and corrective maintenance", "Reduce unplanned downtime and extend equipment life.", "Maintenance préventive et corrective", "Réduire les arrêts imprévus et prolonger la durée de vie des équipements."],
      ["acceptance", "Acceptance and technical inspections", "Confirm that delivered work meets the specification before you sign.", "Réception et inspections techniques", "Vérifier la conformité des travaux au cahier des charges avant signature."],
    ],
  },
  {
    slug: "connectivity-it",
    en: { title: "Enterprise Connectivity and IT Infrastructure", summary: "Secure, well-managed networks that keep your people, sites and systems working together.", benefits: ["Stable access to business applications", "Protection against unauthorised access", "Networks that grow with your organisation"] },
    fr: { title: "Connectivité d’entreprise et infrastructures IT", summary: "Des réseaux sécurisés et bien gérés pour relier vos équipes, vos sites et vos systèmes.", benefits: ["Un accès stable aux applications métier", "Une protection contre les accès non autorisés", "Des réseaux qui évoluent avec votre organisation"] },
    items: [
      ["lan-wan", "LAN/WAN design and implementation", "A network designed around how your organisation actually works.", "Conception et déploiement LAN/WAN", "Un réseau conçu selon le fonctionnement réel de votre organisation."],
      ["ip-design", "IP network design and configuration", "Clear addressing and routing that are easier to run and expand.", "Conception et configuration de réseaux IP", "Un adressage et un routage clairs, plus simples à exploiter et à étendre."],
      ["routers-switches", "Router and switch configuration", "Consistent, documented settings that reduce errors and downtime.", "Configuration de routeurs et commutateurs", "Des paramètres cohérents et documentés qui limitent erreurs et arrêts."],
      ["wifi", "Enterprise Wi-Fi", "Reliable coverage for staff and guests across offices, hotels and campuses.", "Wi-Fi professionnel", "Une couverture fiable pour le personnel et les visiteurs : bureaux, hôtels et campus."],
      ["monitoring", "Network monitoring and performance", "Spot problems before users report them.", "Supervision et performance réseau", "Détecter les problèmes avant que les utilisateurs ne les signalent."],
      ["security", "Network security and access control", "Limit who can reach what, and reduce exposure to attacks.", "Sécurité réseau et contrôle d’accès", "Maîtriser les accès et réduire l’exposition aux attaques."],
      ["multi-site", "Multi-site connectivity", "Link branches to head office so teams share the same systems.", "Interconnexion multisite", "Relier les agences au siège pour partager les mêmes systèmes."],
      ["optimisation", "Network troubleshooting and optimisation", "Remove bottlenecks that slow down daily work.", "Dépannage et optimisation réseau", "Éliminer les goulots d’étranglement qui ralentissent le travail."],
      ["it-maintenance", "IT infrastructure maintenance", "Keep servers, network and power protection in working order.", "Maintenance des infrastructures IT", "Maintenir serveurs, réseau et protection électrique en bon état."],
      ["business-connectivity", "Business connectivity solutions", "Choose and combine links that match your budget and availability needs.", "Solutions de connectivité pour entreprises", "Choisir et combiner des liaisons adaptées à votre budget et à vos besoins."],
    ],
  },
  {
    slug: "digital-solutions",
    en: { title: "Digital Solutions", summary: "Websites, business email and online visibility that help customers find and trust you.", benefits: ["A credible presence online", "More enquiries from search and maps", "Professional communication under your own name"] },
    fr: { title: "Solutions numériques", summary: "Sites web, e-mail professionnel et visibilité en ligne pour que vos clients vous trouvent et vous fassent confiance.", benefits: ["Une présence en ligne crédible", "Plus de demandes via la recherche et les cartes", "Une communication professionnelle à votre nom"] },
    items: [
      ["websites", "Corporate website development", "Present your organisation clearly and turn visitors into enquiries.", "Création de sites web d’entreprise", "Présenter clairement votre organisation et transformer les visiteurs en demandes."],
      ["ecommerce", "E-commerce development", "Sell online with a store that is simple to manage.", "Création de sites e-commerce", "Vendre en ligne avec une boutique simple à gérer."],
      ["web-maintenance", "Website maintenance", "Keep your site current, secure and available.", "Maintenance de sites web", "Garder votre site à jour, sécurisé et disponible."],
      ["seo", "Search engine optimisation", "Be found by people searching for what you offer.", "Référencement naturel (SEO)", "Être trouvé par ceux qui recherchent votre offre."],
      ["google-business", "Google Business Profile", "Appear accurately on Google Search and Maps.", "Fiche d’établissement Google", "Apparaître correctement sur Google Recherche et Maps."],
      ["visibility", "Digital visibility management", "Keep your online information consistent across channels.", "Gestion de la présence en ligne", "Garder des informations cohérentes sur tous vos canaux."],
      ["email", "Business email solutions", "Email on your own domain, set up for reliable delivery.", "Messagerie professionnelle", "Des e-mails sur votre domaine, configurés pour bien arriver."],
      ["transformation", "Digital transformation consulting", "Decide what to digitise first, based on business value.", "Conseil en transformation numérique", "Prioriser la numérisation selon la valeur pour l’activité."],
    ],
  },
  {
    slug: "consulting-training",
    en: { title: "Technical Consulting and Training", summary: "Independent engineering advice and practical skills for your technical teams.", benefits: ["Better informed investment decisions", "Clear documentation you own", "Teams able to run their own networks"] },
    fr: { title: "Conseil technique et formation", summary: "Un conseil d’ingénierie et des compétences pratiques pour vos équipes techniques.", benefits: ["Des décisions d’investissement mieux éclairées", "Une documentation claire qui vous appartient", "Des équipes capables d’exploiter leurs réseaux"] },
    items: [
      ["telecom-consulting", "Telecommunications engineering consulting", "Sound technical choices for transmission and access projects.", "Conseil en ingénierie des télécommunications", "Des choix techniques solides pour vos projets de transmission et d’accès."],
      ["it-audits", "IT infrastructure audits", "A prioritised view of risks and improvements.", "Audits d’infrastructures IT", "Une vision hiérarchisée des risques et des améliorations."],
      ["performance", "Network performance assessments", "Measured evidence of where your network falls short.", "Évaluation des performances réseau", "Des mesures montrant où votre réseau est en retrait."],
      ["documentation", "Technical documentation", "As-built records and procedures that make maintenance easier.", "Documentation technique", "Dossiers de récolement et procédures qui facilitent la maintenance."],
      ["training", "Telecom and networking training", "Practical sessions matched to the equipment your team uses.", "Formation télécoms et réseaux", "Des sessions pratiques adaptées aux équipements de vos équipes."],
      ["capacity-building", "Enterprise IT capacity building", "Build lasting in-house capability.", "Renforcement des capacités IT", "Développer des compétences internes durables."],
      ["supervision", "Technical project supervision", "Follow up contractors, quality and schedule on your behalf.", "Supervision de projets techniques", "Suivre pour vous les prestataires, la qualité et les délais."],
    ],
  },
];
