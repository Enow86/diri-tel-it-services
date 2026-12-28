export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

const en = {
  nav: { about: "About", services: "Services", industries: "Industries", projects: "Expertise", insights: "Insights", contact: "Contact" },
  cta: { quote: "Request a Quote", discuss: "Discuss Your Project", experts: "Talk to Our Experts", explore: "Explore Our Services", read: "Read article", details: "View details" },
  common: { skip: "Skip to content", menu: "Menu", switchLabel: "Français", home: "Home", placeholder: "To be confirmed", cameroon: "Douala · Yaoundé · all regions of Cameroon", whatsapp: "Chat on WhatsApp", privacy: "Privacy notice", follow: "Follow us", rights: "All rights reserved." },
  tagline: "Engineering reliable connections.",
  home: {
    metaTitle: "Telecom & IT Infrastructure Services in Cameroon",
    metaDesc: "Fibre optic, microwave, VSAT, enterprise networking and IT infrastructure services for organisations in Douala, Yaoundé and across Cameroon.",
    title: "Telecom and IT infrastructure, engineered for uptime.",
    lead: "Fibre, microwave, VSAT and enterprise networks for operators and organisations in Cameroon.",
    servicesTitle: "Four areas of expertise",
    whyTitle: "Why work with us",
    why: [["Engineering first", "We measure, diagnose and design before we recommend equipment."], ["Reliability", "Work is planned around keeping your services running."], ["Responsiveness", "A clear point of contact and practical follow-up."], ["Cost-effective", "Solutions sized to your real needs and budget."]],
    industriesTitle: "Industries we serve",
    capabilitiesTitle: "Technical capabilities",
    capabilities: ["OTDR measurement and fibre fault location", "Microwave and VSAT link maintenance", "IP routing, switching and Wi-Fi design", "Infrastructure audits and acceptance inspections"],
    ctaTitle: "Planning a network or infrastructure project?",
    ctaText: "Tell us about your sites, your constraints and your deadline.",
  },
  about: {
    metaTitle: "About Us", metaDesc: "DIRI TEL/IT Services is a telecommunications and IT infrastructure solutions provider based in Cameroon.",
    title: "An engineering partner for connectivity",
    lead: "DIRI TEL/IT Services provides telecommunications infrastructure, enterprise connectivity, IT infrastructure, digital solutions and technical consulting in Cameroon.",
    visionTitle: "Vision", vision: "To be a trusted engineering partner for connectivity in Cameroon and beyond.",
    missionTitle: "Mission", mission: "To help organisations stay connected through competent, reliable and cost-effective telecom and IT solutions.",
    valuesTitle: "Core values",
    values: [["Competence", "Decisions grounded in engineering practice."], ["Reliability", "We do what we commit to."], ["Integrity", "Honest advice, including when less is enough."], ["Safety", "Field work is planned to protect people and assets."], ["Service", "Your continuity is the measure of our work."]],
    approachTitle: "Our approach",
    approach: [["Understand", "Site conditions, objectives and constraints."], ["Design", "A scoped solution with clear deliverables."], ["Deliver", "Implementation, testing and verification."], ["Support", "Documentation, handover and maintenance."]],
    expertiseTitle: "Technical expertise", expertise: "Our work covers optical fibre, microwave and satellite transmission, IP networks, network security, and the documentation and training that support them.",
  },
  services: { metaTitle: "Services", metaDesc: "Telecom infrastructure, enterprise networking, digital solutions, technical consulting and training in Cameroon.", title: "Services", lead: "From a single fibre fault to a multi-site network, organised in four divisions.", benefits: "What you gain", list: "Services in this division", quoteFor: "Request a quote" },
  industries: {
    metaTitle: "Industries", metaDesc: "Connectivity and IT infrastructure for telecom, banking, government, business, hospitality and construction in Cameroon.",
    title: "Industries", lead: "Different sectors, one requirement: connections that work.",
    list: [["Telecommunications and ISPs", "Field deployment, maintenance, testing and subcontracting support for transmission and access networks."], ["Banking and finance", "Secure, available links between head office, branches and service points."], ["Government and NGOs", "Documented, maintainable infrastructure for institutions and programmes, including remote sites."], ["SMEs and corporations", "Networks, email and websites sized to your business."], ["Hospitality", "Guest Wi-Fi and back-office networks for hotels and commercial establishments."], ["Infrastructure and construction", "Telecom works, technical inspections and supervision on building and civil projects."]],
  },
  projects: {
    metaTitle: "Projects and Expertise", metaDesc: "Technical capabilities and project portfolio of DIRI TEL/IT Services.",
    title: "Projects and expertise", lead: "Our capabilities today, and the space where documented projects will appear.",
    portfolio: "Project portfolio", note: "Case studies will be published when verified project information and client permission are available.",
    slot: "Placeholder: case study to be added", fields: ["Client sector", "Challenge", "Work delivered", "Result"],
  },
  insights: { metaTitle: "Insights", metaDesc: "Practical articles on fibre optics, enterprise networking and network reliability.", title: "Insights", lead: "Practical notes on fibre, networks and reliability." },
  contact: { metaTitle: "Contact Us", metaDesc: "Contact DIRI TEL/IT Services for telecom and IT projects in Douala, Yaoundé and across Cameroon.", title: "Contact us", lead: "Send us a message and we will reply using the details you give.", email: "Email", phone: "Telephone", location: "Location", map: "A map will appear once the business address is confirmed." },
  quote: { metaTitle: "Request a Quote", metaDesc: "Request a quotation for telecom, networking, IT or digital services in Cameroon.", title: "Request a quote", lead: "The more detail you give, the more precise our reply can be." },
  form: {
    name: "Full name", company: "Organisation", email: "Email", phone: "Telephone", message: "Message", details: "Project description", service: "Service needed", other: "Other or not sure", location: "Project location", timeline: "Desired timeline", optional: "optional",
    consent: "I agree that my details may be used to answer this enquiry, as described in the", send: "Send message", sendQuote: "Send request", sending: "Sending…",
    success: "Thank you. Your enquiry has been sent.",
    invalid: "Please check the highlighted fields.", spam: "We could not verify this submission. Please reload the page and try again.", limited: "Too many attempts. Please try again later.", failed: "Your enquiry could not be sent. Please try again later or contact us by telephone or WhatsApp.",
    errors: { required: "This field is required.", email: "Enter a valid email address.", short: "Please give a little more detail (at least 10 characters).", consent: "Your consent is needed to send the form." },
  },
  consent: { text: "We would like to use Google Analytics to understand how this site is used.", accept: "Accept", decline: "Decline" },
  notFound: { title: "Page not found", text: "The page you are looking for does not exist." },
  privacy: {
    metaTitle: "Privacy notice", metaDesc: "How DIRI TEL/IT Services handles the personal data you send through this website.", title: "Privacy notice",
    sections: [["What we collect", "The details you enter in our forms: name, organisation, email, telephone and the content of your request. If you accept analytics, usage statistics about your visit."], ["Why", "To answer your enquiry, prepare quotations and improve this website. We do not sell your data."], ["Who processes it", "Our website host and email delivery provider process data for us and may do so outside Cameroon. If enabled, Cloudflare checks that submissions are not automated, and Google provides analytics."], ["How long", "Enquiries are kept only as long as needed to handle them and meet legal obligations."], ["Your rights", "Under Law No. 2024/017 on personal data protection, you may ask to access, correct or delete your data, or object to its use. Contact us using the details on the contact page."]],
  },
};

