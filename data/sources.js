window.DECRYPTER_2027 = window.DECRYPTER_2027 || {};

// Registre central des références. Les profils et leurs thèmes pointent vers
// ces identifiants afin qu'une source ne soit décrite qu'une seule fois.
window.DECRYPTER_2027.sources = [
  {
    id: "government-calendar", category: "Cadre officiel", name: "Gouvernement français",
    publisher: "Gouvernement français", type: "institution", publishedAt: null, verifiedAt: "2026-08-10", featured: true,
    description: "Calendrier, règles et parrainages",
    url: "https://www.info.gouv.fr/actualite/presidentielle-2027-date-a-retenir-et-informations-cles"
  },
  {
    id: "lcp-candidates", category: "Candidatures", name: "LCP — Assemblée nationale",
    publisher: "LCP", type: "reference-media", publishedAt: "2026-05-15", updatedAt: "2026-07-10", verifiedAt: "2026-08-10", featured: true,
    description: "Recensement mis à jour des candidatures et hypothèses",
    url: "https://lcp.fr/actualites/presidentielle-2027-la-liste-des-candidats-deja-en-lice-et-des-pretendants-436373"
  },
  {
    id: "lemonde-candidates", category: "Rapports de force", name: "Le Monde — Les Décodeurs",
    publisher: "Le Monde", type: "reference-media", publishedAt: "2026-07-02", updatedAt: "2026-07-27", verifiedAt: "2026-08-10", featured: true,
    description: "État des candidatures et des familles politiques",
    url: "https://www.lemonde.fr/les-decodeurs/article/2026/07/02/presidentielle-2027-qui-sont-les-34-candidats-declares-et-probables_6680905_4355771.html"
  },
  {
    id: "ipsos-may-2026", category: "Opinion", name: "Ipsos bva",
    publisher: "Ipsos bva", type: "poll", publishedAt: "2026-06-01", verifiedAt: "2026-08-10", featured: true,
    description: "Rapport complet, configurations et méthodologie",
    url: "https://www.ipsos.com/sites/default/files/ct/news/documents/2026-06/presidentielle-2027-intention-vote-mai26-rapport-complet-web.pdf"
  },
  {
    id: "ifop-july-2026", category: "Opinion", name: "Ifop — historique comparable",
    publisher: "Ifop", type: "poll", publishedAt: "2026-07-08", verifiedAt: "2026-08-10",
    description: "Rapport complet avec cinq vagues dans une même hypothèse de premier tour",
    url: "https://www.ifop.com/wp-content/uploads/2026/07/122649-resultats.pdf"
  },
  {
    id: "rn-project-2022", category: "Projet antérieur", name: "Projet présidentiel de Marine Le Pen",
    publisher: "Rassemblement national", type: "official-party", publishedAt: "2022-03-11", verifiedAt: "2026-08-10",
    description: "Livret Entreprise du projet présidentiel de 2022",
    url: "https://rassemblementnational.fr/documents/WEB-GRN-LIVRET-ENTREPRISE.pdf"
  },
  {
    id: "rn-lepen-candidacy-2026", category: "Candidature", name: "Communiqué de Marine Le Pen",
    publisher: "Rassemblement national", type: "official-campaign", publishedAt: "2026-07-15", verifiedAt: "2026-08-10",
    description: "Communiqué la présentant comme candidate à l'élection présidentielle",
    url: "https://municipales2026.rassemblementnational.fr/communiques/ingerence-interieure-le-senat-invente-le-delit-dopinion-a-la-francaise"
  },
  {
    id: "melenchon-letter-2026", category: "Candidature", name: "Lettre au peuple de France",
    publisher: "Jean-Luc Mélenchon", type: "official-campaign", publishedAt: "2026-05-05", verifiedAt: "2026-08-10",
    description: "Déclaration de candidature et orientations de campagne",
    url: "https://melenchon.fr/wp-content/uploads/2026/05/LETTRE-AU-PEUPLE-DE-FRANCE-.pdf"
  },
  {
    id: "lfi-contributions-2026", category: "Programme", name: "Contributions à L'Avenir en commun",
    publisher: "La France insoumise", type: "official-party", publishedAt: "2026-05-20", verifiedAt: "2026-08-10",
    description: "Processus d'actualisation du programme pour 2027",
    url: "https://lafranceinsoumise.fr/2026/05/20/la-france-insoumise-ouvre-son-programme-a-contributions-citoyennes/"
  },
  {
    id: "melenchon-program-2022", category: "Projet antérieur", name: "L'Avenir en commun — version abrégée",
    publisher: "Jean-Luc Mélenchon", type: "official-campaign", publishedAt: "2022-04-05", verifiedAt: "2026-08-10",
    description: "Programme présidentiel de 2022, utilisé comme socle antérieur",
    url: "https://melenchon.fr/2022/04/05/le-programme-de-jean-luc-melenchon-lavenir-en-commun-version-abregee/"
  },
  {
    id: "attal-campaign-2026", category: "Candidature", name: "Site de campagne de Gabriel Attal",
    publisher: "Gabriel Attal 2027", type: "official-campaign", publishedAt: "2026-05-22", updatedAt: "2026-09-28", verifiedAt: "2026-09-28",
    description: "Candidature, priorités et chantier programmatique",
    url: "https://attalpresident.fr/"
  },
  {
    id: "attal-work-2026", category: "Proposition", name: "Travail et salaires",
    publisher: "Gabriel Attal 2027", type: "official-campaign", publishedAt: null, verifiedAt: "2026-08-10",
    description: "Page thématique consacrée au travail et aux salaires",
    url: "https://attalpresident.fr/programme/travail-salaires"
  },
  {
    id: "attal-debt-2026", category: "Proposition", name: "Dette de l'État",
    publisher: "Gabriel Attal 2027", type: "official-campaign", publishedAt: null, verifiedAt: "2026-08-10",
    description: "Page thématique consacrée aux finances publiques",
    url: "https://attalpresident.fr/programme/dette-de-letat"
  },
  {
    id: "attal-institutions-2026", category: "Proposition", name: "Réforme institutionnelle",
    publisher: "Gabriel Attal 2027", type: "official-campaign", publishedAt: "2026-08-02", verifiedAt: "2026-08-15",
    description: "Entretien au JDD repris sur le site de campagne : réforme soumise aux Français",
    url: "https://attalpresident.fr/actualites/dans-le-jdd-gabriel-attal-veut-proposer-la-plus-grande-reforme-institutionnelle-depuis-1958"
  },
  {
    id: "franceinfo-ps-primary-2026", category: "Candidatures", name: "Primaire du Parti socialiste",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-08-04", verifiedAt: "2026-08-15",
    description: "Dates envisagées, candidats et débat sur le coût de participation",
    url: "https://www.franceinfo.fr/politique/ps/candidats-dates-cout-cinq-questions-sur-la-primaire-du-parti-socialiste-en-vue-de-la-presidentielle-de-2027_8133077.html"
  },
  {
    id: "franceinfo-bayrou-primary-2026", category: "Alliances", name: "François Bayrou et la primaire du centre",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-08-10", verifiedAt: "2026-08-15",
    description: "Appel à une primaire entre « tous ceux qui rejettent les extrêmes »",
    url: "https://www.franceinfo.fr/politique/francois-bayrou/presidentielle-2027-francois-bayrou-veut-une-primaire-contre-les-extremes_8142209.html"
  },
  {
    id: "liberation-hollande-affiches-2026", category: "Campagne", name: "Affichage des proches de François Hollande",
    publisher: "Libération", type: "reference-media", publishedAt: "2026-08-12", verifiedAt: "2026-08-15",
    description: "Campagne d'affichage pour les 72 ans de François Hollande, présentée comme non déclarative",
    url: "https://www.liberation.fr/politique/elections/ce-nest-pas-un-lancement-de-campagne-pour-son-anniversaire-les-proches-de-francois-hollande-lui-offrent-une-campagne-daffichage-20260812_BC4FICZY2FHHFOYKPB6HUEZZHM/"
  },
  {
    id: "tf1-ref-debate-2026", category: "Campagne", name: "Annonce du débat de la REF sur LCI",
    publisher: "TF1 Info", type: "reference-media", publishedAt: "2026-07-28", verifiedAt: "2026-08-29",
    description: "Annonce préalable du débat du 27 août 2026 organisé par le Medef et diffusé par LCI",
    url: "https://www.tf1info.fr/politique/election-presidentielle-2027-lci-organisera-le-27-aout-un-grand-debat-avec-sept-candidats-declares-ou-pressentis-2455591.html"
  },
  {
    id: "franceinfo-darmanin-philippe-2026", category: "Alliances", name: "Ralliement de Gérald Darmanin à Édouard Philippe",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-08-18", verifiedAt: "2026-08-18",
    description: "Renoncement à candidature et soutien au candidat Horizons, annoncé le 17 août dans la presse régionale",
    url: "https://www.franceinfo.fr/elections/presidentielle/presidentielle-2027-gerald-darmanin-rallie-le-camp-edouard-philippe_8151761.html"
  },
  {
    id: "franceinfo-lalanne-2026", category: "Candidature", name: "Candidature de Francis Lalanne",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-08-19", verifiedAt: "2026-08-21",
    description: "Annonce de candidature, soutien de France Libre et premier meeting à Paris",
    url: "https://www.franceinfo.fr/elections/presidentielle/presidentielle-2027-le-chanteur-francis-lalanne-officiellement-candidat-premier-meeting-vendredi-a-paris_8153588.html"
  },
  {
    id: "lefigaro-lalanne-2026", category: "Candidature", name: "Campagne et cadre judiciaire de Francis Lalanne",
    publisher: "Le Figaro", type: "reference-media", publishedAt: "2026-08-19", verifiedAt: "2026-08-21",
    description: "Meeting de lancement, orientations annoncées et fin d’inéligibilité mi-octobre 2026",
    url: "https://www.lefigaro.fr/elections/presidentielles/presidentielle-francis-lalanne-lance-sa-campagne-samedi-avec-un-premier-meeting-20260819"
  },
  {
    id: "lindependant-glucksmann-2026", category: "Candidature", name: "Officialisation attendue de Raphaël Glucksmann",
    publisher: "L’Indépendant", type: "reference-media", publishedAt: "2026-08-19", verifiedAt: "2026-08-21",
    description: "Annonce pressentie au 20 Heures de TF1 le 23 août, avec primaire du pôle socialiste",
    url: "https://www.lindependant.fr/2026/08/19/presidentielle-2027-cest-la-fin-dun-vrai-faux-suspense-raphael-glucksmann-devrait-annoncer-officiellement-sa-candidature-sur-tf1-dans-les-prochains-13514345.php"
  },
  {
    id: "franceinfo-glucksmann-2026", category: "Candidature", name: "Candidature de Raphaël Glucksmann",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-08-23", verifiedAt: "2026-08-26",
    description: "Officialisation au 20 Heures de TF1, participation à la primaire et premières propositions",
    url: "https://www.franceinfo.fr/elections/presidentielle/le-cofondateur-de-place-publique-raphael-glucksmann-officialise-sa-candidature-a-l-election-presidentielle-pour-relever-la-france_8158841.html"
  },
  {
    id: "tf1-glucksmann-2026", category: "Candidature", name: "Interview TF1 — Raphaël Glucksmann",
    publisher: "TF1 Info", type: "reference-media", publishedAt: "2026-08-23", verifiedAt: "2026-08-26",
    description: "Déclaration de candidature, primaire d’octobre et rupture annoncée avec LFI en cas de victoire",
    url: "https://www.tf1info.fr/politique/oui-je-suis-candidat-a-l-election-presidentielle-2027-confirme-raphael-glucksmann-place-publique-sur-tf1-2459966.html"
  },
  {
    id: "lcp-glucksmann-2026", category: "Candidature", name: "LCP — candidature de Raphaël Glucksmann",
    publisher: "LCP", type: "reference-media", publishedAt: "2026-08-23", verifiedAt: "2026-08-26",
    description: "Officialisation et participation à la primaire sociale-démocrate d’octobre",
    url: "https://lcp.fr/actualites/presidentielle-2027-raphael-glucksmann-officialise-sa-candidature-et-participera-a-la"
  },
  {
    id: "franceinfo-jadot-glucksmann-2026", category: "Alliances", name: "Soutien de Yannick Jadot à Raphaël Glucksmann",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-08-24", verifiedAt: "2026-08-26",
    description: "Ralliement annoncé sur France Inter et rôle sur un « état d’urgence écologique »",
    url: "https://www.franceinfo.fr/elections/presidentielle/presidentielle-2027-le-senateur-ecologiste-yannick-jadot-soutient-raphael-glucksmann-sans-hesitation-estimant-qu-il-peut-gagner-cette-election_8159192.html"
  },
  {
    id: "franceinfo-ps-primary-modalities-2026", category: "Primaires", name: "Modalités de la primaire PS–Place publique",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-08-25", verifiedAt: "2026-08-26",
    description: "Ratification de l’accord : deux tours les 9-10 et 16-17 octobre, scrutin électronique, cotisation 15 euros",
    url: "https://www.franceinfo.fr/politique/ps/le-parti-socialiste-valide-l-accord-sur-les-modalites-de-la-primaire-a-laquelle-participera-raphael-glucksmann_8161388.html"
  },
  {
    id: "lemonde-maurel-grs-2026", category: "Primaires", name: "Participation de la GRS à la primaire",
    publisher: "Le Monde", type: "reference-media", publishedAt: "2026-08-26", verifiedAt: "2026-08-26",
    description: "Annonce de la Gauche républicaine et socialiste ; candidat éventuel après le campus d’été du PS",
    url: "https://www.lemonde.fr/politique/article/2026/08/26/presidentielle-2027-le-parti-du-depute-emmanuel-maurel-participera-a-la-primaire-du-ps-et-de-place-publique_6757377_823448.html"
  },
  {
    id: "harris-august-2026", category: "Opinion", name: "Toluna Harris Interactive — août 2026",
    publisher: "Toluna Harris Interactive", type: "poll", publishedAt: "2026-08-24", verifiedAt: "2026-08-26", featured: true,
    description: "Baromètre M6/RTL : terrains des 18-19 août, 1 764 inscrits, cinq hypothèses de premier tour",
    url: "https://tolunacorporate.com/wp-content/uploads/2026/08/Rapport-Toluna-Barometre-Presidentielle-2027-Vague-4-M6-RTL-Aout-2026.pdf"
  },
  {
    id: "lcp-philippe-mayotte-2026", category: "Propositions", name: "Propositions d’Édouard Philippe pour Mayotte",
    publisher: "LCP", type: "reference-media", publishedAt: "2026-08-20", verifiedAt: "2026-08-21",
    description: "Suspension de l’asile, du droit du sol et de l’immigration familiale à Mayotte pendant le quinquennat",
    url: "https://lcp.fr/actualites/mayotte-pour-edouard-philippe-l-urgence-est-de-fermer-les-vannes-de-l-immigration-440519"
  },
  {
    id: "horizons-campaign-2026", category: "Candidature", name: "Discours et campagne d'Édouard Philippe",
    publisher: "Horizons", type: "official-party", publishedAt: "2026-07-05", verifiedAt: "2026-08-10",
    description: "Actualités de campagne et discours officiels",
    url: "https://horizonsleparti.fr/discours-dedouard-philippe-lors-de-son-grand-meeting-a-ladidas-arena-5-juillet-2026/"
  },
  {
    id: "horizons-manifesto", category: "Orientations", name: "Le Manifeste",
    publisher: "Horizons", type: "official-party", publishedAt: null, verifiedAt: "2026-08-10",
    description: "Principes politiques du parti Horizons",
    url: "https://horizonsleparti.fr/le-manifeste/"
  },
  {
    id: "horizons-documents", category: "Travaux thématiques", name: "Notes et documents d'Horizons",
    publisher: "Horizons", type: "official-party", publishedAt: null, verifiedAt: "2026-08-10",
    description: "Index des travaux sur la dette, l'énergie, l'Europe et les services publics",
    url: "https://horizonsleparti.fr/demande-de-documents/"
  },
  {
    id: "lr-designation-2026", category: "Candidature", name: "Désignation de Bruno Retailleau",
    publisher: "Les Républicains", type: "official-party", publishedAt: "2026-04-20", verifiedAt: "2026-08-10",
    description: "Annonce de sa désignation comme candidat des Républicains",
    url: "https://republicains.fr/actualites/2026/04/20/bruno-retailleau-largement-designe-comme-candidat-des-republicains-pour-lelection-presidentielle/"
  },
  {
    id: "lr-proposals-2026", category: "Programme", name: "Nos propositions — Le travail gagnant",
    publisher: "Les Républicains", type: "official-party", publishedAt: "2026-01-01", verifiedAt: "2026-08-10",
    description: "Brochure économique publiée par Les Républicains",
    url: "https://republicains.fr/wp-content/uploads/2026/01/51705_LesRepublicains_Brochures_A5-40P_DEF.pdf"
  },
  {
    id: "retailleau-interview-2026", category: "Propositions", name: "Ma candidature ira jusqu'au bout",
    publisher: "Les Républicains", type: "official-party", publishedAt: "2026-05-31", verifiedAt: "2026-08-10",
    description: "Entretien sur la candidature et la politique migratoire",
    url: "https://republicains.fr/actualites/2026/05/31/ma-candidature-ira-jusquau-bout/"
  },
  {
    id: "glucksmann-proposals-2026", category: "Propositions", name: "Premières lignes d'un possible programme",
    publisher: "LCP", type: "reference-media", publishedAt: null, verifiedAt: "2026-08-10",
    description: "Présentation sourcée des propositions de Raphaël Glucksmann",
    url: "https://lcp.fr/actualites/presidentielle-raphael-glucksmann-devoile-les-premieres-lignes-de-son-possible-programme"
  },
  {
    id: "place-publique-project-2025", category: "Projet partisan", name: "Pré-programme de Place publique",
    publisher: "Place publique", type: "official-party", publishedAt: "2025-09-25", verifiedAt: "2026-08-10",
    description: "Document de travail du parti, antérieur à un éventuel programme présidentiel",
    url: "https://place-publique.eu/wp-content/uploads/2025/09/20250925_PP_Reole_pre_programme_2025.pdf"
  },
  {
    id: "ruffin-campaign-2026", category: "Candidature", name: "Actualité présidentielle de François Ruffin",
    publisher: "François Ruffin", type: "official-campaign", publishedAt: null, verifiedAt: "2026-08-10",
    description: "Interventions et campagne pour recueillir des soutiens citoyens",
    url: "https://francoisruffin.fr/lactu/"
  },
  {
    id: "ruffin-work-2026", category: "Orientation", name: "Libérer les énergies des travailleurs",
    publisher: "François Ruffin", type: "official-campaign", publishedAt: "2026-04-12", verifiedAt: "2026-08-10",
    description: "Tribune sur le travail et sa protection",
    url: "https://francoisruffin.fr/liberer-les-energies-des-travailleurs/"
  },
  {
    id: "ruffin-ideas", category: "Positions", name: "Des idées, on en a !",
    publisher: "François Ruffin", type: "official-campaign", publishedAt: null, verifiedAt: "2026-08-10",
    description: "Index de propositions défendues par François Ruffin",
    url: "https://francoisruffin.fr/nos-idees/"
  },
  {
    id: "ecologists-program-2026", category: "Programme partisan", name: "Programme des Écologistes",
    publisher: "Les Écologistes", type: "official-party", publishedAt: null, verifiedAt: "2026-08-10",
    description: "Programme du parti pour la prospérité écologique",
    url: "https://lesecologistes.fr/share/page/6ImK65GKUnvibm33WGkjkj/projet"
  },
  {
    id: "tondelier-status-2026", category: "Candidature", name: "Communiqué du Bureau politique",
    publisher: "Les Écologistes", type: "official-party", publishedAt: "2026-06-09", verifiedAt: "2026-08-10",
    description: "Candidature conditionnée à l'issue d'une primaire de la gauche et des écologistes",
    url: "https://lesecologistes.fr/posts/6JnaFACGYNXg7YHgA8uDXu/communique-de-presse-du-bureau-politique-des-ecologistes"
  },
  {
    id: "reconquete-program", category: "Programme partisan", name: "Priorités et programme de Reconquête",
    publisher: "Reconquête !", type: "official-party", publishedAt: null, verifiedAt: "2026-08-10",
    description: "Priorités politiques et programme actuellement publiés par le parti",
    url: "https://www.parti-reconquete.fr/"
  },
  {
    id: "franceinfo-ref-debate-2026", category: "Campagne", name: "Premier débat REF — ce qu’il faut retenir",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-08-27", updatedAt: "2026-08-28", verifiedAt: "2026-08-29", featured: true,
    description: "Compte rendu du débat Medef du 27 août : dette, retraites, réindustrialisation, coût du travail, normes et fiscalité",
    url: "https://www.franceinfo.fr/elections/presidentielle/dette-publique-retraites-reindustrialisation-ce-qu-il-faut-retenir-du-premier-debat-des-principaux-candidats-a-la-presidentielle_8165342.html"
  },
  {
    id: "lefigaro-lepen-125bn-2026", category: "Proposition", name: "Plan d’économies de 125 Md€ annoncé par Marine Le Pen",
    publisher: "Le Figaro", type: "reference-media", publishedAt: "2026-08-27", verifiedAt: "2026-08-29",
    description: "Annonce faite au débat Medef d’une trajectoire de 125 milliards d’euros d’économies avant le débat budgétaire",
    url: "https://www.lefigaro.fr/elections/presidentielles/presidentielle-2027-marine-le-pen-presentera-un-plan-d-economies-de-125-milliards-d-euros-avant-le-debat-budgetaire-20260827"
  },
  {
    id: "affiches-ref-debate-2026", category: "Campagne", name: "Synthèse Affiches Parisiennes du débat REF",
    publisher: "Affiches Parisiennes", type: "reference-media", publishedAt: "2026-08-27", verifiedAt: "2026-08-29",
    description: "Points retenus sur dette, retraites, normes, coût du travail et pacte Dutreil",
    url: "https://mesinfos.fr/75000-paris/presidentielle-2027-que-retenir-du-debat-organise-par-le-medef-a-laref-2026-337765.html"
  },
  {
    id: "elabe-august-2026", category: "Opinion", name: "Elabe — août 2026",
    publisher: "Elabe", type: "poll", publishedAt: "2026-08-29", verifiedAt: "2026-09-01", featured: true,
    description: "Rapport complet BFMTV / La Tribune Dimanche ; terrain 26–28 août, 1 378 inscrits",
    url: "https://elabe.fr/fichier-pdf/13224-les-francais-et-lelection-presidentielle-2027/"
  },
  {
    id: "franceinfo-faure-2026", category: "Candidature", name: "Candidature d’Olivier Faure à la primaire",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-08-30", verifiedAt: "2026-09-01",
    description: "Annonce au 20 Heures de TF1 de la candidature du premier secrétaire du PS à la primaire sociale-démocrate",
    url: "https://www.franceinfo.fr/elections/presidentielle/le-chef-du-parti-socialiste-olivier-faure-confirme-sa-candidature-a-la-primaire-de-son-camp-en-vue-de-l-election-presidentielle_8169896.html"
  },
  {
    id: "ouest-france-sens-2026", category: "Campagne", name: "Débat Hollande–Philippe à Sens",
    publisher: "Ouest-France", type: "reference-media", publishedAt: "2026-08-29", verifiedAt: "2026-09-01",
    description: "Compte rendu du débat du 29 août : redressement, fiscalité et positionnement face aux « extrêmes »",
    url: "https://www.ouest-france.fr/elections/presidentielle/debat-entre-edouard-philippe-et-francois-hollande-echanges-polices-les-extremes-cibles-ce-quil-faut-retenir-88e2dfba-a3cc-11f1-8465-547a0964275c"
  },
  {
    id: "lcp-sens-2026", category: "Campagne", name: "LCP — débat de Sens et union des démocrates",
    publisher: "LCP", type: "reference-media", publishedAt: "2026-08-29", verifiedAt: "2026-09-01",
    description: "Compte rendu de la journée de Sens et du débat Hollande–Philippe",
    url: "https://lcp.fr/actualites/presidentielle-2027-a-sens-la-necessite-d-une-union-des-democrates-face-aux-extremes-au"
  },
  {
    id: "franceinfo-primary-right-2026", category: "Campagne", name: "Primaire droite/centre : le refus de Philippe",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-09-03", verifiedAt: "2026-09-03", featured: true,
    description: "Philippe refuse une primaire à Châlons ; Attal et Retailleau se disent ouverts ; pression de Wauquiez et Morin",
    url: "https://www.franceinfo.fr/elections/presidentielle/les-socialistes-la-font-bien-la-droite-et-le-centre-peuvent-ils-encore-organiser-une-primaire-pour-la-presidentielle-de-2027_8171882.html"
  },
  {
    id: "lacroix-school-2026", category: "Proposition", name: "Rentrée scolaire : propositions des candidats sur l’école",
    publisher: "La Croix", type: "reference-media", publishedAt: "2026-09-01", verifiedAt: "2026-09-03",
    description: "Tour d’horizon des mesures éducatives, dont le plan Glucksmann (salaires, effectifs, mixité du privé sous contrat)",
    url: "https://www.la-croix.com/politique/rentree-scolaire-ce-que-proposent-les-candidats-a-la-presidentielle-2027-pour-reformer-l-ecole-20260901"
  },
  {
    id: "nouvelobs-glucksmann-school-2026", category: "Proposition", name: "Glucksmann conditionne les subventions au privé sous contrat",
    publisher: "Le Nouvel Obs", type: "reference-media", publishedAt: "2026-09-01", updatedAt: "2026-09-02", verifiedAt: "2026-09-03",
    description: "Rentrée à Trilport : mixité sociale, revalorisation des enseignants et réduction des effectifs",
    url: "https://www.nouvelobs.com/politique/20260901.OBS117858/la-mixite-sociale-doit-etre-partout-raphael-glucksmann-propose-de-conditionner-les-subventions-aux-ecoles-privees-sous-contrat.html"
  },
  {
    id: "humanite-roussel-2026", category: "Candidature", name: "Université d’été PCF et calendrier Roussel",
    publisher: "L’Humanité", type: "reference-media", publishedAt: "2026-08-23", verifiedAt: "2026-09-03",
    description: "Calendrier d’une investiture communiste attendue après un vote militant le 6 septembre",
    url: "https://www.humanite.fr/politique/communisme/a-luniversite-dete-du-pcf-fabien-roussel-parie-sur-lelargissement-du-socle-electoral-de-la-gauche"
  },
  {
    id: "franceinfo-maurel-2026", category: "Candidature", name: "Candidature d’Emmanuel Maurel à la primaire",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-09-04", verifiedAt: "2026-09-04", featured: true,
    description: "Annonce sur franceinfo de la candidature du député GRS à la primaire sociale-démocrate",
    url: "https://www.franceinfo.fr/politique/ps/primaire-socialiste/le-depute-emmanuel-maurel-annonce-sa-candidature-a-la-primaire-socialiste-pour-l-election-presidentielle_8176532.html"
  },
  {
    id: "lcp-roussel-vote-2026", category: "Candidature", name: "Vote PCF sur l’investiture Roussel",
    publisher: "LCP", type: "reference-media", publishedAt: "2026-09-03", verifiedAt: "2026-09-04",
    description: "Vote des adhérents du 3 au 6 septembre ; proclamation attendue dimanche soir sur TF1",
    url: "https://lcp.fr/actualites/presidentielle-fabien-roussel-bientot-candidat-malgre-les-attaques-de-lfi-440943"
  },
  {
    id: "ouest-france-zemmour-2026", category: "Candidature", name: "Zemmour annoncera sa candidature avant décembre",
    publisher: "Ouest-France", type: "reference-media", publishedAt: "2026-09-03", verifiedAt: "2026-09-04",
    description: "Déclaration à la foire de Châlons : annonce de candidature prévue avant décembre (AFP)",
    url: "https://www.ouest-france.fr/elections/presidentielle/presidentielle-2027-eric-zemmour-compte-annoncer-sa-candidature-avant-decembre-0d19995c-a7ad-11f1-8a27-1e0c4eb5e395"
  },
  {
    id: "bfmtv-zemmour-chalons-2026", category: "Campagne", name: "Zemmour à Châlons : référendum sur l’immigration",
    publisher: "BFMTV", type: "reference-media", publishedAt: "2026-09-03", verifiedAt: "2026-09-04",
    description: "Visite à la foire agricole de Châlons-en-Champagne et appel à un référendum sur l’immigration",
    url: "https://www.bfmtv.com/politique/video-en-visite-a-la-foire-agricole-de-chalons-en-champagne-eric-zemmour-president-du-parti-reconquete-souhaite-un-referendum-sur-l-immigration_VN-202609030636.html"
  },
  {
    id: "leparisien-lisnard-2026", category: "Candidature", name: "Lisnard et les 500 promesses de parrainages",
    publisher: "Le Parisien", type: "reference-media", publishedAt: "2026-09-02", verifiedAt: "2026-09-04",
    description: "Le maire de Cannes affirme avoir recueilli 500 formulaires de promesses, à confirmer en février",
    url: "https://www.leparisien.fr/elections/presidentielle/presidentielle-2027-le-maire-de-cannes-david-lisnard-assure-avoir-deja-recueilli-les-500-promesses-de-parrainages-02-09-2026-KXBG4QLUFJCAPPEKM3HCGIIHMA.php"
  },
  {
    id: "lefigaro-rn-parrainages-2026", category: "Campagne", name: "RN : plus de 400 parrainages selon Aliot",
    publisher: "Le Figaro", type: "reference-media", publishedAt: "2026-09-03", verifiedAt: "2026-09-04",
    description: "Louis Aliot (TF1) annonce plus de 400 engagements d’élus et critique la procédure des 500 signatures",
    url: "https://www.lefigaro.fr/elections/presidentielles/presidentielle-2027-le-rn-pas-inquiet-sur-sa-collecte-de-parrainages-mais-y-voit-une-mauvaise-procedure-20260903"
  },
  {
    id: "franceinfo-tondelier-2026", category: "Campagne", name: "Tondelier : « Personne ne gagnera seul »",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-09-02", verifiedAt: "2026-09-04",
    description: "Appel renouvelé à l’union à gauche et annonce de rencontres avec « tout le monde » dans les semaines à venir",
    url: "https://www.franceinfo.fr/elections/presidentielle/personne-ne-gagnera-seul-la-presidentielle-2027-martele-marine-tondelier-qui-prevoit-de-rencontrer-tout-le-monde-a-gauche-dans-les-semaines-a-venir_8173526.html"
  },
  {
    id: "ipsos-sept-2026", category: "Opinion", name: "Ipsos bva-CESI · intentions de vote septembre 2026",
    publisher: "Ipsos bva", type: "poll", publishedAt: "2026-09-05", verifiedAt: "2026-09-07", featured: true,
    description: "Enquête pour Le Parisien (31 août–2 septembre, 1 500 inscrits) : six hypothèses de 1er tour ; Le Pen à 34–36 %",
    url: "https://www.ipsos.com/sites/default/files/ct/news/documents/2026-09/presidentielle-2027-intention-vote-ipsos-bva-cesi-le-parisien-09-26-rapport-complet.pdf"
  },
  {
    id: "lcp-roussel-candidacy-2026", category: "Candidature", name: "Roussel officialise sa candidature PCF",
    publisher: "LCP", type: "reference-media", publishedAt: "2026-09-06", verifiedAt: "2026-09-07", featured: true,
    description: "Vote militant à 72 % puis annonce au 20 Heures de TF1 ; candidature autonome du PCF",
    url: "https://lcp.fr/actualites/fabien-roussel-officiellement-candidat-du-pcf-a-l-election-presidentielle-de-2027-441389"
  },
  {
    id: "lefigaro-royal-parrainages-2026", category: "Primaires", name: "Royal affirme avoir ses parrainages",
    publisher: "Le Figaro", type: "reference-media", publishedAt: "2026-09-06", verifiedAt: "2026-09-07",
    description: "Sur LCI, Ségolène Royal annonce disposer des parrainages pour la primaire sociale-démocrate (AFP)",
    url: "https://www.lefigaro.fr/politique/primaire-socialiste-pour-la-presidentielle-2027-segolene-royal-annonce-avoir-obtenu-les-parrainages-necessaires-20260906"
  },
  {
    id: "franceinfo-verdier-2026", category: "Primaires", name: "Candidature de Fabien Verdier à la primaire",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-09-03", verifiedAt: "2026-09-07",
    description: "Ancien maire de Châteaudun candidat pour porter la voix des « terroirs » et « sous-préfectures »",
    url: "https://www.franceinfo.fr/elections/presidentielle/l-ancien-maire-de-chateaudun-fabien-verdier-candidat-a-la-primaire-de-la-gauche-pour-porter-la-voix-des-sous-prefectures_8176064.html"
  },
  {
    id: "lcp-glucksmann-ruffin-2026", category: "Primaires", name: "Glucksmann ferme la porte à Ruffin",
    publisher: "LCP", type: "reference-media", publishedAt: "2026-09-08", verifiedAt: "2026-09-09", featured: true,
    description: "Refus d’élargir la primaire sociale-démocrate à François Ruffin ; rappel du vote des militants PS",
    url: "https://lcp.fr/actualites/on-ne-change-pas-les-regles-en-cours-de-jeu-glucksmann-ferme-la-porte-a-ruffin-et"
  },
  {
    id: "lemonde-glucksmann-ruffin-2026", category: "Primaires", name: "Glucksmann rejette une primaire élargie à Ruffin",
    publisher: "Le Monde", type: "reference-media", publishedAt: "2026-09-08", verifiedAt: "2026-09-09",
    description: "AFP / Le Monde : « on ne change pas les règles en cours de jeu » ; Ruffin dit oui à Faure",
    url: "https://www.lemonde.fr/politique/article/2026/09/08/presidentielle-2027-raphael-glucksmann-rejette-l-idee-d-une-primaire-elargie-a-francois-ruffin-estimant-qu-on-ne-change-pas-les-regles-en-cours-de-jeu_6768307_823448.html"
  },
  {
    id: "bfmtv-philippe-toussaint-2026", category: "Campagne", name: "Philippe propose un comité à la Toussaint",
    publisher: "BFMTV", type: "reference-media", publishedAt: "2026-09-08", verifiedAt: "2026-09-09", featured: true,
    description: "Invitation de la droite et du centre ; Retailleau refuse ; Philippe quitte la présidence d’Horizons le 1er octobre",
    url: "https://www.bfmtv.com/politique/elections/presidentielle/direct-presidentielle-2027-gabriel-attal-lance-son-operation-1-000-bistrots-pour-aller-a-la-rencontre-des-francais-premier-comite-de-campagne-des-soutiens-d-edouard-philippe-a-paris_LN-202609080118.html"
  },
  {
    id: "lefigaro-philippe-retailleau-2026", category: "Campagne", name: "Philippe tend la main, Retailleau refuse",
    publisher: "Le Figaro", type: "reference-media", publishedAt: "2026-09-09", verifiedAt: "2026-09-09",
    description: "Main tendue vers un comité début novembre ; Retailleau décline une « réunion pour les macronistes »",
    url: "https://www.lefigaro.fr/elections/presidentielles/en-direct-presidentielle-2027-edouard-philippe-tend-la-main-a-la-droite-et-au-centre-bruno-retailleau-la-refuse-20260909"
  },
  {
    id: "opinionway-sept-2026", category: "Opinion", name: "OpinionWay PrésiTrack · intentions de vote septembre 2026",
    publisher: "OpinionWay", type: "poll", publishedAt: "2026-09-10", verifiedAt: "2026-09-11", featured: true,
    description: "Vague 2 pour Les Echos / Radio Classique (8–9 septembre, 948 inscrits) : trois hypothèses ; Le Pen à 34 %",
    url: "https://www.commission-des-sondages.fr/notices/files/notices/2026/septembre/10259-pres-presitrack-v2-opinionway-les-echos-10-septembre.pdf"
  },
  {
    id: "odoxa-primaire-droite-2026", category: "Opinion", name: "Odoxa · primaire de la droite et du centre",
    publisher: "Odoxa", type: "poll", publishedAt: "2026-09-09", verifiedAt: "2026-09-11", featured: true,
    description: "Pour Backbone / Le Figaro (8–9 septembre, 1 005 personnes) : 70 % des sympathisants droite/centre favorables à une primaire",
    url: "https://www.commission-des-sondages.fr/notices/files/notices/2026/septembre/10257-pres-primaire-droite-centre-odoxa-9-septembre.pdf"
  },
  {
    id: "leparisien-ruffin-rtl-2026", category: "Primaires", name: "Ruffin accuse Glucksmann d’avoir « peur des électeurs »",
    publisher: "Le Parisien", type: "reference-media", publishedAt: "2026-09-09", verifiedAt: "2026-09-11",
    description: "Sur RTL, Ruffin se dit toujours prêt à la primaire sociale-démocrate et critique le droit d’entrée de 10–15 euros",
    url: "https://www.leparisien.fr/elections/presidentielle/presidentielle-2027-francois-ruffin-regrette-que-raphael-glucksmann-ait-peur-dune-primaire-ouverte-a-gauche-09-09-2026-24FUX7GERVCEXITRGFLNHJLTXQ.php"
  },
  {
    id: "lemonde-retailleau-droit-sol-2026", category: "Campagne", name: "Retailleau veut supprimer le droit du sol par référendum",
    publisher: "Le Monde", type: "reference-media", publishedAt: "2026-09-08", verifiedAt: "2026-09-11", featured: true,
    description: "AFP / Le Monde : engagement de référendum migratoire et pénal après révision constitutionnelle (CNews / Europe 1)",
    url: "https://www.lemonde.fr/politique/article/2026/09/08/bruno-retailleau-souhaite-supprimer-le-droit-du-sol-par-referendum_6768586_823448.html"
  },
  {
    id: "bfmtv-odoxa-primaire-2026", category: "Opinion", name: "BFMTV relais du sondage Odoxa sur la primaire",
    publisher: "BFMTV", type: "reference-media", publishedAt: "2026-09-10", verifiedAt: "2026-09-11",
    description: "Synthèse : 70 % favorables ; Philippe mieux placé ; Attal et Retailleau ouverts, Philippe refuse",
    url: "https://www.bfmtv.com/politique/elections/presidentielle/presidentielle-2027-plus-de-deux-tiers-des-electeurs-de-droite-et-du-centre-favorables-a-une-primaire-selon-un-sondage_AD-202609100200.html"
  },
  {
    id: "ipsos-eem-sept-2026", category: "Opinion", name: "Ipsos EEM · Enquête électorale française septembre 2026",
    publisher: "Ipsos bva", type: "poll", publishedAt: "2026-09-13", verifiedAt: "2026-09-14", featured: true,
    description: "Vague 3 pour Le Monde / Cevipof / Fondation Jean-Jaurès / Institut Montaigne (3–9 septembre, 13 060 inscrits) : six hypothèses ; Le Pen 33–35 % ; Mélenchon au second tour dans 4 scénarios sur 6",
    url: "https://www.commission-des-sondages.fr/notices/files/notices/2026/septembre/10262-pres-enquete-electorale-ipsos-bva-le-monde-13-septembre.pdf"
  },
  {
    id: "ipsos-eem-page-sept-2026", category: "Opinion", name: "Ipsos · page de synthèse EEM septembre 2026",
    publisher: "Ipsos bva", type: "poll", publishedAt: "2026-09-13", verifiedAt: "2026-09-14",
    description: "Synthèse institut : climat d’opinion, fourchettes et rapport complet de la vague 3",
    url: "https://www.ipsos.com/fr-fr/presidentielle-2027-le-point-7-mois-du-scrutin"
  },
  {
    id: "franceinfo-melenchon-huma-2026", category: "Campagne", name: "Mélenchon à la Fête de l’Humanité : blocage des prix",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-09-13", verifiedAt: "2026-09-14", featured: true,
    description: "Meeting du 12 septembre : blocage des marges et échelle mobile des salaires",
    url: "https://www.franceinfo.fr/elections/presidentielle/en-meeting-a-la-fete-de-l-humanite-jean-luc-melenchon-attire-les-foules-et-plaide-pour-le-blocage-des-prix_8190017.html"
  },
  {
    id: "lcp-huma-melenchon-roussel-2026", category: "Campagne", name: "Duel Mélenchon–Roussel à la Fête de l’Humanité",
    publisher: "LCP", type: "reference-media", publishedAt: "2026-09-12", verifiedAt: "2026-09-14", featured: true,
    description: "Meetings du 12 septembre à Brétigny-sur-Orge : stand LFI et grande scène Angela Davis pour Roussel",
    url: "https://lcp.fr/actualites/a-la-fete-de-l-humanite-melenchon-et-roussel-se-livrent-un-duel-de-popularite-441652"
  },
  {
    id: "vingtminutes-debats-primaire-2026", category: "Primaires", name: "Trois débats télévisés pour la primaire sociale-démocrate",
    publisher: "20 Minutes", type: "reference-media", publishedAt: "2026-09-10", verifiedAt: "2026-09-14", featured: true,
    description: "Annonce Mennucci : LCI le 23 septembre, France 2 / France Inter le 1er octobre, puis BFMTV avant le premier tour",
    url: "https://www.20minutes.fr/politique/4244250-20260910-presidentielle-2027-lci-france-2-bfmtv-trois-debats-televises-primaire-ps"
  },
  {
    id: "lcp-primaire-ligne-depart-2026", category: "Primaires", name: "Cinq candidats sur la ligne de départ de la primaire",
    publisher: "LCP", type: "reference-media", publishedAt: "2026-09-16", verifiedAt: "2026-09-16", featured: true,
    description: "Validation de Faure, Glucksmann, Guedj, Maurel et Royal ; Brun écarté ; Verdier sans parrainages ; débats LCI, France 2 et BFMTV le 4 octobre",
    url: "https://lcp.fr/actualites/presidentielle-qui-sont-les-candidats-sur-la-ligne-de-depart-de-la-primaire-de-gauche"
  },
  {
    id: "lemonde-brun-suspension-2026", category: "Primaires", name: "Suspension conservatoire de Philippe Brun au PS",
    publisher: "Le Monde", type: "reference-media", publishedAt: "2026-09-16", verifiedAt: "2026-09-16", featured: true,
    description: "Bureau national : suspension pour faits graves susceptibles de relever du pénal ; exclusion de la primaire ; Verdier sans parrainages",
    url: "https://www.lemonde.fr/politique/article/2026/09/16/presidentielle-2027-philippe-brun-suspendu-a-titre-conservatoire-du-ps-ne-participera-pas-a-la-primaire-a-gauche_6775146_823448.html"
  },
  {
    id: "bfmtv-brun-suspension-2026", category: "Primaires", name: "Réaction de Philippe Brun à sa suspension",
    publisher: "BFMTV", type: "reference-media", publishedAt: "2026-09-16", verifiedAt: "2026-09-16",
    description: "Communiqué : Brun dit ignorer ce qui lui est reproché et n’avoir pas été entendu ; signalement évoqué la veille à 23h50",
    url: "https://www.bfmtv.com/politique/elections/presidentielle/j-ignore-ce-qui-m-est-reproche-le-depute-ps-philippe-brun-dit-avoir-appris-avec-stupeur-sa-suspension-du-ps_AN-202609160370.html"
  },
  {
    id: "franceinfo-philippe-climat-2026", category: "Programmes", name: "Philippe : politique de sécurité climatique",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-09-17", verifiedAt: "2026-09-18", featured: true,
    description: "Discours des Ponts-de-Cé : fonds d’adaptation, Canadairs français, stockage de l’eau",
    url: "https://www.franceinfo.fr/elections/presidentielle/edouard-philippe-souhaite-doter-la-france-d-une-veritable-politique-de-securite-climatique_8197976.html"
  },
  {
    id: "lesechos-philippe-climat-2026", category: "Programmes", name: "Philippe défend une écologie compatible avec le capitalisme",
    publisher: "Les Echos", type: "reference-media", publishedAt: "2026-09-17", updatedAt: "2026-09-18", verifiedAt: "2026-09-18", featured: true,
    description: "Compte rendu détaillé : fonds unique de 2 Md€/an (Barnier + Fonds vert), adaptation et marché",
    url: "https://www.lesechos.fr/elections/presidentielle/presidentielle-2027-edouard-philippe-defend-une-vision-de-lecologie-compatible-avec-le-capitalisme-2252255"
  },
  {
    id: "franceinfo-attal-etats-unis-europe-2026", category: "Programmes", name: "Attal plaide pour des États-Unis d’Europe",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-09-17", verifiedAt: "2026-09-18", featured: true,
    description: "Discours de Reims : noyau volontaire, convergence fiscale et économique, dette commune, référendum",
    url: "https://www.franceinfo.fr/monde/europe/gabriel-attal-juge-que-l-europe-des-27-a-atteint-ses-limites-et-plaide-pour-des-etats-unis-d-europe_8197754.html"
  },
  {
    id: "franceinfo-tondelier-enfance-2026", category: "Programmes", name: "Tondelier : un pays à hauteur d’enfant",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-09-17", verifiedAt: "2026-09-18", featured: true,
    description: "Arcueil : ministère de l’Enfance, ASE jusqu’à 25 ans, interdiction du lucratif, centres de prise en charge",
    url: "https://www.franceinfo.fr/elections/presidentielle/pour-son-dernier-deplacement-avant-son-accouchement-marine-tondelier-veut-un-pays-a-hauteur-d-enfant_8197694.html"
  },
  {
    id: "lemonde-lepen-porge-2026", category: "Campagne", name: "Le Pen face aux sinistrés du Porge",
    publisher: "Le Monde", type: "reference-media", publishedAt: "2026-09-18", verifiedAt: "2026-09-18",
    description: "Visite du 17 septembre dans la commune girondine touchée par un mégafeu ; habitants désabusés",
    url: "https://www.lemonde.fr/politique/article/2026/09/18/presidentielle-2027-au-porge-village-sinistre-ou-personne-ne-croit-plus-a-la-politique-marine-le-pen-face-a-des-habitants-desabuses_6776665_823448.html"
  },
  {
    id: "lcp-zemmour-candidacy-2026", category: "Candidatures", name: "Zemmour officialise sa candidature sur BFMTV",
    publisher: "LCP", type: "reference-media", publishedAt: "2026-09-17", verifiedAt: "2026-09-26", featured: true,
    description: "17 septembre : « Je serai candidat à l’élection présidentielle » ; campagne avec Sarah Knafo",
    url: "https://lcp.fr/actualites/presidentielle-2027-eric-zemmour-officialise-sa-candidature-441871"
  },
  {
    id: "lemonde-zemmour-candidacy-2026", category: "Candidatures", name: "Zemmour confirme sa candidature et dresse une liste d’expulsions",
    publisher: "Le Monde", type: "reference-media", publishedAt: "2026-09-18", verifiedAt: "2026-09-26", featured: true,
    description: "AFP / Le Monde : annonce BFMTV ; lancement formel renvoyé à l’automne ; catégories d’étrangers à « renvoyer »",
    url: "https://www.lemonde.fr/politique/article/2026/09/18/presidentielle-2027-eric-zemmour-confirme-sa-candidature-et-durcit-son-discours-sur-l-immigration_6776761_823448.html"
  },
  {
    id: "franceinfo-debat-primaire-lci-2026", category: "Primaires", name: "Premier débat LCI de la primaire sociale-démocrate",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-09-24", verifiedAt: "2026-09-26", featured: true,
    description: "23 septembre : consensus sur les salaires ; clivages Gaza/Ukraine et alliance avec LFI aux législatives",
    url: "https://www.franceinfo.fr/elections/presidentielle/desaccords-sur-le-proche-orient-et-lfi-convergences-sur-les-salaires-ce-qu-il-faut-retenir-du-premier-debat-de-la-primaire-socialiste_8207438.html"
  },
  {
    id: "tribunal-brun-refere-2026", category: "Justice", name: "Communiqué des référés : rejet de la demande de Philippe Brun",
    publisher: "Tribunal judiciaire de Paris", type: "institution", publishedAt: "2026-09-23", verifiedAt: "2026-09-26", featured: true,
    description: "Jugement RG 26/56420 : pas de trouble manifestement illicite ; suspension conservatoire du PS maintenue",
    url: "https://www.tribunal-de-paris.justice.fr/sites/default/files/2026-09/CP%2023.09.2026%20-%20R%C3%A9f%C3%A9r%C3%A9s.pdf"
  },
  {
    id: "lemonde-brun-appel-2026", category: "Justice", name: "La cour d’appel confirme l’éviction de Philippe Brun",
    publisher: "Le Monde", type: "reference-media", publishedAt: "2026-09-23", verifiedAt: "2026-09-26", featured: true,
    description: "Chambre des référés : signalement du 15 septembre établi ; pas de manœuvre dolosive caractérisée",
    url: "https://www.lemonde.fr/politique/article/2026/09/23/presidentielle-2027-la-cour-d-appel-rejette-a-son-tour-la-demande-de-reintegration-de-philippe-brun-a-la-primaire-a-gauche_6780868_823449.html"
  },
  {
    id: "lesechos-retailleau-retraites-2026", category: "Programmes", name: "Retailleau : départ à 63 ans, taux plein à 65 ans",
    publisher: "Les Echos", type: "reference-media", publishedAt: "2026-09-23", verifiedAt: "2026-09-26", featured: true,
    description: "Annonce LCI : âge minimal 63 ans, taux plein 65 ans, décote de 7 % par année manquante",
    url: "https://www.lesechos.fr/elections/programmes-dechiffres/presidentielle-2027-comment-retailleau-veut-pousser-les-francais-a-travailler-plus-longtemps-sans-faire-bondir-lage-legal-2253203"
  },
  {
    id: "cluster17-politico-sept-2026", category: "Opinion", name: "Cluster17 pour Politico · intentions de vote septembre 2026",
    publisher: "Cluster17", type: "poll", publishedAt: "2026-09-24", verifiedAt: "2026-09-26",
    description: "Terrain 15–16 septembre, 1 943 inscrits : Le Pen 30–31 % ; Mélenchon et Philippe autour de 19 % (hypothèse Philippe). Vague distincte de l’Ipsos EEM.",
    url: "https://cluster17.com/presidentielle-2027-le-pen-largement-en-tete-melenchon-et-philippe-au-coude-a-coude/"
  },
  {
    id: "franceinfo-tondelier-arras-2026", category: "Campagne", name: "Tondelier à la marche climat d’Arras",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-09-26", verifiedAt: "2026-09-26", featured: true,
    description: "Huit jours après son accouchement : cortège « en tant que militante », pas de campagne à plein temps",
    url: "https://www.franceinfo.fr/politique/marine-tondelier-fait-son-retour-en-manifestation-mais-pas-en-campagne-a-plein-temps-quelques-jours-apres-la-naissance-de-son-fils_8211029.html"
  },
  {
    id: "franceinfo-nda-2026", category: "Candidatures", name: "Dupont-Aignan lance sa quatrième campagne",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-09-19", verifiedAt: "2026-09-28", featured: true,
    description: "Yerres : sortie de l’UE, 15 Md€ d’économies, capital de 10 000 €, fin de l’aide à l’Ukraine, carburant à −40 centimes",
    url: "https://www.franceinfo.fr/politique/nicolas-dupont-aignan/je-serai-le-seul-candidat-qui-propose-de-sortir-de-l-union-europeenne-dit-nicolas-dupont-aignan-qui-se-lance-dans-sa-quatrieme-campagne-presidentielle_8201024.html"
  },
  {
    id: "attal-messmer-2026", category: "Programmes", name: "Attal : désendettement et plan Messmer II",
    publisher: "Gabriel Attal 2027", type: "official-campaign", publishedAt: "2026-09-23", verifiedAt: "2026-09-28", featured: true,
    description: "Compte rendu de campagne : 150 Md€, fossiles sous 30 % en 2035, 14 EPR, électricité autour de 75 €/MWh",
    url: "https://attalpresident.fr/actualites/gabriel-attal-presente-un-plan-de-desendettement-et-un-messmer-ii-pour-sortir-des-dependances-francaises"
  },
  {
    id: "latribune-attal-messmer-2026", category: "Programmes", name: "Attal détaille sa réponse à la crise énergétique",
    publisher: "La Tribune", type: "reference-media", publishedAt: "2026-09-24", verifiedAt: "2026-09-28",
    description: "Conférence du 23 septembre : Messmer II, nucléaire, renouvelables et neutralité carbone en 2050",
    url: "https://www.latribune.fr/article/entreprises-finance/energie-environnement/77374962525242/crise-energetique-pour-gabriel-attal-il-faudra-produire-davantage-plus-vite-et-moins-cher"
  },
  {
    id: "franceinfo-jadot-suspension-2026", category: "Campagne", name: "Jadot suspendu trois mois des Écologistes",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-09-25", verifiedAt: "2026-09-28", featured: true,
    description: "Suspension conservatoire pour soutien à Glucksmann ; Jadot dénonce une « stratégie funeste de résignation »",
    url: "https://www.franceinfo.fr/politique/ps/primaire-a-gauche/yannick-jadot-suspendu-temporairement-des-ecologistes-pour-son-soutien-a-raphael-glucksmann_8209919.html"
  },
  {
    id: "lefigaro-jadot-suspension-2026", category: "Campagne", name: "Les adhérents écologistes tranchent en décembre",
    publisher: "Le Figaro", type: "reference-media", publishedAt: "2026-09-25", verifiedAt: "2026-09-28",
    description: "AFP : suspension de trois mois ; vote des adhérents en décembre sur le maintien de la candidature Tondelier",
    url: "https://www.lefigaro.fr/elections/presidentielles/candidats/presidentielle-2027-yannick-jadot-suspendu-temporairement-des-ecologistes-pour-son-soutien-a-raphael-glucksmann-20260925"
  },
  {
    id: "lemonde-senatoriales-rn-2026", category: "Campagne", name: "Le RN peut former un groupe au Sénat",
    publisher: "Le Monde", type: "reference-media", publishedAt: "2026-09-28", verifiedAt: "2026-09-28", featured: true,
    description: "Neuf élus RN nouveaux, trois de 2023, trois UDR : groupe allié de 15 ; listes le 5 octobre",
    url: "https://www.lemonde.fr/politique/article/2026/09/28/senatoriales-2026-en-formant-un-groupe-pour-la-premiere-fois-le-rassemblement-national-conforte-son-recit-de-marche-vers-le-pouvoir_6784663_823448.html"
  },
  {
    id: "lemonde-senatoriales-gauche-2026", category: "Campagne", name: "LFI entre au Sénat, la gauche reste divisée",
    publisher: "Le Monde", type: "reference-media", publishedAt: "2026-09-28", verifiedAt: "2026-09-28",
    description: "Premier sénateur insoumis ; PS, écologistes et communistes sauvent leurs groupes sans accord national",
    url: "https://www.lemonde.fr/politique/article/2026/09/28/senatoriales-2026-la-gauche-resiste-lfi-fait-son-entree-mais-les-divisions-persistent_6784664_823448.html"
  },
  {
    id: "harris-rtl-sept28-2026", category: "Opinion", name: "Toluna Harris Interactive — vague 6, 28 septembre 2026",
    publisher: "Toluna Harris Interactive", type: "poll", publishedAt: "2026-09-28", verifiedAt: "2026-09-28", featured: true,
    description: "M6 et RTL, terrain 22–24 septembre, 1 974 inscrits : Le Pen 35–36 %. Marge ±1,4 à ±3,1 points. Non substitué aux fourchettes Ipsos.",
    url: "https://tolunacorporate.com/wp-content/uploads/2026/09/Rapport-Toluna-Barometre-Presidentielle-2027-Vague-6-M6-RTL-28-septembre-2026.pdf"
  },
  {
    id: "huffpost-rousseau-jadot-2026", category: "Campagne", name: "Rousseau réagit à la suspension de Jadot",
    publisher: "Le HuffPost", type: "reference-media", publishedAt: "2026-09-27", verifiedAt: "2026-09-28",
    description: "La Tribune Dimanche : « la direction se bunkérise » ; elle craint d’être la prochaine visée",
    url: "https://www.huffingtonpost.fr/politique/article/apres-la-suspension-de-jadot-des-ecologistes-rousseau-se-sent-la-prochaine-visee_331984.html"
  },
  {
    id: "franceinfo-villepin-negociation-2026", category: "Programmes", name: "Villepin veut constitutionnaliser la négociation sociale",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-09-27", verifiedAt: "2026-09-30", featured: true,
    description: "Grand Jury du 27 septembre : charte sociale, primauté des syndicats, séquence retraites ; pas de déclaration formelle",
    url: "https://www.franceinfo.fr/elections/presidentielle/dominique-de-villepin-veut-inscrire-le-principe-de-la-negociation-sociale-dans-la-loi-et-meme-la-constitution_8212154.html"
  },
  {
    id: "lemonde-batimat-2026", category: "Programmes", name: "Le Pen, Attal et Mélenchon au grand oral de Batimat",
    publisher: "Le Monde", type: "reference-media", publishedAt: "2026-09-29", verifiedAt: "2026-09-30", featured: true,
    description: "28 septembre : pénurie de logements, ZAN et MaPrimeRénov’ pour Le Pen ; Philippe absent",
    url: "https://www.lemonde.fr/societe/article/2026/09/29/crise-du-logement-marine-le-pen-gabriel-attal-et-jean-luc-melenchon-detaillent-leurs-propositions-a-batimat-le-salon-de-la-construction_6785568_3224.html"
  },
  {
    id: "afp-batimat-2026", category: "Programmes", name: "Batimat : trois candidats sur la crise du logement",
    publisher: "AFP", type: "reference-media", publishedAt: "2026-09-28", verifiedAt: "2026-09-30",
    description: "Le Pen : prêt à la place de MaPrimeRénov’. Attal : programmation sur cinq ans. Mélenchon : 12 Md€ d’État et pôle public bancaire",
    url: "https://www.notretemps.com/depeches/attal-le-pen-et-melenchon-interpeles-sur-la-crise-du-logement-et-la-grande-souffrance-du-batiment-139177"
  },
  {
    id: "melenchon-btp-2026", category: "Programmes", name: "Plan BTP et logement de la campagne Mélenchon",
    publisher: "Jean-Luc Mélenchon", type: "official-campaign", publishedAt: "2026-09-28", verifiedAt: "2026-09-30", featured: true,
    description: "Premier plan d’investissement productif publié : 400 000 logements par an, dont 200 000 publics, 700 000 isolations",
    url: "https://melenchon2027.fr/programme/plans-investissement/btp-logement/"
  },
  {
    id: "franceinfo-bardella-mediapart-2026", category: "Campagne", name: "Bardella conteste les écrits que lui attribue Mediapart",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-09-28", verifiedAt: "2026-09-30", featured: true,
    description: "Messages de 2013 attribués au président du RN ; il parle de « faux grossiers » et annonce des poursuites. Le Pen évoque une « barbouzerie »",
    url: "https://www.franceinfo.fr/politique/jordan-bardella/mediapart-rapporte-des-ecrits-antisemites-de-jordan-bardella-datant-de-2013-le-president-du-rn-dement-aupres-du-media_8213504.html"
  },
  {
    id: "lcp-bardella-groupe-2026", category: "Campagne", name: "Le groupe RN se range derrière Bardella",
    publisher: "LCP", type: "reference-media", publishedAt: "2026-09-29", verifiedAt: "2026-09-30",
    description: "29 septembre : démenti répété à l’Assemblée ; Le Pen dénonce des manipulations. Pas de décision de justice",
    url: "https://lcp.fr/actualites/accusations-d-antisemitisme-publiees-par-mediapart-a-l-assemblee-le-rn-serre-les-rangs"
  },
  {
    id: "philippe-retraites-video-2026", category: "Programmes", name: "Philippe : « Retraites : la réforme que je propose aux Français »",
    publisher: "Édouard Philippe", type: "official-campaign", publishedAt: "2026-09-29", verifiedAt: "2026-09-30", featured: true,
    description: "Vidéo du 29 septembre : 65 ans et 45 annuités en moins de dix ans, après reprise de la réforme de 2023 ; volet de capitalisation",
    url: "https://www.youtube.com/watch?v=tZuZwWpT4ak"
  },
  {
    id: "franceinfo-philippe-retraites-2026", category: "Programmes", name: "Philippe détaille l’âge, les exceptions et la capitalisation",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-09-29", verifiedAt: "2026-09-30", featured: true,
    description: "Un Français sur trois entre 60 et 64 ans ; handicap à 55 ans, incapacité à 60 ans, invalidité à 62 ans ; carrières longues maintenues",
    url: "https://www.franceinfo.fr/elections/presidentielle/age-de-depart-a-65-ans-45-annuites-de-cotisation-edouard-philippe-candidat-horizons-a-la-presidentielle-devoile-son-projet-de-reforme-des-retraites_8214737.html"
  },
  {
    id: "lemonde-philippe-retraites-2026", category: "Programmes", name: "Le Monde : Philippe sort de l’ambiguïté sur l’âge légal",
    publisher: "Le Monde", type: "reference-media", publishedAt: "2026-09-29", verifiedAt: "2026-09-30",
    description: "Il écarte l’hypothèse de 67 ans évoquée en 2021 et assume une mesure qu’il dit impopulaire",
    url: "https://www.lemonde.fr/politique/article/2026/09/29/retraites-edouard-philippe-propose-de-porter-progressivement-la-duree-de-cotisation-a-45-ans-et-l-age-de-depart-a-65-ans_6785597_823448.html"
  },
  {
    id: "ifop-sept-2026", category: "Opinion", name: "Ifop-Fiducial — vague 6, 30 septembre 2026",
    publisher: "Ifop", type: "poll", publishedAt: "2026-09-30", verifiedAt: "2026-10-02", featured: true,
    description: "LCI, Le Figaro et Sud Radio, terrain 25–29 septembre, 1 393 inscrits. Hypothèse Philippe et Glucksmann : Le Pen 33 %, Philippe 21 %, Mélenchon 16 %. Non substitué aux fourchettes Ipsos.",
    url: "https://www.commission-des-sondages.fr/notices/files/notices/2026/septembre/10284-pres-barometre-election-presidentielle-v6-ifop-le-figaro-30-septembre.pdf"
  },
  {
    id: "tv5-attal-retraites-2026", category: "Programmes", name: "Attal juge le plan retraites de Philippe",
    publisher: "TV5MONDE / AFP", type: "reference-media", publishedAt: "2026-09-30", verifiedAt: "2026-10-02", featured: true,
    description: "Europe 1 / CNews : « proposition Macron de 2022 », système universel sans âge légal, durée de cotisation",
    url: "https://information.tv5monde.com/france/retraites-attal-critique-philippe-qui-propose-la-reforme-de-2022-2839647"
  },
  {
    id: "rn-equipe-campagne-2026", category: "Campagne", name: "Nominations dans l’équipe de campagne de Marine Le Pen",
    publisher: "Rassemblement national", type: "official-campaign", publishedAt: "2026-09-30", verifiedAt: "2026-10-02", featured: true,
    description: "Communiqué de Julien Sanchez : Tanguy (économie), Diaz (parrainages), Laporte (agriculture), Sainte-Marie (sondages)",
    url: "https://rassemblementnational.fr/communiques/communique-de-presse-de-julien-sanchez-directeur-de-campagne-de-marine-le-pen-2"
  },
  {
    id: "lopinion-lepen-regle-or-2026", category: "Programmes", name: "Le Pen : référendum sur une règle d’or budgétaire",
    publisher: "L’Opinion", type: "official-campaign", publishedAt: "2026-10-01", verifiedAt: "2026-10-02", featured: true,
    description: "Tribune du 1er octobre : déficit sous le seuil de stabilisation de la dette, objectif 60 % du PIB",
    url: "https://www.lopinion.fr/economie/marine-le-pen-je-proposerai-aux-francais-dadopter-une-regle-dor-budgetaire-par-referendum"
  },
  {
    id: "ouest-france-bechu-horizons-2026", category: "Campagne", name: "Béchu assure l’intérim à la tête d’Horizons",
    publisher: "Ouest-France", type: "reference-media", publishedAt: "2026-09-10", verifiedAt: "2026-10-02",
    description: "Annonce du 8–10 septembre : Philippe quitte la présidence exécutive au 1er octobre ; Béchu, maire d’Angers, assure l’intérim",
    url: "https://www.ouest-france.fr/pays-de-la-loire/maine-et-loire/christophe-bechu-assurera-linterim-a-la-tete-dhorizons-apres-le-depart-dedouard-philippe-a3045c90-ad34-11f1-8346-c9d5c99462af"
  },
  {
    id: "franceinfo-debat-france2-2026", category: "Campagne", name: "Débat de la primaire sur France 2 et France Inter",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-10-01", verifiedAt: "2026-10-02", featured: true,
    description: "1er octobre : LFI, Gaza, Bardella, budget ; cinq candidats, Caroline Roux et Benjamin Duhamel",
    url: "https://www.franceinfo.fr/elections/presidentielle/direct-presidentielle-2027-suivez-le-debat-des-candidats-a-la-primaire-du-pole-socialiste-sur-france-2-et-france-inter-a-20h40_8218531.html"
  },
  {
    id: "france24-debat-france2-2026", category: "Campagne", name: "France 24 : LFI et Gaza clivent encore la primaire",
    publisher: "France 24", type: "reference-media", publishedAt: "2026-10-02", verifiedAt: "2026-10-02", featured: true,
    description: "Glucksmann et Faure s’opposent ; Guedj parle de « danse du ventre » ; unanimité déclarée sur Bardella",
    url: "https://www.france24.com/fr/france/20261001-deuxieme-debat-primaire-gauche-possible-alliance-lfi-divise-genocide-gaza-glucksmann-faure"
  },
  {
    id: "mediapart-bardella-preuves-2026", category: "Campagne", name: "Mediapart : éléments d’authentification des messages attribués à Bardella",
    publisher: "Mediapart", type: "reference-media", publishedAt: "2026-10-01", verifiedAt: "2026-10-02", featured: true,
    description: "Le site dit s’appuyer sur une extraction Messenger authentifiée par Meta et un commissaire de justice. Bardella conteste.",
    url: "https://www.mediapart.fr/journal/france/011026/ecrits-antisemites-de-jordan-bardella-les-preuves-du-mensonge"
  },
  {
    id: "franceinfo-bardella-preuves-2026", category: "Campagne", name: "Bardella annonce une plainte pour faux",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-10-01", verifiedAt: "2026-10-02", featured: true,
    description: "Il parle de « montages grossiers » ; plainte pour faux en plus de la diffamation. Le parquet confirme une plainte du 30 septembre.",
    url: "https://www.franceinfo.fr/politique/jordan-bardella/jordan-bardella-denonce-les-pseudo-preuves-de-mediapart-et-va-porter-plainte-pour-faux-et-usage-de-faux_8218723.html"
  },
  {
    id: "lemonde-bardella-preuves-2026", category: "Campagne", name: "Le Monde : Bardella conteste les pièces de Mediapart",
    publisher: "Le Monde", type: "reference-media", publishedAt: "2026-10-01", verifiedAt: "2026-10-02",
    description: "Plainte avec constitution de partie civile du 30 septembre ; aucune décision de justice",
    url: "https://www.lemonde.fr/politique/article/2026/10/01/jordan-bardella-denonce-des-montages-grossiers-apres-que-mediapart-a-publie-ses-elements-de-preuves_6786582_823448.html"
  },
  {
    id: "bfmtv-becht-2026", category: "Candidatures", name: "Olivier Becht se déclare candidat",
    publisher: "BFMTV", type: "reference-media", publishedAt: "2026-09-24", verifiedAt: "2026-10-02",
    description: "Ancien ministre, député du Haut-Rhin ; candidature d’« extrême centre » annoncée le 24 septembre",
    url: "https://www.bfmtv.com/politique/elections/presidentielle/presidentielle-2027-l-ancien-ministre-et-depute-olivier-becht-se-declare-officiellement-candidat_AN-202609240341.html"
  },
  {
    id: "elabe-primaire-oct-2026", category: "Opinion", name: "Elabe — Les Français et la primaire à gauche",
    publisher: "Elabe", type: "poll", publishedAt: "2026-10-03", verifiedAt: "2026-10-05", featured: true,
    description: "BFMTV / La Tribune Dimanche, terrain 29 septembre–2 octobre, 2 005 personnes. Intérêt, chance d’un second tour, alliance LFI. Pas d’intentions de vote de premier tour.",
    url: "https://www.commission-des-sondages.fr/notices/files/notices/2026/octobre/10289-pres-primaire-a-gauche-elabe-3-octobre.pdf"
  },
  {
    id: "lcp-debat-bfmtv-2026", category: "Campagne", name: "LCP : dernier débat BFMTV de la primaire",
    publisher: "LCP", type: "reference-media", publishedAt: "2026-10-05", verifiedAt: "2026-10-05", featured: true,
    description: "4 octobre : LFI, excuses de Glucksmann, retraites à 62 ans, Ukraine, école, régularisation",
    url: "https://lcp.fr/actualites/glucksmann-face-a-royal-divisions-sur-lfi-lycees-ce-qu-il-faut-retenir-du-dernier-debat"
  },
  {
    id: "franceinfo-debat-bfmtv-2026", category: "Campagne", name: "franceinfo : dernier débat de la primaire socialiste",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-10-04", verifiedAt: "2026-10-05", featured: true,
    description: "Compte rendu du 4 octobre, mis à jour le 5 : vidéos, lycéens, LFI, retraites, Ukraine",
    url: "https://www.franceinfo.fr/politique/ps/primaire-a-gauche/invectives-retraites-soutien-aux-lyceens-ce-qu-il-faut-retenir-du-dernier-debat-de-la-primaire-socialiste_8222563.html"
  },
  {
    id: "leparisien-attal-coalition-2026", category: "Campagne", name: "Attal : coalition de Glucksmann à la droite républicaine",
    publisher: "Le Parisien", type: "reference-media", publishedAt: "2026-10-03", verifiedAt: "2026-10-05", featured: true,
    description: "Entretien du 3 octobre : « grande coalition », primaire encore possible",
    url: "https://www.leparisien.fr/elections/presidentielle/gabriel-attal-il-faut-une-coalition-qui-aille-des-electeurs-de-raphael-glucksmann-a-ceux-de-la-droite-republicaine-03-10-2026-7A4AQ6UWBZAVZPFZJHDLQ2DM3A.php"
  },
  {
    id: "franceinfo-attal-rejet-2026", category: "Campagne", name: "Le camp de Glucksmann et Retailleau écartent Attal",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-10-04", verifiedAt: "2026-10-05", featured: true,
    description: "Jadot : « même pas en rêve » ; Vallaud y voit un « coup de communication »",
    url: "https://www.franceinfo.fr/elections/presidentielle/meme-pas-en-reve-le-camp-de-raphael-glucksmann-rejette-la-main-tendue-par-gabriel-attal_8222443.html"
  },
  {
    id: "leparisien-rejet-attal-2026", category: "Campagne", name: "Retailleau et le camp Glucksmann ferment la porte à Attal",
    publisher: "Le Parisien", type: "reference-media", publishedAt: "2026-10-04", verifiedAt: "2026-10-05", featured: true,
    description: "Retailleau : « macronisme saison 3 », « ce sera sans nous » ; Jadot : « même pas en rêve »",
    url: "https://www.leparisien.fr/elections/presidentielle/ce-sera-sans-nous-gauche-et-droite-opposent-une-fin-de-non-recevoir-a-loffre-de-coalition-de-gabriel-attal-04-10-2026-PUNK7BHVPRGKDDLWK2BYBATAEM.php"
  },
  {
    id: "franceinfo-hollande-rose-2026", category: "Candidatures", name: "Hollande, à la Fête de la Rose, renvoie sa décision à décembre",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-10-03", verifiedAt: "2026-10-05",
    description: "Meymac, 3 octobre : hors primaire, rendez-vous en décembre pour « rassembler plus largement »",
    url: "https://france3-regions.franceinfo.fr/nouvelle-aquitaine/correze/brive/interview-francois-hollande-veut-rassembler-plus-largement-au-lendemain-de-la-primaire-socialiste-et-donne-rendez-vous-en-decembre-3427488.html"
  },
  {
    id: "rn-trajectoire-2026", category: "Proposition", name: "Marine Le Pen présente la trajectoire financière de son quinquennat",
    publisher: "Rassemblement national", type: "official-campaign", publishedAt: "2026-10-06", verifiedAt: "2026-10-07", featured: true,
    description: "Conférence de presse du 6 octobre : trajectoire 2027-2032 et contre-budget",
    url: "https://rassemblementnational.fr/videos/marine-le-pen-presente-la-trajectoire-financiere-de-son-quinquennat"
  },
  {
    id: "publicsenat-lepen-budget-2026", category: "Proposition", name: "Public Sénat : 140 Md€ d’économies d’ici 2032",
    publisher: "Public Sénat", type: "reference-media", publishedAt: "2026-10-06", verifiedAt: "2026-10-07", featured: true,
    description: "Compte rendu de la conférence de presse : déficit, immigration, collectivités, retraites",
    url: "https://www.publicsenat.fr/actualites/politique/140-milliards-deuros-deconomies-dici-2032-leffort-radical-propose-par-marine-le-pen-pour-redresser-les-f"
  },
  {
    id: "capital-lepen-budget-2026", category: "Proposition", name: "Capital : déficit inférieur à 3 % en 2030",
    publisher: "Capital", type: "reference-media", publishedAt: "2026-10-06", verifiedAt: "2026-10-07",
    description: "140 Md€ nets, 30 Md€ de baisses d’impôts, 15 à 20 Md€ sur les retraites, pilier de capitalisation",
    url: "https://www.capital.fr/economie-politique/atteindre-un-deficit-public-inferieur-a-3-en-2030-la-promesse-de-marine-le-pen-1530767"
  },
  {
    id: "lcp-rn-jeunes-2026", category: "Proposition", name: "LCP : permis gratuit et exonération jusqu’à 30 ans",
    publisher: "LCP", type: "reference-media", publishedAt: "2026-10-06", verifiedAt: "2026-10-07",
    description: "Mesures jeunesse du 6 octobre : permis, IR, prime d’activité étudiante",
    url: "https://lcp.fr/actualites/permis-de-conduire-gratuit-exoneration-d-impot-jusqu-a-30-ans-comment-le-rn-veut"
  },
  {
    id: "lcp-primaire-inscrits-2026", category: "Campagne", name: "LCP : 140 282 inscrits à la primaire",
    publisher: "LCP", type: "reference-media", publishedAt: "2026-10-06", verifiedAt: "2026-10-07", featured: true,
    description: "Communiqué de Patrick Mennucci : PP 28 456, PS 31 030 militants et 37 017 sympathisants",
    url: "https://lcp.fr/actualites/primaire-de-gauche-plus-de-140000-inscrits-pour-voter-au-premier-tour-443021"
  },
  {
    id: "tf1-primaire-inscrits-2026", category: "Campagne", name: "TF1 Info : détail du corps électoral de la primaire",
    publisher: "TF1 Info", type: "reference-media", publishedAt: "2026-10-06", verifiedAt: "2026-10-07",
    description: "Choisir 2027 : 42 695 ; GRS : 1 084 ; Place publique : 28 456 ; total 140 282",
    url: "https://www.tf1info.fr/politique/elections/presidentielle/primaire-de-gauche-pres-de-128-000-personnes-sont-inscrites-pour-voter-2468196.html"
  },
  {
    id: "afp-senat-groupes-2026", category: "Campagne", name: "AFP : composition officielle des groupes du Sénat",
    publisher: "AFP", type: "agency", publishedAt: "2026-10-05", verifiedAt: "2026-10-07",
    description: "LR 124, UCI 63, PS 62, UNT RN-UDR 15 présidée par Edwige Diaz",
    url: "https://fr.news.yahoo.com/s%C3%A9natoriales-lr-perd-sept-si%C3%A8ges-172911712.html"
  },
  {
    id: "afp-bardella-contestation-2026", category: "Campagne", name: "AFP : Bardella conteste à nouveau Mediapart",
    publisher: "AFP", type: "agency", publishedAt: "2026-10-06", verifiedAt: "2026-10-07",
    description: "6 octobre : contestation « formelle » des accusations, preuves et sources ; rendez-vous « devant les tribunaux »",
    url: "https://fr.news.yahoo.com/bardella-conteste-%C3%A0-nouveau-formellement-102816488.html"
  },
  {
    id: "publicsenat-melenchon-medias-2026", category: "Campagne", name: "Mélenchon à HEC limite les chaînes d’information",
    publisher: "Public Sénat", type: "reference-media", publishedAt: "2026-10-06", verifiedAt: "2026-10-07",
    description: "5 octobre : « le moins possible les pieds » sur les chaînes d’info, préférence pour les réseaux sociaux",
    url: "https://www.publicsenat.fr/actualites/politique/comment-jean-luc-melenchon-tourne-le-dos-aux-medias-traditionnels-pour-en-faire-un-argument-de-campagne"
  },
  {
    id: "francetvpro-heure-verite-2026", category: "Campagne", name: "France Télévisions : L’Heure de vérité avec Édouard Philippe",
    publisher: "France Télévisions", type: "official-media", publishedAt: "2026-09-21", updatedAt: "2026-10-08", verifiedAt: "2026-10-09",
    description: "Émission du 8 octobre à 20h40 sur France 2 : premier invité de Caroline Roux",
    url: "https://www.francetvpro.fr/contenu-de-presse/78675764"
  },
  {
    id: "franceinfo-philippe-heure-verite-2026", category: "Programmes", name: "franceinfo : ce qu’il faut retenir de L’Heure de vérité",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-10-08", verifiedAt: "2026-10-09", featured: true,
    description: "8 octobre : allocation 350 €, chômage 12 mois, immigration légale divisée par deux, ordonnances de juillet 2027",
    url: "https://www.franceinfo.fr/politique/edouard-philippe/immigration-retraites-allocations-familiales-parcoursup-ce-qu-il-faut-retenir-de-l-interview-d-edouard-philippe-dans-l-emission-l-heure-de-verite_8228416.html"
  },
  {
    id: "lefigaro-lepen-bardella-confiance-2026", category: "Campagne", name: "Le Pen maintient « à 1 000 % » sa confiance en Bardella",
    publisher: "Le Figaro / AFP", type: "reference-media", publishedAt: "2026-10-07", verifiedAt: "2026-10-09", featured: true,
    description: "7 octobre, Sommet de l’élevage : « manœuvre infâme » ; aucune décision de justice",
    url: "https://www.lefigaro.fr/politique/affaire-des-ecrits-antisemites-marine-le-pen-maintient-a-1000-sa-confiance-en-jordan-bardella-20261007"
  },
  {
    id: "cluster17-point-oct-2026", category: "Opinion", name: "Cluster17 / Le Point — baromètre des personnalités, octobre 2026",
    publisher: "Cluster17", type: "poll", publishedAt: "2026-10-08", verifiedAt: "2026-10-09", featured: true,
    description: "Terrain 28–30 septembre, 1 700 personnes. Popularité, pas d’intentions de vote. Le Pen 34 % (−4), Bardella 30 % (−5)",
    url: "https://www.commission-des-sondages.fr/notices/files/notices/2026/octobre/10296-pres-barometre-personnalites-politiques-cluster-17-le-point-7-octobre.pdf"
  },
  {
    id: "bfmtv-faure-glucksmann-2026", category: "Campagne", name: "Faure : « option centriste » contre Glucksmann",
    publisher: "BFMTV / AFP", type: "reference-media", publishedAt: "2026-10-08", verifiedAt: "2026-10-09", featured: true,
    description: "8 octobre : Faure sur franceinfo ; Glucksmann répond qu’il sera « le candidat du Parti socialiste »",
    url: "https://www.bfmtv.com/politique/parti-socialiste/il-y-a-une-option-au-fond-centriste-et-puis-une-option-de-gauche-a-l-approche-de-la-primaire-socialiste-olivier-faure-tire-ses-dernieres-cartouches-contre-raphael-glucksmann_AD-202610080408.html"
  },
  {
    id: "ouest-france-primaire-tour1-2026", category: "Campagne", name: "Ouverture du premier tour de la primaire sociale-démocrate",
    publisher: "Ouest-France / AFP", type: "agency", publishedAt: "2026-10-09", verifiedAt: "2026-10-09", featured: true,
    description: "Vote électronique du 9 octobre 8 h au 10 octobre 20 h ; 140 282 inscrits ; cinq candidats",
    url: "https://www.ouest-france.fr/elections/presidentielle/primaire-gauche/primaire-sociale-democrate-debut-des-votes-pour-le-premier-tour-0a0d7342-c36d-11f1-a107-88e926908e5f"
  },
  {
    id: "bfmtv-attal-lyon-2026", category: "Campagne", name: "Attal annonce son meeting de Lyon",
    publisher: "BFMTV", type: "reference-media", publishedAt: "2026-10-08", verifiedAt: "2026-10-09",
    description: "10 octobre, Amphithéâtre 3000 : premier meeting régional, « pacte pour la jeunesse »",
    url: "https://www.bfmtv.com/politique/elections/presidentielle/jeunesse-lfi-tifos-a-quoi-va-ressembler-le-meeting-de-gabriel-attal-ce-samedi-a-lyon_AN-202610080568.html"
  },
  {
    id: "lcp-primaire-resultats-2026", category: "Campagne", name: "LCP : Glucksmann vainqueur dès le premier tour de la primaire",
    publisher: "LCP", type: "reference-media", publishedAt: "2026-10-11", verifiedAt: "2026-10-12", featured: true,
    description: "11 octobre : résultats proclamés par Patrick Mennucci ; Glucksmann 66,17 %, Faure 14,46 %, Royal 7,62 %, Maurel 5,92 %, Guedj 5,83 %",
    url: "https://lcp.fr/actualites/primaire-socialiste-vainqueur-des-le-1er-tour-raphael-glucksmann-sera-le-candidat-de-la"
  },
  {
    id: "lexpress-primaire-resultats-2026", category: "Campagne", name: "L’Express : résultats en voix du premier tour de la primaire",
    publisher: "L’Express", type: "reference-media", publishedAt: "2026-10-11", verifiedAt: "2026-10-12",
    description: "79 613 voix pour Glucksmann ; scrutin prolongé au 11 octobre 18 h après une cyberattaque",
    url: "https://www.lexpress.fr/politique/ps/primaire-de-la-gauche-raphael-glucksmann-lemporte-des-le-premier-tour-avec-66-des-voix-77XWJDWI7BE4RCP5VNH4BH33RI/"
  },
  {
    id: "bfmtv-attal-pacte-jeunesse-2026", category: "Programmes", name: "BFMTV : Attal présente son « pacte pour la jeunesse » à Lyon",
    publisher: "BFMTV / AFP", type: "reference-media", publishedAt: "2026-10-10", verifiedAt: "2026-10-12", featured: true,
    description: "10 octobre, premier meeting régional : classes, temps scolaires, Parcoursup ; critiques du RN et de LFI",
    url: "https://www.bfmtv.com/politique/la-republique-en-marche/presidentielle-gabriel-attal-presente-son-pacte-pour-la-jeunesse-lors-d-un-meeting-et-vise-le-rn-et-lfi_AD-202610100323.html"
  },
  {
    id: "harris-rtl-oct12-2026", category: "Opinion", name: "Toluna Harris Interactive — vague 7, 12 octobre 2026",
    publisher: "Toluna Harris Interactive", type: "poll", publishedAt: "2026-10-12", verifiedAt: "2026-10-12", featured: true,
    description: "M6 / RTL. Terrain 5–8 octobre, 2 004 inscrits, cinq hypothèses. Le Pen 35–37 %, Mélenchon 18–19 %, Philippe 13–17 %",
    url: "https://tolunacorporate.com/wp-content/uploads/2026/10/Rapport-Toluna-Barometre-Presidentielle-2027-Vague-7-M6-RTL-12-octobre-2026.pdf"
  },
  {
    id: "bfmtv-glucksmann-farine-2026", category: "Insolite", name: "BFMTV : Glucksmann enfariné après sa victoire",
    publisher: "BFMTV", type: "reference-media", publishedAt: "2026-10-11", verifiedAt: "2026-10-12",
    description: "11 octobre, XXe arrondissement de Paris : jet de farine à la sortie du bar de la soirée de victoire ; réaction de Bardella",
    url: "https://www.bfmtv.com/politique/parti-socialiste/primaire-ps-place-publique-raphael-glucksmann-enfarine-apres-sa-victoire_AV-202610110397.html"
  },
  {
    id: "vingtminutes-glucksmann-farine-2026", category: "Insolite", name: "20 Minutes : Glucksmann enfariné à Paris",
    publisher: "20 Minutes", type: "reference-media", publishedAt: "2026-10-12", verifiedAt: "2026-10-12",
    description: "Vidéos de la scène devant un taxi ; soutien de Jordan Bardella sur X",
    url: "https://www.20minutes.fr/politique/4253331-20261012-presidentielle-2027-raphael-glucksmann-enfarine-paris-issue-victoire-primaire"
  },
  {
    id: "lefigaro-melenchon-gergovie-2026", category: "Insolite", name: "Le Figaro : Mélenchon à Gergovie",
    publisher: "Le Figaro", type: "reference-media", publishedAt: "2026-10-11", verifiedAt: "2026-10-12",
    description: "10 octobre : visite du plateau de Gergovie avant le meeting de Clermont-Ferrand ; « guerre de mouvement »",
    url: "https://www.lefigaro.fr/politique/a-gergovie-melenchon-se-voit-en-vercingetorix-luttant-contre-cesar-et-donne-un-cours-de-tactique-militaire-20261011"
  },
  {
    id: "lopinion-lisnard-mania-2026", category: "Insolite", name: "L’Opinion : la « Lisnard-mania » s’arrête aux portes des sondages",
    publisher: "L’Opinion", type: "reference-media", publishedAt: "2026-10-07", verifiedAt: "2026-10-12",
    description: "Hashtag #ilsepassequelquechose, réponse du candidat, abonnés et intentions de vote",
    url: "https://www.lopinion.fr/politique/lisnard-mania-le-phenomene-qui-agite-les-reseaux-pas-les-sondages"
  },
  {
    id: "ipsos-tribune-barometre-oct-2026", category: "Opinion", name: "Ipsos bva-CESI / La Tribune Dimanche — baromètre politique, octobre 2026",
    publisher: "Ipsos bva", type: "poll", publishedAt: "2026-10-11", verifiedAt: "2026-10-12",
    description: "Cotes de popularité (pas d’intentions de vote) ; Lisnard 16 % d’opinions favorables (+4)",
    url: "https://www.ipsos.com/sites/default/files/ct/news/documents/2026-10/Ipsos-bva-CESI-La-Tribune-Dimanche-Barometre-Politique-octobre-2026-web.pdf"
  },
  {
    id: "franceinfo-melenchon-clermont-2026", category: "Campagne", name: "franceinfo : Mélenchon fait salle comble à Clermont-Ferrand",
    publisher: "franceinfo / Radio France", type: "reference-media", publishedAt: "2026-10-11", verifiedAt: "2026-10-12",
    description: "11 octobre, Zénith : plus de 10 000 personnes selon LFI ; Parcoursup, droit de vote à 16 ans, retraite à 60 ans",
    url: "https://www.franceinfo.fr/elections/presidentielle/a-clermont-ferrand-jean-luc-melenchon-fait-salle-comble-et-deroule-ses-propositions-sur-la-jeunesse-et-l-education_8232880.html"
  },
  {
    id: "tf1-melenchon-clermont-2026", category: "Campagne", name: "TF1 Info : Mélenchon prône le « non-alignement » à Clermont-Ferrand",
    publisher: "TF1 Info", type: "reference-media", publishedAt: "2026-10-11", verifiedAt: "2026-10-12",
    description: "11 octobre : partie internationale du meeting (Ukraine, Gaza, États-Unis), environ 10 000 personnes",
    url: "https://www.tf1info.fr/politique/elections/presidentielle/video-nous-sommes-les-partisans-du-non-alignement-pour-la-fin-des-carnages-en-ukraine-et-a-gaza-lance-jean-luc-melenchon-en-meeting-a-clermont-ferrand-2469303.html"
  },
  {
    id: "franceinfo-glucksmann-20h-2026", category: "Campagne", name: "France 2 : Glucksmann invité du 20 Heures après la primaire",
    publisher: "France Télévisions", type: "reference-media", publishedAt: "2026-10-11", verifiedAt: "2026-10-12",
    description: "11 octobre : entretien avec Laurent Delahousse, retranscription partielle",
    url: "https://www.franceinfo.fr/replay-jt/france-2/20-heures/raphael-glucksmann-gagne-la-primaire-de-la-gauche-c-est-la-victoire-de-ceux-qui-croient-qu-il-faut-une-gauche-democratique-dans-notre-pays-declare-le-candidat-a-l-election-presidentielle_8233051.html"
  },
  {
    id: "publicsenat-glucksmann-20h-2026", category: "Campagne", name: "Public Sénat : « rien ne me fera lâcher »",
    publisher: "Public Sénat", type: "reference-media", publishedAt: "2026-10-11", verifiedAt: "2026-10-12",
    description: "11 octobre : discours de victoire et 20 Heures de France 2 ; « Il y aura un bulletin de vote à mon nom »",
    url: "https://www.publicsenat.fr/actualites/politique/ce-soir-la-bataille-de-france-commence-apres-sa-victoire-a-la-primaire-de-la-gauche-raphael-glucksmann-assure-que-rien-ne-le-fera-l"
  },
  {
    id: "rtl-reactions-primaire-2026", category: "Campagne", name: "RTL : les réactions à gauche après la primaire",
    publisher: "RTL", type: "reference-media", publishedAt: "2026-10-11", verifiedAt: "2026-10-12",
    description: "11 octobre : Faure « a su convaincre », Royal pose la condition d’un rassemblement, Tondelier parle du « choix du repli »",
    url: "https://www.rtl.fr/actu/politique/primaire-de-la-gauche-faure-salue-un-glucksmann-qui-a-su-convaincre-royal-appelle-a-un-rassemblement-de-la-gauche-tondelier-constate-le-choix-du-repli-7900683932"
  },
  {
    id: "franceinter-glucksmann-12oct-2026", category: "Campagne", name: "France Inter : Glucksmann au lendemain de la primaire",
    publisher: "France Inter / Radio France", type: "reference-media", publishedAt: "2026-10-12", verifiedAt: "2026-10-14", featured: true,
    description: "12 octobre : appel aux écologistes, Jadot, exclusion de LFI, demande de désaveu à Mélenchon, Hollande et Faure dans l’équipe",
    url: "https://www.radiofrance.fr/franceinter/podcasts/l-invite-de-8h20-le-grand-entretien/l-invite-de-8h20-le-grand-entretien-du-lundi-12-octobre-2026-8406439"
  },
  {
    id: "bfmtv-tondelier-repli-2026", category: "Campagne", name: "BFMTV : Tondelier et la gauche unitaire face à Glucksmann",
    publisher: "BFMTV", type: "reference-media", publishedAt: "2026-10-12", verifiedAt: "2026-10-14",
    description: "12 octobre : « choix du repli », réactions de Ruffin, Autain et Corbière ; réponse de Glucksmann sur France Inter",
    url: "https://www.bfmtv.com/politique/elections/presidentielle/le-choix-du-repli-de-francois-ruffin-a-marine-tondelier-la-gauche-unitaire-accueille-froidement-la-victoire-de-raphael-glucksmann_AN-202610120285.html"
  },
  {
    id: "lefigaro-tondelier-autonome-2026", category: "Campagne", name: "Le Figaro : Tondelier et une candidature écologiste autonome",
    publisher: "Le Figaro", type: "reference-media", publishedAt: "2026-10-13", verifiedAt: "2026-10-14",
    description: "13 octobre : analyse sur la trajectoire des Écologistes après la primaire ; Glucksmann tend la main, Tondelier « prend acte »",
    url: "https://www.lefigaro.fr/elections/presidentielles/presidentielle-2027-marine-tondelier-precipite-les-ecologistes-vers-une-candidature-autonome-et-incertaine-20261013"
  },
  {
    id: "publicsenat-hollande-union-2026", category: "Campagne", name: "Public Sénat : Hollande et l’union au-delà des socialistes",
    publisher: "Public Sénat", type: "reference-media", publishedAt: "2026-10-12", verifiedAt: "2026-10-14",
    description: "12 octobre, UNCCAS : « l’union, ça ne peut pas être l’union des seuls socialistes » ; première étape « plutôt bonne »",
    url: "https://www.publicsenat.fr/actualites/politique/lunion-ca-ne-peut-pas-etre-lunion-des-seuls-socialistes-previent-francois-hollande"
  },
  {
    id: "franceinfo-polony-2026", category: "Candidatures", name: "franceinfo : Natacha Polony annonce sa candidature",
    publisher: "franceinfo / Radio France", type: "reference-media", publishedAt: "2026-10-14", verifiedAt: "2026-10-14", featured: true,
    description: "14 octobre : annonce sur France Inter ; rassemblement, politique de production ; présentée comme 28e candidate déclarée",
    url: "https://www.franceinfo.fr/elections/presidentielle/l-essayiste-natacha-polony-annonce-sa-candidature-a-l-election-presidentielle_8236714.html"
  },
  {
    id: "franceinter-polony-2026", category: "Candidatures", name: "France Inter : Polony « je suis candidate »",
    publisher: "France Inter / Radio France", type: "reference-media", publishedAt: "2026-10-14", verifiedAt: "2026-10-14",
    description: "14 octobre, invitée de 7h50 : candidature de rassemblement, 60 000 adhésions revendiquées, urgence de la production",
    url: "https://www.radiofrance.fr/franceinter/podcasts/l-invite-de-7h50/l-invite-de-7h50-du-mercredi-14-octobre-2026-3340206"
  },
  {
    id: "vingtminutes-polony-2026", category: "Candidatures", name: "20 Minutes : Polony candidate, mouvement Nous sommes la France",
    publisher: "20 Minutes", type: "reference-media", publishedAt: "2026-10-14", verifiedAt: "2026-10-14",
    description: "14 octobre : confirmation sur X, orientations production / école / travail, 28e personnalité déclarée",
    url: "https://www.20minutes.fr/politique/4254145-20261014-presidentielle-2027-essayiste-journaliste-natacha-polony-declare-candidate-28e"
  },
  {
    id: "bfmtv-lisnard-retard-2026", category: "Insolite", name: "RMC-BFMTV : Lisnard en retard au Face à Face",
    publisher: "RMC / BFMTV", type: "reference-media", publishedAt: "2026-10-13", verifiedAt: "2026-10-14",
    description: "13 octobre : retard d’environ deux minutes, échange avec Apolline de Malherbe sur la ponctualité",
    url: "https://rmc.bfmtv.com/actualites/politique/video-david-lisnard-en-retard-sur-rmc-bfmtv-et-recadre-en-direct_VN-202610130600.html"
  },
  {
    id: "ladepeche-lisnard-retard-2026", category: "Insolite", name: "La Dépêche : Lisnard recadré pour son retard sur BFMTV",
    publisher: "La Dépêche du Midi", type: "reference-media", publishedAt: "2026-10-13", verifiedAt: "2026-10-14",
    description: "13 octobre : citation de l’échange (« vous n’êtes pas du matin ? ») et réponse du candidat",
    url: "https://www.ladepeche.fr/2026/10/13/video-presidentielle-2027-vous-netes-pas-du-matin-ca-fait-deux-fois-que-vous-me-faites-le-coup-en-retard-david-lisnard-se-fait-sermonner-par-la-13598663.php"
  },
  {
    id: "ifop-lci-oct-2026", category: "Opinion", name: "Ifop-Fiducial — climat politique après la primaire, 14 octobre 2026",
    publisher: "Ifop", type: "poll", publishedAt: "2026-10-14", verifiedAt: "2026-10-16", featured: true,
    description: "LCI et Sud Radio, terrain 12–14 octobre, 1 390 inscrits. Philippe seul au centre : Le Pen 35 %, Philippe 18 %, Mélenchon 16 %, Glucksmann 13,5 %. Quatre hypothèses, Le Pen 32–36 %.",
    url: "https://www.commission-des-sondages.fr/notices/files/notices/2026/octobre/10314-pres-climat-politique-post-primaire-ps-pp-ifop-lci-14-octobre.pdf"
  },
  {
    id: "ifop-v7-oct-2026", category: "Opinion", name: "Ifop-Fiducial — baromètre présidentiel, vague 7, 20 octobre 2026",
    publisher: "Ifop", type: "poll", publishedAt: "2026-10-20", verifiedAt: "2026-10-21", featured: true,
    description: "LCI, Le Figaro et Sud Radio, terrain 17 (20 h)–19 octobre, 1 928 inscrits. Philippe seul au centre : Le Pen 36 %, Mélenchon 16,5 %, Philippe 15 %, Glucksmann 14 %, Retailleau 7,5 %. Sept hypothèses, Le Pen 34–38 % ; second tour Le Pen 56–68 %.",
    url: "https://www.ifopgroup.com/wp-content/uploads/2026/10/122853-barometre-de-lelection-presidentielle-vague-7-resultats-densemble.pdf"
  },
  {
    id: "tf1info-ifop-v7-2026", category: "Opinion", name: "TF1 Info : le sondage Ifop-Fiducial après les violences du 17 octobre",
    publisher: "TF1 Info / LCI", type: "reference-media", publishedAt: "2026-10-20", verifiedAt: "2026-10-21",
    description: "20 octobre : Le Pen 34–38 % au premier tour ; Mélenchon 16–16,5 % ; Glucksmann 14–16 % ; seconds tours de 56–44 (Philippe) à 68–32 (Mélenchon)",
    url: "https://www.tf1info.fr/politique/elections/presidentielle/sondage-lci-presidentielle-2027-apres-les-violences-du-17-octobre-ce-que-revele-notre-derniere-enquete-2471007.html"
  },
  {
    id: "lefigaro-retailleau-lisnard-dejeuner-2026", category: "Campagne", name: "Le Figaro : Retailleau et Lisnard, l’urgence d’un accord",
    publisher: "Le Figaro", type: "reference-media", publishedAt: "2026-10-20", verifiedAt: "2026-10-21",
    description: "20 octobre : égalité Lisnard–Retailleau (5,5 %) dans l’hypothèse Ifop où les deux se présentent ; déjeuner prévu le 21 octobre à 12 h 30 avec Robert Ménard, à l’initiative de ce dernier",
    url: "https://www.lefigaro.fr/elections/presidentielles/il-faut-qu-ils-s-entendent-autrement-c-est-de-la-folie-entre-bruno-retailleau-et-david-lisnard-l-urgence-d-un-accord-entre-deux-competiteurs-du-meme-camp-20261020"
  },
  {
    id: "opinionway-oct-2026", category: "Opinion", name: "OpinionWay PrésiTrack — vague 3, 15 octobre 2026",
    publisher: "OpinionWay", type: "poll", publishedAt: "2026-10-15", verifiedAt: "2026-10-16", featured: true,
    description: "Les Echos et Radio Classique, terrain 13–14 octobre, 978 inscrits. Le Pen 35–37 % ; Glucksmann 13–16 % ; Mélenchon 14–15 % ; Philippe 12–15 % ; Attal 7–11 % ; Retailleau 7–9 %. Marge 1,4 à 3,1 points.",
    url: "https://www.opinion-way.com/wp-content/uploads/2026/10/OpinionWay-pour-Les-Echos-et-Radio-Classique-Barometre-Presitrack-2027-Vague-3-Octobre-2026.pdf"
  },
  {
    id: "odoxa-oct-2026", category: "Opinion", name: "Odoxa-Backbone — intentions de vote, octobre 2026",
    publisher: "Odoxa", type: "poll", publishedAt: "2026-10-14", verifiedAt: "2026-10-16", featured: true,
    description: "Presse régionale, Public Sénat et Le Nouvel Obs, terrain 24 septembre–7 octobre, 12 005 personnes. Hypothèse Philippe : Le Pen 37 %, Mélenchon 18 %, Philippe 17 %, Glucksmann 9,5 % ; terrain antérieur à la primaire.",
    url: "https://www.odoxa.fr/wp-content/uploads/2026/10/Odoxa-Backbone-pour-la-Presse-Regionale-Public-Senat-et-le-Nouvel-Obs-IV-a-lelection-presidentielle-de-2027.pdf"
  },
  {
    id: "publicsenat-odoxa-oct-2026", category: "Opinion", name: "Public Sénat : le baromètre Odoxa-Backbone d’octobre",
    publisher: "Public Sénat", type: "reference-media", publishedAt: "2026-10-14", verifiedAt: "2026-10-16",
    description: "14 octobre : Le Pen 37 % au premier tour ; second tour 68–32 face à Mélenchon, 53–47 face à Philippe ; marge 0,6 à 1,2 point",
    url: "https://www.publicsenat.fr/actualites/politique/sondage-marine-le-pen-creuse-lecart-et-sinstalle-en-grande-favorite-a-quelques-mois-de-la-presidentielle"
  },
  {
    id: "lesechos-presitrack-oct-2026", category: "Opinion", name: "Les Echos : les résultats du PrésiTrack d’octobre",
    publisher: "Les Echos", type: "reference-media", publishedAt: "2026-10-15", verifiedAt: "2026-10-16",
    description: "15 octobre : Glucksmann à égalité avec Mélenchon et Philippe (15 %) ; +4 à 5 points depuis septembre ; enjeux du premier tour",
    url: "https://www.lesechos.fr/elections/presidentielle/sondage-presidentielle-2027-tous-les-resultats-du-barometre-presitrack-2250959"
  },
  {
    id: "leparisien-lisnard-ifop-2026", category: "Campagne", name: "Le Parisien : Lisnard devant Retailleau dans un sondage Ifop",
    publisher: "Le Parisien", type: "reference-media", publishedAt: "2026-10-15", verifiedAt: "2026-10-16",
    description: "15 octobre : Lisnard 6 % contre 5 % dans l’hypothèse élargie ; Retailleau « très bien le vivre », déjeuner annoncé avec Lisnard et Ménard",
    url: "https://www.leparisien.fr/elections/presidentielle/presidentielle-2027-david-lisnard-devant-bruno-retailleau-selon-un-sondage-le-candidat-lr-repond-tres-bien-le-vivre-15-10-2026-BS3HYOSMMJDCDGXA6YWFHZYLBQ.php"
  },
  {
    id: "europe1-retailleau-lisnard-2026", category: "Campagne", name: "Europe 1 : Retailleau, « il y en a un qui devra se retirer »",
    publisher: "Europe 1", type: "reference-media", publishedAt: "2026-10-15", verifiedAt: "2026-10-16",
    description: "15 octobre, Pascal Praud et vous : « Évidemment qu’il faut qu’on se retrouve » avec Lisnard",
    url: "https://www.europe1.fr/politique/presidentielle-2027-un-ticket-avec-david-lisnard-evidemment-quil-faut-quon-se-retrouve-affirme-bruno-retailleau-1151534"
  },
  {
    id: "europe1-retailleau-union-droites-2026", category: "Campagne", name: "Europe 1 : Retailleau et l’union des droites « dans les urnes »",
    publisher: "Europe 1", type: "reference-media", publishedAt: "2026-10-15", verifiedAt: "2026-10-16",
    description: "15 octobre : refus d’une union des appareils, appel aux électeurs de Reconquête",
    url: "https://www.europe1.fr/politique/presidentielle-2027-jai-toujours-voulu-lunion-des-droites-par-les-electeurs-dans-les-urnes-affirme-bruno-retailleau-1151717"
  },
  {
    id: "franceinfo-lepen-retraites-17nov-2026", category: "Programmes", name: "franceinfo : Le Pen détaillera sa réforme des retraites le 17 novembre",
    publisher: "franceinfo / AFP", type: "reference-media", publishedAt: "2026-10-14", verifiedAt: "2026-10-16", featured: true,
    description: "14 octobre, Bruxelles : réforme « chiffrée », hausse du taux d’activité, âge légal entre 60 et 62 ans, 40 à 42 annuités",
    url: "https://www.franceinfo.fr/elections/presidentielle/marine-le-pen-presentera-de-maniere-extremement-precise-sa-reforme-des-retraites-le-17-novembre_8237821.html"
  },
  {
    id: "lefigaro-attal-ukraine-2026", category: "Campagne", name: "Le Figaro : Le Pen veut cesser l’aide à l’Ukraine, Attal réplique",
    publisher: "Le Figaro", type: "reference-media", publishedAt: "2026-10-15", verifiedAt: "2026-10-16",
    description: "14-15 octobre : aide maintenue six mois puis arrêtée selon Le Pen ; Attal l’accuse de défendre « les intérêts de la Russie »",
    url: "https://www.lefigaro.fr/elections/presidentielles/elle-veut-laisser-les-ukrainiens-se-faire-trucider-la-charge-de-gabriel-attal-contre-marine-le-pen-20261015"
  },
  {
    id: "franceinfo-barrot-primaire-2026", category: "Campagne", name: "franceinfo : Barrot ouvre la primaire du bloc central à Glucksmann",
    publisher: "franceinfo / Radio France", type: "reference-media", publishedAt: "2026-10-15", verifiedAt: "2026-10-16",
    description: "15 octobre, France Inter : primaire « très ouverte » contre le « double poison » des extrêmes ; législatives et coalition",
    url: "https://www.franceinfo.fr/elections/presidentielle/jean-noel-barrot-assure-que-la-primaire-du-bloc-central-est-ouverte-jusqu-a-raphael-glucksmann_8238292.html"
  },
  {
    id: "franceinfo-philippe-rythmes-2026", category: "Programmes", name: "franceinfo : Philippe et les rythmes scolaires",
    publisher: "franceinfo / AFP", type: "reference-media", publishedAt: "2026-10-16", verifiedAt: "2026-10-16",
    description: "15 octobre, réunion de campagne sur l’éducation : apprentissages le matin, vacances de Toussaint et de Pâques réduites, orientation et Parcoursup",
    url: "https://www.franceinfo.fr/societe/education/blocage-des-lycees/edouard-philippe-prone-une-evolution-des-rythmes-scolaires-avec-un-apprentissage-concentre-en-matinee-et-des-vacances-plus-courtes_8239537.html"
  },
  {
    id: "bfmtv-platret-2026", category: "Candidatures", name: "BFMTV : Gilles Platret annonce sa candidature",
    publisher: "BFMTV", type: "reference-media", publishedAt: "2026-10-09", verifiedAt: "2026-10-16",
    description: "8 octobre, Chalon-sur-Saône : maire divers droite, ancien vice-président LR ; 39 heures, dette sous 100 % du PIB, livre en novembre",
    url: "https://www.bfmtv.com/politique/elections/presidentielle/presidentielle-2027-le-maire-divers-droite-de-chalon-sur-saone-gilles-platret-annonce-sa-candidature_AN-202610090630.html"
  },
  {
    id: "lejsl-platret-2026", category: "Candidatures", name: "Le Journal de Saône-et-Loire : Platret candidat devant 800 personnes",
    publisher: "Le Journal de Saône-et-Loire", type: "reference-media", publishedAt: "2026-10-08", verifiedAt: "2026-10-16",
    description: "8 octobre, salons du Colisée : « Devant vous, avec vous, je m’engage résolument vers 2027 »",
    url: "https://www.lejsl.com/elections/2026/10/08/retablir-les-frontieres-en-finir-avec-les-35-heures-mener-la-guerre-contre-les-islamistes-gilles-platret-s-annonce-candidat-a-l-election-presidentielle"
  },
  {
    id: "elabe-oct-2026", category: "Opinion", name: "Elabe — Les Français et l’élection présidentielle 2027, 17 octobre 2026",
    publisher: "Elabe", type: "poll", publishedAt: "2026-10-17", verifiedAt: "2026-10-19", featured: true,
    description: "BFMTV et La Tribune Dimanche, terrain 14–16 octobre (après la primaire), 1 701 personnes dont 1 553 inscrits, marge 1,2 à 2,8 points. Six configurations : Le Pen 31–33,5 % ; Philippe 15,5–16,5 % seul au centre ; Glucksmann 15–16,5 % ; Mélenchon 15–16 % ; Attal 9,5–10,5 %. Second tour : Le Pen 52,5 % face à Philippe, 53,5 % face à Glucksmann, 69 % face à Mélenchon.",
    url: "https://elabe.fr/fichier-pdf/13329-les-francais-et-lelection-presidentielle-2027/"
  },
  {
    id: "bfmtv-elabe-oct-2026", category: "Opinion", name: "BFMTV : Philippe, Glucksmann et Mélenchon au coude-à-coude derrière Le Pen",
    publisher: "BFMTV", type: "reference-media", publishedAt: "2026-10-17", verifiedAt: "2026-10-19",
    description: "Présentation du sondage Elabe du 17 octobre : Le Pen en léger recul (−1 à −1,5 point depuis fin août) ; 46 % des électeurs exprimant une intention disent pouvoir changer d’avis dans une configuration",
    url: "https://www.bfmtv.com/politique/elections/presidentielle/sondage-bfmtv-presidentielle-2027-edouard-philippe-raphael-glucksmann-et-jean-luc-melenchon-donnes-au-coude-a-coude-derriere-marine-le-pen_AN-202610170298.html"
  },
  {
    id: "cluster17-point-iv-oct-2026", category: "Opinion", name: "Cluster17 / Le Point — intentions de vote, octobre 2026",
    publisher: "Cluster17", type: "poll", publishedAt: "2026-10-18", verifiedAt: "2026-10-19", featured: true,
    description: "Terrain 14–15 octobre, 1 263 personnes de 18 ans et plus, en ligne, marge 1,2 à 2,8 points. Cinq hypothèses : Le Pen 31–35,5 %. Philippe, Retailleau et Lisnard candidats : Le Pen 31 %, Mélenchon 18 %, Philippe 17 %, Glucksmann 11 %, Lisnard et Retailleau 7 %. Candidat unique du bloc central et de LR : Philippe 20 %, Retailleau 17,5 %, Lisnard 17 %, Attal 17 %.",
    url: "https://cluster17.com/wp-content/uploads/2026/10/Sondage_Cluster17_ITV_P2027.pdf"
  },
  {
    id: "rtl-cassation-qpc-2026", category: "Justice", name: "RTL / AFP : la Cour de cassation examinera les QPC le 16 décembre",
    publisher: "RTL / AFP", type: "reference-media", publishedAt: "2026-10-17", verifiedAt: "2026-10-19",
    description: "Annonce de la Cour de cassation (16 octobre) : QPC de Marine Le Pen et de coprévenus examinées le 16 décembre, décision en principe le jour même ; en cas de transmission, trois mois pour le Conseil constitutionnel ; sinon arrêt possible fin mars ou début avril",
    url: "https://www.rtl.fr/actu/justice-faits-divers/proces-des-assistants-parlementaires-du-rn-la-cour-de-cassation-examinera-les-qpc-le-16-decembre-une-date-cruciale-avant-la-presidentielle-2027-7900686372"
  },
  {
    id: "nouvelobs-cassation-2026", category: "Justice", name: "Le Nouvel Obs : Marine Le Pen fixée sur son sort avant la présidentielle",
    publisher: "Le Nouvel Obs", type: "reference-media", publishedAt: "2026-10-16", verifiedAt: "2026-10-19",
    description: "16 octobre : mémoires déposés au 15 octobre par les douze condamnés et le Parlement européen ; nouveaux délais, mais objectif d’une décision avant l’élection maintenu",
    url: "https://www.nouvelobs.com/justice/20261016.OBS119265/affaire-des-assistants-parlementaires-du-fn-marine-le-pen-sera-bien-fixee-sur-son-sort-avant-la-presidentielle.html"
  },
  {
    id: "rn-congres-2026", category: "Campagne", name: "Rassemblement national — XIXe Congrès, Orléans",
    publisher: "Rassemblement national", type: "official-party", publishedAt: null, verifiedAt: "2026-10-19",
    description: "Page officielle du congrès des 24 et 25 octobre 2026 à Orléans",
    url: "https://rassemblementnational.fr/congres2026"
  },
  {
    id: "lefigaro-menard-retailleau-lisnard-2026", category: "Campagne", name: "Le Figaro : entretien avec Robert Ménard après le déjeuner Retailleau–Lisnard",
    publisher: "Le Figaro", type: "reference-media", publishedAt: "2026-10-21", verifiedAt: "2026-10-23",
    description: "21 octobre : déjeuner « plutôt cordial » ; selon Ménard, Retailleau et Lisnard « ne finiront pas à deux face aux Français »",
    url: "https://www.lefigaro.fr/elections/presidentielles/candidats/robert-menard-au-figaro-bruno-retailleau-et-david-lisnard-ne-finiront-pas-a-deux-face-aux-francais-20261021"
  },
  {
    id: "lopinion-retailleau-lisnard-primaire-2026", category: "Campagne", name: "L’Opinion : Retailleau–Lisnard, le débat sur la primaire resurgit",
    publisher: "L’Opinion", type: "reference-media", publishedAt: "2026-10-21", verifiedAt: "2026-10-23",
    description: "21 octobre : la primaire au menu du déjeuner organisé par Robert Ménard",
    url: "https://www.lopinion.fr/politique/retailleau-lisnard-quand-resurgit-le-debat-sur-la-primaire"
  },
  {
    id: "leparisien-didier-candidature-unique-2026", category: "Campagne", name: "Le Parisien : Retailleau et Lisnard ont discuté d’une candidature unique",
    publisher: "Le Parisien", type: "reference-media", publishedAt: "2026-10-22", verifiedAt: "2026-10-23",
    description: "22 octobre : Geoffroy Didier (LR) sur Radio J évoque une « solution pour avoir une candidature unique »",
    url: "https://www.leparisien.fr/elections/presidentielle/presidentielle-2027-david-lisnard-et-bruno-retailleau-ont-discute-dune-solution-pour-avoir-une-candidature-unique-22-10-2026-ZARM6MUJJVB25AVHWZ26SQQTQ4.php"
  },
  {
    id: "rtl-harris-oct21-2026", category: "Opinion", name: "RTL : sondage Toluna Harris Interactive, 19–21 octobre 2026",
    publisher: "RTL", type: "reference-media", publishedAt: "2026-10-21", verifiedAt: "2026-10-23",
    description: "M6 et RTL, en ligne du 19 au 21 octobre, 2 094 inscrits. Le Pen 33–35 % ; Mélenchon 17 % ; Philippe 13–16 % ; Glucksmann 12–13 % ; Attal 5 %",
    url: "https://www.rtl.fr/actu/politique/sondage-rtl-presidentielle-2027-le-pen-melenchon-philippe-les-violences-du-17-octobre-n-ont-pas-rebattu-les-cartes-7900688275"
  },
  {
    id: "opinionway-cnews-oct22-2026", category: "Opinion", name: "OpinionWay pour CNews — intentions de vote, 22 octobre 2026",
    publisher: "OpinionWay", type: "poll", publishedAt: "2026-10-22", verifiedAt: "2026-10-23",
    description: "Terrain 21–22 octobre, 973 inscrits. Le Pen 36 % ; Mélenchon 16 % ; Glucksmann 13 % ; Philippe 12 % ; Lisnard et Retailleau 6 % ; Attal et Zemmour 4 %",
    url: "https://www.opinion-way.com/fr/publications/les-intentions-de-vote-a-lelection-presidentielle-de-2027-vague-3-2026-24596/"
  },
  {
    id: "cnews-opinionway-oct22-2026", category: "Opinion", name: "CNews : Marine Le Pen conforte son avance (OpinionWay)",
    publisher: "CNews", type: "reference-media", publishedAt: "2026-10-22", verifiedAt: "2026-10-23",
    description: "22 octobre : détail du sondage OpinionWay, dont les seconds tours Le Pen–Mélenchon (69–31), Le Pen–Philippe et Le Pen–Glucksmann (56–44)",
    url: "https://www.cnews.fr/france/2026-10-22/sondage-marine-le-pen-conforte-son-avance-au-premier-tour-de-lelection"
  },
  {
    id: "franceinfo-bardella-reelu-2026", category: "Campagne", name: "franceinfo : Bardella réélu président du RN avec 98,98 %",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-10-24", verifiedAt: "2026-10-26",
    description: "24 octobre, congrès d’Orléans : seul candidat, 75 497 suffrages contre 779 blancs, participation proche de 68 %",
    url: "https://www.franceinfo.fr/politique/front-national/au-congres-du-rassemblement-national-l-unique-candidat-jordan-bardella-est-reelu-sans-surprise-a-la-presidence-du-parti-avec-98-98-des-voix_8252326.html"
  },
  {
    id: "france24-bardella-reelu-2026", category: "Campagne", name: "France 24 : Jordan Bardella réélu président du RN",
    publisher: "France 24", type: "reference-media", publishedAt: "2026-10-24", verifiedAt: "2026-10-26",
    description: "Réélection à 98,98 % ; manifestation d’opposants à Orléans, entre 13 000 (autorités) et 26 000 (organisateurs) personnes",
    url: "https://www.france24.com/fr/france/20261024-jordan-bardella-r%C3%A9%C3%A9lu-pr%C3%A9sident-du-rn-avec-98-98-des-voix"
  },
  {
    id: "franceinfo-lepen-orleans-2026", category: "Campagne", name: "franceinfo : Le Pen promet un gouvernement « d’union nationale » dirigé par Bardella",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-10-25", verifiedAt: "2026-10-26",
    description: "25 octobre, premier meeting de campagne à Orléans : gouvernement « pluraliste », Bardella « chef de l’orchestre gouvernemental »",
    url: "https://www.franceinfo.fr/politique/front-national/congres-du-rn-marine-le-pen-promet-un-gouvernement-d-union-nationale-pluraliste-et-dirige-par-jordan-bardella_8253364.html"
  },
  {
    id: "europe1-lepen-orleans-2026", category: "Campagne", name: "Europe 1 : ce qu’il faut retenir du premier discours de campagne de Marine Le Pen",
    publisher: "Europe 1", type: "reference-media", publishedAt: "2026-10-25", verifiedAt: "2026-10-26",
    description: "Thème de la « Renaissance pour la France », environ 8 500 spectateurs selon les organisateurs",
    url: "https://www.europe1.fr/politique/congres-du-rn-a-orleans-ce-quil-faut-retenir-du-premier-discours-de-campagne-de-marine-le-pen-1181118"
  },
  {
    id: "afp-lepen-orleans-2026", category: "Campagne", name: "AFP : Le Pen lance sa campagne en promettant de « restaurer l’État de droit »",
    publisher: "AFP", type: "reference-media", publishedAt: "2026-10-25", verifiedAt: "2026-10-26",
    description: "Discours d’Orléans : État de droit, « double frontière » française et européenne, nationalité « héritée ou méritée »",
    url: "https://www.afp.com/en/frances-le-pen-launches-presidential-bid-vowing-restore-rule-law"
  },
  {
    id: "cnews-bardella-orleans-2026", category: "Campagne", name: "CNews : ce qu’il faut retenir du discours de Jordan Bardella",
    publisher: "CNews", type: "reference-media", publishedAt: "2026-10-25", verifiedAt: "2026-10-26",
    description: "25 octobre : « milices d’ultra-gauche » sur la liste des organisations terroristes, mesures pénales, présence d’Éric Ciotti",
    url: "https://www.cnews.fr/france/2026-10-25/congres-du-rn-presidentielle-2027-ultra-gauche-ecole-ce-quil-faut-retenir-du"
  },
  {
    id: "ipsos-leparisien-oct-2026", category: "Opinion", name: "Ipsos bva-CESI pour Le Parisien — intentions de vote, octobre 2026",
    publisher: "Ipsos bva", type: "poll", publishedAt: "2026-10-24", verifiedAt: "2026-10-26",
    description: "Terrain 21–22 octobre, 1 500 inscrits, quatre hypothèses : Le Pen 32–33,5 % ; Mélenchon 17 % ; Philippe 13–15 % ; Glucksmann 13–15,5 % ; Lisnard 6,5 %, Retailleau 5,5 % lorsque les deux sont testés",
    url: "https://www.ipsos.com/fr-fr/presidentielle-2027-melenchon-progresse-le-pen-reste-en-tete"
  },
  {
    id: "vingtminutes-ipsos-oct-2026", category: "Opinion", name: "20 Minutes / AFP : un duel Le Pen–Mélenchon encore annoncé (Ipsos)",
    publisher: "20 Minutes / AFP", type: "reference-media", publishedAt: "2026-10-25", verifiedAt: "2026-10-26",
    description: "Détail du sondage Ipsos pour Le Parisien, marge 0,7 à 2,5 points, et jugements sur les violences du 17 octobre",
    url: "https://www.20minutes.fr/politique/4257273-20261025-presidentielle-2027-duel-pen-melenchon-encore-annonce-sondage"
  },
  {
    id: "politico-cluster17-oct-2026", category: "Opinion", name: "Politico / Cluster17 : Philippe relégué derrière Mélenchon",
    publisher: "Politico", type: "reference-media", publishedAt: "2026-10-26", verifiedAt: "2026-10-26",
    description: "Sondage Cluster17 (19–22 octobre, 3 000 personnes, marge 0,8 à 1,8 point) : Le Pen 33 %, Mélenchon 18,5 %, Philippe 16 %, Glucksmann 13 %, Lisnard 8 % lorsqu’il est testé",
    url: "https://www.politico.eu/article/sondage-exclusif-2027-la-chute-de-philippe-relegue-derriere-melenchon/"
  },
  {
    id: "franceinfo-semaine-25oct-2026", category: "Campagne", name: "franceinfo : le point sur la semaine de campagne (25 octobre)",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-10-25", verifiedAt: "2026-10-26",
    description: "Le Pen à Orléans, Glucksmann à Amiens, boutique en ligne des Jeunes en Marche",
    url: "https://www.franceinfo.fr/elections/presidentielle/presidentielle-2027-marine-le-pen-lance-sa-campagne-manifestations-raphael-glucksmann-a-amiens-le-point-sur-la-semaine_8253493.html"
  },
  {
    id: "france24-afp-dates-presidentielle-2026", category: "Cadre officiel", name: "France 24 / AFP : du 17 octobre au 1er-Mai, les dates de la présidentielle contestées",
    publisher: "France 24 / AFP", type: "reference-media", publishedAt: "2026-10-27", verifiedAt: "2026-10-28",
    description: "Retailleau et le RN (Louis Aliot) demandent de ne pas tenir le second tour le 2 mai ; dates entérinées le 1er juillet, option alternative 11 et 25 avril, décret au plus tard dix semaines avant",
    url: "https://www.france24.com/fr/info-en-continu/20261027-du-17-octobre-au-1er-mai-les-dates-de-la-pr%C3%A9sidentielle-contest%C3%A9es"
  },
  {
    id: "vingtminutes-braunpivet-larcher-2026", category: "Alliances", name: "20 Minutes / AFP : Braun-Pivet voit en Larcher un recours possible",
    publisher: "20 Minutes / AFP", type: "reference-media", publishedAt: "2026-10-27", verifiedAt: "2026-10-28",
    description: "Entretien au Figaro du 27 octobre : candidature unique « du MoDem à la droite républicaine », « le plus vite sera le mieux », Gérard Larcher cité",
    url: "https://www.20minutes.fr/politique/4258122-20261027-presidentielle-2027-yael-braun-pivet-voit-gerard-larcher-recours-possible-droite-centre"
  },
  {
    id: "ladepeche-direct-27oct-2026", category: "Campagne", name: "La Dépêche : le direct présidentielle du 27 octobre",
    publisher: "La Dépêche du Midi", type: "reference-media", publishedAt: "2026-10-27", verifiedAt: "2026-10-28",
    description: "Lisnard appelle Ciotti à le rejoindre (CNews) ; propos de Barnier à Retailleau rapportés par Le Figaro ; demande de Retailleau sur les dates du scrutin",
    url: "https://www.ladepeche.fr/2026/10/27/direct-presidentielle-2027-des-risques-de-debordements-bruno-retailleau-candidat-lr-souhaite-modifier-les-dates-du-scrutin-13622128.php"
  },
  {
    id: "lefigaro-larcher-pas-candidat-2026", category: "Alliances", name: "Le Figaro : « Je ne suis pas candidat », répond Gérard Larcher à Yaël Braun-Pivet",
    publisher: "Le Figaro", type: "reference-media", publishedAt: "2026-10-28", verifiedAt: "2026-10-30",
    description: "Réponse du président du Sénat à la proposition de candidature unique ; soutien rappelé à Bruno Retailleau",
    url: "https://www.lefigaro.fr/politique/presidentielle-2027-je-ne-suis-pas-candidat-repond-gerard-larcher-a-yael-braun-pivet-20261028"
  },
  {
    id: "bfmtv-larcher-pas-candidat-2026", category: "Alliances", name: "BFMTV : suggéré par Yaël Braun-Pivet, Gérard Larcher assure qu’il n’est « pas candidat »",
    publisher: "BFMTV", type: "reference-media", publishedAt: "2026-10-28", verifiedAt: "2026-10-30",
    description: "Reprise de la déclaration au Figaro et rappel du débat sur une primaire de la droite et du centre",
    url: "https://www.bfmtv.com/politique/parlement/presidentielle-2027-suggere-par-yael-braun-pivet-gerard-larcher-assure-qu-il-n-est-pas-candidat_AN-202610280873.html"
  },
  {
    id: "leparisien-retailleau-janvier-2026", category: "Alliances", name: "Le Parisien : chacun doit faire sa campagne « jusqu’à janvier », affirme Bruno Retailleau",
    publisher: "Le Parisien", type: "reference-media", publishedAt: "2026-10-28", verifiedAt: "2026-10-30",
    description: "Retailleau sur CNews / Europe 1 : campagnes séparées avec Lisnard jusqu’en janvier ; primaire sans Philippe jugée inutile",
    url: "https://www.leparisien.fr/elections/presidentielle/presidentielle-2027-une-alliance-avec-david-lisnard-chacun-doit-faire-sa-campagne-jusqua-janvier-affirme-bruno-retailleau-28-10-2026-AI7JN4SXTFERFM3LXI55EH6WVY.php"
  },
  {
    id: "sudouest-attal-primaire-democrates-2026", category: "Alliances", name: "Sud Ouest / AFP : Attal plaide pour une « grande primaire des démocrates »",
    publisher: "Sud Ouest / AFP", type: "reference-media", publishedAt: "2026-10-28", verifiedAt: "2026-10-30",
    description: "Proposition d’Attal ; réactions de Marcangeli (Horizons), de l’entourage de Retailleau et de Lisnard",
    url: "https://www.sudouest.fr/elections/presidentielle/presidentielle-2027-gabriel-attal-plaide-pour-l-organisation-d-une-grande-primaire-des-democrates-31282748.php"
  },
  {
    id: "vingtminutes-attal-primaire-2026", category: "Alliances", name: "20 Minutes / AFP : Attal veut une « primaire des démocrates », Philippe et Retailleau réticents",
    publisher: "20 Minutes / AFP", type: "reference-media", publishedAt: "2026-10-29", verifiedAt: "2026-10-30",
    description: "Dépêche AFP sur la proposition de primaire et les réactions des autres candidats de la droite et du centre",
    url: "https://www.20minutes.fr/politique/4258468-20261029-presidentielle-2027-attal-veut-primaire-democrates-philippe-retailleau-reticents"
  },
  {
    id: "melenchon2027-agenda-2026", category: "Campagne", name: "Mélenchon 2027 : agenda de campagne",
    publisher: "Mélenchon 2027", type: "official-campaign", publishedAt: "2026-10-30", verifiedAt: "2026-10-30",
    description: "Grand meeting de présentation du programme le 7 novembre 2026 à 15 h au Parc des expositions Paris-Le Bourget",
    url: "https://melenchon2027.fr/agenda-de-campagne/"
  },
  {
    id: "leparisien-berge-primaire-2026", category: "Alliances", name: "Le Parisien : Aurore Bergé veut s’accorder sur une primaire du centre et de la droite d’ici la fin de l’année",
    publisher: "Le Parisien", type: "reference-media", publishedAt: "2026-10-31", verifiedAt: "2026-11-02",
    description: "Entretien d’Aurore Bergé : primaire limitée à la droite et au centre, modalités à fixer avant fin 2026",
    url: "https://www.leparisien.fr/politique/aurore-berge-sur-la-presidentielle-2027-dici-la-fin-de-lannee-on-doit-setre-mis-daccord-sur-les-modalites-dune-primaire-du-centre-et-de-la-droite-31-10-2026-J634ZK2Y3VHNNPG2OZJKDA2ITU.php"
  },
  {
    id: "cnews-berge-primaire-2026", category: "Alliances", name: "CNews : « Il n’est pas encore trop tard », Aurore Bergé appelle la droite et le centre à s’entendre sur une primaire",
    publisher: "CNews", type: "reference-media", publishedAt: "2026-10-31", verifiedAt: "2026-11-02",
    description: "Recoupement de l’entretien au Parisien : périmètre sans Glucksmann, position de l’entourage de Glucksmann",
    url: "https://www.cnews.fr/france/2026-10-31/il-nest-pas-encore-trop-tard-aurore-berge-appelle-la-droite-et-le-centre"
  },
  {
    id: "lemonde-attal-primaire-ineluctable-2026", category: "Alliances", name: "Le Monde : Attal juge la primaire « inéluctable », malgré le refus de Philippe",
    publisher: "Le Monde", type: "reference-media", publishedAt: "2026-11-02", verifiedAt: "2026-11-04",
    description: "Refus de Philippe au 20 Heures de TF1 le 1er novembre et réponse d’Attal le 2 novembre",
    url: "https://www.lemonde.fr/politique/article/2026/11/02/presidentielle-2027-gabriel-attal-juge-la-tenue-d-une-primaire-du-centre-et-de-la-droite-ineluctable-malgre-le-refus-d-edouard-philippe_6805225_823448.html"
  },
  {
    id: "rtl-qui-veut-primaire-2026", category: "Alliances", name: "RTL : qui veut d’une primaire du bloc central et qui s’y oppose ?",
    publisher: "RTL", type: "reference-media", publishedAt: "2026-11-02", verifiedAt: "2026-11-04",
    description: "Recoupement des positions d’Attal, Philippe, Lisnard, Retailleau et Glucksmann sur la primaire",
    url: "https://www.rtl.fr/actu/politique/presidentielle-2027-attal-philippe-lisnard-glucksmann-qui-veut-d-une-primaire-du-bloc-central-et-qui-s-y-oppose-7900691760"
  },
  {
    id: "tf1info-ifop-lci-nov-2026", category: "Opinion", name: "TF1 Info : sondage Ifop pour LCI à six mois du scrutin",
    publisher: "TF1 Info", type: "reference-media", publishedAt: "2026-11-03", verifiedAt: "2026-11-04",
    description: "Ifop pour LCI, terrain du 27 au 29 octobre 2026, 1 501 inscrits, plusieurs hypothèses de premier tour",
    url: "https://www.tf1info.fr/politique/elections/presidentielle/sondage-lci-a-six-mois-de-la-presidentielle-2027-marine-le-pen-et-jean-luc-melenchon-sans-adversaires-au-premier-tour-philippe-attal-retailleau-lisnard-2473663.html"
  },
  {
    id: "rtl-ifop-lci-nov-2026", category: "Opinion", name: "RTL / AFP : Mélenchon derrière Le Pen, Glucksmann chute, Lisnard progresse",
    publisher: "RTL / AFP", type: "reference-media", publishedAt: "2026-11-03", verifiedAt: "2026-11-04",
    description: "Dépêche sur le sondage Ifop-LCI : échantillon de 1 650 personnes, marge de 1,1 à 2,5 points, comparaison avec la vague de mi-octobre",
    url: "https://www.rtl.fr/actu/politique/presidentielle-2027-melenchon-s-installe-derriere-le-pen-glucksmann-chute-et-lisnard-cree-la-surprise-dans-un-sondage-7900692301"
  },
  {
    id: "france24-retailleau-primaire-2026", category: "Alliances", name: "France 24 / AFP : Retailleau remet la pression sur Philippe",
    publisher: "France 24 / AFP", type: "reference-media", publishedAt: "2026-11-04", verifiedAt: "2026-11-04",
    description: "Retailleau sur BFMTV le 3 novembre : primaire en début d’année entre quatre candidats, trois débats proposés",
    url: "https://www.france24.com/fr/info-en-continu/20261104-primaire-%C3%A0-droite-et-au-centre-retailleau-remet-la-pression-sur-philippe"
  },
  {
    id: "leparisien-retailleau-primaire-2026", category: "Alliances", name: "Le Parisien : « Sinon j’irai jusqu’au bout », Retailleau milite pour une primaire",
    publisher: "Le Parisien", type: "reference-media", publishedAt: "2026-11-04", verifiedAt: "2026-11-04",
    description: "Recoupement de l’intervention de Retailleau sur BFMTV le 3 novembre",
    url: "https://www.leparisien.fr/elections/presidentielle/sinon-jirai-jusquau-bout-bruno-retailleau-milite-desormais-pour-une-primaire-de-la-droite-et-du-centre-04-11-2026-ABWVERGWPVG2JFBA5MY5D7PVGU.php"
  },
  {
    id: "franceinfo-villepin-pas-encore-2026", category: "Campagne", name: "franceinfo : « Je ne suis pas encore candidat », indique Dominique de Villepin",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-11-03", verifiedAt: "2026-11-04",
    description: "Villepin sur France Inter le 3 novembre : pas encore candidat, « soyez patient »",
    url: "https://www.franceinfo.fr/elections/presidentielle/je-ne-suis-pas-encore-candidat-a-la-presidentielle-2027-indique-dominique-de-villepin_8265395.html"
  },
  {
    id: "vingtminutes-villepin-candidat-2026", category: "Campagne", name: "20 Minutes / AFP : « Pas de doute », Villepin confirme qu’il sera candidat",
    publisher: "20 Minutes / AFP", type: "reference-media", publishedAt: "2026-11-03", verifiedAt: "2026-11-04",
    description: "Recoupement : refus d’alliance avec le bloc central et LFI, aucune date d’officialisation",
    url: "https://www.20minutes.fr/politique/4259937-20261103-presidentielle-2027-doute-villepin-confirme-bien-candidat"
  },
  {
    id: "rtl-bardella-ticket-2026", category: "Campagne", name: "RTL : Bardella assure que Le Pen le nommera à Matignon",
    publisher: "RTL", type: "reference-media", publishedAt: "2026-11-04", verifiedAt: "2026-11-06",
    description: "Interview Fogiel du 4 novembre : « ticket » Le Pen–Bardella et confirmation personnelle pour Matignon",
    url: "https://www.rtl.fr/actu/politique/nous-formons-un-ticket-sur-rtl-jordan-bardella-assure-que-marine-le-pen-le-nommera-a-matignon-et-defend-la-solidite-de-leur-amitie-personnelle-7900692434"
  },
  {
    id: "lefigaro-odoxa-primaire-nov-2026", category: "Opinion", name: "Le Figaro / Odoxa-Backbone : les Français favorables à une primaire de la droite",
    publisher: "Le Figaro / Odoxa-Backbone", type: "poll", publishedAt: "2026-11-05", verifiedAt: "2026-11-06",
    description: "Enquête des 4–5 novembre 2026, 1 005 personnes : 74 % des sympathisants droite/centre favorables à une primaire ; dynamiques Philippe, Lisnard, Retailleau, Attal",
    url: "https://www.lefigaro.fr/elections/presidentielles/sondages/presidentielle-2027-les-francais-favorables-a-une-primaire-de-la-droite-david-lisnard-confirme-sa-dynamique-20261105"
  },
  {
    id: "cnews-odoxa-primaire-nov-2026", category: "Opinion", name: "CNews : près de trois quarts des sympathisants droite/centre veulent une primaire (Odoxa)",
    publisher: "CNews", type: "reference-media", publishedAt: "2026-11-05", verifiedAt: "2026-11-06",
    description: "Recoupement du sondage Odoxa pour Le Figaro : échantillon de 1 005 personnes, quotas, 4–5 novembre",
    url: "https://www.cnews.fr/france/2026-11-05/presidentielle-2027-pres-de-trois-quarts-des-sympathisants-de-droite-et-du-centre"
  },
  {
    id: "lfi-avenir-en-commun-nov-2026", category: "Programme", name: "LFI : sortie de la 5e édition de L’Avenir en commun le 6 novembre",
    publisher: "La France insoumise", type: "official", publishedAt: "2026-11-02", verifiedAt: "2026-11-06",
    description: "Annonce partisane : 1 069 mesures, 238 nouvelles, 118 modifiées ; meeting du Bourget le 7 novembre",
    url: "https://lafranceinsoumise.fr/2026/11/02/avenir-en-commun-nouvelle-france/"
  },
  {
    id: "leparisien-melenchon-programme-nov-2026", category: "Programme", name: "Le Parisien : les nouveautés du programme de Jean-Luc Mélenchon",
    publisher: "Le Parisien", type: "reference-media", publishedAt: "2026-11-05", verifiedAt: "2026-11-06",
    description: "Publication le 6 novembre chez La Dispute ; 1 069 mesures dont 238 nouvelles ; tirage de 80 000 exemplaires",
    url: "https://www.leparisien.fr/elections/presidentielle/presidentielle-2027-ia-maladies-ecologiques-lutte-contre-les-discriminations-les-nouveautes-du-programme-de-jean-luc-melenchon-05-11-2026-N5PVVQLFSFBTLERTV2CZ3AECPQ.php"
  },
  {
    id: "rtl-lisnard-sebastien-2026", category: "Campagne", name: "RTL : Lisnard « ravi » des faveurs de Patrick Sébastien",
    publisher: "RTL", type: "reference-media", publishedAt: "2026-11-05", verifiedAt: "2026-11-06",
    description: "Réaction de Lisnard sur BFMTV le 5 novembre ; précisions de Sébastien à RTL sur un vote éventuel sans soutien formel",
    url: "https://www.rtl.fr/actu/politique/toc-toc-c-est-moi-qui-frappe-a-la-porte-des-elections-david-lisnard-ravi-d-avoir-les-faveurs-de-patrick-sebastien-pour-2027-7900693100"
  },
  {
    id: "bfmtv-lisnard-sebastien-2026", category: "Campagne", name: "BFMTV : « Toc toc, c’est moi qui frappe à la porte », Lisnard et Patrick Sébastien",
    publisher: "BFMTV", type: "reference-media", publishedAt: "2026-11-04", verifiedAt: "2026-11-06",
    description: "Extrait vidéo : Lisnard se réjouit de la préférence exprimée par Patrick Sébastien",
    url: "https://www.bfmtv.com/politique/elections/presidentielle/video-le-20-27-toc-toc-c-est-moi-qui-frappe-a-la-porte-david-lisnard-se-rejouit-du-soutien-de-patrick-sebastien_VN-202611040770.html"
  },
  {
    id: "rfi-melenchon-bourget-2026", category: "Campagne", name: "RFI : Mélenchon présente son programme lors d’un grand meeting au Bourget",
    publisher: "RFI", type: "reference-media", publishedAt: "2026-11-08", verifiedAt: "2026-11-09",
    description: "Meeting du 7 novembre : plus de 20 000 personnes selon les organisateurs, minute de silence, adresse à la jeunesse, refus d’être « moins clivant »",
    url: "https://www.rfi.fr/fr/france/20261108-pr%C3%A9sidentielle-en-france-jean-luc-m%C3%A9lenchon-pr%C3%A9sente-son-programme-lors-d-un-grand-meeting-au-bourget"
  },
  {
    id: "franceinfo-melenchon-bourget-2026", category: "Campagne", name: "franceinfo : « Il faut tout changer ! », Mélenchon au Bourget",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-11-07", verifiedAt: "2026-11-09",
    description: "Mesures citées : suppression de Parcoursup, Smic à 1 700 euros, retraite à 60 ans, sortie du nucléaire",
    url: "https://www.franceinfo.fr/politique/melenchon/il-faut-tout-changer-scande-jean-luc-melenchon-lors-de-son-grand-meeting-du-bourget_8272676.html"
  },
  {
    id: "lefigaro-roussel-jusquaubout-2026", category: "Campagne", name: "Le Figaro : malgré les défections, Fabien Roussel ira « jusqu’au bout »",
    publisher: "Le Figaro", type: "reference-media", publishedAt: "2026-11-08", verifiedAt: "2026-11-09",
    description: "Déclaration sur ICI et franceinfo le 8 novembre ; neuf députés GDR ralliés à Mélenchon ; Roussel crédité de 2 à 3 %",
    url: "https://www.lefigaro.fr/elections/presidentielles/candidats/presidentielle-2027-malgre-les-defections-fabien-roussel-pcf-ira-jusqu-au-bout-20261108"
  },
  {
    id: "bfmtv-live-8nov-2026", category: "Campagne", name: "BFMTV : direct présidentielle du 8 novembre",
    publisher: "BFMTV", type: "reference-media", publishedAt: "2026-11-08", verifiedAt: "2026-11-09",
    description: "Wauquiez (candidat unique avant Noël), Attal sur la primaire, communiqué du PCF sur les adhérents soutenant un autre candidat, Roussel « jusqu’au bout »",
    url: "https://www.bfmtv.com/politique/elections/presidentielle/direct-presidentielle-2027-edouard-philippe-bruno-retailleau-gabriel-attal-et-david-lisnard-attendus-dans-le-var_LN-202611080060.html"
  },
  {
    id: "midilibre-wauquiez-candidat-unique-2026", category: "Droite", name: "Midi Libre : vers un « candidat unique » avant Noël ?",
    publisher: "Midi Libre", type: "reference-media", publishedAt: "2026-11-08", verifiedAt: "2026-11-09",
    description: "Wauquiez sur France Inter et France 2 : rencontre des candidats sous quinze jours, primaire, débats et sondage ou conclave",
    url: "https://www.midilibre.fr/2026/11/08/presidentielle-2027-vers-un-candidat-unique-avant-noel-les-partis-de-droite-et-du-centre-de-plus-en-plus-tentes-par-une-primaire-13642623.php"
  },
  {
    id: "ledauphine-attal-philippe-primaire-2026", category: "Centre", name: "Le Dauphiné : Attal répond à Philippe, Wauquiez veut un candidat « avant Noël »",
    publisher: "Le Dauphiné libéré", type: "reference-media", publishedAt: "2026-11-08", verifiedAt: "2026-11-09",
    description: "Attal aux Rencontres de l’Avenir (Saint-Raphaël) : la primaire « inéluctable », réponse à l’argument de la « division »",
    url: "https://www.ledauphine.com/elections/2026/11/08/gabriel-attal-repond-a-edouard-philippe-et-juge-la-primaire-ineluctable"
  },
  {
    id: "toluna-harris-v9-nov-2026", category: "Opinion", name: "Toluna Harris Interactive : baromètre présidentielle 2027, vague 9 (M6 / RTL)",
    publisher: "Toluna Harris Interactive", type: "poll", publishedAt: "2026-11-09", verifiedAt: "2026-11-09",
    description: "Rapport : terrain en ligne du 3 au 5 novembre, 2 101 inscrits, quotas, marge ±1,4 à 3,1 points ; premier et second tours",
    url: "https://tolunacorporate.com/wp-content/uploads/2026/11/Rapport-Toluna-Barometre-Presidentielle-2027-Vague-9-M6-RTL-9-novembre-2026.pdf"
  },
  {
    id: "rtl-harris-v9-nov-2026", category: "Opinion", name: "RTL : Le Pen et Mélenchon creusent l’écart avec Philippe (Harris vague 9)",
    publisher: "RTL", type: "reference-media", publishedAt: "2026-11-09", verifiedAt: "2026-11-09",
    description: "Évolutions par hypothèse, 66 % favorables à une primaire, pouvoir d’achat première motivation de vote (58 %)",
    url: "https://www.rtl.fr/actu/politique/sondage-rtl-presidentielle-2027-le-pen-et-melenchon-creusent-l-ecart-avec-philippe-la-percee-de-lisnard-se-confirme-7900693811"
    },
  {
    id: "leparisien-riner-candidature-2026", category: "Candidature", name: "Le Parisien : « Je suis candidat pour dire qu’on peut relever la France », Teddy Riner se lance",
    publisher: "Le Parisien", type: "reference-media", publishedAt: "2026-11-09", verifiedAt: "2026-11-11",
    description: "Entretien exclusif : candidature, positionnement « ni à droite, ni à gauche », site « La France qu’on veut »",
    url: "https://www.leparisien.fr/elections/presidentielle/presidentielle-2027-je-suis-candidat-pour-dire-quon-peut-relever-la-france-teddy-riner-se-lance-dans-la-competition-09-11-2026-36MFSFMWDFGATLM2YGR3MDF4QI.php"
  },
  {
    id: "ouestfrance-riner-candidature-2026", category: "Candidature", name: "Ouest-France : Teddy Riner annonce sa candidature à la présidentielle",
    publisher: "Ouest-France", type: "reference-media", publishedAt: "2026-11-09", verifiedAt: "2026-11-11",
    description: "Annonce par vidéo, slogan « La France qu’on veut », parrainages à réunir",
    url: "https://www.ouest-france.fr/sport/judo/teddy-riner/video-teddy-riner-annonce-sa-candidature-a-lelection-presidentielle-de-2027-1b8ca9db-bd41-44b0-aefd-fbb011775543"
  },
  {
    id: "tele2semaines-riner-jo-2026", category: "Campagne", name: "Télé 2 Semaines : Teddy Riner candidat, sans renoncer aux JO 2028",
    publisher: "Télé 2 Semaines (programme.tv)", type: "media", publishedAt: "2026-11-09", verifiedAt: "2026-11-11",
    description: "Citations de la vidéo et propos rapportés au Parisien sur Los Angeles 2028",
    url: "https://www.programme.tv/news/celebrites/269381-teddy-riner-se-presente-a-l-election-presidentielle-de-2027-mais-assure-vouloir-continuer-sa-carriere-de-judoka-je-vous-le-dis-les-yeux-dans-les-yeux/"
  },
  {
    id: "franceinfo-zemmour-tf1-2026", category: "Candidature", name: "franceinfo : Éric Zemmour officialise sa candidature",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-11-10", verifiedAt: "2026-11-11",
    description: "Annonce au 20 heures de TF1, chômeurs étrangers de plus de six mois, plan de redressement des finances publiques",
    url: "https://www.franceinfo.fr/elections/presidentielle/eric-zemmour-leader-du-parti-d-extreme-droite-reconquete-officialise-sa-candidature-a-la-presidentielle_8276858.html"
  },
  {
    id: "rtl-zemmour-tf1-2026", category: "Candidature", name: "RTL : « Je me présente pour conserver une France française », Zemmour officialise sa candidature",
    publisher: "RTL", type: "reference-media", publishedAt: "2026-11-10", verifiedAt: "2026-11-11",
    description: "Deux millions d’immigrés en moins, référendum sur la politique migratoire, 280 milliards d’euros de baisse annoncée",
    url: "https://www.rtl.fr/actu/politique/je-me-presente-pour-conserver-une-france-francaise-eric-zemmour-officialise-sa-candidature-a-la-presidentielle-2027-7900694983"
  },
  {
    id: "lefigaro-retailleau-primaire-dates-2026", category: "Alliances", name: "Le Figaro : Retailleau propose de fixer la primaire aux 31 janvier et 7 février",
    publisher: "Le Figaro", type: "reference-media", publishedAt: "2026-11-10", verifiedAt: "2026-11-11",
    description: "Courriers à Philippe, Attal et Lisnard ; calendrier proposé",
    url: "https://www.lefigaro.fr/elections/presidentielles/presidentielle-retailleau-propose-de-fixer-la-primaire-aux-31-janvier-et-7-fevrier-le-temps-d-en-definir-les-modalites-et-de-faire-campagne-20261110"
  },
  {
    id: "tf1info-retailleau-primaire-dates-2026", category: "Alliances", name: "TF1 Info : Retailleau propose une primaire de la droite et du centre les 31 janvier et 7 février",
    publisher: "TF1 Info", type: "reference-media", publishedAt: "2026-11-10", verifiedAt: "2026-11-11",
    description: "Extraits du courrier du 10 novembre, réunion des directeurs de campagne sous quinze jours",
    url: "https://www.tf1info.fr/politique/elections/presidentielle/le-temps-joue-contre-nous-bruno-retailleau-propose-une-primaire-de-la-droite-et-du-centre-les-31-janvier-et-7-fevrier-2475141.html"
    },
  {
    id: "politico-cluster17-lagarde-nov-2026", category: "Opinion", name: "Politico / Cluster17 : Christine Lagarde « bien accueillie » par les électeurs du centre",
    publisher: "Politico", type: "reference-media", publishedAt: "2026-11-11", verifiedAt: "2026-11-13",
    description: "Sondage Cluster17 en ligne du 9 au 10 novembre, 1 164 inscrits, quatre hypothèses de premier tour",
    url: "https://www.politico.eu/article/sondage-exclusif-2027-christine-lagarde-bien-accueillie-par-les-electeurs-du-centre/"
  },
  {
    id: "cnews-opinionway-nov12-2026", category: "Opinion", name: "CNews / OpinionWay : intentions de vote du 12 novembre 2026",
    publisher: "CNews", type: "reference-media", publishedAt: "2026-11-12", verifiedAt: "2026-11-13",
    description: "Sondage en ligne du 10 au 12 novembre, 1 001 personnes, avec et sans Teddy Riner",
    url: "https://www.cnews.fr/france/2026-11-12/presidentielle-2027-marine-le-pen-reste-en-tete-des-intentions-de-vote-teddy"
  },
  {
    id: "franceinfo-philippe-primaire-nov12-2026", category: "Alliances", name: "franceinfo : « Je ne me soumettrai pas à une primaire », répète Édouard Philippe",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-11-12", verifiedAt: "2026-11-13",
    description: "Émission « Nos services publics » : Philippe, Retailleau et Attal sur la primaire",
    url: "https://www.franceinfo.fr/elections/presidentielle-2027-je-ne-me-soumettrai-pas-a-une-primaire-repete-edouard-philippe-candidat-horizons_8279726.html"
  },
  {
    id: "rtl-primaire-reunion-17nov-2026", category: "Alliances", name: "RTL : le camp Retailleau met la pression sur Philippe pour une primaire",
    publisher: "RTL", type: "reference-media", publishedAt: "2026-11-11", verifiedAt: "2026-11-13",
    description: "Réponses d’Attal et Lisnard au courrier de Retailleau, réunion des directeurs de campagne le 17 novembre",
    url: "https://www.rtl.fr/actu/politique/il-etait-ultra-favori-il-ne-l-est-plus-le-camp-retailleau-met-la-pression-sur-edouard-philippe-pour-une-primaire-a-droite-et-au-centre-7900695120"
  },
  {
    id: "france24-primaire-reunion-17nov-2026", category: "Alliances", name: "France 24 : Retailleau propose une primaire les 31 janvier et 7 février",
    publisher: "France 24", type: "reference-media", publishedAt: "2026-11-11", verifiedAt: "2026-11-13",
    description: "Réunion des directeurs de campagne Attal, Retailleau, Lisnard le 17 novembre ; refus réitéré d’Horizons",
    url: "https://www.france24.com/fr/france/20261111-bruno-retailleau-propose-une-primaire-de-la-droite-et-du-centre-les-31-janvier-et-7-f%C3%A9vrier"
  },
  {
    id: "lesechos-lemaire-50-mesures-2026", category: "Programmes", name: "Les Echos : Bruno Le Maire présente 50 mesures « pour une autre France »",
    publisher: "Les Echos", type: "reference-media", publishedAt: "2026-11-12", verifiedAt: "2026-11-13",
    description: "Présentation du projet sans déclaration de candidature (article abonnés, chapô consulté)",
    url: "https://www.lesechos.fr/elections/presidentielle/presidentielle-2027-pas-encore-candidat-bruno-le-maire-presente-50-mesures-radicales-pour-une-autre-france-2262388"
  },
  {
    id: "bfmtv-elabe-nov14-2026", category: "Opinion", name: "BFMTV / Elabe : Mélenchon continue sa progression, Riner devant Attal dans un scénario",
    publisher: "BFMTV", type: "reference-media", publishedAt: "2026-11-14", verifiedAt: "2026-11-16",
    description: "Sondage Elabe pour BFMTV / La Tribune Dimanche, 12–13 novembre, 1 500 personnes dont 1 391 inscrits, six hypothèses",
    url: "https://www.bfmtv.com/politique/elections/presidentielle/sondage-bfmtv-presidentielle-2027-jean-luc-melenchon-continue-sa-progression-teddy-riner-devant-gabriel-attal-dans-l-un-des-scenarios-testes_AN-202611140315.html"
  },
  {
    id: "elabe-rapport-nov14-2026", category: "Opinion", name: "Elabe : Les Français et l’élection présidentielle 2027 (14 novembre 2026)",
    publisher: "Elabe", type: "reference-media", publishedAt: "2026-11-14", verifiedAt: "2026-11-16",
    description: "Rapport d’enquête et méthodologie, terrain du 12 au 13 novembre",
    url: "https://elabe.fr/fichier-pdf/13399-les-francais-et-lelection-presidentielle-2027/"
  },
  {
    id: "franceinfo-larcher-departage-nov14-2026", category: "Alliances", name: "franceinfo : Gérard Larcher veut réunir les candidats de droite et du centre pour arrêter « une méthode de départage »",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-11-14", verifiedAt: "2026-11-16",
    description: "Déclaration de Larcher à l’AFP ; parrainages RN (« socle de 400 signatures ») ; salon Made in France",
    url: "https://www.franceinfo.fr/elections/presidentielle-2027-raphael-glucksmann-et-teddy-riner-attendus-au-salon-du-made-in-france_8282213.html"
  },
  {
    id: "bfmtv-philippe-larcher-nov15-2026", category: "Alliances", name: "BFMTV : Philippe réaffirme son opposition à une primaire mais accepte une « discussion »",
    publisher: "BFMTV", type: "reference-media", publishedAt: "2026-11-15", verifiedAt: "2026-11-16",
    description: "Réponse de Philippe dans Le Parisien à la proposition de Larcher",
    url: "https://www.bfmtv.com/politique/elections/presidentielle/apres-la-proposition-de-gerard-larcher-edouard-philippe-reaffirme-son-opposition-a-une-primaire-mais-accepte-une-discussion-sur-un-rassemblement-de-la-droite-et-du-centre_AN-202611150297.html"
  },
  {
    id: "lefigaro-philippe-larcher-nov15-2026", category: "Alliances", name: "Le Figaro : Philippe accepte une réunion autour de Larcher, mais pas pour parler d’une primaire",
    publisher: "Le Figaro", type: "reference-media", publishedAt: "2026-11-15", verifiedAt: "2026-11-16",
    description: "Dépêche AFP du 15 novembre",
    url: "https://www.lefigaro.fr/flash-actu/edouard-philippe-accepte-une-reunion-de-la-droite-et-du-centre-autour-de-gerard-larcher-mais-pas-pour-parler-d-une-primaire-20261115"
  },
  {
    id: "franceinfo-braun-riner-nov14-2026", category: "Candidatures", name: "franceinfo : François Braun se « met en retrait » de la campagne de Teddy Riner",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-11-14", verifiedAt: "2026-11-16",
    description: "Confirmation par l’intéressé, après Libération et Le Parisien (13 novembre)",
    url: "https://www.franceinfo.fr/elections/presidentielle-2027-a-peine-entre-en-campagne-teddy-riner-perd-le-soutien-de-l-ex-ministre-de-la-sante-francois-braun-qui-se-met-en-retrait_8282237.html"
  },
  {
    id: "lefigaro-braun-riner-nov14-2026", category: "Candidatures", name: "Le Figaro : à peine arrivé, François Braun quitte la campagne de Teddy Riner",
    publisher: "Le Figaro", type: "reference-media", publishedAt: "2026-11-14", verifiedAt: "2026-11-16",
    description: "Récit, d’après Libération, des fiches santé rédigées l’été sans connaître le candidat",
    url: "https://www.lefigaro.fr/politique/a-peine-arrive-l-ex-ministre-de-la-sante-francois-braun-quitte-la-campagne-de-teddy-riner-20261114"
  },
  {
    id: "huffpost-braun-riner-nov14-2026", category: "Candidatures", name: "HuffPost : François Braun, ancien ministre et soutien de Teddy Riner, lâche déjà le judoka",
    publisher: "HuffPost", type: "reference-media", publishedAt: "2026-11-14", verifiedAt: "2026-11-16",
    description: "Citation de Libération : fiches et propositions rédigées « tout l’été » mais « sans savoir pour qui »",
    url: "https://www.huffingtonpost.fr/politique/article/francois-braun-ancien-ministre-et-soutien-de-teddy-riner-lache-deja-le-judoka_357821.html"
  },
  {
    id: "nr-lepen-retraites-nov15-2026", category: "Programmes", name: "La Nouvelle République : Marine Le Pen s’apprête à présenter sa réforme des retraites",
    publisher: "La Nouvelle République", type: "reference-media", publishedAt: "2026-11-15", verifiedAt: "2026-11-16",
    description: "Conférence de presse du 17 novembre à 11 h au siège du RN avec Bardella ; 15 à 20 Md€ d’économies, capitalisation",
    url: "https://www.lanouvellerepublique.fr/a-la-une/presidentielle-2027-depart-a-60-ou-62-ans-dose-de-capitalisation-marine-le-pen-s-apprete-a-presenter-sa-reforme-des-retraites-1794737975"
  },
  {
    id: "bfmtv-braun-riner-nov14-2026", category: "Candidatures", name: "BFMTV : François Braun se met en retrait de la campagne de Teddy Riner « en attendant que les choses se précisent »",
    publisher: "BFMTV", type: "reference-media", publishedAt: "2026-11-14", verifiedAt: "2026-11-16",
    description: "Braun non informé du déplacement de Riner à l’hôpital de Saint-Denis le 13 novembre",
    url: "https://www.bfmtv.com/politique/elections/presidentielle/presidentielle-l-ex-ministre-francois-braun-se-met-en-retrait-de-la-campagne-de-teddy-riner-en-attendant-que-les-choses-se-precisent_AN-202611140143.html"
    },
  {
    id: "france24-lepen-retraites-nov17-2026", category: "Programmes", name: "France 24 : réforme des retraites de Marine Le Pen, départ à 60 ou 62 ans, capitalisation et conditions durcies",
    publisher: "France 24", type: "reference-media", publishedAt: "2026-11-17", verifiedAt: "2026-11-18",
    description: "Conférence de presse du 17 novembre : abrogation de la réforme Borne, barème 60–62 ans, capitalisation obligatoire, référendum possible",
    url: "https://www.france24.com/fr/france/20261117-france-presidentielle-2027-reforme-des-retraites-marine-le-pen-depart-a-60-ou-62-ans-capitalisation-conditions-durcies"
  },
  {
    id: "franceinfo-primaire-modalites-nov17-2026", category: "Primaires", name: "franceinfo : premières modalités de la primaire de la droite et du centre",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-11-17", verifiedAt: "2026-11-18",
    description: "Réunion des directeurs de campagne Attal, Retailleau, Lisnard : dates de janvier, 2 euros, vote électronique, charte, parrainages en suspens",
    url: "https://www.franceinfo.fr/elections/refus-d-alliance-avec-les-extremes-participation-a-deux-euros-les-premieres-modalites-de-la-primaire-de-la-droite-et-du-centre-devoilees_8286980.html"
  },
  {
    id: "leparisien-primaire-modalites-nov17-2026", category: "Primaires", name: "Le Parisien : la primaire du centre et de la droite avance, sans Philippe",
    publisher: "Le Parisien", type: "reference-media", publishedAt: "2026-11-17", verifiedAt: "2026-11-18",
    description: "Neuf lieutenants réunis le 17 novembre ; primaire ouverte à 2 euros, parrainages d’élus, débats, votes en janvier ; chaise vide pour le camp Philippe",
    url: "https://www.leparisien.fr/elections/presidentielle/presidentielle-2027-dates-participation-de-deux-euros-parrainage-la-primaire-du-centre-et-de-la-droite-avance-sans-philippe-17-11-2026-OQ673T3AVRHL7FUSIVAI6E4ZXU.php"
  },
  {
    id: "ifop-tf1-nov18-2026", category: "Opinion", name: "Ifop-Fiducial — intentions de vote à l’élection présidentielle 2027, 18 novembre 2026",
    publisher: "Ifop", type: "poll", publishedAt: "2026-11-18", verifiedAt: "2026-11-20",
    description: "TF1-LCI, Le Figaro, Sud Radio ; terrain 13–16 novembre, 1 690 inscrits, en ligne. Le Pen 32–36 %, Mélenchon 17–19,5 %, Philippe 10–15 %, Lisnard jusqu’à 12 %, Riner 4 %",
    url: "https://www.ifopgroup.com/article/les-intentions-de-vote-a-lelection-presidentielle-2027/"
  },
  {
    id: "vingtminutes-ifop-nov18-2026", category: "Opinion", name: "20 Minutes : Mélenchon creuse l’écart avec Philippe, Riner à 4 % (Ifop-Fiducial)",
    publisher: "20 Minutes / AFP", type: "reference-media", publishedAt: "2026-11-18", verifiedAt: "2026-11-20",
    description: "Lecture du sondage Ifop-Fiducial du 18 novembre : Philippe plafonne à 15 %, Lisnard 12 %, Retailleau 7 % dans la même configuration",
    url: "https://www.20minutes.fr/politique/4263839-20261118-presidentielle-2027-melenchon-creuse-ecart-philippe-riner-4-nouveau-sondage"
  },
  {
    id: "vingtminutes-lisnard-primaire-nov19-2026", category: "Primaires", name: "20 Minutes : Lisnard pose ses conditions à la primaire",
    publisher: "20 Minutes / AFP", type: "reference-media", publishedAt: "2026-11-19", verifiedAt: "2026-11-20",
    description: "Sur TF1 le 18 novembre : participation de Philippe et de Zemmour souhaitée, « incapable » d’assurer la tenue de la primaire",
    url: "https://www.20minutes.fr/politique/4263985-20261119-presidentielle-2027-longtemps-fervent-partisan-primaire-lisnard-semble-desormais-torpiller"
  },
  {
    id: "leparisien-lisnard-primaire-nov19-2026", category: "Primaires", name: "Le Parisien : pas de primaire sans Philippe pour Lisnard, selon son porte-parole",
    publisher: "Le Parisien", type: "reference-media", publishedAt: "2026-11-19", verifiedAt: "2026-11-20",
    description: "Thomas Elexhauser sur BFMTV le 19 novembre ; Lisnard en avait fait une « condition » la veille sur TF1",
    url: "https://www.leparisien.fr/elections/presidentielle/presidentielle-2027-un-porte-parole-de-david-lisnard-affirme-que-son-candidat-ne-participera-pas-a-une-primaire-sans-edouard-philippe-19-11-2026-3XWAAFKGSBEALHGGIIZFS7LDMU.php"
  },
  {
    id: "france24-larcher-departage-nov19-2026", category: "Primaires", name: "France 24 / AFP : réunion des candidats de la droite et du centre, « on va y arriver », assure Larcher",
    publisher: "France 24 / AFP", type: "reference-media", publishedAt: "2026-11-19", verifiedAt: "2026-11-20",
    description: "Larcher sur BFMTV : réunion sans date, exclusion de Zemmour, nouvelle réunion des équipes après l’élection de l’AMF",
    url: "https://www.france24.com/fr/info-en-continu/20261119-r%C3%A9union-entre-les-candidats-du-centre-et-de-la-droite-on-va-y-arriver-assure-larcher"
  },
  {
    id: "rtl-villepin-candidature-nov19-2026", category: "Candidatures", name: "RTL : comment Dominique de Villepin se prépare à officialiser sa candidature",
    publisher: "RTL", type: "reference-media", publishedAt: "2026-11-19", verifiedAt: "2026-11-20",
    description: "Officialisation annoncée le 20 novembre à la Maison de l’Amérique latine, slogan « Et si on s’aimait encore », primaire écartée",
    url: "https://www.rtl.fr/actu/politique/et-si-on-s-aimait-encore-comment-dominique-de-villepin-se-prepare-a-l-election-presidentielle-2027-7900698047"
  },
  {
    id: "rmc-villepin-candidature-nov20-2026", category: "Candidatures", name: "RMC / BFMTV : Villepin va officialiser sa candidature à l’Élysée",
    publisher: "RMC / BFMTV", type: "reference-media", publishedAt: "2026-11-20", verifiedAt: "2026-11-20",
    description: "Annonce de l’officialisation du 20 novembre, slogan « Et si on s’aimait encore »",
    url: "https://rmc.bfmtv.com/actualites/politique/et-si-on-s-aimait-encore-dominique-de-villepin-va-officialiser-sa-candidature-a-l-elysee-avec-la-fraternite-en-etendard_AV-202611200170.html"
  },
  {
    id: "leparisien-gta6-campagne-nov19-2026", category: "Insolite", name: "Le Parisien : quand les candidats reprennent les codes de GTA 6",
    publisher: "Le Parisien", type: "reference-media", publishedAt: "2026-11-19", verifiedAt: "2026-11-20",
    description: "Vidéo d’Attal « Voler une voiture, c’est pas bien », visuels de Reconquête et d’autres candidats le jour de la sortie du jeu",
    url: "https://www.leparisien.fr/elections/presidentielle/voler-une-voiture-cest-pas-bien-jeu-alternatif-affiches-quand-les-candidats-a-la-presidentielle-2027-reprennent-les-codes-de-gta-6-19-11-2026-VCHR4LN3UZGYHDMPLZHHQ52NBE.php"
  },
  {
    id: "franceinfo-philippe-programme-nov18-2026", category: "Programmes", name: "franceinfo : Édouard Philippe développe plusieurs mesures de son programme",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-11-18", verifiedAt: "2026-11-23",
    description: "Conférence de presse du 18 novembre : règle d’or, retraites à 65 ans, fonction publique, immigration, école",
    url: "https://www.franceinfo.fr/politique/edouard-philippe/priorite-donnee-a-l-ecole-retablissement-des-comptes-publics-edouard-philippe-met-en-lumiere-plusieurs-mesures-de-son-programme-presidentiel_8287970.html"
  },
  {
    id: "philippe-programme-vol1-2026", category: "Programmes", name: "Avec Édouard 2027 : présentation du premier volume du programme",
    publisher: "Site de campagne d’Édouard Philippe", type: "official-campaign", publishedAt: "2026-11-17", verifiedAt: "2026-11-23",
    description: "Annonce de la conférence de presse du 18 novembre et du livret « volume 1 »",
    url: "https://www.edouardphilippe.fr/actualites/edouard-philippe-presente-le-premier-volume-de-son-programme-presidentiel"
  },
  {
    id: "france24-tondelier-coalition-nov18-2026", category: "Alliances", name: "France 24 : Tondelier « prête à travailler à une coalition » autour de Mélenchon",
    publisher: "France 24 / AFP", type: "reference-media", publishedAt: "2026-11-18", verifiedAt: "2026-11-23",
    description: "Déclaration sur France 2, conditions, réaction de LFI, conseil fédéral du 26 novembre",
    url: "https://www.france24.com/fr/france/20261118-presidentielle-2027-election-marine-tondelier-ecologistes-prete-travailler-coalition-autour-jean-luc-melenchon-la-france-insoumise-soutien"
  },
  {
    id: "europe1-tondelier-vote-nov20-2026", category: "Alliances", name: "Europe 1 : Tondelier et le vote des adhérents écologistes",
    publisher: "Europe 1 / AFP", type: "reference-media", publishedAt: "2026-11-20", verifiedAt: "2026-11-23",
    description: "Vote des adhérents du 10 au 13 décembre : candidature Tondelier, ralliement à Mélenchon ou à Glucksmann",
    url: "https://www.europe1.fr/politique/marine-tondelier-previent-jean-luc-melenchon-les-pas-vers-les-ecologistes-seront-scrutes-par-beaucoup-de-francais-1241161"
  },
  {
    id: "rtl-hollande-fevrier-nov20-2026", category: "Candidatures", name: "RTL : Hollande laisse jusqu’à février à Glucksmann",
    publisher: "RTL / AFP", type: "reference-media", publishedAt: "2026-11-20", verifiedAt: "2026-11-23",
    description: "Entretien sur LCI du 19 novembre : décision repoussée à fin janvier-début février",
    url: "https://www.rtl.fr/actu/politique/presidentielle-2027-francois-hollande-repousse-encore-son-eventuelle-candidature-a-l-election-7900698567"
  },
  {
    id: "rtl-larcher-dates-nov20-2026", category: "Cadre officiel", name: "RTL : Larcher demande d’avancer les dates de l’élection",
    publisher: "RTL", type: "reference-media", publishedAt: "2026-11-20", verifiedAt: "2026-11-23",
    description: "Demande au Premier ministre, calendrier 18 avril / 2 mai, alternative 11 / 25 avril et délai du décret",
    url: "https://www.rtl.fr/actu/politique/presidentielle-2027-gerard-larcher-a-demande-tres-clairement-a-sebastien-lecornu-d-avancer-la-date-de-l-election-7900698503"
  },
  {
    id: "leparisien-cfdt-date-nov22-2026", category: "Cadre officiel", name: "Le Parisien : la CFDT appelle à changer la date du second tour",
    publisher: "Le Parisien / AFP", type: "reference-media", publishedAt: "2026-11-22", verifiedAt: "2026-11-23",
    description: "Marylise Léon (21 novembre) : le 2 mai, « pire scénario possible »",
    url: "https://www.leparisien.fr/elections/presidentielle/presidentielle-2027-le-pire-scenario-possible-la-cfdt-appelle-a-son-tour-a-changer-la-date-du-second-tour-prevu-le-2-mai-22-11-2026-HOML65PUUBDGTOHZDW5CZTK2JE.php"
  },
  {
    id: "franceinfo-villepin-candidature-nov20-2026", category: "Candidatures", name: "franceinfo : Dominique de Villepin annonce sa candidature",
    publisher: "franceinfo / AFP", type: "reference-media", publishedAt: "2026-11-20", verifiedAt: "2026-11-23",
    description: "Déclaration à la Maison de l’Amérique latine, plus de 200 propositions",
    url: "https://www.franceinfo.fr/elections/dominique-de-villepin-annonce-sa-candidature-a-l-election-presidentielle-evoquant-une-decision-lourde-difficile_8292431.html"
  },
  {
    id: "leparisien-villepin-candidature-nov20-2026", category: "Candidatures", name: "Le Parisien : « Je suis candidat », Villepin officialise sa course",
    publisher: "Le Parisien", type: "reference-media", publishedAt: "2026-11-20", verifiedAt: "2026-11-23",
    description: "Conférence de presse du 20 novembre",
    url: "https://www.leparisien.fr/elections/presidentielle/presidentielle-2027-dominique-de-villepin-annonce-officiellement-sa-candidature-a-lelection-20-11-2026-VXX4JKEYUJCJJBGEHVGO2KG5IY.php"
  },
  {
    id: "ifop-sudradio-notice-nov20-2026", category: "Opinion", name: "Commission des sondages : notice Ifop-Fiducial pour Sud Radio",
    publisher: "Ifop / Commission des sondages", type: "poll", publishedAt: "2026-11-20", verifiedAt: "2026-11-23",
    description: "Terrain 2–4 novembre, 1 834 inscrits, en ligne, quatre hypothèses. Philippe seul : Le Pen 37 %, Philippe 19 %, Mélenchon 18 %, Glucksmann 13 %",
    url: "https://www.commission-des-sondages.fr/notices/files/notices/2026/novembre/10392-pres-iv-ifop-sud-radio-20-novembre.pdf"
  },
  {
    id: "20minutes-direct-ifop-ruffin-nov21-2026", category: "Opinion", name: "20 Minutes : direct présidentielle du 21 novembre",
    publisher: "20 Minutes", type: "reference-media", publishedAt: "2026-11-21", verifiedAt: "2026-11-23",
    description: "Résultats Ifop pour Sud Radio (hypothèses Philippe et Lisnard) et retrait de Ruffin",
    url: "https://www.20minutes.fr/politique/4264605-20261121-direct-presidentielle-2027-villepin-candidat-pen-toujours-tete-sondages"
  },
  {
    id: "franceinfo-ruffin-retrait-nov21-2026", category: "Candidatures", name: "franceinfo : François Ruffin retire sa candidature",
    publisher: "franceinfo / AFP", type: "reference-media", publishedAt: "2026-11-21", verifiedAt: "2026-11-23",
    description: "Communiqué publié sur X, aucun soutien",
    url: "https://www.franceinfo.fr/elections/francois-ruffin-retire-sa-candidature-a-l-election-presidentielle-et-souhaite-bonne-campagne-aux-candidats-de-gauche-encore-en-lice_8294003.html"
  },
  {
    id: "france24-ruffin-retrait-nov21-2026", category: "Candidatures", name: "France 24 : Ruffin jette l’éponge face à « l’impasse » de sa campagne",
    publisher: "France 24 / AFP", type: "reference-media", publishedAt: "2026-11-21", verifiedAt: "2026-11-23",
    description: "Retrait, « duel des deux gauches irréconciliables »",
    url: "https://www.france24.com/fr/france/20261121-pr%C3%A9sidentielle-prenant-acte-de-l-impasse-de-sa-campagne-fran%C3%A7ois-ruffin-retire-sa-candidature"
  },
  {
    id: "lesechos-ruffin-retrait-nov21-2026", category: "Candidatures", name: "Les Echos : François Ruffin se retire de la course à l’Élysée",
    publisher: "Les Echos", type: "reference-media", publishedAt: "2026-11-21", verifiedAt: "2026-11-23",
    description: "Retrait de la candidature, contexte à gauche",
    url: "https://www.lesechos.fr/elections/presidentielle/presidentielle-2027-francois-ruffin-se-retire-de-la-course-a-lelysee-2263932"
  },
  {
    id: "franceinfo-primaire-reunion-nov21-2026", category: "Primaires", name: "franceinfo : nouvelle réunion des directeurs de campagne le 26 novembre",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-11-21", verifiedAt: "2026-11-23",
    description: "Primaire droite-centre : dates envisagées, 2 euros, vote électronique ; camp Philippe invité",
    url: "https://www.franceinfo.fr/politique/nouvelle-reunion-jeudi-prochain-entre-les-directeurs-de-campagne-de-gabriel-attal-bruno-retailleau-et-david-lisnard-pour-une-primaire-de-la-droite-et-du-centre_8294057.html"
  },
  {
    id: "20minutes-lisnard-jdd-nov22-2026", category: "Primaires", name: "20 Minutes : Lisnard tend la main à Retailleau et tourne le dos à Attal",
    publisher: "20 Minutes / AFP", type: "reference-media", publishedAt: "2026-11-22", verifiedAt: "2026-11-23",
    description: "Entretien au JDD : primaire « pré-premier tour », conditions maintenues",
    url: "https://www.20minutes.fr/politique/4264727-20261122-presidentielle-2027-lisnard-tend-main-retailleau-tourne-dos-attal"
  },
  {
    id: "ladepeche-boutiques-nov17-2026", category: "Insolite", name: "La Dépêche : peluches, doudounes et pochettes surprises dans les boutiques des candidats",
    publisher: "La Dépêche du Midi", type: "reference-media", publishedAt: "2026-11-17", verifiedAt: "2026-11-23",
    description: "Produits dérivés des Jeunes en marche, du RN, d’Horizons, de LFI et de soutiens de Lisnard",
    url: "https://www.ladepeche.fr/2026/11/17/presidentielle-2027-peluches-doudounes-sans-manches-et-pochettes-surprises-le-grand-nimporte-quoi-des-boutiques-des-candidats-13655537.php"
  },
  {
    id: "toluna-harris-v10-nov-2026", category: "Opinion", name: "Toluna Harris Interactive : baromètre présidentielle 2027, vague 10 (M6 / RTL / L’Express)",
    publisher: "Toluna Harris Interactive", type: "poll", publishedAt: "2026-11-23", verifiedAt: "2026-11-25",
    description: "Rapport : terrain en ligne du 18 au 19 novembre, 2 088 inscrits, quotas, marge ±1,4 à 3,0 points ; trois hypothèses de premier tour, second tour Le Pen–Mélenchon",
    url: "https://tolunacorporate.com/wp-content/uploads/2026/11/Rapport-Toluna-Barometre-Presidentielle-2027-Vague-10-M6-RTL-LExpress-23-novembre-2026.pdf"
  },
  {
    id: "france24-lisnard-nov24-2026", category: "Candidatures", name: "France 24 : David Lisnard, le candidat ultralibéral qui chamboule la campagne à droite",
    publisher: "France 24", type: "reference-media", publishedAt: "2026-11-24", verifiedAt: "2026-11-25",
    description: "Lisnard devant Philippe (11 % contre 10 %) dans le sondage Toluna Harris Interactive publié le 23 novembre",
    url: "https://www.france24.com/fr/france/20261124-france-presidentielle-2027-david-lisnard-candidat-ultraliberal-chamboule-campagne-droite"
  },
  {
    id: "europe1-primaire-report-nov23-2026", category: "Primaires", name: "Europe 1 : la seconde réunion préparatoire de la primaire reportée",
    publisher: "Europe 1", type: "reference-media", publishedAt: "2026-11-23", verifiedAt: "2026-11-25",
    description: "Report de la réunion du 26 novembre, périmètre (Zemmour) en débat, réunion à l’initiative de Gérard Larcher",
    url: "https://www.europe1.fr/politique/primaire-de-la-droite-et-du-centre-la-seconde-reunion-preparatoire-reportee-quels-sont-les-points-de-blocage-1243192"
  },
  {
    id: "rmc-primaire-report-nov24-2026", category: "Primaires", name: "RMC : la réunion Attal-Retailleau-Lisnard prévue jeudi est reportée",
    publisher: "RMC / BFMTV", type: "reference-media", publishedAt: "2026-11-24", verifiedAt: "2026-11-25",
    description: "Rencontre la semaine suivante autour de Gérard Larcher, en présence des équipes d’Édouard Philippe",
    url: "https://rmc.bfmtv.com/actualites/politique/info-rmc-primaire-de-la-droite-et-du-centre-la-reunion-attal-retailleau-lisnard-prevue-jeudi-est-reportee_AN-202611240423.html"
  },
  {
    id: "publicsenat-ecologistes-options-nov-2026", category: "Alliances", name: "Public Sénat : la main tendue de Marine Tondelier à Jean-Luc Mélenchon peut-elle faire imploser les Écologistes ?",
    publisher: "Public Sénat", type: "reference-media", publishedAt: "2026-11-19", verifiedAt: "2026-11-25",
    description: "Conseil fédéral du 26 novembre : options soumises au vote des adhérents du 10 au 13 décembre",
    url: "https://www.publicsenat.fr/actualites/politique/la-main-tendue-de-marine-tondelier-a-melenchon-peut-elle-faire-imploser-les-ecologistes"
  },
  {
    id: "rci-antilles-bardella-melenchon-nov23-2026", category: "Campagne", name: "RCI : Bardella et Mélenchon attendus aux Antilles, Glucksmann et Riner pourraient suivre",
    publisher: "RCI", type: "reference-media", publishedAt: "2026-11-23", verifiedAt: "2026-11-25",
    description: "Bardella du 30 novembre au 4 décembre, Mélenchon jusqu’au 18 décembre, d’après La Tribune Dimanche",
    url: "https://rci.fm/deuxiles/infos/Politique/Presidentielle-2027-Bardella-et-Melenchon-attendus-aux-Antilles-Glucksmann-et-Riner"
  },
  {
    id: "opinionway-cnews-nov26-2026", category: "Opinion", name: "OpinionWay : intentions de vote à l’élection présidentielle 2027, vague 5 (CNews)",
    publisher: "OpinionWay", type: "poll", publishedAt: "2026-11-26", verifiedAt: "2026-12-03",
    description: "Rapport : terrain en ligne du 25 au 26 novembre, 912 inscrits issus de 1 020 personnes, quotas, marge 1,4 à 3,1 points pour un échantillon d’environ 1 000",
    url: "https://www.opinion-way.com/wp-content/uploads/2026/11/OpinionWay-pour-CNEWS-Les-intentions-de-vote-a-lelection-presidentielle-2027-26-novembre-2026.pdf"
  },
  {
    id: "cnews-opinionway-nov26-2026", category: "Opinion", name: "CNews : Le Pen favorite, Lisnard s’impose en troisième homme",
    publisher: "CNews", type: "reference-media", publishedAt: "2026-11-26", verifiedAt: "2026-12-03",
    description: "Compte rendu du sondage OpinionWay : Le Pen 33 %, Mélenchon 16 %, Lisnard 12 %, Philippe 8 % ; seconds tours",
    url: "https://www.cnews.fr/france/2026-11-26/presidentielle-2027-marine-le-pen-toujours-favorite-david-lisnard-simpose-en-3e"
  },
  {
    id: "franceinfo-lepen-outremer-nov27-2026", category: "Programmes", name: "franceinfo : Le Pen promet une « grande loi-programme » pour l’outre-mer",
    publisher: "franceinfo / AFP", type: "reference-media", publishedAt: "2026-11-27", verifiedAt: "2026-12-03",
    description: "Bouclier tarifaire aérien, réforme de l’octroi de mer, ministère d’État, déplacement Bardella puis Mayotte et La Réunion",
    url: "https://www.franceinfo.fr/france/outremer/marine-le-pen-promet-une-grande-loi-programme-pour-l-outre-mer_8303604.html"
  },
  {
    id: "rtl-larcher-diner-nov30-2026", category: "Primaires", name: "RTL : les divergences demeurent après le dîner organisé par Gérard Larcher",
    publisher: "RTL / AFP", type: "reference-media", publishedAt: "2026-12-01", verifiedAt: "2026-12-03",
    description: "Dîner du 30 novembre au Palais du Luxembourg ; Philippe refuse la primaire mais accepte des débats ; Lisnard conditionne les débats à une primaire",
    url: "https://www.rtl.fr/actu/politique/les-divergences-demeurent-les-candidats-de-la-droite-et-du-centre-toujours-en-desaccord-sur-la-tenue-d-une-primaire-apres-la-reunion-avec-gerard-larcher-7900702407"
  },
  {
    id: "bfmtv-larcher-diner-nov30-2026", category: "Primaires", name: "BFMTV : Larcher acte que les divergences sur une primaire demeurent",
    publisher: "BFMTV", type: "reference-media", publishedAt: "2026-11-30", verifiedAt: "2026-12-03",
    description: "Déclaration de Gérard Larcher après la réunion des quatre candidats de la droite et du centre",
    url: "https://www.bfmtv.com/politique/elections/presidentielle/les-divergences-entre-les-participants-demeurent-gerard-larcher-s-exprime-apres-la-reunion-des-candidats-de-la-droite-et-du-centre_AN-202611300913.html"
  },
  {
    id: "franceinfo-tondelier-accord-lfi-nov30-2026", category: "Alliances", name: "franceinfo : Tondelier annonce un accord des Écologistes avec LFI",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-11-30", verifiedAt: "2026-12-03",
    description: "Annonce au 20 Heures de France 2 ; vote des adhérents du 10 au 13 décembre ; réactions de Mélenchon et de Jadot",
    url: "https://www.franceinfo.fr/elections/marine-tondelier-annonce-que-les-ecologistes-ont-conclu-un-accord-avec-lfi-et-souhaite-faire-campagne-pour-que-jean-luc-melenchon-gagne-l-election-presidentielle_8307546.html"
  },
  {
    id: "franceinfo-accord-lfi-ecolos-contenu-dec1-2026", category: "Alliances", name: "franceinfo : que contient l’accord entre LFI et les Écologistes ?",
    publisher: "franceinfo / AFP", type: "reference-media", publishedAt: "2026-12-01", verifiedAt: "2026-12-03",
    description: "Texte de 13 pages : 95 circonscriptions, Union populaire pour la VIe République, SMIC, retraites, Ukraine, OTAN",
    url: "https://www.franceinfo.fr/elections/un-plan-de-bataille-pour-la-campagne-des-mesures-sociales-et-environnementales-que-contient-l-accord-entre-la-france-insoumise-et-les-ecologistes_8308185.html"
  },
  {
    id: "leparisien-tondelier-accord-nov30-2026", category: "Alliances", name: "Le Parisien : Tondelier appelle les écologistes à voter l’accord avec LFI",
    publisher: "Le Parisien", type: "reference-media", publishedAt: "2026-11-30", verifiedAt: "2026-12-03",
    description: "Conseil fédéral extraordinaire le soir même ; décision finale renvoyée au 13 décembre",
    url: "https://www.leparisien.fr/elections/presidentielle/je-soutiens-cet-accord-et-jappelle-les-ecologistes-a-le-voter-marine-tondelier-a-tope-avec-lfi-pour-2027-30-11-2026-PKIKGTA7VVHRDAGJNEDYQSW4C4.php"
  },
  {
    id: "lefigaro-tondelier-accord-nov30-2026", category: "Alliances", name: "Le Figaro : Tondelier annonce qu’un accord a été trouvé avec les Insoumis",
    publisher: "Le Figaro", type: "reference-media", publishedAt: "2026-11-30", verifiedAt: "2026-12-03",
    description: "Annonce au 20 Heures de France 2, douze jours après la main tendue à Mélenchon",
    url: "https://www.lefigaro.fr/elections/presidentielles/presidentielle-2027-marine-tondelier-annonce-qu-un-accord-a-ete-trouve-avec-les-insoumis-20261130"
  },
  {
    id: "franceinfo-bardella-martinique-dec2-2026", category: "Campagne", name: "franceinfo : en Martinique, Bardella visite la prison de Ducos",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-12-02", verifiedAt: "2026-12-03",
    description: "Tournée antillaise commencée le 30 novembre ; places de prison et interpellations d’opposants",
    url: "https://www.franceinfo.fr/politique/jordan-bardella/jordan-bardella-en-deplacement-aux-antilles-a-visite-la-prison-de-la-martinique_8310657.html"
  },
  {
    id: "franceinfo-bardella-guadeloupe-dec3-2026", category: "Campagne", name: "franceinfo : en Guadeloupe, Bardella réunit des militants RN à Baie-Mahault",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-12-03", verifiedAt: "2026-12-03",
    description: "Arrivée le 2 décembre, réunion d’environ 200 militants, lieu tenu secret jusqu’au dernier moment",
    url: "https://www.franceinfo.fr/politique/jordan-bardella/on-voudrait-un-changement-radical-en-guadeloupe-jordan-bardella-accueilli-par-les-militants-rn-mais-chahute-par-des-opposants_8312475.html"
  },
  {
    id: "europe1-bardella-guadeloupe-2026", category: "Campagne", name: "Europe 1 : Bardella fait campagne en Guadeloupe sur l’eau, la vie chère et l’insécurité",
    publisher: "Europe 1 / AFP", type: "reference-media", publishedAt: "2026-12-03", verifiedAt: "2026-12-03",
    description: "Promesses sur l’octroi de mer et la loi-programme ; réunion au vélodrome de Gourdeliane",
    url: "https://www.europe1.fr/politique/bardella-en-guadeloupe-le-rn-fait-campagne-sur-leau-la-vie-chere-et-linsecurite-1249997"
  },
  {
    id: "ifop-vague8-dec1-2026", category: "Opinion", name: "Ifop-Fiducial : baromètre de l’élection présidentielle, vague 8",
    publisher: "Ifop-Fiducial", type: "poll", publishedAt: "2026-12-01", verifiedAt: "2026-12-03",
    description: "Terrain en ligne du 27 au 30 novembre, 1 694 inscrits issus de 1 820 personnes, quotas ; Le Pen 34–39 %, Lisnard jusqu’à 22 % s’il est seul",
    url: "https://www.ifopgroup.com/article/barometre-de-lelection-presidentielle-vague-8-2/"
  },
  {
    id: "ifop-vague8-pdf-2026", category: "Opinion", name: "Ifop-Fiducial : résultats d’ensemble de la vague 8",
    publisher: "Ifop-Fiducial", type: "poll", publishedAt: "2026-12-01", verifiedAt: "2026-12-03",
    description: "Rapport PDF : hypothèses de premier et de second tour, dont Lisnard candidat unique à 22 %",
    url: "https://www.ifopgroup.com/wp-content/uploads/2026/12/122961-resultats-ensemble.pdf"
  },
  {
    id: "ifop-vague8-notice-2026", category: "Opinion", name: "Commission des sondages : notice Ifop du 1er décembre 2026",
    publisher: "Commission des sondages", type: "poll", publishedAt: "2026-12-01", verifiedAt: "2026-12-03",
    description: "Notice technique de la vague 8 Ifop-Fiducial pour LCI, Le Figaro et Sud Radio",
    url: "https://www.commission-des-sondages.fr/notices/files/notices/2026/decembre/10405-pres-iv-ifop-1er-decembre.pdf"
  },
  {
    id: "lcp-attal-programme-dec2-2026", category: "Programmes", name: "LCP : Attal présente 74 engagements et donne jusqu’à Noël pour un mode de départage",
    publisher: "LCP", type: "reference-media", publishedAt: "2026-12-02", verifiedAt: "2026-12-03",
    description: "Conférence de presse au Pavillon Élysée : livret de 70 pages, 200 000 exemplaires, réunion proposée en janvier si pas de primaire",
    url: "https://lcp.fr/actualites/jusqu-a-noel-pour-decider-gabriel-attal-fixe-une-echeance-pour-la-primaire-et-donne"
  },
  {
    id: "franceinfo-riner-maintien-dec2-2026", category: "Candidatures", name: "franceinfo : Riner assure qu’il ira « au bout de cette campagne »",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-12-02", verifiedAt: "2026-12-03",
    description: "Démenti des rumeurs de retrait, publié sur X le 2 décembre",
    url: "https://www.franceinfo.fr/elections/direct-presidentielle-2027-emmanuel-macron-ne-ferme-pas-la-porte-a-une-nouvelle-candidature-en-2032-sans-savoir-s-il-sera-la-bonne-personne-au-bon-moment_8310522.html"
  },
  {
    id: "bfmtv-riner-maintien-dec3-2026", category: "Candidatures", name: "BFMTV : « Je n’ai jamais renoncé à un combat », assure Teddy Riner",
    publisher: "BFMTV", type: "reference-media", publishedAt: "2026-12-03", verifiedAt: "2026-12-03",
    description: "Maintien de la candidature face aux rumeurs de retrait",
    url: "https://www.bfmtv.com/politique/elections/presidentielle/je-n-ai-jamais-renonce-a-un-combat-teddy-riner-assure-maintenir-sa-candidature-pour-la-presidentielle-2027_AV-202612030310.html"
  },
  {
    id: "franceinfo-philippe-macron-dec3-2026", category: "Candidatures", name: "franceinfo : Philippe juge le second quinquennat de Macron « le plus raté de la Ve République »",
    publisher: "franceinfo / AFP", type: "reference-media", publishedAt: "2026-12-03", verifiedAt: "2026-12-03",
    description: "Propos tenus le 2 décembre au média Le Crayon ; rupture avec Emmanuel Macron",
    url: "https://www.franceinfo.fr/politique/edouard-philippe/le-second-quinquennat-d-emmanuel-macron-sera-le-plus-rate-de-la-ve-republique-juge-edouard-philippe_8312316.html"
  },
  {
    id: "franceinfo-bouamrane-retrait-dec3-2026", category: "Candidatures", name: "franceinfo : Bouamrane retire sa candidature et soutient Glucksmann",
    publisher: "franceinfo / AFP", type: "reference-media", publishedAt: "2026-12-03", verifiedAt: "2026-12-03",
    description: "Annonce sur BFMTV ; présence prévue au meeting de La Villette le 6 décembre",
    url: "https://www.franceinfo.fr/elections/le-maire-de-saint-ouen-karim-bouamrane-annonce-le-retrait-de-sa-candidature-a-l-election-presidentielle-et-son-soutien-a-raphael-glucksmann_8312481.html"
  },
  {
    id: "lefigaro-bouamrane-retrait-dec3-2026", category: "Candidatures", name: "Le Figaro : Bouamrane retire sa candidature et rejoint Glucksmann",
    publisher: "Le Figaro", type: "reference-media", publishedAt: "2026-12-03", verifiedAt: "2026-12-03",
    description: "Retrait du maire de Saint-Ouen au profit de Raphaël Glucksmann",
    url: "https://www.lefigaro.fr/elections/presidentielles/candidats/presidentielle-2027-karim-bouamrane-retire-sa-candidature-et-rejoint-raphael-glucksmann-20261203"
  },
  {
    id: "rtl-lepen-palestine-dec3-2026", category: "Programmes", name: "RTL : Le Pen promet de dénoncer la reconnaissance de la Palestine si elle est élue",
    publisher: "RTL / AFP", type: "reference-media", publishedAt: "2026-12-03", verifiedAt: "2026-12-03",
    description: "Déclaration devant l’Association de la presse diplomatique : « un État du Hamas » pour l’heure, défense de deux États ensuite",
    url: "https://www.rtl.fr/actu/politique/un-etat-du-hamas-pour-l-heure-marine-le-pen-assure-qu-elle-denoncera-la-reconnaissance-d-un-etat-de-palestine-si-elle-est-elue-presidente-7900703427"
  },
  {
    id: "franceinfo-lepen-palestine-dec3-2026", category: "Programmes", name: "franceinfo : Le Pen souhaite revenir sur la reconnaissance de l’État de Palestine",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-12-03", verifiedAt: "2026-12-03",
    description: "Annonce du 3 décembre, si elle est élue en 2027",
    url: "https://www.franceinfo.fr/politique/marine-le-pen/marine-le-pen-souhaite-revenir-sur-la-reconnaissance-de-l-etat-de-palestine-si-elle-est-elue-presidente_8312739.html"
  },
  {
    id: "glucksmann-meeting-villette-2026", category: "Campagne", name: "Site de campagne : meeting de Raphaël Glucksmann le 6 décembre à Paris",
    publisher: "glucks2027.fr", type: "official", publishedAt: "2026-12-03", verifiedAt: "2026-12-03",
    description: "Paris Event Center, porte de la Villette, dimanche 6 décembre, début à 14 h 30",
    url: "https://glucks2027.fr/meeting/"
  },
  {
    id: "melenchon-meeting-robert-2026", category: "Campagne", name: "Site de campagne : meeting de Jean-Luc Mélenchon au Robert le 13 décembre",
    publisher: "melenchon2027.fr", type: "official", publishedAt: "2026-12-03", verifiedAt: "2026-12-03",
    description: "Domaine de l’Eden, Le Robert (Martinique), le 13 décembre à 17 h heure locale",
    url: "https://melenchon2027.fr/evenement/jlm/meeting-de-jean-luc-melenchon-au-robert/"
  },
  {
    id: "franceinfo-philippe-retrait-dec3-2026", category: "Candidatures", name: "franceinfo : Philippe écarte l’hypothèse d’un retrait",
    publisher: "franceinfo / ICI RCFM", type: "reference-media", publishedAt: "2026-12-03", verifiedAt: "2026-12-04",
    description: "Propos tenus le 3 décembre à Ajaccio : « je vais pleinement la jouer »",
    url: "https://www.franceinfo.fr/elections/presidentielle/candidats/edouard-philippe-ecarte-l-hypothese-d-un-retrait-de-la-presidentielle-2027_8313318.html"
  },
  {
    id: "ici-philippe-retrait-dec3-2026", category: "Candidatures", name: "ICI : malgré la percée de Lisnard, Philippe écarte un retrait",
    publisher: "ICI RCFM", type: "reference-media", publishedAt: "2026-12-03", verifiedAt: "2026-12-04",
    description: "Interview en marge du meeting d’Ajaccio, le 3 décembre",
    url: "https://www.ici.fr/corse/corse-du-sud-2a/ajaccio/presidentielle-malgre-la-percee-de-david-lisnard-edouard-philippe-ecarte-sur-ici-l-hypothese-d-un-retrait-9297136"
  },
  {
    id: "franceinfo-roussel-maintien-dec3-2026", category: "Candidatures", name: "franceinfo : Roussel promet d’être « sur la ligne de départ » en avril",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-12-03", verifiedAt: "2026-12-04",
    description: "Invité du 20 Heures de France 2 le 3 décembre : un candidat unique à gauche « ne permet pas de gagner »",
    url: "https://www.franceinfo.fr/elections/presidentielle-2027-un-candidat-unique-a-gauche-ne-permet-pas-de-gagner-affirme-fabien-roussel-qui-promet-d-etre-sur-la-ligne-de-depart-en-avril_8313291.html"
  },
  {
    id: "leparisien-roussel-maintien-dec4-2026", category: "Candidatures", name: "Le Parisien : Roussel affirme qu’un candidat unique de la gauche « ne permet pas de gagner »",
    publisher: "Le Parisien", type: "reference-media", publishedAt: "2026-12-04", verifiedAt: "2026-12-04",
    description: "Maintien de candidature après l’interview du 3 décembre sur France 2",
    url: "https://www.leparisien.fr/elections/presidentielle/presidentielle-2027-fabien-roussel-affirme-quun-candidat-unique-de-la-gauche-ca-ne-permet-pas-de-gagner-04-12-2026-GKOI244RAJB3FNX22KBJ2NUJIY.php"
  },
  {
    id: "franceinfo-bardella-convoi-dec4-2026", category: "Campagne", name: "franceinfo : le convoi de Bardella bloqué en Guadeloupe, plainte envisagée",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-12-04", verifiedAt: "2026-12-04",
    description: "Incident du 3 décembre au soir à Pointe-à-Pitre ; Bardella dénonce un « guet-apens »",
    url: "https://www.franceinfo.fr/politique/jordan-bardella/jordan-bardella-envisage-de-deposer-plainte-pour-des-agressions-physiques-des-violences-apres-le-blocage-de-son-convoi-en-guadeloupe_8313699.html"
  },
  {
    id: "leparisien-lepen-lfi-dec4-2026", category: "Campagne", name: "Le Parisien : Le Pen dénonce une « stratégie de la tension de LFI » après le blocage en Guadeloupe",
    publisher: "Le Parisien / AFP", type: "reference-media", publishedAt: "2026-12-04", verifiedAt: "2026-12-04",
    description: "Déclaration sur X le 4 décembre ; réaction de Jean-Noël Barrot également rapportée",
    url: "https://www.leparisien.fr/elections/presidentielle/presidentielle-2027-lextreme-gauche-a-choisi-de-pourrir-cette-campagne-lance-marine-le-pen-apres-le-deplacement-de-jordan-bardella-en-guadeloupe-04-12-2026-LKNWB67E55GBVBMRN3UMMYWGOI.php"
  },
  {
    id: "leparisien-amiel-coalition-dec4-2026", category: "Candidatures", name: "Le Parisien : Amiel plaide pour une coalition du centre gauche à la droite républicaine",
    publisher: "Le Parisien / AFP", type: "reference-media", publishedAt: "2026-12-04", verifiedAt: "2026-12-04",
    description: "Propos tenus le 4 décembre sur franceinfo par le ministre, soutien d’Attal",
    url: "https://www.leparisien.fr/elections/presidentielle/presidentielle-2027-le-ministre-charge-des-comptes-publics-david-amiel-plaide-pour-une-coalition-du-centre-gauche-a-la-droite-republicaine-04-12-2026-Z47FT67VKFAYJJXTUAOUDYTCOU.php"
  },
  {
    id: "franceinfo-direct-dec4-2026", category: "Campagne", name: "franceinfo : direct du 4 décembre, Amiel, Bardella et le débat sur l’IA",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-12-04", verifiedAt: "2026-12-04",
    description: "Direct actualisé dans la journée : propos d’Amiel, réactions au blocage en Guadeloupe, extraits du débat",
    url: "https://www.franceinfo.fr/elections/direct-presidentielle-2027-la-vie-politique-est-de-plus-en-plus-violente-deplore-le-ministre-des-comptes-publics-apres-le-blocage-du-convoi-de-jordan-bardella_8313810.html"
  },
  {
    id: "rtl-debat-ia-dec4-2026", category: "Campagne", name: "RTL : débat sur l’intelligence artificielle, ce que proposent les cinq candidats",
    publisher: "RTL", type: "reference-media", publishedAt: "2026-12-04", verifiedAt: "2026-12-04",
    description: "Sommet Adopt AI à Paris, 14 h 30 ; Attal, Glucksmann, Le Pen, Philippe et Retailleau ; Mélenchon et Lisnard absents",
    url: "https://www.rtl.fr/actu/politique/en-direct-grand-debat-sur-l-ia-suivez-le-face-a-face-de-cinq-candidats-a-la-presidentielle-2027-7900703829"
  },
  {
    id: "ladepeche-debat-ia-dec4-2026", category: "Campagne", name: "La Dépêche : ce qu’il faut retenir du débat sur l’IA",
    publisher: "La Dépêche", type: "reference-media", publishedAt: "2026-12-04", verifiedAt: "2026-12-04",
    description: "Compte rendu du débat d’environ deux heures au Grand Palais, diffusé par BFMTV",
    url: "https://www.ladepeche.fr/2026/12/04/presidentielle-2027-ce-quil-faut-retenir-du-premier-debat-sur-lintelligence-artificielle-entre-le-pen-retailleau-attal-philippe-et-glucksmann-13686768.php"
  },
  {
    id: "leparisien-debat-ia-dec4-2026", category: "Campagne", name: "Le Parisien : débat entre Retailleau, Le Pen, Philippe, Glucksmann et Attal sur l’IA",
    publisher: "Le Parisien", type: "reference-media", publishedAt: "2026-12-04", verifiedAt: "2026-12-04",
    description: "Direct du débat du 4 décembre au sommet Adopt AI",
    url: "https://www.leparisien.fr/elections/presidentielle/direct-presidentielle-2027-glucksmann-attal-philippe-retailleau-le-pen-suivez-le-debat-sur-lintelligence-artificielle-entre-ces-cinq-candidats-04-12-2026-DYXQJWRBRBDFFH4MCT635AHH44.php"
  },
  {
    id: "toluna-harris-v11-dec-2026", category: "Opinion", name: "Toluna Harris Interactive : baromètre présidentielle 2027, vague 11 (M6 / RTL / L’Express)",
    publisher: "Toluna Harris Interactive", type: "poll", publishedAt: "2026-12-07", verifiedAt: "2026-12-06",
    description: "Terrain du 2 au 3 décembre 2026, 2 103 inscrits issus d’un échantillon de 2 435, en ligne, quotas ; six hypothèses de premier tour et deux seconds tours",
    url: "https://tolunacorporate.com/wp-content/uploads/2026/12/Rapport-Toluna-Harris-Interactive-Barometre-Presidentielle-2027-Vague-11-M6-RTL-LExpress-7-decembre-2026.pdf"
  },
  {
    id: "lindependant-harris-v11-dec5-2026", category: "Opinion", name: "L’Indépendant : Lisnard sur les talons de Mélenchon (sondage Harris du 3 décembre)",
    publisher: "L’Indépendant", type: "reference-media", publishedAt: "2026-12-05", verifiedAt: "2026-12-06",
    description: "Reprise des résultats de la vague 11 Toluna Harris Interactive",
    url: "https://www.lindependant.fr/2026/12/05/sondage-presidentielle-2027-lisnard-sur-les-talons-de-melenchon-pour-aller-au-deuxieme-tour-contre-marine-le-pen-13687919.php"
  },
  {
    id: "franceinfo-retailleau-conseil-constit-dec5-2026", category: "Campagne", name: "franceinfo : Retailleau saisit le Conseil constitutionnel sur les dates de la présidentielle",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-12-05", verifiedAt: "2026-12-06",
    description: "Recours daté du 4 décembre demandant les dimanches 11 et 25 avril 2027",
    url: "https://www.franceinfo.fr/elections/bruno-retailleau-saisit-le-conseil-constitutionnel-sur-les-dates-de-la-presidentielle_8315901.html"
  },
  {
    id: "lemonde-retailleau-conseil-constit-dec5-2026", category: "Campagne", name: "Le Monde : Retailleau conteste les dates de l’élection devant le Conseil constitutionnel",
    publisher: "Le Monde", type: "reference-media", publishedAt: "2026-12-05", verifiedAt: "2026-12-06",
    description: "Crainte d’« expressions politiques » lors du 1er-Mai, veille du second tour",
    url: "https://www.lemonde.fr/election-presidentielle-2027/article/2026/12/05/presidentielle-2027-bruno-retailleau-saisit-le-conseil-constitutionnel-pour-contester-les-dates-de-l-election-par-crainte-d-expressions-politiques-lors-du-1er-mai_6818538_6205049.html"
  },
  {
    id: "lacroix-direct-dec5-2026", category: "Campagne", name: "La Croix : meeting de Mélenchon au Havre, résumé du 5 décembre",
    publisher: "La Croix", type: "reference-media", publishedAt: "2026-12-05", verifiedAt: "2026-12-06",
    description: "Direct avec AFP : meeting du Havre, recours de Retailleau, Villepin sur Lisnard",
    url: "https://www.la-croix.com/politique/direct-presidentielle-2027-candidats-programmes-propositions-declarations-resume-20261130"
  },
  {
    id: "tf1info-direct-dec5-2026", category: "Campagne", name: "TF1 Info : Mélenchon au Havre, Le Pen sur LCI, résumé du 5 décembre",
    publisher: "TF1 Info", type: "reference-media", publishedAt: "2026-12-05", verifiedAt: "2026-12-06",
    description: "Déclarations de Marine Le Pen sur LCI (dernière campagne, OTAN, Lisnard) et du meeting du Havre",
    url: "https://www.tf1info.fr/politique/elections/presidentielle/direct-presidentielle-2027-sondage-candidats-melenchon-le-pen-riner-lisnard-philippe-macron-budget-2027-lecornu-les-dernieres-infos-aujourd-hui-2480017.html"
  },
  {
    id: "lefigaro-le-pen-derniere-campagne-dec5-2026", category: "Campagne", name: "Le Figaro : Le Pen assure qu’elle ne se représentera pas en cas de défaite",
    publisher: "Le Figaro", type: "reference-media", publishedAt: "2026-12-05", verifiedAt: "2026-12-06",
    description: "Direct du 5 décembre ; entretien sur LCI avec Darius Rochebin",
    url: "https://www.lefigaro.fr/elections/presidentielles/en-direct-presidentielle-2027-jean-luc-melenchon-meeting-havre-bruno-retailleau-raphael-glucksmann-fabien-roussel-20261205"
  },
  {
    id: "franceinfo-tribune-187-parlementaires-dec5-2026", category: "Alliances", name: "franceinfo : 187 parlementaires appellent à un débat entre les candidats de la droite et du centre",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-12-05", verifiedAt: "2026-12-06",
    description: "Tribune mise en ligne par La Tribune Dimanche ; répartition des signataires LR, Renaissance, Horizons, Liot, MoDem",
    url: "https://www.franceinfo.fr/elections/chacun-pourra-y-dire-ce-qu-il-propose-187-parlementaires-appellent-a-un-debat-entre-les-candidats-de-la-droite-et-du-centre_8316834.html"
  },
  {
    id: "latribune-debat-12-janvier-dec6-2026", category: "Alliances", name: "La Tribune Dimanche : Attal, Philippe et Retailleau acceptent de débattre le 12 janvier, Lisnard temporise",
    publisher: "La Tribune Dimanche", type: "reference-media", publishedAt: "2026-12-06", verifiedAt: "2026-12-06",
    description: "Tribune à l’initiative d’Antoine Vermorel ; date proposée du mardi 12 janvier à 20 h (article réservé aux abonnés)",
    url: "https://www.latribune.fr/article/la-tribune-dimanche/politique/4914723202498/attal-philippe-et-retailleau-acceptent-de-debattre-face-aux-parlementaires-le-12-janvier-lisnard-temporise"
  },
  {
    id: "lemonde-direct-dec6-2026", category: "Campagne", name: "Le Monde : direct du 6 décembre (Glucksmann, Roussel, Le Pen à Rome)",
    publisher: "Le Monde", type: "reference-media", publishedAt: "2026-12-06", verifiedAt: "2026-12-06",
    description: "Agenda du 6 décembre : meetings de Glucksmann et Roussel à 14 h 30, Le Pen à Atreju à 16 h, enquête Ipsos BVA–Cevipof",
    url: "https://www.lemonde.fr/politique/live/2026/12/06/en-direct-presidentielle-2027-suivez-cette-nouvelle-journee-de-meetings-avec-raphael-glucksmann-a-paris-et-fabien-roussel-dans-le-pas-de-calais-marine-le-pen-attendue-en-italie-aux-cotes-de-giorgia-meloni_6818550_823448.html"
  },
  {
    id: "franceinfo-direct-dec6-2026", category: "Campagne", name: "franceinfo : journée du 6 décembre, meetings de Glucksmann à Paris et de Roussel à Avion",
    publisher: "franceinfo", type: "reference-media", publishedAt: "2026-12-06", verifiedAt: "2026-12-06",
    description: "Mélenchon a rassemblé 10 000 personnes au Havre selon LFI ; tribune des 187 parlementaires",
    url: "https://www.franceinfo.fr/elections/presidentielle-2027-suivez-la-journee-du-dimanche-6-decembre-marquee-par-les-meetings-de-raphael-glucksmann-a-paris-et-de-fabien-roussel-a-avion_8316843.html"
  }
];
