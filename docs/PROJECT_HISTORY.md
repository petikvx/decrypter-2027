# Historique du projet

Ce document conserve les décisions utiles au-delà d’une conversation Codex.
Il ne remplace pas l’historique Git : il explique le raisonnement derrière les
choix importants.

## 8 août 2026 — cadrage initial

Le projet est né de la volonté de produire une étude importante sur l’élection
présidentielle française de 2027 : programmes, candidats, événements de
campagne, rapports de force et scénarios possibles.

Décisions prises :

- construire un site interactif plutôt qu’un rapport figé ;
- traiter le site comme un observatoire évolutif et daté ;
- séparer les faits, les propositions et l’analyse prospective ;
- afficher le degré de certitude d’une candidature et le degré de maturité de
  chaque programme ;
- ne pas transformer les sondages en prédictions.

## 8 août 2026 — première version du site

Création d’un site statique autonome composé de `index.html`, `styles.css` et
`app.js`. Aucun framework ni serveur applicatif n’est nécessaire.

Fonctionnalités livrées :

- page d’accueil et compte à rebours avant le premier tour ;
- photographie des rapports de force fondée sur une étude Ipsos de juin 2026 ;
- dix fiches principales, incluant Jordan Bardella comme hypothèse de
  remplacement et non comme candidat déclaré face à Marine Le Pen ;
- filtres par famille politique ;
- comparateur sur six thèmes ;
- quatre scénarios de second tour explicitement présentés comme prospectifs ;
- chronologie des principaux événements de campagne ;
- liens vers les sources et présentation de la méthode.

La direction visuelle choisie est celle d’un magazine d’analyse : fond papier,
typographie éditoriale, vert sombre, rouge et jaune acide. Le rendu a été vérifié
sur ordinateur et mobile.

## 8 août 2026 — premières sources structurantes

- Gouvernement français : calendrier et règles de l’élection ;
- LCP — Assemblée nationale : candidatures déclarées et prétendants ;
- Le Monde — Les Décodeurs : état des familles politiques ;
- Ipsos bva : intentions de vote et méthodologie ;
- sites officiels des candidats et des partis pour les propositions.

Ces sources constituent un point de départ, pas une liste fermée. Toute nouvelle
mise à jour doit rechercher l’information la plus récente et revenir autant que
possible au document primaire.

## 8 août 2026 — portabilité GitHub Codespaces

Ajout d’un `.devcontainer` basé sur Ubuntu 24.04 avec Python 3.12, transfert du
port 8000 et installation automatique de Codex CLI.

Le script `.devcontainer/setup-codex.sh` :

- installe Codex avec l’installateur officiel OpenAI s’il est absent ;
- détecte une connexion existante ;
- utilise `codex login --device-auth` dans l’environnement distant ;
- ne stocke aucun identifiant dans le dépôt.

## État à la dernière mise à jour

- Le dépôt est publié sur GitHub sous `petikvx/decrypter-2027`, branche `main`.
- La date éditoriale affichée par le site est le 8 août 2026.
- Les données politiques devront être révisées régulièrement jusqu’au scrutin.
- La prochaine amélioration logique est de séparer les données politiques du
  code d’affichage, puis d’enrichir les fiches avec davantage de sources
  primaires et de chiffrages.

## 8 août 2026 — routine de mise à jour

Le `README.md` contient désormais une procédure quotidienne pour Codespaces et
Codex : synchronisation Git, recherche web, audit sourcé, validation humaine,
prévisualisation, contrôles et publication. Le prompt demande à Codex de ne pas
modifier le site avant d’avoir présenté les faits nouveaux et leur niveau de
certitude.

## Comment poursuivre

Avant une nouvelle session, demander à Codex :

> Lis `AGENTS.md` et les documents de `docs/`, vérifie l’état Git, puis résume
> la situation avant de proposer une modification.

Après une décision importante, ajouter ici une entrée datée expliquant ce qui a
changé et pourquoi.

## 2026-08-08 21:26 CEST — renommage et journal obligatoire

- **Environnement** : local.
- **Demande** : remplacer l’ancien nom « Le Choix 2027 » par « Décrypter 2027 »
  et garantir une trace chronologique de chaque utilisation de Codex et
  Codespaces.
- **Travail effectué** : renommage dans le site, le README, les consignes Codex,
  la charte éditoriale et le devcontainer. Ajout d’un format obligatoire de
  journal de session et modification du prompt quotidien.
- **Sources consultées** : aucune source politique ; modification interne au
  projet.
- **Fichiers modifiés** : `README.md`, `AGENTS.md`, `index.html`,
  `.devcontainer/devcontainer.json`, `docs/EDITORIAL_POLICY.md` et
  `docs/PROJECT_HISTORY.md`.
- **Vérifications** : recherche globale de l’ancien nom, validation JSON,
  vérification JavaScript et contrôle du diff.
- **Résultat** : prêt à valider et à publier sur `main`.

## 2026-08-08 22:12 CEST — accélération de la création Codespaces

- **Environnement** : local, après observation du journal de création d’un
  GitHub Codespace.
- **Demande** : empêcher l’installation de Codex et la compilation de Python de
  ralentir ou bloquer la création du Codespace.
- **Travail effectué** : remplacement de l’image Ubuntu complétée par la feature
  Python par une image Python 3.12 préconstruite ; suppression de l’installation
  automatique de Codex dans `postCreateCommand`. L’installation et la connexion
  sont désormais lancées volontairement dans le terminal avec
  `.devcontainer/setup-codex.sh`.
- **Sources consultées** : documentation officielle OpenAI « Codex CLI », qui
  confirme l’installateur autonome et la connexion après installation :
  <https://learn.chatgpt.com/docs/codex/cli>.
- **Fichiers modifiés** : `.devcontainer/devcontainer.json`, `README.md` et
  `docs/PROJECT_HISTORY.md`.
- **Vérifications** : validation JSON, validation syntaxique du script Bash,
  contrôle de cohérence du README et du diff Git.
- **Résultat** : configuration prête à valider et à publier sur `main` ; une
  reconstruction du conteneur sera nécessaire pour l’appliquer à un Codespace
  déjà créé.

## 2026-08-08 22:34 CEST — mémento Codespaces et Codex

- **Environnement** : local, après validation de l’installation et de la
  connexion Codex dans GitHub Codespaces.
- **Demande** : conserver dans le dépôt les commandes et le premier prompt à
  utiliser lors des prochaines ouvertures du Codespace.
- **Travail effectué** : création de `MEMENTO.md` avec les étapes de début de
  session, la reprise avec `codex resume` et le contrôle à effectuer avant de
  fermer ; ajout d’un lien dans le README.
- **Sources consultées** : aucune ; documentation interne du projet.
- **Fichiers modifiés** : `MEMENTO.md`, `README.md` et
  `docs/PROJECT_HISTORY.md`.
- **Vérifications** : contrôle du format Markdown et du diff Git.
- **Résultat** : mémento prêt à être publié sur `main`.

## 2026-08-08 22:39 CEST — commande d’aperçu Codespaces

- **Environnement** : GitHub Codespaces et local.
- **Demande** : préciser la commande permettant de servir le site correctement
  derrière le transfert de port Codespaces.
- **Travail effectué** : ajout de `--bind 0.0.0.0` aux commandes d’aperçu du
  README et au message affiché à l’ouverture du devcontainer.
- **Sources consultées** : aucune ; comportement vérifié directement dans le
  Codespace.
- **Fichiers modifiés** : `README.md`, `.devcontainer/devcontainer.json` et
  `docs/PROJECT_HISTORY.md`.
- **Vérifications** : validation JSON, contrôle du diff et de son format.
- **Résultat** : commande d’aperçu Codespaces corrigée et prête à publier.

## 2026-08-09 08:50 CEST — audit éditorial quotidien

- **Environnement** : local.
- **Demande** : effectuer la mise à jour quotidienne de Décrypter 2027.
- **Travail effectué** : recherche des faits publiés depuis l’édition du 8 août
  concernant les candidatures, les programmes, la campagne, les décisions
  judiciaires et les sondages. Aucun changement politique suffisamment nouveau
  et établi n’a été retenu. La date éditoriale générale passe au 9 août 2026 ;
  les fiches, sondages, scénarios et événements restent inchangés.
- **Sources consultées** : Commission des sondages, rubrique « 2027 -
  Présidentielle » ; LCP, recensement des candidats ; Le Monde, articles du
  8 août 2026 sur la campagne estivale de Gabriel Attal et les ingérences
  russes dans la campagne.
- **Fichiers modifiés** : `index.html` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : comparaison avec l’édition du 8 août, contrôle de la date,
  recherche web multi-source et `git diff --check`.
- **Résultat** : audit du 9 août consigné ; aucune donnée politique nouvelle à
  publier, date éditoriale actualisée.

## 2026-08-10 21:43 CEST — audit éditorial quotidien

- **Environnement** : local.
- **Demande** : effectuer la mise à jour quotidienne de Décrypter 2027.
- **Travail effectué** : recherche des faits publiés depuis l’édition du 9 août
  concernant les candidatures, les programmes, les meetings, les alliances,
  les décisions judiciaires et les sondages. Aucun changement politique nouveau
  et suffisamment établi n’a été retenu. La date éditoriale générale passe au
  10 août 2026 ; les fiches, sondages, scénarios et événements restent
  inchangés.
- **Sources consultées** : Commission des sondages, rubrique « 2027 -
  Présidentielle » ; LCP, recensement des candidats ; Le Monde, analyse du
  10 août 2026 sur le thème de l’expérience ; Le Parisien, annonce du 10 juillet
  concernant Ségolène Royal et la primaire socialiste.
- **Fichiers modifiés** : `index.html` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : comparaison avec l’édition du 9 août, contrôle de la date,
  recherche web multi-source et `git diff --check`.
- **Résultat** : audit du 10 août consigné ; aucune donnée politique nouvelle à
  publier, date éditoriale actualisée.

## 2026-08-10 21:55 CEST — réflexion sur la feuille de route

- **Environnement** : local.
- **Demande** : proposer des améliorations utiles pour Décrypter 2027.
- **Travail effectué** : analyse de l’architecture et définition de priorités :
  données éditoriales séparées du rendu, traçabilité par affirmation, état de
  fraîcheur des fiches, panorama plus complet des candidatures, historique des
  sondages, contrôles automatisés et publication simplifiée.
- **Sources consultées** : aucune ; analyse interne du produit et du dépôt.
- **Fichiers modifiés** : `docs/PROJECT_HISTORY.md` uniquement, pour consigner
  la session conformément aux règles du projet.
- **Vérifications** : cohérence avec `AGENTS.md`, la charte éditoriale et
  l’architecture statique sans dépendance.
- **Résultat** : recommandations formulées ; aucune amélioration fonctionnelle
  implémentée et aucun commit créé.

## 2026-08-10 22:05 CEST — lot 1, séparation des données

- **Environnement** : local.
- **Demande** : commencer la feuille de route par la séparation des données
  éditoriales et du code d’affichage.
- **Travail effectué** : extraction des candidats, sondages, événements et
  sources générales dans quatre fichiers sous `data/`. Adaptation de `app.js`
  pour consommer ces données, rendu dynamique de la bibliographie et mise à
  jour de la documentation d’architecture. Le chargement reste constitué de
  scripts classiques afin de préserver l’ouverture directe de `index.html`.
- **Sources consultées** : aucune nouvelle source politique ; refactorisation à
  contenu éditorial constant.
- **Fichiers modifiés** : `app.js`, `index.html`, `README.md`, `AGENTS.md`,
  `docs/PROJECT_HISTORY.md`, `data/candidates.js`, `data/polls.js`,
  `data/events.js` et `data/sources.js`.
- **Vérifications** : `node --check` sur les cinq scripts, `git diff --check`,
  rendu ordinateur et mobile, test via serveur HTTP et ouverture directe. Le
  DOM final contient 10 candidats, 7 sondages, 7 événements et 4 sources.
- **Résultat** : lot 1 terminé et prêt à valider ; aucun commit créé.

## 2026-08-10 22:18 CEST — lot 2, traçabilité des affirmations

- **Environnement** : local.
- **Demande** : réaliser le deuxième lot de la feuille de route, consacré à la
  traçabilité des statuts et des positions programmatiques.
- **Travail effectué** : transformation de `data/sources.js` en registre
  central de 26 références avec identifiant, éditeur, type, date de publication
  lorsqu'elle est disponible et date de vérification. Ajout, pour les dix
  profils, d'un niveau de maturité conforme à la charte, d'une date de
  vérification, de références de statut et de références pour chacun des six
  thèmes. Les liens numérotés sont affichés dans les fiches et le comparateur ;
  chaque fiche présente une bibliographie détaillée. Les formulations
  politiques existantes n'ont pas été réécrites au cours de ce lot.
- **Sources consultées** : sites et documents officiels du Rassemblement
  national, de Jean-Luc Mélenchon et de La France insoumise, de Gabriel Attal,
  d'Horizons, des Républicains, de Place publique, de François Ruffin, des
  Écologistes et de Reconquête ; Gouvernement français ; rapport Ipsos bva ;
  recensements de LCP et du Monde.