export type Dictionary = typeof en;

const fr: Dictionary = {
  nav: { about: "À propos", services: "Services", industries: "Secteurs", projects: "Expertise", insights: "Actualités", contact: "Contact" },
  cta: { quote: "Demander un devis", discuss: "Parlons de votre projet", experts: "Contacter nos experts", explore: "Découvrir nos services", read: "Lire l’article", details: "Voir le détail" },
  common: { skip: "Aller au contenu", menu: "Menu", switchLabel: "English", home: "Accueil", placeholder: "À confirmer", cameroon: "Douala · Yaoundé · toutes les régions du Cameroun", whatsapp: "Écrire sur WhatsApp", privacy: "Politique de confidentialité", follow: "Suivez-nous", rights: "Tous droits réservés." },
  tagline: "L’ingénierie des connexions fiables.",
  home: {
    metaTitle: "Services télécoms et infrastructures IT au Cameroun",
    metaDesc: "Fibre optique, faisceaux hertziens, VSAT, réseaux d’entreprise et infrastructures IT à Douala, Yaoundé et partout au Cameroun.",
    title: "Des infrastructures télécoms et IT conçues pour rester disponibles.",
    lead: "Fibre, faisceaux hertziens, VSAT et réseaux d’entreprise pour les opérateurs et les organisations au Cameroun.",
    servicesTitle: "Quatre domaines d’expertise",
    whyTitle: "Pourquoi nous choisir",
    why: [["L’ingénierie d’abord", "Nous mesurons, diagnostiquons et concevons avant de recommander du matériel."], ["Fiabilité", "Les travaux sont planifiés pour préserver la continuité de vos services."], ["Réactivité", "Un interlocuteur clair et un suivi concret."], ["Maîtrise des coûts", "Des solutions adaptées à vos besoins réels et à votre budget."]],
    industriesTitle: "Secteurs accompagnés",
    capabilitiesTitle: "Capacités techniques",
    capabilities: ["Mesures OTDR et localisation de défauts fibre", "Maintenance de liaisons hertziennes et VSAT", "Routage IP, commutation et conception Wi-Fi", "Audits d’infrastructures et inspections de réception"],
    ctaTitle: "Un projet de réseau ou d’infrastructure ?",
    ctaText: "Présentez-nous vos sites, vos contraintes et vos délais.",
  },
  about: {
    metaTitle: "À propos", metaDesc: "DIRI TEL/IT Services fournit des solutions de télécommunications et d’infrastructures IT au Cameroun.",
    title: "Un partenaire d’ingénierie pour votre connectivité",
    lead: "DIRI TEL/IT Services propose des infrastructures de télécommunications, de la connectivité d’entreprise, des infrastructures IT, des solutions numériques et du conseil technique au Cameroun.",
    visionTitle: "Vision", vision: "Être un partenaire d’ingénierie de confiance pour la connectivité, au Cameroun et au-delà.",
    missionTitle: "Mission", mission: "Aider les organisations à rester connectées grâce à des solutions télécoms et IT compétentes, fiables et économiques.",
    valuesTitle: "Valeurs",
    values: [["Compétence", "Des décisions fondées sur les règles de l’ingénierie."], ["Fiabilité", "Nous faisons ce que nous promettons."], ["Intégrité", "Un conseil honnête, même quand moins suffit."], ["Sécurité", "Les interventions protègent les personnes et les équipements."], ["Service", "Votre continuité d’activité mesure notre travail."]],
    approachTitle: "Notre démarche",
    approach: [["Comprendre", "Le terrain, les objectifs et les contraintes."], ["Concevoir", "Une solution cadrée avec des livrables clairs."], ["Réaliser", "Mise en œuvre, tests et vérification."], ["Accompagner", "Documentation, transfert et maintenance."]],
    expertiseTitle: "Expertise technique", expertise: "Nos activités couvrent la fibre optique, la transmission hertzienne et satellitaire, les réseaux IP, la sécurité réseau, ainsi que la documentation et la formation associées.",
  },
  services: { metaTitle: "Services", metaDesc: "Infrastructures télécoms, réseaux d’entreprise, solutions numériques, conseil et formation au Cameroun.", title: "Services", lead: "D’un défaut fibre à un réseau multisite, quatre pôles d’intervention.", benefits: "Vos bénéfices", list: "Services de ce pôle", quoteFor: "Demander un devis" },
  industries: {
    metaTitle: "Secteurs", metaDesc: "Connectivité et infrastructures IT pour les télécoms, la banque, l’administration, les entreprises, l’hôtellerie et le BTP au Cameroun.",
    title: "Secteurs", lead: "Des métiers différents, une même exigence : des connexions qui fonctionnent.",
    list: [["Télécommunications et FAI", "Déploiement, maintenance, tests et sous-traitance pour les réseaux de transmission et d’accès."], ["Banque et finance", "Des liaisons sûres et disponibles entre siège, agences et points de service."], ["Administrations et ONG", "Des infrastructures documentées et maintenables, y compris sur les sites isolés."], ["PME et grandes entreprises", "Réseaux, messagerie et sites web à la mesure de votre activité."], ["Hôtellerie", "Wi-Fi clients et réseaux internes pour hôtels et établissements commerciaux."], ["Infrastructures et BTP", "Travaux télécoms, inspections et supervision sur les projets de construction et de génie civil."]],
  },
  projects: {
    metaTitle: "Projets et expertise", metaDesc: "Capacités techniques et portefeuille de projets de DIRI TEL/IT Services.",
    title: "Projets et expertise", lead: "Nos capacités actuelles et l’espace réservé aux projets documentés.",
    portfolio: "Portefeuille de projets", note: "Les études de cas seront publiées dès que des informations vérifiées et l’accord des clients seront disponibles.",
    slot: "Emplacement réservé : étude de cas à venir", fields: ["Secteur du client", "Problématique", "Travaux réalisés", "Résultat"],
  },
  insights: { metaTitle: "Actualités", metaDesc: "Articles pratiques sur la fibre optique, les réseaux d’entreprise et la fiabilité réseau.", title: "Actualités", lead: "Notes pratiques sur la fibre, les réseaux et la fiabilité." },
  contact: { metaTitle: "Contact", metaDesc: "Contactez DIRI TEL/IT Services pour vos projets télécoms et IT à Douala, Yaoundé et partout au Cameroun.", title: "Contactez-nous", lead: "Écrivez-nous : nous répondrons aux coordonnées que vous indiquez.", email: "E-mail", phone: "Téléphone", location: "Localisation", map: "Une carte apparaîtra dès que l’adresse de l’entreprise sera confirmée." },
  quote: { metaTitle: "Demander un devis", metaDesc: "Demandez un devis pour des services télécoms, réseaux, IT ou numériques au Cameroun.", title: "Demander un devis", lead: "Plus votre demande est précise, plus notre réponse le sera." },
  form: {
    name: "Nom complet", company: "Organisation", email: "E-mail", phone: "Téléphone", message: "Message", details: "Description du projet", service: "Service souhaité", other: "Autre ou à préciser", location: "Lieu du projet", timeline: "Délai souhaité", optional: "facultatif",
    consent: "J’accepte que mes données servent à répondre à ma demande, comme décrit dans la", send: "Envoyer le message", sendQuote: "Envoyer la demande", sending: "Envoi…",
    success: "Merci. Votre demande a été envoyée.",
    invalid: "Veuillez vérifier les champs signalés.", spam: "Nous n’avons pas pu vérifier cet envoi. Rechargez la page et réessayez.", limited: "Trop de tentatives. Veuillez réessayer plus tard.", failed: "Votre demande n’a pas pu être envoyée. Réessayez plus tard ou contactez-nous par téléphone ou WhatsApp.",
    errors: { required: "Ce champ est obligatoire.", email: "Saisissez une adresse e-mail valide.", short: "Ajoutez quelques précisions (au moins 10 caractères).", consent: "Votre accord est nécessaire pour envoyer le formulaire." },
  },
  consent: { text: "Nous souhaitons utiliser Google Analytics pour comprendre l’usage de ce site.", accept: "Accepter", decline: "Refuser" },
  notFound: { title: "Page introuvable", text: "La page demandée n’existe pas." },
  privacy: {
    metaTitle: "Politique de confidentialité", metaDesc: "Comment DIRI TEL/IT Services traite les données personnelles envoyées via ce site.", title: "Politique de confidentialité",
    sections: [["Données collectées", "Les informations saisies dans nos formulaires : nom, organisation, e-mail, téléphone et contenu de la demande. Si vous acceptez la mesure d’audience, des statistiques sur votre visite."], ["Finalités", "Répondre à votre demande, établir des devis et améliorer ce site. Nous ne vendons pas vos données."], ["Sous-traitants", "Notre hébergeur et notre service d’envoi d’e-mails traitent les données pour notre compte, éventuellement hors du Cameroun. S’ils sont activés, Cloudflare vérifie que les envois ne sont pas automatisés et Google fournit la mesure d’audience."], ["Durée", "Les demandes sont conservées le temps nécessaire à leur traitement et au respect des obligations légales."], ["Vos droits", "La loi n° 2024/017 sur la protection des données personnelles vous permet de demander l’accès, la rectification ou la suppression de vos données, ou de vous opposer à leur utilisation. Contactez-nous via la page contact."]],
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, fr };