- **Fichiers modifiés** : `app.js`, `styles.css`, `README.md`,
  `data/candidates.js`, `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur les scripts modifiés,
  `git diff --check`, contrôle automatisé de l'unicité des 26 identifiants et
  des 60 relations thème-source, rendu HTTP sans erreur JavaScript, présence
  des 10 fiches et des références dans le comparateur, contrôles visuels
  ordinateur et mobile.
- **Résultat** : lot 2 terminé et prêt à valider ; aucun commit créé.

## 2026-08-10 22:28 CEST — lot 3, indicateurs de fraîcheur

- **Environnement** : local.
- **Demande** : réaliser le troisième lot de la feuille de route, consacré à la
  visibilité de la fraîcheur des fiches.
- **Travail effectué** : ajout d'un calcul automatique fondé sur `verifiedAt`
  avec trois états symétriques : « vérifié récemment » jusqu'à 7 jours, « à
  surveiller » de 8 à 30 jours et « à revérifier » au-delà. Ajout d'une synthèse
  des dix profils, d'un badge daté sur chaque carte et dans le comparateur,
  ainsi que d'un panneau détaillé dans les fiches avec le niveau de maturité.
  La date de contrôle de chaque référence apparaît désormais dans la
  bibliographie. Les seuils et leur portée sont documentés.
- **Sources consultées** : aucune nouvelle source politique ; utilisation des
  dates de vérification et du registre de sources constitués lors du lot 2.
- **Fichiers modifiés** : `app.js`, `index.html`, `styles.css`, `README.md`,
  `docs/EDITORIAL_POLICY.md` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur les scripts, validation des dates des
  10 profils et des 26 sources, `git diff --check`, rendu HTTP sans erreur
  JavaScript, contrôle des 10 badges de fiche et des deux badges du comparateur,
  contrôles visuels ordinateur et mobile.
- **Résultat** : lot 3 terminé et prêt à valider ; aucun commit créé.

## 2026-08-10 23:24 CEST — lot 4, panorama élargi des candidatures

- **Environnement** : local.
- **Demande** : réaliser le quatrième lot de la feuille de route en élargissant
  le panorama au-delà des dix fiches programmatiques.
- **Travail effectué** : remplacement de la liste de noms statique par 28
  profils structurés et datés : 16 candidatures déclarées, 4 candidatures sous
  condition, 6 personnalités pressenties et 2 retraits conservés comme tels.
  Chaque ligne précise le parti, la nature du statut, la date de vérification et
  un accès à la source. Les profils complémentaires ne sont pas ajoutés au
  comparateur tant que leurs six thèmes ne sont pas documentés.
- **Sources consultées** : LCP, recensement mis à jour le 10 juillet 2026 ; Le
  Monde, panorama mis à jour le 27 juillet 2026 ; PCF, préparation d'une
  candidature soumise au vote militant ; LCP et site de campagne de Bernard
  Cazeneuve ; sites de campagne et communiqués d'Anasse Kazib et Selma Labib ;
  articles de référence sur la primaire socialiste.
- **Fichiers modifiés** : `data/candidates.js`, `app.js`, `index.html`,
  `styles.css`, `README.md` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : validation JavaScript, contrôle des quatre groupes et des
  28 références de profil, rendu ordinateur et mobile, ouverture directe de
  `index.html`, contrôle HTTP et `git diff --check`.
- **Résultat** : lot 4 terminé ; panorama plus complet sans assimiler les
  déclarations à la liste officielle du Conseil constitutionnel.

## 2026-08-10 23:24 CEST — lot 5, historique comparable des sondages

- **Environnement** : local.
- **Demande** : réaliser le cinquième lot de la feuille de route en ajoutant une
  lecture historique des intentions de vote.
- **Travail effectué** : ajout de cinq vagues Ifop, de septembre 2025 à juillet
  2026, limitées à une même hypothèse de premier tour avec Édouard Philippe et
  Marine Le Pen. Six séries sont affichées sans lissage dans un graphique SVG,
  complété par les valeurs exactes, les dates de terrain et les tailles
  d'échantillon dans un tableau accessible. La méthodologie interdit désormais
  de relier des configurations incompatibles.
- **Sources consultées** : rapport Ifop de juillet 2026 « Les intentions de vote
  à l'élection présidentielle 2027 et l'opinion des Français après la
  déclaration de candidature de Marine Le Pen », comprenant le tableau
  comparatif des cinq vagues et leurs notices méthodologiques.
- **Fichiers modifiés** : `data/polls.js`, `data/sources.js`, `app.js`,
  `index.html`, `styles.css`, `README.md`, `docs/EDITORIAL_POLICY.md` et
  `docs/PROJECT_HISTORY.md`.
- **Vérifications** : validation JavaScript, contrôle de 5 vagues, 6 séries et
  30 points, source présente dans le registre, graphique doté d'un titre et
  d'une description, tableau accessible, rendu ordinateur et mobile, ouverture
  directe et HTTP, `git diff --check`.
- **Résultat** : lot 5 terminé ; historique prêt à publier avec les lots 2 à 4.

## 2026-08-12 21:51 CEST — veille quotidienne sans changement politique

- **Environnement** : local.
- **Demande** : effectuer la mise à jour quotidienne des actualités de la
  présidentielle française de 2027.
- **Travail effectué** : audit des informations publiées depuis l'édition du
  10 août sur les candidatures, programmes, alliances, faits de campagne,
  procédures judiciaires et sondages. Aucun élément nouveau suffisamment
  établi ne justifie de modifier les fiches, la chronologie ou les données de
  sondage. La date de l'édition a été portée au 12 août 2026. Les dates de
  vérification détaillées des profils et des sources restent au 10 août, cet
  audit transversal ne constituant pas une nouvelle vérification intégrale de
  chacune des fiches.
- **Sources consultées** : Commission des sondages, rubrique « 2027 -
  Présidentielle » ; pages présidentielles d'Ipsos bva, de l'Ifop et d'Elabe ;
  panorama des candidatures de LCP et du Monde ; actualités des candidats et
  formations politiques, dont le site de campagne de Gabriel Attal.
- **Fichiers modifiés** : `index.html` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : contrôle des publications datées des 11 et 12 août,
  validation JavaScript du site et `git diff --check`.
- **Résultat** : édition du 12 août prête à valider ; aucun changement
  politique ni nouveau sondage présidentiel retenu ; aucun commit créé.

## 2026-08-15 12:03 CEST — script d’installation Grok Build

- **Environnement** : local.
- **Demande** : créer un script d’installation rapide de Grok Build, sur le
  modèle de `.devcontainer/setup-codex.sh`.
- **Travail effectué** : ajout de `.devcontainer/setup-grok.sh`, qui installe
  Grok Build via l’installateur officiel xAI, réutilise un binaire déjà
  présent, saute la connexion si `~/.grok/auth.json` ou `XAI_API_KEY` existe,
  puis lance `grok login --device-auth` dans un environnement distant.
  Documentation mise à jour dans le README, le mémento, les consignes du
  dépôt, le message d’ouverture du Codespace et le `.gitignore`.
- **Sources consultées** : documentation officielle Grok Build
  (`https://x.ai/cli/install.sh`, `https://docs.x.ai/build/overview`,
  `https://x.ai/build`) et guide d’authentification local
  (`~/.grok/docs/user-guide/02-authentication.md`).
- **Fichiers modifiés** : `.devcontainer/setup-grok.sh`,
  `.devcontainer/devcontainer.json`, `.gitignore`, `README.md`, `AGENTS.md`,
  `MEMENTO.md` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `bash -n` sur les deux scripts d’installation,
  `jq empty .devcontainer/devcontainer.json` et `git diff --check`.
- **Résultat** : prêt à valider ; aucun commit créé.

## 2026-08-15 12:05 CEST — connexion Grok par device-auth par défaut

- **Environnement** : local.
- **Demande** : faire de `grok login --device-auth` le mode de connexion par
  défaut du script d’installation.
- **Travail effectué** : le script `.devcontainer/setup-grok.sh` conserve
  `--device-auth` comme défaut et accepte `--oauth` pour une connexion
  navigateur locale. Documentation du README et du mémento alignée.
- **Sources consultées** : `grok login --help` (`--device-auth`, alias
  `--device-code` ; `--oauth` pour le navigateur).
- **Fichiers modifiés** : `.devcontainer/setup-grok.sh`, `README.md`,
  `MEMENTO.md` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `bash -n .devcontainer/setup-grok.sh` et
  `git diff --check`.
- **Résultat** : prêt à valider ; aucun commit créé.

## 2026-08-15 12:09 CEST — mise à jour candidats et actualité

- **Environnement** : local.
- **Demande** : mettre à jour les candidatures et l’actualité depuis l’édition
  du 12 août 2026.
- **Travail effectué** : audit sourcé des candidatures, programmes, alliances,
  faits de campagne, procédures judiciaires et sondages. Aucune nouvelle
  déclaration majeure ni nouveau sondage d’intentions de vote comparable n’a
  été retenu. Intégration des faits établis : réforme institutionnelle d’Attal
  (2 août), appel de François Bayrou à une primaire du centre (10 août),
  affichage des proches de François Hollande (12 août), débat de la REF
  annoncé pour le 27 août, et précisions sur la primaire socialiste encore
  non datée officiellement. L’édition passe au 15 août 2026. Les dates
  `verifiedAt` des neuf autres fiches principales restent au 10 août : cet
  audit n’a pas rouvert l’ensemble de leurs six thèmes.
- **Sources consultées** : Commission des sondages (notices août 2026 :
  YouGov/HuffPost et Cluster17/Le Point, baromètres et non IV de premier
  tour) ; LCP, recensement des candidats (mise à jour 10 juillet) ; Le Monde,
  12–13 août, tentation d’un candidat unique du bloc central ; franceinfo,
  primaire PS (4 août) et appel de Bayrou (10 août) ; site de campagne
  d’Attal et entretien JDD du 2 août ; Libération, Le Parisien et Sud Ouest,
  affichage Hollande du 12 août ; TF1 Info, débat REF/LCI du 27 août.
- **Fichiers modifiés** : `index.html`, `data/candidates.js`,
  `data/events.js`, `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur les scripts, contrôle d’unicité des
  32 identifiants de sources et des relations thème-source, `git diff --check`.
- **Résultat** : édition du 15 août prête à valider ; aucun commit créé.

## 2026-08-15 12:19 CEST — favicon au drapeau français

- **Environnement** : local.
- **Demande** : ajouter un favicon, par exemple un drapeau français.
- **Travail effectué** : ajout d’un tricolore (bleu officiel `#002395`, blanc,
  rouge `#ED2939`) en SVG, ICO 16/32 px et icône Apple 180 px, puis liaison
  dans `index.html`.
- **Sources consultées** : aucune source politique ; couleurs du drapeau
  utilisées par les institutions.
- **Fichiers modifiés** : `favicon.svg`, `favicon.ico`,
  `apple-touch-icon.png`, `index.html` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : contrôle visuel du PNG généré et des balises
  `rel="icon"` dans l’en-tête.
- **Résultat** : prêt à valider ; aucun commit créé.

## 2026-08-18 21:50 CEST — mise à jour candidats et actualité

- **Environnement** : Codespace / Grok Build.
- **Demande** : mise à jour des données depuis l’édition du 15 août 2026.
- **Travail effectué** : audit sourcé des candidatures, alliances, faits de
  campagne et sondages. Intégration du fait établi du 17 août : Gérald
  Darmanin annonce qu’il ne sera pas candidat et soutient Édouard Philippe ;
  bascule de sa fiche panorama vers les retraits, ajout d’un événement de
  chronologie et d’une source franceinfo. Aucun nouveau sondage d’intentions
  de vote comparable retenu (notices d’août de la Commission des sondages :
  baromètres YouGov/HuffPost et Cluster17/Le Point, non IV de premier tour).
  Les tensions internes écologistes (critiques de Sandrine Rousseau envers
  Marine Tondelier) et l’enquête du parquet de Paris sur des soupçons
  d’ingérence visant Philippe et Attal sont notées en veille, sans
  modification des fiches programmatiques. L’édition passe au 18 août 2026.
  Les dates `verifiedAt` des dix fiches principales restent inchangées : cet
  audit n’a pas rouvert l’ensemble de leurs six thèmes.
- **Sources consultées** : Commission des sondages (thème « 2027 -
  Présidentielle ») ; franceinfo (ralliement Darmanin–Philippe, 18 août) ;
  La Voix du Nord / Les Échos / Libération (même annonce du 17 août) ;
  LCP et panoramas de candidatures ; pages présidentielles Ipsos, Ifop et
  Elabe.
- **Fichiers modifiés** : `index.html`, `data/candidates.js`,
  `data/events.js`, `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur les scripts, unicité de 33
  identifiants de sources et relations sourceIds, `git diff --check`,
  serveur local HTTP et contrôle du contenu servi (édition, Darmanin en
  retraits, événement du 17 août). Pas d’outil navigateur disponible pour un
  parcours cliquable ; vérification par HTTP et simulation du regroupement
  panorama.
- **Résultat** : édition du 18 août prête à valider ; aucun commit créé.

## 2026-08-21 10:05 CEST — mise à jour candidats et actualité

- **Environnement** : Codespace / Grok Build.
- **Demande** : mise à jour des données depuis l’édition du 18 août 2026.
- **Travail effectué** : audit sourcé des candidatures, propositions et
  calendrier de campagne. Intégration des faits établis : candidature de
  Francis Lalanne (19 août, France Libre), avec mention de la fin
  d’inéligibilité mi-octobre ; propositions d’Édouard Philippe sur Mayotte
  (20 août : suspension d’asile, droit du sol et immigration familiale) ;
  officialisation pressentie de Raphaël Glucksmann le 23 août au 20 Heures
  de TF1, sans bascule du statut (reste « Pressenti » jusqu’à déclaration
  publique). Ajout du débat Hollande–Philippe du 29 août à Sens. Mise à
  jour du bandeau et des cartes d’analyse (ralliement Darmanin, attente
  Glucksmann). Aucun nouveau sondage d’intentions de vote comparable retenu
  (notices d’août de la Commission des sondages : baromètres YouGov/HuffPost
  et Cluster17/Le Point, non IV de premier tour). L’édition passe au
  21 août 2026. Les `verifiedAt` de Philippe et Glucksmann passent au
  21 août ; les huit autres fiches principales restent inchangées sur
  l’ensemble de leurs thèmes.
- **Sources consultées** : Commission des sondages (thème « 2027 -
  Présidentielle ») ; franceinfo et Le Figaro/AFP (Lalanne, 19 août) ;
  LCP (propositions Philippe–Mayotte, 20 août) ; L’Indépendant, Le Parisien
  et L’Opinion repris via L’Indépendant (annonce Glucksmann attendue le
  23 août) ; TF1 Info / Medef (REF du 27 août, déjà en chronologie) ;
  ICI Auxerre / Laboratoire de la République (débat Sens du 29 août).
- **Fichiers modifiés** : `index.html`, `data/candidates.js`,
  `data/events.js`, `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur les scripts (binaire Node portable,
  `node` système absent), unicité de 37 identifiants de sources et relations
  sourceIds, `git diff --check`, serveur local HTTP et contrôle du contenu
  servi (édition du 21 août, Lalanne en déclarés, événements 19–29 août).
  Pas d’outil navigateur MCP pour un parcours cliquable ; vérification par
  HTTP.
- **Résultat** : édition du 21 août prête à valider ; aucun commit créé.

## 2026-08-21 10:08 CEST — documentation Grok Build dans le README

- **Environnement** : Codespace / Grok Build.
- **Demande** : compléter le README pour Grok Build, comme pour Codex.
- **Travail effectué** : alignement de la sous-section d’installation Grok
  Build sur le schéma Codex ; ajout d’une routine quotidienne symétrique
  (`setup-grok.sh`, `grok`, `grok --continue`, `grok --resume`) ; extension
  du journal de session et du prompt quotidien aux deux outils.
- **Sources consultées** : aucune source politique ; aide CLI `grok --help`.
- **Fichiers modifiés** : `README.md` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : contrôle des titres et commandes dans le README.
- **Résultat** : prêt à valider ; aucun commit créé.

## 2026-08-21 10:12 CEST — bascule du devcontainer vers Ubuntu 24.04

- **Environnement** : Codespace / Grok Build.
- **Demande** : sauvegarder le `devcontainer.json` actuel et passer à Ubuntu
  24.04.
- **Travail effectué** : copie de la configuration Bookworm dans
  `.devcontainer/devcontainer.bookworm.json` ; remplacement de l’image active
  par `mcr.microsoft.com/devcontainers/base:ubuntu-24.04` (Python 3.12
  système, sans feature Python) ; mise à jour du README.
- **Sources consultées** : catalogue d’images Microsoft Dev Containers
  (`base:ubuntu-24.04` / `noble`).
- **Fichiers modifiés** : `.devcontainer/devcontainer.json`,
  `.devcontainer/devcontainer.bookworm.json`, `README.md` et
  `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `jq empty` sur les deux JSON,
  `bash -n` sur `setup-codex.sh` et `setup-grok.sh`.
- **Résultat** : prêt à valider ; aucun commit créé. Un rebuild du Codespace
  est nécessaire pour appliquer l’image Ubuntu.

## 2026-08-26 20:20 CEST — mise à jour éditoriale post-rentrée

- **Environnement** : poste local / Grok Build.
- **Demande** : mise à jour complète après plusieurs jours d’actualité.
- **Travail effectué** : bascule de Raphaël Glucksmann de « Pressenti » à
  « Déclaré » (annonce TF1 du 23 août) avec propositions actualisées
  (salaires nets / méga-héritages, école, urgence écologique) ; intégration
  du soutien de Yannick Jadot (24 août) ; ratification des modalités de la
  primaire PS–Place publique (25 août : 9-10 et 16-17 octobre, cotisation
  15 €) ; participation de la GRS d’Emmanuel Maurel (26 août) ; mise à jour
  du panorama (Royal en déclarée à la primaire, notes Brun/Guedj/Faure) ;
  remplacement des fourchettes Ipsos de juin par le baromètre Toluna Harris
  Interactive pour M6/RTL (terrains 18-19 août) sur les barres et les scores
  des fiches ; conservation de la série historique Ifop comparable ;
  bandeau, cartes d’analyse et chronologie mis à jour ; édition au
  26 août 2026.
- **Sources consultées** : franceinfo, TF1 Info et LCP (candidature
  Glucksmann, 23 août) ; franceinfo (Jadot, 24 août) ; franceinfo / AFP
  (modalités primaire, 25 août) ; Le Monde / AFP (GRS, 26 août) ; rapport
  Toluna Harris Interactive Vague 4 M6/RTL (18-19 août 2026).
- **Fichiers modifiés** : `index.html`, `app.js`, `data/candidates.js`,
  `data/events.js`, `data/polls.js`, `data/sources.js` et
  `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` (binaire Node portable) sur les
  scripts ; unicité de 44 identifiants de sources et relations sourceIds ;
  `git diff --check` ; serveur local HTTP ; captures Chrome headless
  desktop (1440×900) et mobile (390×844) ; DOM vérifié (édition, barres
  Harris, statut Déclaré de Glucksmann, chronologie 23–26 août, panorama
  Maurel). Pas d’outil navigateur MCP interactif ; parcours cliquable
  non exercé au-delà du rendu headless.
- **Résultat** : édition du 26 août prête à valider ; aucun commit créé.

## 2026-08-29 13:48 CEST — mise à jour post-débat REF (Medef)

- **Environnement** : poste local / Grok Build.
- **Demande** : mise à jour détaillée autour du premier débat télévisé
  des candidats (débat REF du 27 août) ; le débat Hollande–Philippe de
  Sens (29 août) est laissé en « À venir ».
- **Travail effectué** : chronologie actualisée (événement REF passé,
  participants et thèmes) ; bandeau et cartes d’analyse recentrés sur la
  dette et la concurrence Attal–Philippe ; positions économiques des sept
  participants mises à jour à partir des annonces du débat (125 Md€ Le Pen,
  annulation dette BCE Mélenchon, trajectoire Attal 2032/2037, retraites
  et Dutreil, SMIC 2 000 € Tondelier, etc.) ; édition au 29 août 2026 ;
  trois sources ajoutées (franceinfo, Le Figaro, Affiches Parisiennes).
- **Sources consultées** : franceinfo (compte rendu du 27–28 août) ;
  Le Figaro (plan 125 Md€) ; Affiches Parisiennes / mesinfos ; Politico,
  Financial Times, BFMTV et France Inter pour recoupement ; LCI/Medef
  (format et participants).
- **Fichiers modifiés** : `index.html`, `data/events.js`,
  `data/candidates.js`, `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur les scripts ; 47 identifiants de
  sources uniques et relations `sourceIds` valides ; serveur HTTP local ;
  captures Chrome headless desktop (1440×900) et mobile (390×844) ; DOM
  vérifié (édition du 29 août, chronologie REF, cartes d’analyse,
  comparateur Mélenchon/Retailleau avec propositions REF). Pas d’outil
  navigateur MCP interactif ; parcours cliquable non exercé au-delà du
  rendu headless.
- **Résultat** : édition du 29 août centrée sur le débat REF, prête à
  valider ; aucun commit créé.

## 2026-09-01 04:25 UTC — script de mise à jour cron

- **Environnement** : poste local / Grok Build.
- **Demande** : placer dans le dépôt un script pour lancer automatiquement
  la mise à jour éditoriale via Grok (headless) les lundi, mercredi et
  vendredi, avec commit et push.
- **Travail effectué** : ajout de `scripts/auto-update.sh` (pull, verrou
  flock, prompt d’audit éditorial, `grok -p --always-approve`, journaux
  dans `~/logs/decrypter-2027/`) ; documentation courte dans le README.
- **Sources consultées** : documentation Grok headless
  (`~/.grok/docs/user-guide/14-headless-mode.md`) ; aucune source politique.
- **Fichiers modifiés** : `scripts/auto-update.sh`, `README.md`,
  `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `bash -n scripts/auto-update.sh` ; script rendu
  exécutable (`chmod +x`).
- **Résultat** : script prêt ; crontab à installer manuellement côté machine
  (`0 9 * * 1,3,5 …/scripts/auto-update.sh`).

## 2026-09-01 06:30 CEST — mise à jour automatique cron

- **Environnement** : cron / Grok headless.
- **Demande** : mise à jour automatique de Décrypter 2027 (audit sourcé depuis
  l’édition du 29 août 2026, commit et push sur `main`).
- **Travail effectué** : audit des candidatures, alliances, faits de campagne et
  sondages depuis le 29 août. Intégration des faits établis : débat
  Hollande–Philippe tenu à Sens le 29 août (redressement, fiscalité ; Hollande
  hors primaire, décision éventuelle renvoyée à décembre) ; candidature
  d’Olivier Faure à la primaire sociale-démocrate officialisée le 30 août au
  20 Heures de TF1 (cinq candidats déclarés : Glucksmann, Faure, Brun, Guedj,
  Royal) ; remplacement des fourchettes Toluna Harris (18-19 août) par le
  baromètre Elabe pour BFMTV / La Tribune Dimanche (terrain 26–28 août,
  1 378 inscrits) sur les barres et les scores des fiches ; conservation de la
  série historique Ifop comparable ; bandeau, cartes d’analyse et chronologie
  mis à jour ; échelle des barres de sondage rendue dynamique dans `app.js` ;
  édition au 1er septembre 2026. Les `verifiedAt` de Philippe, Glucksmann,
  Faure (panorama) et Hollande (panorama) passent au 1er septembre ; les autres
  fiches principales conservent leur date de contrôle thématique du 29 août.
  Appel de Laurent Wauquiez à une primaire de droite (30 août) noté en veille,
  sans modification de la fiche Retailleau (déjà désigné par LR).
- **Sources consultées** : rapport Elabe PDF (août 2026) et page institut ;
  franceinfo (Faure, 30 août) ; Ouest-France et LCP (débat Sens, 29 août) ;
  Le Parisien, BFMTV, RTL, Le Figaro pour recoupement ; Commission des
  sondages / agrégateurs pour vérifier l’absence d’autre vague IV postérieure
  à Elabe au 1er septembre.
- **Fichiers modifiés** : `index.html`, `app.js`, `data/candidates.js`,
  `data/events.js`, `data/polls.js`, `data/sources.js` et
  `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  51 identifiants de sources uniques et relations `sourceIds` valides ;
  `git diff --check` ; serveur HTTP local et contrôle du HTML servi (édition,
  Elabe, Faure, Sens). Pas d’outil navigateur MCP ni Chrome headless ;
  vérification par HTTP et simulation Node du rendu des barres, de la
  chronologie et du panorama.
- **Résultat** : édition du 1er septembre prête ; commit et push sur `main`.

## 2026-09-03 04:35 UTC — correctif cron git SSH

- **Environnement** : poste local / Grok Build.
- **Demande** : diagnostiquer l’échec apparent de la crontask décrypter
  d’hier (mercredi 2 septembre).
- **Travail effectué** : constat que cron a bien lancé
  `scripts/auto-update.sh` à 09:00 UTC le 2 septembre, mais le script
  a quitté immédiatement sur `git pull` (`Permission denied (publickey)`),
  faute d’agent SSH en cron (clé `~/.ssh/scaleway` protégée par passphrase).
  La sortie a été jetée (`No MTA installed`). Correctifs : clé deploy
  ed25519 sans passphrase `~/.ssh/decrypter-2027_deploy` (hors dépôt),
  `GIT_SSH_COMMAND` dans le script, journalisation des échecs précoces
  dans `~/logs/decrypter-2027/cron.log`, doc README mise à jour.
- **Sources consultées** : `/var/log/syslog` (entrée CRON du 2026-09-02
  09:00) ; aucune source politique.
- **Fichiers modifiés** : `scripts/auto-update.sh`, `README.md`,
  `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `bash -n scripts/auto-update.sh` ; `git pull` et
  `git push --dry-run` en environnement type cron avec la clé deploy.
- **Résultat** : auth GitHub OK pour le repo ; prochaine exécution cron
  (vendredi 9h) devrait passer le pull. Mise à jour éditoriale du 2
  septembre non rejouée dans cette session.

## 2026-09-03 04:45 UTC — mise à jour automatique cron

- **Environnement** : cron / Grok headless.
- **Demande** : mise à jour automatique de Décrypter 2027 (audit sourcé depuis
  l’édition du 1er septembre 2026, commit et push sur `main`).
- **Travail effectué** : audit des candidatures, alliances, faits de campagne et
  sondages depuis le 1er septembre. Aucun nouveau baromètre d’intentions de vote
  postérieur à Elabe (26–28 août) identifié. Intégration des faits établis :
  débat sur une primaire de la droite et du centre (Philippe refuse à Châlons ;
  Attal et Retailleau se disent prêts à l’affronter ; pression Wauquiez/Morin) ;
  précisions de Glucksmann sur l’école à la rentrée (salaires enseignants,
  effectifs, mixité conditionnant les subventions au privé sous contrat) ;
  calendrier du vote PCF du 6 septembre pour l’investiture Roussel. Édition au
  3 septembre 2026. Les `verifiedAt` d’Attal, Philippe, Retailleau et Glucksmann,
  ainsi que la fiche panorama Roussel, passent au 3 septembre. Quatre sources
  ajoutées.
- **Sources consultées** : franceinfo (primaire droite/centre, 3 sept.) ;
  La Croix et Le Nouvel Obs (école / Glucksmann, 1er–2 sept.) ; L’Humanité
  (calendrier Roussel) ; SP2027 / pages instituts pour confirmer l’absence de
  vague post-Elabe ; Les Echos et Ouest-France pour recoupement.
- **Fichiers modifiés** : `index.html`, `data/candidates.js`, `data/events.js`,
  `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  55 identifiants de sources uniques et relations `sourceIds` valides ;
  `git diff --check` ; serveur HTTP local et contrôle du HTML/JS servi (édition,
  carte d’analyse, chronologie, fiches). Pas d’outil navigateur MCP ni Chrome
  headless disponibles ; vérification par HTTP.
- **Résultat** : édition du 3 septembre prête ; commit et push sur `main`.

## 2026-09-04 09:05 UTC — mise à jour automatique cron

- **Environnement** : cron / Grok headless.
- **Demande** : mise à jour automatique de Décrypter 2027 (audit sourcé depuis
  l’édition du 3 septembre 2026, commit et push sur `main`).
- **Travail effectué** : audit des candidatures, alliances, faits de campagne et
  sondages depuis le 3 septembre. Aucun nouveau baromètre d’intentions de vote
  postérieur à Elabe (26–28 août) identifié. Intégration des faits établis :
  candidature d’Emmanuel Maurel (GRS) à la primaire sociale-démocrate
  (franceinfo, 4 septembre) ; vote PCF du 3 au 6 septembre sur l’investiture
  Roussel (proclamation TF1 attendue) ; Zemmour fixe une annonce de candidature
  « avant décembre » à Châlons ; Lisnard annonce 500 promesses de parrainages ;
  RN « plus de 400 » parrainages selon Aliot ; Tondelier réaffirme l’appel à
  l’union. Édition au 4 septembre 2026. Les `verifiedAt` de Glucksmann,
  Tondelier, Zemmour, Maurel, Roussel et Lisnard passent au 4 septembre. Sept
  sources ajoutées.
- **Sources consultées** : franceinfo (Maurel, 4 sept. ; Tondelier, 2 sept.) ;
  LCP (vote Roussel, 3 sept.) ; Ouest-France / AFP et BFMTV (Zemmour, 3 sept.) ;
  Le Parisien (Lisnard, 2 sept.) ; Le Figaro / AFP (parrainages RN, 3 sept.) ;
  SP2027 / pages instituts pour confirmer l’absence de vague post-Elabe.
- **Fichiers modifiés** : `index.html`, `data/candidates.js`, `data/events.js`,
  `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  62 identifiants de sources uniques et relations `sourceIds` valides ;
  `git diff --check` ; serveur HTTP local et contrôle du HTML/JS servi (édition,
  ticker, carte d’analyse, chronologie, fiches). Pas d’outil navigateur MCP ni
  Chrome headless disponibles ; vérification par HTTP.
- **Résultat** : édition du 4 septembre prête ; commit et push sur `main`.

## 2026-09-07 09:15 UTC — mise à jour automatique cron

- **Environnement** : cron / Grok headless.
- **Demande** : mise à jour automatique de Décrypter 2027 (audit sourcé depuis
  l’édition du 4 septembre 2026, commit et push sur `main`).
- **Travail effectué** : audit des candidatures, alliances, faits de campagne et
  sondages depuis le 4 septembre. Intégration des faits établis : Fabien Roussel
  officialise sa candidature PCF le 6 septembre sur TF1 après un vote militant
  à 72 % ; Ségolène Royal affirme le 6 septembre disposer des parrainages pour
  la primaire ; Fabien Verdier (2–3 septembre) entre dans le panorama de la
  primaire ; remplacement des fourchettes Elabe par Ipsos bva-CESI pour
  Le Parisien (terrain 31 août–2 septembre, rapport complet). Édition au
  7 septembre 2026. Les `verifiedAt` de Glucksmann, Royal, Verdier et Roussel
  passent au 7 septembre. Scores des fiches principales alignés sur Ipsos.
  Quatre sources ajoutées.
- **Sources consultées** : rapport Ipsos PDF (5 sept.) et page institut ;
  LCP et Reuters (Roussel, 6 sept.) ; Le Figaro / AFP (Royal, 6 sept.) ;
  franceinfo (Verdier, 3 sept.) ; TF1 Info ; Wikipedia / SP2027 pour
  recoupement OpinionWay 2–3 sept. (non retenu comme source primaire faute
  de rapport institut directement exploité ici).
- **Fichiers modifiés** : `index.html`, `data/candidates.js`, `data/polls.js`,
  `data/events.js`, `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  66 identifiants de sources uniques et relations `sourceIds` valides ;
  `git diff --check` ; serveur HTTP local et contrôle du HTML/JS servi (édition,
  ticker, carte Ipsos, analyse gauche, chronologie, fiches). Pas d’outil
  navigateur MCP ni Chrome headless disponibles ; vérification par HTTP.
- **Résultat** : édition du 7 septembre prête ; commit et push sur `main`.

## 2026-09-09 09:05 UTC — mise à jour automatique cron

- **Environnement** : cron / Grok headless.
- **Demande** : mise à jour automatique de Décrypter 2027 (audit sourcé depuis
  l’édition du 7 septembre 2026, commit et push sur `main`).
- **Travail effectué** : audit des candidatures, alliances, faits de campagne et
  sondages depuis le 7 septembre. Aucun baromètre d’intentions de vote postérieur
  à Ipsos (5 septembre) retenu pour remplacer les fourchettes affichées (SP2027
  confirme Ipsos comme dernière vague de référence ; Cluster17 / Le Point du
  7 septembre non substitué faute de convergence avec les autres instituts et
  pour conserver la série Ipsos déjà sourcée). Intégration des faits établis du
  8 septembre : Faure relance une primaire élargie « de Ruffin à Glucksmann »,
  Ruffin dit oui, Glucksmann refuse de « changer les règles en cours de jeu » ;
  Philippe propose un comité de la droite et du centre vers la Toussaint,
  Retailleau refuse d’emblée ; Philippe doit quitter la présidence d’Horizons
  le 1er octobre. Édition au 9 septembre 2026. Les `verifiedAt` de Philippe,
  Retailleau, Glucksmann, Ruffin, Faure et Lisnard passent au 9 septembre.
  Quatre sources ajoutées.
- **Sources consultées** : LCP et Le Monde (Glucksmann / Ruffin, 8 sept.) ;
  BFMTV et Le Figaro (Philippe / Retailleau, 8–9 sept.) ; SP2027 et pages
  Ipsos / Cluster17 pour l’état des sondages ; franceinfo pour recoupement.
- **Fichiers modifiés** : `index.html`, `data/candidates.js`, `data/events.js`,
  `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  70 identifiants de sources uniques et relations `sourceIds` valides ;
  `git diff --check` ; serveur HTTP local et contrôle du HTML/JS servi (édition,
  ticker, cartes d’analyse, chronologie). Pas d’outil navigateur MCP disponible ;
  vérification par HTTP.
- **Résultat** : édition du 9 septembre prête ; commit et push sur `main`.

## 2026-09-11 09:05 UTC — mise à jour automatique cron

- **Environnement** : cron / Grok headless.
- **Demande** : mise à jour automatique de Décrypter 2027 (audit sourcé depuis
  l’édition du 9 septembre 2026, commit et push sur `main`).
- **Travail effectué** : audit des candidatures, alliances, faits de campagne et
  sondages depuis le 9 septembre. Remplacement des fourchettes Ipsos par le
  baromètre OpinionWay PrésiTrack pour Les Echos / Radio Classique (terrain
  8–9 septembre, 948 inscrits, notice Commission des sondages) : Le Pen à 34 %
  dans les trois hypothèses ; Philippe 15–19 % ; Mélenchon 15 % ; Glucksmann
  9–12 % ; Attal 8–14 % ; Retailleau 8–12 %. Intégration des faits établis :
  Odoxa-Backbone pour Le Figaro (8–9 septembre) — 70 % des sympathisants de
  droite et du centre favorables à une primaire ; Retailleau annonce le
  8 septembre vouloir supprimer le droit du sol par référendum ; Ruffin, le
  9 septembre sur RTL, tance Glucksmann (« peur des électeurs ») tout en se
  disant toujours prêt. Édition au 11 septembre 2026. Les `verifiedAt` des
  fiches principales concernées et plusieurs entrées du panorama passent au
  11 septembre. Cinq sources ajoutées. La série historique Ifop comparable est
  conservée. Cluster17 / Verian de stature non substitués aux IV affichées.
- **Sources consultées** : notice OpinionWay PDF (Commission des sondages,
  10 sept.) ; notice Odoxa PDF (9 sept.) ; Le Monde / AFP (Retailleau droit du
  sol, 8 sept.) ; Le Parisien (Ruffin RTL, 9 sept.) ; BFMTV et Le Figaro pour
  recoupement Odoxa ; Wikipedia / SP2027 pour recoupement des scores ; Les Echos
  (accès paywall partiel) pour le contexte PrésiTrack.
- **Fichiers modifiés** : `index.html`, `data/candidates.js`, `data/polls.js`,
  `data/events.js`, `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  contrôle des identifiants de sources et relations `sourceIds` ; `git diff
  --check` ; serveur HTTP local et contrôle du HTML/JS servi (édition, ticker,
  carte OpinionWay, chronologie). Pas d’outil navigateur MCP disponible ;
  vérification par HTTP.
- **Résultat** : édition du 11 septembre prête ; commit et push sur `main`.

## 2026-09-14 09:15 UTC — mise à jour automatique cron

- **Environnement** : cron / Grok headless.
- **Demande** : mise à jour automatique de Décrypter 2027 (audit sourcé depuis
  l’édition du 11 septembre 2026, commit et push sur `main`).
- **Travail effectué** : audit des candidatures, alliances, faits de campagne et
  sondages depuis le 11 septembre. Remplacement des fourchettes OpinionWay par
  l’Enquête électorale française Ipsos bva-CESI pour Le Monde / Cevipof /
  Fondation Jean-Jaurès / Institut Montaigne (terrain 3–9 septembre, 13 060
  inscrits, notice Commission des sondages du 13 septembre) : Le Pen 33–35 % ;
  Philippe 14–21 % ; Mélenchon 15,5–17 % (second tour dans quatre scénarios sur
  six) ; Glucksmann 11,5–13,5 % ; Attal 6–15,5 % ; Retailleau 7–10,5 %.
  Intégration des faits établis : meetings Mélenchon–Roussel à la Fête de
  l’Humanité (12 septembre) ; Mélenchon plaide le blocage des marges et une
  échelle mobile des salaires ; trois débats télévisés de la primaire
  sociale-démocrate annoncés (LCI 23 septembre, France 2 / France Inter
  1er octobre, puis BFMTV). Édition au 14 septembre 2026. Les `verifiedAt` des
  fiches principales concernées et de Roussel / Faure (panorama) passent au
  14 septembre. Cinq sources ajoutées. La série historique Ifop comparable est
  conservée. Vague Toluna Harris Interactive (8–10 septembre, notice du
  14 septembre) recensée mais non substituée à l’EEM Ipsos (échantillon plus
  large et rapport institut exploité ici).
- **Sources consultées** : notice Ipsos EEM PDF (Commission des sondages,
  13 sept.) et page Ipsos ; franceinfo (Mélenchon Fête de l’Huma, 13 sept.) ;
  LCP (duel Mélenchon–Roussel, 12 sept.) ; 20 Minutes (trois débats, 10 sept.) ;
  registre Commission des sondages (Toluna Harris, OpinionWay CNews) ; Le
  Parisien pour recoupement de la vague Ipsos.
- **Fichiers modifiés** : `index.html`, `data/candidates.js`, `data/polls.js`,
  `data/events.js`, `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  80 identifiants de sources uniques et relations `sourceIds` valides ;
  `git diff --check` ; serveur HTTP local et contrôle du HTML/JS servi (édition,
  ticker, carte Ipsos EEM, chronologie). Pas d’outil navigateur MCP ni Chrome
  headless disponibles ; vérification par HTTP.
- **Résultat** : édition du 14 septembre prête ; commit et push sur `main`.

## 2026-09-16 09:05 UTC — mise à jour automatique cron

- **Environnement** : cron / Grok headless.
- **Demande** : mise à jour automatique de Décrypter 2027 (audit sourcé depuis
  l’édition du 14 septembre 2026, commit et push sur `main`).
- **Travail effectué** : audit des candidatures, alliances, faits de campagne et
  sondages depuis le 14 septembre. Aucun baromètre d’intentions de vote
  postérieur à l’Ipsos EEM (3–9 septembre, notice du 13 septembre) retenu pour
  remplacer les fourchettes affichées (SP2027 confirme l’absence de vague plus
  récente d’IV comparable). Intégration des faits établis du 15–16 septembre :
  clôture des dépôts à la primaire sociale-démocrate ; validation de cinq
  candidatures (Faure, Glucksmann, Guedj, Maurel, Royal) ; suspension à titre
  conservatoire de Philippe Brun au PS pour accusations de violence, avec sa
  réponse publique (il dit ignorer les faits) ; Fabien Verdier écarté faute de
  parrainages ; débat BFMTV daté au 4 octobre ; Ruffin constate une « fin de
  partie » hors du scrutin. Édition au 16 septembre 2026. Les `verifiedAt` de
  Glucksmann, Ruffin et des entrées du panorama concernées passent au
  16 septembre. Trois sources ajoutées. La série historique Ifop comparable est
  conservée.
- **Sources consultées** : LCP (ligne de départ de la primaire, 16 sept.) ;
  Le Monde (suspension Brun, 16 sept.) ; BFMTV (réaction Brun, 16 sept.) ;
  page Ipsos EEM et SP2027 pour l’état des sondages ; Wikipedia / Commission
  des sondages pour recoupement (aucune nouvelle notice IV postérieure retenue).
- **Fichiers modifiés** : `index.html`, `data/candidates.js`, `data/events.js`,
  `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  83 identifiants de sources uniques et relations `sourceIds` valides ;
  `git diff --check` ; serveur HTTP local et contrôle du HTML/JS servi (édition,
  ticker, carte gauche, chronologie, panorama Brun/Verdier). Pas d’outil
  navigateur MCP ni Chrome headless disponibles ; vérification par HTTP.
- **Résultat** : édition du 16 septembre prête ; commit et push sur `main`.

## 2026-09-18 09:05 UTC — mise à jour automatique cron

- **Environnement** : cron / Grok headless.
- **Demande** : mise à jour automatique de Décrypter 2027 (audit sourcé depuis
  l’édition du 16 septembre 2026, commit et push sur `main`).
- **Travail effectué** : audit des candidatures, programmes, alliances, faits de
  campagne et sondages depuis le 16 septembre. Aucun baromètre d’intentions de
  vote postérieur à l’Ipsos EEM (3–9 septembre, notice du 13 septembre) retenu
  pour remplacer les fourchettes affichées (SP2027 et registre Commission des
  sondages : notices thématiques Odoxa/Elabe/CSA des 15–17 septembre, sans IV
  comparable plus récente). Intégration des faits établis du 17–18 septembre :
  Philippe présente aux Ponts-de-Cé une « politique de sécurité climatique »
  (fonds d’adaptation de 2 Md€/an, Canadairs français, écologie « compatible
  avec le capitalisme ») ; Attal plaide à Reims des « États-Unis d’Europe » via
  un noyau volontaire ; Tondelier dévoile à Arcueil un plan « à hauteur
  d’enfant » ; Le Pen rencontre des sinistrés au Porge. Édition au
  18 septembre 2026. Les `verifiedAt` de Le Pen, Attal, Philippe et Tondelier
  passent au 18 septembre. Cinq sources ajoutées. La série historique Ifop
  comparable est conservée.
- **Sources consultées** : franceinfo (Philippe climat, Attal Europe,
  Tondelier enfance, 17 sept.) ; Les Echos (Philippe climat, 17–18 sept.) ;
  Le Monde (Le Pen au Porge, 18 sept.) ; page Ipsos EEM et SP2027 pour l’état
  des sondages ; Commission des sondages (notices 10262–10267) pour recoupement.
- **Fichiers modifiés** : `index.html`, `data/candidates.js`, `data/events.js`,
  `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  88 identifiants de sources uniques et relations `sourceIds` valides ;
  `git diff --check` ; serveur HTTP local et contrôle du HTML/JS servi (édition,
  ticker, cartes climat/Europe, chronologie). Pas d’outil navigateur MCP ni
  Chrome headless disponibles ; vérification par HTTP.
- **Résultat** : édition du 18 septembre prête ; commit et push sur `main`.

## 2026-09-25 17:55 UTC — contrôle de la crontask Grok

- **Environnement** : poste local / Grok 1.0.41 (stable).
- **Demande** : vérifier si la tâche cron Décrypter reste valable avec la
  version actuelle de Grok.
- **Travail effectué** : crontab inchangée
  (`0 9 * * 1,3,5 …/scripts/auto-update.sh`, fuseau système UTC).
  Les drapeaux `-p`, `--cwd`, `--always-approve` et `--output-format plain`
  sont toujours documentés et acceptés. `--no-auto-update` n’apparaît plus
  dans `grok --help` mais reste accepté (essai headless `--max-turns 1`
  concluant, et toujours cité dans le guide headless). Constat séparé :
  les lancements des 21, 23 et 25 septembre ont quitté tout de suite
  (« déjà en cours ») parce que `python3 -m http.server 8765`
  (pid 2013084, démarré le 18 septembre 09:05 UTC pendant la vérification
  de cette mise à jour, désormais orphelin) détient encore le `flock` sur
  `/tmp/decrypter-2027-update.lock`.
- **Sources consultées** : `grok --help`, `~/.grok/docs/user-guide/14-headless-mode.md`,
  `~/logs/decrypter-2027/cron.log` ; aucune source politique.
- **Fichiers modifiés** : `docs/PROJECT_HISTORY.md`.
- **Vérifications** : lecture crontab, test d’invocation headless, `lsof` /
  `ps` sur le verrou.
- **Résultat** : ligne cron et drapeaux compatibles avec Grok 1.0.41 ;
  la mise à jour automatique ne repartira pas tant que ce processus
  détient le verrou. Aucun changement éditorial.

## 2026-09-25 18:05 UTC — précision : modèle du cron

- **Environnement** : poste local / Grok 1.0.41.
- **Demande** : la vérification précédente portait surtout sur le modèle
  choisi par la tâche cron.
- **Travail effectué** : `scripts/auto-update.sh` ne passe pas `-m` /
  `--model`. Un appel headless équivalent, hors variables de session,
  part sur `grok-4.7-build` (Grok 4.7, défaut annoncé par `grok models`).
  `~/.grok/config.toml` contient encore `[models] default = "grok-4.6"` ;
  cet ancien défaut n’est pas celui qui est exécuté.
- **Sources consultées** : `grok models`, sortie JSON headless
  (`modelUsage`) ; aucune source politique.
- **Fichiers modifiés** : `docs/PROJECT_HISTORY.md`.
- **Vérifications** : invocation headless `--max-turns 1` sans
  `GROK_AGENT` ni `GROK_SESSION_ID`.
- **Résultat** : le cron, quand le verrou le laisse passer, tourne sur
  Grok 4.7. Correction de l’entrée 17:55 UTC, qui ne traitait pas le
  modèle.

## 2026-09-26 19:30 UTC — mise à jour automatique cron

- **Environnement** : cron / Grok headless.
- **Demande** : mise à jour automatique de Décrypter 2027 (audit sourcé depuis
  l’édition du 18 septembre 2026, commit et push sur `main`). Les lancements
  des 21, 23 et 25 septembre n’avaient pas produit d’édition (verrou
  `flock` encore détenu).
- **Travail effectué** : audit des candidatures, programmes, alliances, faits
  de campagne, décisions judiciaires et sondages depuis le 18 septembre.
  Les fourchettes Ipsos EEM (3–9 septembre, notice du 13 septembre) sont
  conservées : Cluster17 / Politico (15–16 septembre, publié le 24) est
  recensé en chronologie mais non substitué (effet maison documenté, Le Pen
  plus bas, échantillon plus réduit). Intégration des faits établis :
  Zemmour annonce le 17 septembre sur BFMTV qu’il sera candidat (lancement
  formel renvoyé à l’automne par son entourage) ; premier débat LCI de la
  primaire le 23 septembre (consensus salarial, fracture sur LFI et Gaza) ;
  tribunal puis cour d’appel de Paris rejettent le 23 septembre le référé
  de Philippe Brun, qui reste hors primaire ; Retailleau précise le 23
  septembre sur LCI un départ à 63 ans et un taux plein à 65 ans ;
  Tondelier participe le 26 septembre à la marche climat d’Arras, huit
  jours après son accouchement, sans reprise à plein temps. Édition au
  26 septembre 2026. Les `verifiedAt` de Retailleau, Glucksmann, Tondelier,
  Zemmour et des entrées du panorama concernées passent au 26 septembre.
  Huit sources ajoutées. La série historique Ifop comparable est conservée.
- **Sources consultées** : LCP et Le Monde (Zemmour, 17–18 sept.) ;
  franceinfo (débat LCI, 24 sept. ; Tondelier Arras, 26 sept.) ; communiqué
  du tribunal judiciaire de Paris (23 sept.) et Le Monde / AFP (cour
  d’appel Brun) ; Les Echos (retraites Retailleau, 23 sept.) ; rapport
  Cluster17 PDF et page institut (24 sept.) ; Politico ; page Ipsos EEM et
  SP2027 pour l’état des sondages ; Commission des sondages (notices de
  septembre, pas de nouvelle IV Ipsos/Ifop/Elabe/OpinionWay postérieure
  retenue pour remplacer l’affichage).
- **Fichiers modifiés** : `index.html`, `data/candidates.js`, `data/events.js`,
  `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  96 identifiants de sources uniques et relations `sourceIds` valides ;
  `git diff --check` ; serveur HTTP local et contrôle du HTML/JS servi
  (édition, ticker, carte gauche, chronologie, fiches Zemmour / Glucksmann /
  Tondelier). Pas d’outil navigateur MCP ni Chrome headless disponibles ;
  vérification par HTTP.
- **Résultat** : édition du 26 septembre prête ; commit et push sur `main`.

## 2026-09-28 09:20 UTC — mise à jour automatique cron

- **Environnement** : cron / Grok headless.
- **Demande** : mise à jour automatique de Décrypter 2027 depuis l’édition du
  26 septembre 2026, puis commit et push sur `main`.
- **Travail effectué** : audit des candidatures, programmes, alliances, faits
  de campagne, décisions judiciaires et sondages depuis le 26 septembre.
  Les fourchettes Ipsos EEM (3–9 septembre) sont conservées. La vague 6
  Toluna Harris Interactive pour M6 et RTL (terrain 22–24 septembre,
  1 974 inscrits, rapport du 28 septembre) est recensée à part : Le Pen
  35–36 % dans cinq hypothèses, Mélenchon mesuré deuxième à 17–18 %
  (écart de deux points avec Philippe lorsqu’il est seul au centre, dans
  la marge), seconds tours exprimés 69–31 face à Mélenchon et 57–43 face
  à Philippe. Marge d’erreur indiquée par l’institut : ±1,4 à ±3,1 points
  selon le score. Le communiqué de l’institut diverge du tableau du
  rapport ; les chiffres retenus sont ceux du PDF. Intégration des faits
  établis, y compris deux omissions des éditions du 18 et du 26 septembre :
  Dupont-Aignan lance le 19 septembre à Yerres sa quatrième campagne
  (sortie de l’UE, 15 Md€, capital de 10 000 €, fin de l’aide à l’Ukraine,
  carburant −40 centimes) ; Attal présente le 23 septembre un plan de
  150 Md€ d’économies et un « Messmer II ». Le 25 septembre, Les
  Écologistes suspendent Yannick Jadot pour trois mois ; Rousseau réagit
  le 27. Le 27 septembre, le RN et l’UDR sont en mesure de former un
  groupe au Sénat (Le Monde : neuf élus RN nouveaux, trois de 2023, trois
  UDR, soit 15) ; LFI obtient un premier sénateur ; LR reste la première
  force. Édition au 28 septembre 2026. Les `verifiedAt` de Le Pen,
  Mélenchon, Attal, Glucksmann, Tondelier et Dupont-Aignan passent au
  28 septembre. Neuf sources ajoutées. La série historique Ifop comparable
  est conservée.
- **Sources consultées** : rapport Toluna Harris Interactive vague 6
  (PDF, 28 sept.) et article RTL ; page de campagne d’Attal et La Tribune
  (Messmer II, 23–24 sept.) ; franceinfo (Dupont-Aignan, 19 sept. ;
  Jadot, 25 sept.) ; Le Figaro / AFP (suspension et vote de décembre) ;
  HuffPost / La Tribune Dimanche (Rousseau, 27 sept.) ; Le Monde
  (sénatoriales RN et gauche, 28 sept.) ; page Ipsos EEM pour les
  fourchettes affichées. La notice Commission des sondages de cette vague
  Harris n’était pas encore listée le matin du 28 septembre ; le rapport
  d’institut en tient lieu.
- **Fichiers modifiés** : `index.html`, `data/candidates.js`,
  `data/events.js`, `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  105 identifiants de sources uniques et relations `sourceIds` valides ;
  `git diff --check` ; serveur HTTP local (port 8766) et contrôle du HTML
  servi (édition du 28 septembre, ticker, carte Messmer II, chronologie).
  Pas d’outil navigateur ; vérification par HTTP, y compris un en-tête
  mobile. Le serveur a été arrêté ensuite.
- **Résultat** : édition du 28 septembre prête ; commit et push sur `main`.

## 2026-09-30 09:10 UTC — mise à jour automatique cron

- **Environnement** : cron / Grok headless.
- **Demande** : mise à jour automatique de Décrypter 2027 depuis l’édition du
  28 septembre 2026, puis commit et push sur `main`.
- **Travail effectué** : audit des candidatures, programmes, alliances, faits
  de campagne, décisions judiciaires et sondages depuis le 28 septembre.
  Les fourchettes Ipsos EEM (3–9 septembre) sont conservées. Aucune vague
  d’intentions de vote postérieure à Toluna Harris (22–24 septembre, publié
  le 28) n’est retenue. Le baromètre Odoxa du 29 septembre (Mascaret, Public
  Sénat, presse régionale ; terrain 23–24 septembre, 1 005 personnes) mesure
  des images et des soutiens, pas des intentions de vote : il n’est pas
  affiché. La notice Commission des sondages de la vague Harris est désormais
  en ligne ; elle ne change pas les chiffres déjà tirés du rapport.
  Intégration des faits établis : le 29 septembre, Philippe publie une vidéo
  (« Retraites : la réforme que je propose aux Français ») fixant, en moins
  de dix ans, un âge légal à 65 ans et 45 annuités après reprise de la
  réforme de 2023, avec un départ entre 60 et 64 ans pour « un Français sur
  trois », des exceptions inchangées pour le handicap, l’incapacité et
  l’invalidité, et un volet de capitalisation ; il dit la mesure impopulaire.
  Sa maturité passe au niveau 2. Le 28 septembre à Batimat, Le Pen, Attal et
  Mélenchon détaillent le logement ; LFI publie son premier plan de campagne
  (400 000 logements par an, dont 200 000 publics). La maturité de Mélenchon
  passe au niveau 2. Le même jour, Mediapart attribue à Bardella, alors
  mineur, des messages privés de 2013 à teneur antisémite ; il les conteste
  comme des « faux grossiers » et annonce des poursuites ; Le Pen parle d’une
  « barbouzerie » ; le 29 septembre le groupe RN à l’Assemblée se range
  derrière lui. Aucune décision de justice. Les extraits attribués ne sont
  pas reproduits. Omission de l’édition du 28 septembre : le 27 septembre au
  Grand Jury, Villepin, toujours non déclaré, veut inscrire dans la
  Constitution la primauté de la négociation syndicale. Édition au
  30 septembre 2026. Les `verifiedAt` de Le Pen, Bardella, Mélenchon, Attal,
  Philippe et Villepin passent au 30 septembre, après contrôle du statut, de
  la maturité et des thèmes sourcés. Neuf sources ajoutées. La série
  historique Ifop comparable est conservée. La carte « Messmer II » cède la
  place, sur la page d’accueil, au nœud des retraites ; le plan énergétique
  d’Attal reste dans sa fiche.
- **Sources consultées** : vidéo YouTube d’Édouard Philippe (29 sept.) ;
  franceinfo et Le Monde (retraites, 29 sept.) ; Le Monde et dépêche AFP
  (Batimat, 28–29 sept.) ; page officielle du plan BTP et logement de
  Mélenchon ; franceinfo (Mediapart / Bardella, 28 sept.) et LCP (groupe RN,
  29 sept.) ; franceinfo (Villepin, 27 sept.) ; notice Commission des
  sondages Odoxa du 29 septembre (baromètre, pas d’intentions de vote) ;
  page Ipsos EEM pour les fourchettes affichées.
- **Fichiers modifiés** : `index.html`, `data/candidates.js`,
  `data/events.js`, `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  114 identifiants de sources uniques et relations `sourceIds` valides ;
  `git diff --check` ; serveur HTTP local (port 8767) et contrôle du HTML
  servi (édition du 30 septembre, ticker, carte retraites, chronologie,
  fiches). Pas d’outil navigateur ; vérification par HTTP, y compris un
  en-tête mobile. Le serveur a été arrêté ensuite.
- **Résultat** : édition du 30 septembre prête ; commit et push sur `main`.

## 2026-10-02 09:06 UTC — mise à jour automatique cron

- **Environnement** : cron / Grok headless.
- **Demande** : mise à jour automatique de Décrypter 2027 depuis l’édition du
  30 septembre 2026, puis commit et push sur `main`.
- **Travail effectué** : audit des candidatures, programmes, alliances, faits
  de campagne, décisions judiciaires et sondages depuis le 30 septembre.
  Les fourchettes Ipsos EEM (3–9 septembre, 13 060 inscrits) sont conservées
  comme affichage principal. Ifop-Fiducial vague 6 (25–29 septembre, 1 393
  inscrits, notice du 30 septembre) est recensée à part : Le Pen 32–36 % ;
  lorsque Philippe est seul au centre face à Glucksmann, Philippe 21 % et
  Mélenchon 16 %. Cette hypothèse comparable est ajoutée à la série
  historique Ifop (sixième vague). Elabe (Observatoire politique du
  1er octobre) mesure des cotes de confiance, pas des intentions de vote :
  il n’est pas affiché. Intégration des faits établis : le 30 septembre,
  Attal oppose, sur Europe 1 / CNews, un système de retraite universel sans
  âge légal au plan de Philippe ; Le Pen complète son équipe (Tanguy,
  Diaz, Laporte, Sainte-Marie). Le 1er octobre, Philippe quitte la
  présidence exécutive d’Horizons (intérim Béchu) ; deuxième débat de la
  primaire sur France 2 / France Inter (fracture LFI et Gaza) ; Mediapart
  publie des éléments d’authentification des messages attribués à Bardella,
  qui annonce une plainte pour faux en plus de la diffamation — aucune
  décision de justice, extraits non reproduits ; Le Pen propose dans
  L’Opinion un référendum sur une règle d’or budgétaire. Omission de
  l’édition du 28 septembre : Olivier Becht se déclare le 24 septembre.
  Édition au 2 octobre 2026. Les `verifiedAt` de Le Pen, Bardella,
  Mélenchon, Attal, Philippe, Glucksmann et des entrées du panorama
  concernées passent au 2 octobre, après contrôle du statut, de la
  maturité et des thèmes sourcés. Onze sources ajoutées.
- **Sources consultées** : notice Commission des sondages Ifop vague 6
  (30 sept.) ; tribune de Marine Le Pen dans L’Opinion (1er oct.) ;
  communiqué RN de Julien Sanchez (30 sept.) ; franceinfo et France 24
  (débat France 2, 1er–2 oct.) ; TV5MONDE / AFP (Attal retraites, 30 sept.) ;
  Mediapart, franceinfo et Le Monde (Bardella, 1er oct.) ; BFMTV (Becht,
  24 sept.) ; Ouest-France (intérim Horizons) ; page Ipsos EEM pour les
  fourchettes affichées. Elabe octobre 2026 consulté (popularité, hors IV).
- **Fichiers modifiés** : `index.html`, `app.js`, `data/candidates.js`,
  `data/events.js`, `data/polls.js`, `data/sources.js` et
  `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  125 identifiants de sources uniques et relations `sourceIds` valides ;
  `git diff --check` ; serveur HTTP local (port 8768) et contrôle du HTML
  servi (édition du 2 octobre, ticker, cartes primaire/retraites,
  chronologie). Pas d’outil navigateur ; vérification par HTTP, y compris
  un en-tête mobile. Le serveur a été arrêté ensuite.
- **Résultat** : édition du 2 octobre prête ; commit et push sur `main`.

## 2026-10-05 09:00 UTC — mise à jour automatique cron

- **Environnement** : cron / Grok headless.
- **Demande** : mise à jour automatique de Décrypter 2027 depuis l’édition du
  2 octobre 2026, puis commit et push sur `main`.
- **Travail effectué** : audit des candidatures, programmes, alliances, faits
  de campagne, décisions judiciaires et sondages depuis le 2 octobre. Les
  fourchettes Ipsos EEM (3–9 septembre) restent l’affichage principal. Aucune
  nouvelle vague d’intentions de vote de premier tour n’est retenue (Ifop
  25–29 septembre reste la dernière IV comparable). Elabe pour BFMTV / La
  Tribune Dimanche (29 septembre–2 octobre, 2 005 personnes, notice du
  3 octobre) mesure l’intérêt pour la primaire (25 %), le doute sur un
  second tour (72 %) et le rejet d’une alliance LFI chez les sympathisants
  PS–Place publique (73 %) : recensée, non substituée. Intégration des faits
  établis : le 3 octobre, Attal plaide une « grande coalition » de
  Glucksmann à la droite républicaine ; le 4, le camp de Glucksmann et
  Retailleau ferment la porte ; Hollande, à Meymac, confirme un rendez-vous
  en décembre. Le 4 octobre, dernier débat BFMTV de la primaire (excuses de
  Glucksmann, fracture LFI, retraites à 62 ans). La trajectoire RN du
  6 octobre reste en « À venir ». Les `verifiedAt` d’Attal, Retailleau,
  Glucksmann et des entrées du panorama concernées passent au 5 octobre.
  Sept sources ajoutées. La série historique Ifop comparable est conservée.
- **Sources consultées** : notice Commission des sondages Elabe 10289
  (3 oct.) et page Elabe ; LCP et franceinfo (débat BFMTV, 4–5 oct.) ;
  Le Parisien (Attal, 3 oct. ; rejets, 4 oct.) ; franceinfo (rejet
  Glucksmann, 4 oct.) ; France 3 Corrèze (Hollande, 3 oct.) ; registre
  Commission des sondages (octobre : Elabe primaire, YouGov popularité,
  Odoxa lycéens, Elabe Observatoire — hors IV) ; page Ipsos EEM pour les
  fourchettes affichées.
- **Fichiers modifiés** : `index.html`, `data/candidates.js`,
  `data/events.js`, `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  132 identifiants de sources uniques et relations `sourceIds` valides ;
  `git diff --check` ; serveur HTTP local (port 8769) et contrôle du HTML
  servi (édition du 5 octobre, ticker, cartes coalition/primaire,
  chronologie). Pas d’outil navigateur ; vérification par HTTP. Le
  serveur a été arrêté ensuite.
- **Résultat** : édition du 5 octobre prête ; commit et push sur `main`.

## 2026-10-07 09:15 UTC — mise à jour automatique cron

- **Environnement** : cron / Grok headless.
- **Demande** : mise à jour automatique de Décrypter 2027 depuis l’édition du
  5 octobre 2026, puis commit et push sur `main`.
- **Travail effectué** : audit des candidatures, programmes, alliances, faits
  de campagne, décisions judiciaires et sondages depuis le 5 octobre. Les
  fourchettes Ipsos EEM (3–9 septembre) restent l’affichage principal. Aucune
  nouvelle vague d’intentions de vote de premier tour n’est retenue (Ifop
  25–29 septembre reste la dernière IV comparable). Les notices d’octobre
  (Ifop vote blanc, Ipsos jeunesse, CSA lycées) ne portent pas d’IV. Intégration
  des faits établis : le 5 octobre, les listes de groupes du Sénat officialisent
  l’Union nationale pour les territoires (RN-UDR, 15 sièges, présidée par
  Edwige Diaz) ; LR reste premier avec 124 sièges. La même nuit, Patrick
  Mennucci arrête 140 282 inscrits à la primaire sociale-démocrate. Le
  5 octobre à HEC, Mélenchon dit vouloir limiter sa présence sur les chaînes
  d’information. Le 6 octobre, Le Pen porte l’ajustement à 140 Md€ nets
  d’économies en 2032 par rapport à 2026 ; Bardella présente le contre-budget
  2027 et réitère sa contestation « formelle » des publications de Mediapart,
  sans décision de justice. La maturité de Le Pen passe au niveau 2. Édition
  au 7 octobre 2026. Les `verifiedAt` de Le Pen, Bardella, Mélenchon,
  Glucksmann et des entrées du panorama de la primaire passent au 7 octobre,
  après contrôle du statut, de la maturité et des thèmes sourcés. Dix sources
  ajoutées. La série historique Ifop comparable est conservée.
- **Sources consultées** : page vidéo du RN (6 oct.) ; Public Sénat et Capital
  (trajectoire, 6 oct.) ; LCP (inscrits et mesures jeunesse, 6 oct.) ; TF1 Info
  / AFP (détail du corps électoral) ; AFP (groupes du Sénat, 5 oct. ; Bardella,
  6 oct.) ; France Télévisions (L’Heure de vérité, 8 oct.) ; registre
  Commission des sondages d’octobre ; page Ipsos EEM pour les fourchettes
  affichées.
- **Fichiers modifiés** : `index.html`, `data/candidates.js`,
  `data/events.js`, `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  142 identifiants de sources uniques et relations `sourceIds` valides ;
  `git diff --check` ; serveur HTTP local (port 8770) et contrôle du HTML
  servi (édition du 7 octobre, ticker, cartes budget/primaire, chronologie).
  Pas d’outil navigateur ; vérification par HTTP. Le serveur a été arrêté
  ensuite.
- **Résultat** : édition du 7 octobre prête ; commit et push sur `main`.

## 2026-10-09 09:15 UTC — mise à jour automatique cron

- **Environnement** : cron / Grok headless.
- **Demande** : mise à jour automatique de Décrypter 2027 depuis l’édition du
  7 octobre 2026, puis commit et push sur `main`.
- **Travail effectué** : audit des candidatures, programmes, alliances, faits
  de campagne, décisions judiciaires et sondages depuis le 7 octobre. Les
  fourchettes Ipsos EEM (3–9 septembre) restent l’affichage principal. Aucune
  nouvelle vague d’intentions de vote de premier tour n’est retenue (Ifop
  25–29 septembre reste la dernière IV comparable). Cluster17 pour Le Point
  (28–30 septembre, 1 700 personnes, notice 10296 du 7 octobre, publié le 8)
  mesure des cotes de popularité : Le Pen 34 % (−4), Bardella 30 % (−5) ;
  recensée, non substituée. Intégration des faits établis : le 7 octobre, au
  Sommet de l’élevage, Le Pen maintient « à 1 000 % » sa confiance en Bardella
  et parle de « manœuvre infâme » ; aucune décision de justice. Le 8 octobre,
  Faure oppose sur franceinfo une « option de gauche » à l’« option centriste »
  qu’il prête à Glucksmann ; celui-ci répond qu’il sera « le candidat du Parti
  socialiste ». Le même soir, Philippe inaugure L’Heure de vérité : allocation
  familiale unique de 350 € dès le premier enfant, chômage de 18 à 12 mois,
  remplacement de deux départs à la retraite sur trois dans la fonction
  publique, immigration légale « divisée par deux », une vingtaine
  d’ordonnances en juillet 2027. Le 9 octobre à 8 h s’ouvre le premier tour
  électronique de la primaire (140 282 inscrits, clôture le 10 à 20 h). Le
  meeting d’Attal à Lyon (Amphithéâtre 3000) reste en « À venir » pour le
  10 octobre. Édition au 9 octobre 2026. Les `verifiedAt` de Le Pen, Bardella,
  Attal, Philippe, Glucksmann et des entrées du panorama de la primaire
  passent au 9 octobre, après contrôle du statut, de la maturité et des
  thèmes sourcés. Six sources ajoutées. La série historique Ifop comparable
  est conservée.
- **Sources consultées** : franceinfo (Heure de vérité, 8–9 oct.) ; Le Figaro /
  AFP (Le Pen, 7 oct.) ; notice Commission des sondages 10296 et rapport
  Cluster17 (8 oct.) ; BFMTV / AFP (Faure–Glucksmann, 8 oct.) ; Ouest-France /
  AFP (ouverture du vote, 9 oct.) ; BFMTV (meeting Attal, 8 oct.) ; registre
  Commission des sondages d’octobre (popularité, lycéens, vote blanc — hors
  IV) ; page Ipsos EEM pour les fourchettes affichées.
- **Fichiers modifiés** : `index.html`, `data/candidates.js`,
  `data/events.js`, `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  148 identifiants de sources uniques et relations `sourceIds` valides ;
  `git diff --check` ; serveur HTTP local (port 8771) et contrôle du HTML
  servi (édition du 9 octobre, ticker, cartes primaire/centre, chronologie).
  Pas d’outil navigateur ; vérification par HTTP. Le serveur a été arrêté
  ensuite.
- **Résultat** : édition du 9 octobre prête ; commit et push sur `main`.

## 2026-10-12 07:58 Europe/Paris (UTC+2) — mise à jour automatique

- **Environnement** : routine Grok Bot (New Bot), premier passage remplaçant le
  cron du serveur.
- **Demande** : mise à jour automatique de Décrypter 2027 depuis l’édition du
  9 octobre 2026, puis commit et push sur `main`.
- **Travail effectué** : audit des candidatures, programmes, alliances, faits
  de campagne, décisions judiciaires et sondages depuis le 9 octobre. Le
  premier tour de la primaire sociale-démocrate, prolongé jusqu’au 11 octobre
  18 h après des attaques informatiques, désigne Raphaël Glucksmann dès le
  premier tour : 79 613 voix (66,17 % selon la commission d’organisation),
  devant Faure (14,46 %), Royal (7,62 %), Maurel (5,92 %) et Guedj (5,83 %) ;
  120 787 votants sur 134 456 électeurs habilités. Le statut de Glucksmann
  passe de « Déclaré » à « Désigné par la primaire » (catégorie « désigné » de
  la charte ; pas de candidature officielle avant le Conseil constitutionnel).
  Le second tour prévu les 16-17 octobre est retiré de la chronologie. Le
  10 octobre à Lyon, Attal présente un « pacte pour la jeunesse » lors de son
  premier meeting régional ; l’entrée passe de « À venir » à « Centre ».
  Toluna Harris Interactive pour M6 / RTL (vague 7, 5–8 octobre, 2 004
  inscrits, publiée le 12 octobre, marge ±1,4 à 2,9 points) : Le Pen 35–37 %,
  Mélenchon 18–19 %, Philippe 13–17 % ; recensée dans le texte et la
  chronologie, non substituée aux fourchettes Ipsos EEM, qui restent
  l’affichage principal ; série Ifop comparable conservée. Aucune décision
  de justice nouvelle relevée. Édition au 12 octobre 2026. Les `verifiedAt`
  de Glucksmann, Attal et des entrées Faure, Royal, Maurel et Guedj du
  panorama passent au 12 octobre. Quatre sources ajoutées (152 au total).
- **Sources consultées** : LCP (résultats de la primaire, 11 oct.) ;
  L’Express (résultats en voix, 11 oct.) ; communiqué des organisateurs cité
  par CNews ; BFMTV / AFP, franceinfo et CNews (meeting Attal, 10 oct.) ;
  rapport Toluna Harris Interactive vague 7 (PDF, 12 oct.) et RTL.
- **Fichiers modifiés** : `index.html`, `data/candidates.js`,
  `data/events.js`, `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  152 identifiants de sources uniques et relations `sourceIds` valides ;
  `git diff --check`. Pas de modification visuelle ni de contrôle navigateur.
- **Résultat** : édition du 12 octobre prête ; commit et push sur `main`.

## 2026-10-12 08:08 Europe/Paris (UTC+2) — rubrique « Insolite »

- **Environnement** : routine Grok Bot (New Bot), session à la demande.
- **Demande** : ajouter une rubrique « Insolite » (anecdotes de campagne),
  en commençant par l’enfarinage de Raphaël Glucksmann le 11 octobre, et la
  documenter dans `AGENTS.md` et `docs/EDITORIAL_POLICY.md`.
- **Travail effectué** : nouveau fichier `data/anecdotes.js` ; rendu
  `renderAnecdotes()` dans `app.js` ; section `#insolite` (06) dans
  `index.html`, avec un lien dans la navigation ; « Transparence » passe en 07.
  Styles en cartes, une colonne sur mobile, focus visible. Trois anecdotes
  vérifiées : Glucksmann enfariné le 11 octobre à la sortie de sa soirée de
  victoire (Paris XXe), avec le soutien de Bardella sur X ; auteur et suites
  judiciaires inconnus. Mélenchon à Gergovie le 10 octobre (« C’est pire
  qu’une primaire »). Vague ironique #ilsepassequelquechose autour de Lisnard
  et sa réponse du 5 octobre, en distinguant popularité et intentions de vote.
  Écartés : le lancement de campagne Lalanne/Dieudonné, jugé non pertinent et
  sensible, et les sources secondaires non recoupées (21 News). Ajout d’une
  règle dans `AGENTS.md` et d’une section 11 dans la charte. Cinq sources
  ajoutées (157 au total).
- **Sources consultées** : BFMTV et 20 Minutes (enfarinage, 11-12 oct.) ;
  franceinfo / AFP et CNews (recoupement) ; Le Figaro (Gergovie, 11 oct.) ;
  L’Opinion (Lisnard, 7 oct.) ; baromètre Ipsos bva-CESI / La Tribune
  Dimanche d’octobre (PDF).
- **Fichiers modifiés** : `data/anecdotes.js` (nouveau), `data/sources.js`,
  `app.js`, `index.html`, `styles.css`, `AGENTS.md`,
  `docs/EDITORIAL_POLICY.md` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` (app et data) ; 157 identifiants de
  sources uniques, relations valides ; `git diff --check` ; serveur HTTP
  local (port 8772), HTML et `data/anecdotes.js` servis (HTTP 200) ; rendu
  de `renderAnecdotes()` testé sous Node avec un DOM minimal (3 cartes,
  5 liens). jsdom est incompatible avec Node 20 sur la box ; aucun contrôle
  visuel au navigateur.
- **Résultat** : rubrique publiée ; commit et push sur `main`.

## 2026-10-12 08:10 Europe/Paris (UTC+2) — documentation de l’automatisation

- **Environnement** : routine Grok Bot (New Bot), session à la demande.
- **Demande** : documenter dans le README la routine Grok Bot, la rubrique
  « Insolite » et l’architecture des données.
- **Travail effectué** : nouvelle section README sur la routine Grok Bot
  (agent « Decrypter 2027 », lun/mer/ven 9h Europe/Paris, étapes, push sur
  `main` sans force ni PR, résumé envoyé à l’utilisateur). Le cron
  `scripts/auto-update.sh` est présenté comme désactivé et conservé en
  alternative manuelle. `data/anecdotes.js` est ajouté à la liste des
  données, avec une sous-section « Rubrique Insolite » (section 06, schéma
  des entrées, renvoi à `AGENTS.md` et au §11 de la charte). L’en-tête de
  `scripts/auto-update.sh` est mis à jour (commentaire uniquement). Le README
  ne décrivait ni arborescence ni numérotation des sections ; seule la
  position 06/07 est mentionnée.
- **Sources consultées** : aucune (documentation interne).
- **Fichiers modifiés** : `README.md`, `scripts/auto-update.sh` et
  `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `bash -n scripts/auto-update.sh` ; `git diff --check`.
- **Résultat** : commit et push sur `main`.

## 2026-10-12 09:08 Europe/Paris (UTC+2) — mise à jour automatique

- **Environnement** : routine Grok Bot (Decrypter 2027), passage programmé du
  lundi 9 h.
- **Demande** : mise à jour éditoriale depuis l’édition du 12 octobre (07:58),
  puis commit et push sur `main`.
- **Travail effectué** : audit des faits survenus depuis le passage du matin
  et des événements du 11 octobre non encore recensés. Ajout à la chronologie
  et aux fiches : meeting de Jean-Luc Mélenchon au Zénith de Clermont-Ferrand
  le 11 octobre (plus de 10 000 personnes selon LFI ; abrogation de
  Parcoursup, droit de vote à 16 ans, retraite à 60 ans, « non-alignement ») ;
  entretien de Raphaël Glucksmann au 20 Heures de France 2 le même soir
  (« Il y aura un bulletin de vote à mon nom », campagne de porte-à-porte) et
  réactions de Faure, Royal et Tondelier. Ticker et carte « Le nœud de la
  gauche » complétés. Les `verifiedAt` ne sont pas avancés (pas de contrôle
  complet des six thèmes ce passage). Aucun nouveau sondage d’intentions de
  vote publié depuis Toluna Harris vague 7 ; aucune décision de justice
  nouvelle. Rubrique « Insolite » passée en revue : pas de nouvelle anecdote
  vérifiée ; pour l’enfarinage de Glucksmann, franceinfo et Le Figaro / AFP
  (12 oct.) indiquent toujours un auteur non identifié, sans plainte ni
  enquête rapportée — texte inchangé. Écarts mineurs entre médias sur le
  pourcentage (66,13 % RFI / AFP contre 66,17 % commission) : la valeur de la
  commission d’organisation est conservée. Cinq sources ajoutées (162 au
  total).
- **Sources consultées** : franceinfo et TF1 Info (Clermont-Ferrand, 11 oct.) ;
  France 2 / franceinfo et Public Sénat (20 Heures, 11 oct.) ; RTL (réactions,
  11 oct.) ; franceinfo et Le Figaro / AFP (enfarinage, 12 oct.) ; RFI / AFP ;
  page Ipsos du baromètre La Tribune Dimanche (popularité, déjà recensé).
- **Fichiers modifiés** : `index.html`, `data/candidates.js`,
  `data/events.js`, `data/sources.js` et `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  162 identifiants de sources uniques et relations `sourceIds` valides ;
  `git diff --check`. Pas de modification visuelle.
- **Résultat** : édition du 12 octobre complétée ; commit et push sur `main`.

## 2026-10-14 09:15 Europe/Paris (UTC+2) — mise à jour automatique

- **Environnement** : routine Grok Bot (Decrypter 2027), passage programmé du
  mercredi 9 h.
- **Demande** : mise à jour éditoriale depuis l’édition du 12 octobre, puis
  commit et push sur `main`.
- **Travail effectué** : recensement des faits du 12 au 14 octobre. Natacha
  Polony annonce sa candidature le 14 octobre sur France Inter (« candidature
  de rassemblement », mouvement « Nous sommes la France ») ; ajoutée au
  panorama élargi. Le 12 octobre, Glucksmann appelle sur France Inter à
  « travailler ensemble » avec les écologistes et confie à Jadot la
  « révolution écologique » ; Tondelier maintient le diagnostic d’un « choix
  du repli » et une trajectoire d’offre autonome (vote adhérents en décembre).
  Hollande salue une « première étape » plutôt bonne et prévient que « l’union,
  ça ne peut pas être l’union des seuls socialistes ». Aucun nouveau sondage
  d’intentions de vote depuis Toluna Harris vague 7 ; aucune décision de
  justice nouvelle. Rubrique « Insolite » : anecdote Lisnard / retard au Face
  à Face BFMTV du 13 octobre ; mise à jour de l’enfarinage de Glucksmann avec
  sa déclaration du 12 octobre (attribution à des militants LFI selon lui ;
  auteur du geste toujours non identifié). Édition au 14 octobre 2026. Les
  `verifiedAt` des fiches principales ne sont pas avancés (pas de contrôle
  complet des six thèmes). Neuf sources ajoutées (171 au total).
- **Sources consultées** : France Inter et franceinfo (Polony, 14 oct. ;
  Glucksmann, 12 oct.) ; 20 Minutes (Polony) ; BFMTV (Tondelier / gauche
  unitaire) ; Le Figaro (analyse Écologistes, 13 oct.) ; Public Sénat
  (Hollande, 12 oct.) ; RMC-BFMTV et La Dépêche (Lisnard, 13 oct.).
- **Fichiers modifiés** : `index.html`, `data/candidates.js`,
  `data/events.js`, `data/anecdotes.js`, `data/sources.js` et
  `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  171 identifiants de sources uniques et relations `sourceIds` valides ;
  `git diff --check`. Pas de modification visuelle.
- **Résultat** : édition du 14 octobre prête ; commit et push sur `main`.

## 2026-10-16 09:25 Europe/Paris (UTC+2) — mise à jour automatique

- **Environnement** : routine Grok Bot (Decrypter 2027), passage programmé du
  vendredi 9 h.
- **Demande** : mise à jour éditoriale depuis l’édition du 14 octobre, puis
  commit et push sur `main`.
- **Travail effectué** : recensement des faits du 14 au 16 octobre. Trois
  enquêtes d’intentions de vote recensées à part, sans remplacer les
  fourchettes Ipsos EEM affichées : Ifop-Fiducial pour LCI / Sud Radio
  (12–14 octobre, 1 390 inscrits, premier sondage après la primaire ; Le Pen
  32–36 %, Glucksmann 11,5–16 %, Lisnard 6 % devant Retailleau 5 % dans
  l’hypothèse élargie) ; OpinionWay PrésiTrack vague 3 pour Les Echos / Radio
  Classique (13–14 octobre, 978 inscrits ; Le Pen 35–37 %, Glucksmann 13–16 %,
  à égalité avec Mélenchon et Philippe à 15 % quand Philippe est seul) ;
  Odoxa-Backbone (24 septembre–7 octobre, 12 005 personnes, terrain antérieur
  à la primaire ; Le Pen 37–38 %). Série historique Ifop : ajout d’une
  septième vague (12–14 octobre), l’hypothèse « Philippe candidat du bloc
  central » reprenant exactement la liste de candidats, la question et la
  population de la vague 6 (notices comparées) ; l’étude n’est pas le
  baromètre Le Figaro mais une enquête Ifop-Fiducial pour LCI, ce qui est
  signalé ici. Faits ajoutés : Le Pen annonce à Bruxelles (14 octobre) une
  réforme des retraites chiffrée le 17 novembre (60–62 ans, 40–42 annuités)
  et l’arrêt de l’aide financière à l’Ukraine après six mois ; Attal l’accuse
  de défendre « les intérêts de la Russie » (15 octobre) ; Barrot (MoDem)
  ouvre la primaire du bloc central à Glucksmann ; Retailleau, après le
  sondage Ifop, estime qu’« il y en a un qui devra se retirer » entre Lisnard
  et lui et annonce un déjeuner avec Lisnard et Ménard ; Philippe propose de
  revoir les rythmes scolaires. Omission de l’édition du 9 octobre : Gilles
  Platret (DVD, maire de Chalon-sur-Saône) s’est déclaré le 8 octobre ;
  ajouté au panorama. Échéance du 17 novembre ajoutée à la chronologie.
  Aucune décision de justice nouvelle (affaire Bardella : plaintes déjà
  recensées, pas de décision). Rubrique « Insolite » passée en revue : pas
  de nouvelle anecdote retenue (campagne « Cantona 2027 » écartée, datée
  d’août et sans candidature) ; enfarinage de Glucksmann : auteur toujours
  non identifié, texte inchangé. Édition au 16 octobre 2026. Les
  `verifiedAt` des fiches principales ne sont pas avancés (pas de contrôle
  complet des six thèmes). Quatorze sources ajoutées (185 au total).
- **Sources consultées** : notices Ifop (Commission des sondages, 14 oct. ;
  vague 6 du 30 sept. pour comparaison) ; rapport OpinionWay PrésiTrack
  vague 3 et Les Echos (15 oct.) ; rapport Odoxa-Backbone et Public Sénat
  (14 oct.) ; franceinfo / AFP (Le Pen retraites, 14 oct. ; Barrot, 15 oct. ;
  Philippe, 16 oct.) ; Le Figaro (Attal / Ukraine, 15 oct.) ; Le Parisien et
  Europe 1 (Retailleau / Lisnard, 15 oct.) ; BFMTV et Le Journal de
  Saône-et-Loire (Platret, 8-9 oct.) ; franceinfo, 20 Minutes et Le Parisien
  (suivi de l’enfarinage).
- **Fichiers modifiés** : `index.html`, `data/candidates.js`,
  `data/events.js`, `data/polls.js`, `data/sources.js` et
  `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et les scripts `data/` ;
  185 identifiants de sources uniques, relations `sourceIds` et
  `positionSourceIds` valides ; série historique à 7 vagues et 6 séries de
  même longueur ; `git diff --check`. Pas de modification visuelle hors
  textes.
- **Résultat** : édition du 16 octobre prête ; commit et push sur `main`.

## 2026-10-19 09:20 Europe/Paris (UTC+2) — mise à jour automatique

- **Environnement** : routine Grok Bot (lundi, mode économe en tokens).
- **Travail effectué** : deux sondages postérieurs à la primaire ajoutés
  (Elabe pour BFMTV / La Tribune Dimanche, 14–16 octobre ; Cluster17 pour
  Le Point, 14–15 octobre) ; annonce de la Cour de cassation (16 octobre) :
  QPC de Marine Le Pen examinées le 16 décembre ; congrès du RN à Orléans
  (24–25 octobre) et audience du 16 décembre ajoutés à la chronologie.
  Fiches Le Pen et Glucksmann complétées (sondages, procédure), bandeau et
  date d’édition mis à jour. Série historique Ifop inchangée. Rubrique
  « Insolite » passée en revue : aucune nouvelle anecdote retenue. Déjeuner
  Retailleau–Lisnard–Ménard annoncé pour la semaine du 19 octobre, pas
  encore tenu. `verifiedAt` des fiches non avancés. Six sources ajoutées
  (191 au total).
- **Sources consultées** : rapport Elabe et notice Commission des sondages
  (17 oct.), BFMTV et RTL / AFP (17-18 oct.) ; rapport Cluster17 (18 oct.) ;
  RTL / AFP (17 oct.) et Le Nouvel Obs (16 oct.) sur la Cour de cassation ;
  page officielle du congrès du RN.
- **Fichiers modifiés** : `index.html`, `data/candidates.js`,
  `data/events.js`, `data/sources.js`, `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check`, identifiants de sources uniques et
  références valides, `git diff --check`.
- **Résultat** : édition du 19 octobre ; commit et push sur `main`.

## 2026-10-21 09:25 Europe/Paris (UTC+2) — mise à jour automatique

- **Environnement** : routine Grok Bot (mercredi, mode économe en tokens).
- **Travail effectué** : baromètre Ifop-Fiducial vague 7 (LCI / Le Figaro /
  Sud Radio, 17–19 octobre, 1 928 inscrits) ajouté : série historique passée
  à 8 vagues (hypothèse Philippe : Le Pen 36 %, Mélenchon 16,5 %, Philippe
  15 %, Glucksmann 14 %, Retailleau 7,5 %, Zemmour 3,5 %), événement en
  chronologie, phrase ajoutée à la carte « Le nœud de la gauche ». Déjeuner
  Retailleau–Lisnard–Ménard du 21 octobre (12 h 30) inscrit « À venir ».
  Bandeau daté du 21 octobre. Rubrique « Insolite » revue : rien de nouveau
  retenu. Trois sources ajoutées.
- **Sources consultées** : rapport Ifop vague 7 (20 oct.) ; TF1 Info (20 oct.) ;
  Le Figaro (20 oct.) ; L’Opinion (20 oct., recoupement).
- **Fichiers modifiés** : `index.html`, `data/polls.js`, `data/events.js`,
  `data/sources.js`, `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check`, identifiants de sources uniques,
  références valides, séries de même longueur, `git diff --check`.
- **Résultat** : édition du 21 octobre ; commit et push sur `main`.

## 2026-10-23 09:20 Europe/Paris (UTC+2) — mise à jour automatique

- **Environnement** : routine Grok Bot (vendredi, mode économe en tokens).
- **Travail effectué** : déjeuner Retailleau–Lisnard–Ménard du 21 octobre
  passé de « À venir » à fait tenu (rencontre cordiale ; selon Ménard, pas
  de double candidature au premier tour ; modalités d’une primaire non
  arrêtées ; Geoffroy Didier évoque une « candidature unique » le 22).
  Sondages ajoutés à la chronologie : Toluna Harris Interactive pour M6 / RTL
  (19–21 oct., 2 094 inscrits) et OpinionWay pour CNews (21–22 oct.,
  973 inscrits ; Lisnard et Retailleau à 6 %). Fiche Lisnard complétée,
  date d’édition mise à jour. Série Ifop inchangée. Rubrique « Insolite »
  revue : rien retenu. Six sources ajoutées.
- **Sources consultées** : Le Figaro (21 oct., récit et entretien Ménard) ;
  L’Opinion (21 oct.) ; Sud Radio et Le Parisien (22 oct.) ; RTL (21 oct.) ;
  OpinionWay et CNews (22 oct.) ; Europe 1 (22 oct., recoupement).
- **Fichiers modifiés** : `index.html`, `data/candidates.js`,
  `data/events.js`, `data/sources.js`, `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check`, identifiants de sources uniques,
  références valides, `git diff --check`.
- **Résultat** : édition du 23 octobre ; commit et push sur `main`.

## 2026-10-26 09:06 Europe/Paris (UTC+1) — mise à jour automatique

- **Environnement** : routine Grok Bot (lundi, mode économe en tokens).
- **Travail effectué** : congrès du RN à Orléans passé de « À venir » à faits
  tenus : réélection de Jordan Bardella (24 oct., 98,98 %, participation
  67,91 %) et premier meeting de campagne de Marine Le Pen (25 oct.). Deux
  sondages ajoutés à la chronologie : Ipsos bva-CESI pour Le Parisien
  (21–22 oct., 1 500 inscrits) et Cluster17 pour Politico (19–22 oct.,
  3 000 personnes). Série Ifop inchangée. Rubrique « Insolite » : produits
  dérivés des Jeunes en Marche (chaussettes, peluche Volta). Fiches Le Pen et
  Bardella complétées de sources ; date d’édition mise à jour. Dix sources
  ajoutées.
- **Sources consultées** : franceinfo (24 et 25 oct.) ; France 24, Les Echos,
  Sud Ouest (23–24 oct.) ; Europe 1, AFP, CNews, Ouest-France (25 oct.) ;
  Ipsos, Le Parisien, 20 Minutes (24–25 oct.) ; Politico (26 oct.).
- **Fichiers modifiés** : `index.html`, `data/events.js`, `data/sources.js`,
  `data/candidates.js`, `data/anecdotes.js`, `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check`, identifiants et URL de sources uniques,
  références valides, `git diff --check`.
- **Résultat** : édition du 26 octobre ; commit et push sur `main`.

## 2026-10-28 09:03 Europe/Paris (UTC+1) — mise à jour automatique

- **Environnement** : routine Grok Bot (mercredi, mode économe en tokens).
- **Travail effectué** : trois faits du 27 octobre ajoutés à la chronologie :
  contestation de la date du second tour (2 mai) par Retailleau et le RN ;
  appel de Yaël Braun-Pivet à une candidature unique, Gérard Larcher cité ;
  appel de Lisnard à Ciotti et propos de Barnier à Retailleau (selon Le
  Figaro). Aucun nouveau sondage depuis le 26. Rubrique « Insolite » : rien
  retenu. Date d’édition mise à jour. Trois sources ajoutées.
- **Sources consultées** : France 24 / AFP, 20 Minutes / AFP, La Dépêche
  (27 oct.).
- **Fichiers modifiés** : `index.html`, `data/events.js`, `data/sources.js`,
  `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check`, identifiants et URL de sources uniques,
  `git diff --check`.
- **Résultat** : édition du 28 octobre ; commit et push sur `main`.

## 2026-10-30 09:08 Europe/Paris (UTC+1) — mise à jour automatique

- **Environnement** : routine Grok Bot (vendredi, mode économe en tokens).
- **Travail effectué** : deux entrées du 28 octobre ajoutées à la chronologie :
  refus de Gérard Larcher d’être candidat et position de Retailleau
  (campagnes séparées « jusqu’à janvier ») ; proposition d’Attal d’une
  « primaire des démocrates » et réactions (Horizons, entourage de Retailleau,
  Lisnard). Rendez-vous « À venir » : meeting-programme de Mélenchon au
  Bourget le 7 novembre. Aucun nouveau sondage depuis le 26. Rubrique
  « Insolite » : rien retenu. Date d’édition mise à jour. Six sources ajoutées.
- **Sources consultées** : Le Figaro, BFMTV, Le Parisien, Sud Ouest / AFP
  (28 oct.) ; 20 Minutes / AFP (29 oct.) ; agenda officiel melenchon2027.fr.
- **Fichiers modifiés** : `index.html`, `data/events.js`, `data/sources.js`,
  `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check`, identifiants et URL de sources uniques,
  `git diff --check`.
- **Résultat** : édition du 30 octobre ; commit et push sur `main`.

## 2026-11-02 09:05 Europe/Paris (UTC+1) — mise à jour automatique

- **Environnement** : routine Grok Bot (lundi, mode économe en tokens).
- **Travail effectué** : une entrée du 31 octobre ajoutée à la chronologie :
  Aurore Bergé soutient une primaire limitée à la droite et au centre (sans
  Glucksmann), modalités à fixer d’ici fin 2026 ; l’entourage de Glucksmann
  exclut d’y participer. Aucun nouveau sondage d’intentions de vote depuis le
  26 octobre. Comité Philippe de la Toussaint : aucune réunion confirmée,
  entrée « À venir » conservée. Rubrique « Insolite » : rien retenu. Date
  d’édition mise à jour. Deux sources ajoutées.
- **Sources consultées** : Le Parisien, CNews, Le Figaro, 20 Minutes, BFMTV
  (31 oct.).
- **Fichiers modifiés** : `index.html`, `data/events.js`, `data/sources.js`,
  `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check`, identifiants et URL de sources uniques,
  `git diff --check`.
- **Résultat** : édition du 2 novembre ; commit et push sur `main`.

## 2026-11-04 09:11 Europe/Paris (UTC+1) — mise à jour automatique

- **Environnement** : routine Grok Bot (mercredi, mode économe en tokens).
- **Travail effectué** : quatre entrées ajoutées à la chronologie : refus de
  la primaire par Philippe sur TF1 (1er nov.) et réponse d’Attal
  (« inéluctable », 2 nov.) ; sondage Ifop pour LCI (27–29 oct., publié le
  3 nov.) ; ralliement de Retailleau à une primaire « en début d’année » et
  proposition de trois débats (3 nov.) ; Villepin « pas encore » candidat
  mais sans « doutes » (3 nov.), fiche complétée sans changement de statut ni
  de date de vérification. `data/polls.js` inchangé (rapport Ifop complet
  non consulté). Rubrique « Insolite » : rien de neuf retenu. Date d’édition
  mise à jour. Huit sources ajoutées.
- **Sources consultées** : Le Monde, RTL (2 nov.) ; TF1 Info, RTL / AFP,
  franceinfo, 20 Minutes / AFP (3 nov.) ; France 24 / AFP, Le Parisien (4 nov.).
- **Fichiers modifiés** : `index.html`, `data/events.js`,
  `data/candidates.js`, `data/sources.js`, `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check`, identifiants et URL de sources uniques,
  `git diff --check`.
- **Résultat** : édition du 4 novembre ; commit et push sur `main`.

## 2026-11-06 09:20 Europe/Paris (UTC+1) — mise à jour automatique

- **Environnement** : routine Grok Bot (vendredi, mode économe en tokens).
- **Travail effectué** : trois entrées ajoutées à la chronologie (ticket Bardella–Le Pen sur RTL le 4 nov. ; Odoxa-Backbone / Figaro du 5 nov. sur la primaire ; publication de la 5e édition de L’Avenir en commun le 6 nov.). Fiche Mélenchon : maturité portée au programme publié, sources et résumé actualisés. Rubrique « Insolite » : réaction de Lisnard à Patrick Sébastien (5 nov.). `data/polls.js` inchangé (Odoxa = souhait de primaire / cote, pas d’intentions de vote). Date d’édition et bandeau mis à jour. Sept sources ajoutées.
- **Sources consultées** : RTL (4–5 nov.) ; Le Figaro / Odoxa-Backbone, CNews (5 nov.) ; LFI, Le Parisien (5–6 nov.) ; BFMTV (vidéo Lisnard).
- **Fichiers modifiés** : `index.html`, `data/events.js`, `data/sources.js`, `data/candidates.js`, `data/anecdotes.js`, `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check`, identifiants et URL de sources uniques, références valides, `git diff --check`.
- **Résultat** : édition du 6 novembre ; commit et push sur `main`.

## 2026-11-09 09:25 Europe/Paris (UTC+1) — mise à jour automatique

- **Environnement** : routine Grok Bot (lundi, mode économe en tokens).
- **Travail effectué** : quatre entrées ajoutées à la chronologie : défections de députés GDR vers Mélenchon et Roussel « jusqu’au bout » (5–8 nov.) ; meeting de Mélenchon au Bourget (7 nov., remplace l’entrée « À venir ») ; Wauquiez pour un candidat unique « avant Noël » et réponse d’Attal à Philippe sur la primaire (8 nov.) ; Toluna Harris vague 9 pour M6 / RTL (3–5 nov., publié le 9 nov.). Fiche Roussel complétée. `data/polls.js` inchangé (série Ifop). Rubrique « Insolite » : les « repas du dimanche » de Mélenchon au Bourget (7 nov.). Date d’édition et bandeau mis à jour. Huit sources ajoutées.
- **Sources consultées** : RFI, franceinfo (7–8 nov.) ; Le Figaro, BFMTV, Midi Libre, Le Dauphiné (8 nov.) ; rapport Toluna Harris Interactive, RTL (9 nov.).
- **Fichiers modifiés** : `index.html`, `data/events.js`, `data/candidates.js`, `data/anecdotes.js`, `data/sources.js`, `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check`, identifiants et URL de sources uniques, références valides, `git diff --check`.
- **Résultat** : édition du 9 novembre ; commit et push sur `main`.

## 2026-11-11 09:30 Europe/Paris (UTC+1) — mise à jour automatique

- **Environnement** : routine Grok Bot (mercredi, mode économe en tokens).
- **Travail effectué** : trois entrées ajoutées à la chronologie : candidature de Teddy Riner (9 nov.) ; Zemmour officialise sa candidature au 20 h de TF1 (10 nov.) ; Retailleau propose par courrier une primaire droite/centre les 31 janvier et 7 février (10 nov.). Fiche Zemmour : résumé, position immigration et maturité (orientations de campagne) actualisés. Rubrique « Insolite » : Riner candidat sans renoncer aux JO 2028 (9 nov.). `data/polls.js` inchangé (aucun nouveau sondage d’intentions de vote depuis Harris vague 9). Date d’édition et bandeau mis à jour. Sept sources ajoutées.
- **Sources consultées** : Le Parisien, Ouest-France, Télé 2 Semaines (9 nov.) ; franceinfo, RTL (10 nov.) ; Le Figaro, TF1 Info (10 nov.), recoupés avec BFMTV / AFP et 20 Minutes (11 nov.).
- **Fichiers modifiés** : `index.html`, `data/events.js`, `data/candidates.js`, `data/anecdotes.js`, `data/sources.js`, `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check`, identifiants et URL de sources uniques, références valides, `git diff --check`.
- **Résultat** : édition du 11 novembre ; commit et push sur `main`.

## 2026-11-13 09:20 Europe/Paris (UTC+1) — mise à jour automatique

- **Environnement** : routine Grok Bot (vendredi, mode économe en tokens).
- **Travail effectué** : quatre entrées ajoutées à la chronologie : sondage Cluster17 / Politico testant Christine Lagarde (9–10 nov., publié le 11) ; Philippe répète son refus d’une primaire, réponses d’Attal et Lisnard au courrier de Retailleau (11–12 nov.) ; Bruno Le Maire présente 50 mesures sans être candidat (12 nov.) ; OpinionWay / CNews avec Teddy Riner (10–12 nov.). Entrée « À venir » : réunion des directeurs de campagne Retailleau, Attal, Lisnard (17 nov.). Fiche Le Maire actualisée. `data/polls.js` inchangé (série Ifop). Rubrique « Insolite » inchangée (aucune anecdote vérifiable en texte intégral). Date d’édition et bandeau mis à jour. Six sources ajoutées.
- **Sources consultées** : Politico (11 nov.) ; RTL, France 24 (11 nov.) ; franceinfo, CNews, Les Echos (12 nov.).
- **Fichiers modifiés** : `index.html`, `data/events.js`, `data/candidates.js`, `data/sources.js`, `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check`, identifiants et URL de sources uniques, références valides, `git diff --check`.
- **Résultat** : édition du 13 novembre ; commit et push sur `main`.

## 2026-11-16 09:25 Europe/Paris (UTC+1) — mise à jour automatique

- **Environnement** : routine Grok Bot (lundi, mode économe en tokens).
- **Travail effectué** : trois entrées ajoutées à la chronologie : sondage Elabe / BFMTV–La Tribune Dimanche (12–13 nov., publié le 14) ; appel de Gérard Larcher à une « méthode de départage » et socle de 400 parrainages annoncé pour Le Pen (14 nov.) ; Philippe accepte une discussion mais refuse toute primaire (15 nov.). Entrée « À venir » du 17 nov. sur la réforme des retraites de Le Pen précisée (11 h, siège du RN, avec Bardella). Rubrique « Insolite » : François Braun prend du recul de la campagne de Teddy Riner après avoir rédigé des fiches santé « sans savoir pour qui » (13 nov.). `data/polls.js` inchangé (série Ifop). Date d’édition et bandeau mis à jour. Dix sources ajoutées.
- **Sources consultées** : BFMTV, rapport Elabe, franceinfo, Le Figaro, HuffPost (14 nov.) ; BFMTV, Le Figaro / AFP, La Nouvelle République (15 nov.).
- **Fichiers modifiés** : `index.html`, `data/events.js`, `data/anecdotes.js`, `data/sources.js`, `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check`, identifiants et URL de sources uniques, références valides, `git diff --check`.
- **Résultat** : édition du 16 novembre ; commit et push sur `main`.

## 2026-11-18 09:20 Europe/Paris (UTC+1) — mise à jour automatique

- **Environnement** : routine Grok Bot (mercredi, mode économe en tokens).
- **Travail effectué** : les deux entrées « À venir » du 17 nov. deviennent des faits datés : présentation de la réforme des retraites de Marine Le Pen (abrogation de la réforme Borne au 1er janvier 2028, 62 ans / 60 ans pour les carrières précoces, 40 à 42 annuités, capitalisation obligatoire, référendum possible) ; première réunion des directeurs de campagne Attal, Retailleau, Lisnard sur la primaire (janvier, 2 euros, vote surtout électronique, charte, parrainages en discussion, camp Philippe absent). Position économie de Le Pen actualisée. `data/polls.js` inchangé (aucun nouveau sondage depuis Elabe). Rubrique « Insolite » inchangée (rien de vérifiable et pertinent). Date d’édition et bandeau mis à jour. Trois sources ajoutées.
- **Sources consultées** : France 24, franceinfo, Le Parisien (17 nov.), recoupés avec Europe 1 et Public Sénat (17 nov.).
- **Fichiers modifiés** : `index.html`, `data/events.js`, `data/candidates.js`, `data/sources.js`, `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check`, identifiants et URL de sources uniques, références valides, `git diff --check`.
- **Résultat** : édition du 18 novembre ; commit et push sur `main`.

## 2026-11-20 09:20 Europe/Paris (UTC+1) — mise à jour automatique

- **Environnement** : routine Grok Bot (vendredi, mode économe en tokens).
- **Travail effectué** : chronologie : sondage Ifop-Fiducial (13–16 nov., publié le 18) ; Lisnard conditionne la primaire à la participation de Philippe (18–19 nov.) ; Larcher « on va y arriver » (19 nov.) ; « À venir » : officialisation de la candidature de Villepin le 20 nov. (statut inchangé en attendant la déclaration). Fiche Lisnard complétée. Rubrique « Insolite » : candidats reprenant les codes de GTA 6 (19 nov.). `data/polls.js` inchangé (valeurs de l’hypothèse Philippe–Le Pen non relevées dans le rapport Ifop). Date d’édition et bandeau mis à jour. Huit sources ajoutées.
- **Sources consultées** : Ifop, 20 Minutes / AFP (18 et 19 nov.), Le Parisien (19 nov.), France 24 / AFP (19 nov.), RTL (19 nov.), RMC / BFMTV (20 nov.).
- **Fichiers modifiés** : `index.html`, `data/events.js`, `data/candidates.js`, `data/anecdotes.js`, `data/sources.js`, `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check`, identifiants et URL de sources uniques, références valides, `git diff --check`.
- **Résultat** : édition du 20 novembre ; commit et push sur `main`.

## 2026-11-23 09:12 Europe/Paris (UTC+1) — mise à jour automatique

- **Environnement** : routine Grok Bot (lundi, mode économe en tokens).
- **Travail effectué** : chronologie : Philippe publie le « volume 1 » de son programme et Tondelier se dit prête à une coalition autour de Mélenchon (18 nov.) ; Hollande repousse sa décision à février (19 nov.) ; Larcher puis la CFDT demandent d’avancer le scrutin (19–21 nov.) ; déclaration de candidature de Villepin (20 nov., remplace l’entrée « À venir ») ; Ifop / Sud Radio (terrain 2–4 nov., publié le 20) ; retrait de Ruffin (21 nov.) ; Lisnard durcit ses conditions sur la primaire (21–22 nov.). « À venir » : réunion primaire et conseil fédéral écologiste (26 nov.), vote des adhérents écologistes (10–13 déc.). Fiches : Ruffin passe en « Candidature retirée », Villepin en « déclaré » ; Philippe, Tondelier et Hollande complétés (dates de vérification inchangées). Rubrique « Insolite » : boutiques de campagne (17 nov.). `data/polls.js` inchangé. Date d’édition et bandeau mis à jour. Dix-sept sources ajoutées.
- **Sources consultées** : franceinfo, site de campagne d’É. Philippe, France 24, Europe 1, RTL, Le Parisien, notice Ifop (Commission des sondages), 20 Minutes, Les Echos, La Dépêche (17–22 nov.).
- **Fichiers modifiés** : `index.html`, `data/events.js`, `data/candidates.js`, `data/anecdotes.js`, `data/sources.js`, `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check`, identifiants et URL de sources uniques, références valides, `git diff --check`.
- **Résultat** : édition du 23 novembre ; commit et push sur `main`.

## 2026-11-25 09:03 Europe/Paris (UTC+1) — mise à jour automatique

- **Environnement** : routine Grok Bot (mercredi, mode économe en tokens).
- **Travail effectué** : chronologie : sondage Toluna Harris Interactive vague 10 pour M6, RTL et L’Express (18–19 nov., publié le 23) ; report de la réunion primaire droite-centre du 26 nov. au profit d’une rencontre autour de Gérard Larcher la semaine suivante (23–24 nov.). « À venir » : entrée du 26 nov. recentrée sur le conseil fédéral des Écologistes ; déplacement de Jordan Bardella aux Antilles (30 nov.–4 déc.), puis Mélenchon jusqu’au 18 déc. Rubrique « Insolite » inchangée (rien de neuf vérifiable). `data/polls.js` et fiches inchangés. Date d’édition et bandeau mis à jour. Six sources ajoutées.
- **Sources consultées** : rapport Toluna Harris Interactive, France 24 (24 nov.), Europe 1 (23 nov.), RMC (24 nov.), Public Sénat (19 nov.), RCI (23 nov.) ; vérification sans nouveauté : Cour de cassation (QPC Le Pen le 16 déc.).
- **Fichiers modifiés** : `index.html`, `data/events.js`, `data/sources.js`, `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check`, identifiants et URL de sources uniques, `git diff --check`.
- **Résultat** : édition du 25 novembre ; commit et push sur `main`.

## 2026-12-03 15:20 Europe/Paris (UTC+1) — mise à jour manuelle

- **Environnement** : Grok Bot, passe manuelle (la routine planifiée est en pause et n’a pas été modifiée).
- **Travail effectué** : chronologie depuis l’édition du 25 novembre : sondage OpinionWay / CNews (25–26 nov., publié le 26) ; programme outre-mer de Le Pen (27 nov.) ; dîner Larcher du 30 nov. sans accord sur la primaire ; accord Écologistes–LFI annoncé le 30 nov. (texte de 13 pages, vote des adhérents 10–13 déc.) ; tournée de Bardella en Martinique puis en Guadeloupe (30 nov.–3 déc., prévue jusqu’au 4) ; Ifop-Fiducial vague 8 (27–30 nov., publié le 1er déc.) ; livret d’Attal (74 engagements, 2 déc.) et délai jusqu’à Noël pour un mode de départage ; Riner dément tout retrait (2 déc.) ; Philippe sur le second quinquennat de Macron (2 déc.) ; retrait de Bouamrane au profit de Glucksmann (3 déc.) ; Le Pen annonce qu’elle dénoncerait la reconnaissance de la Palestine (3 déc.). « À venir » : meeting de Glucksmann le 6 déc. à La Villette ; vote écologiste actualisé ; Mélenchon aux Antilles (meeting au Robert le 13 déc.) ; Le Pen à Mayotte et à La Réunion à la mi-décembre ; QPC du 16 déc. inchangée. Le « comité Philippe » annoncé pour début novembre, jamais confirmé publiquement, est retiré des rendez-vous à venir. Les conclusions publiques du conseil fédéral du 26 novembre n’ont pas été établies de façon autonome ; le fait retenu est l’annonce du 30 novembre et le conseil fédéral extraordinaire du soir. Fiches : Tondelier et Mélenchon complétés (statut de Tondelier inchangé, toujours conditionnel) ; Attal complété ; position Europe de Le Pen complétée ; Bouamrane passe en « retiré » ; Teddy Riner ajouté au panorama élargi. Rubrique « Insolite » inchangée (rien de neuf à la fois vérifiable, daté et pertinent). `data/polls.js` inchangé (la série historique reste cantonnée à l’hypothèse Ifop Philippe–Le Pen, avec des vagues intermédiaires manquantes). Date d’édition et bandeau mis à jour. Vingt-cinq sources ajoutées.
- **Sources consultées** : rapport OpinionWay et CNews (26 nov.) ; franceinfo (27 nov., 30 nov.–3 déc.) ; RTL / AFP et BFMTV (30 nov.–1er déc.) ; Le Parisien, Le Figaro (30 nov. et 3 déc.) ; Europe 1 (Guadeloupe) ; Ifop-Fiducial (article, PDF et notice, 1er déc.) ; LCP (2 déc.) ; BFMTV (Riner, 3 déc.) ; sites de campagne de Glucksmann et de Mélenchon. Vérification sans nouveauté de fond : Cour de cassation (QPC le 16 déc.).
- **Fichiers modifiés** : `index.html`, `data/events.js`, `data/candidates.js`, `data/sources.js`, `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check`, identifiants et URL de sources uniques, références valides, `git diff --check`.
- **Résultat** : édition du 3 décembre ; commit et push sur `main`.

## 2026-12-04 18:50 Europe/Paris (UTC+1) — mise à jour manuelle

- **Environnement** : Grok Bot, passe manuelle (la routine planifiée est en pause et n’a pas été modifiée).
- **Travail effectué** : chronologie depuis l’édition du 3 décembre : Philippe écarte un retrait à Ajaccio (3 déc.) ; Roussel maintient sa candidature sur France 2 (3 déc.) ; blocage du convoi de Bardella à Pointe-à-Pitre (3 déc. au soir) et réactions du 4 décembre (plainte de Yoann Gillet, Le Pen, Barrot) ; Amiel appelle à une coalition du centre gauche à la droite (4 déc.) ; débat sur l’IA au sommet Adopt AI (4 déc.). Rendez-vous à venir inchangés (meeting de Glucksmann le 6 déc., vote écologiste 10–13 déc., Mélenchon aux Antilles, Le Pen à Mayotte et à La Réunion, QPC le 16 déc.). Fiches et `data/polls.js` inchangés (aucun nouveau sondage d’intentions de vote depuis l’Ifop du 1er décembre ; la série historique reste limitée à l’hypothèse Philippe–Le Pen). Rubrique « Insolite » inchangée (rien de neuf à la fois vérifiable, daté et pertinent). Date d’édition et bandeau mis à jour. Onze sources ajoutées.
- **Sources consultées** : franceinfo et ICI RCFM (Philippe, 3 déc.) ; franceinfo et Le Parisien (Roussel, 3–4 déc.) ; franceinfo et Le Parisien / AFP (Bardella, Le Pen, 4 déc.) ; Le Parisien / AFP et direct franceinfo (Amiel, 4 déc.) ; RTL, La Dépêche et Le Parisien (débat IA, 4 déc.). Vérification sans nouveauté de fond : aucun sondage postérieur à l’Ifop vague 8 ; pas de réaction officielle de LFI établie après le blocage en Guadeloupe ; Cour de cassation (QPC le 16 déc.).
- **Fichiers modifiés** : `index.html`, `data/events.js`, `data/sources.js`, `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check`, identifiants et URL de sources uniques, `git diff --check`.
- **Résultat** : édition du 4 décembre ; commit et push sur `main`.

## 2026-12-06 09:20 Europe/Paris (UTC+1) — routine Grok Bot

- **Environnement** : routine Grok Bot (mise à jour hebdomadaire planifiée).
- **Travail effectué** : chronologie depuis l’édition du 4 décembre : recours de Retailleau devant le Conseil constitutionnel sur les dates du scrutin (4–5 déc.) ; Toluna Harris vague 11 (2–3 déc., 2 103 inscrits, rapport daté du 7 déc., repris dès le 5) ; meeting de Mélenchon au Havre (5 déc.) ; Le Pen sur LCI : dernière campagne en cas de défaite, OTAN (5 déc.) ; tribune de 187 parlementaires pour un débat des quatre candidats de la droite et du centre, soirée proposée le 12 janvier (5–6 déc.). Entrée « À venir » du 6 décembre complétée (Roussel à Avion, Le Pen à Atreju à Rome, enquête Ipsos BVA–Cevipof) ; ajout du 12 janvier. Bandeau et date d’édition mis à jour. Fiches, analyses, scénarios et `data/polls.js` inchangés (les fourchettes du graphique ne reprennent pas encore Lisnard : à réexaminer lors d’une révision éditoriale). Rubrique « Insolite » passée en revue, inchangée. Onze sources ajoutées.
- **Sources consultées** : rapport Toluna Harris Interactive vague 11 (PDF) et L’Indépendant ; franceinfo et Le Monde (Retailleau) ; La Croix et TF1 Info (5 déc.) ; Le Figaro (Le Pen, LCI) ; franceinfo et La Tribune Dimanche (tribune) ; directs Le Monde et franceinfo du 6 déc.
- **Fichiers modifiés** : `index.html`, `data/events.js`, `data/sources.js`, `docs/PROJECT_HISTORY.md`.
- **Vérifications** : `node --check` sur `app.js` et `data/*.js`, identifiants et URL de sources uniques, `git diff --check`.
- **Résultat** : édition du 6 décembre ; commit et push sur `main`.
