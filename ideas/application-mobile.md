# Application mobile — ce qui a été défini (2026-09-16 → 18)

Format spécifié en premier, avant que la PWA, Roblox et le livre ne soient mis sur la table. Le
détail fait foi dans [docs/superpowers/specs/2026-09-16-capi-foundation-design.md](../docs/superpowers/specs/2026-09-16-capi-foundation-design.md)
et les specs de setup ; ce fichier résume les décisions pour pouvoir les comparer aux autres formats.

## Produit

- « Quoi planter ? Où ? Quand ? » — un planificateur, pas un livre : Mes graines (❤️ / 📦), Mes
  emplacements (setups composables avec slots), verdicts expliqués (« très adaptée / adaptée / limite /
  non » avec les critères), calendrier, plantes suivies avec journal et photos, plant doctor
  (observer → question → diagnostic → action), guide de 718 pages en parcours et collections.
- Deux lecteurs : enfant de 11 ans dyslexique (niveau 1, gros caractères, une colonne, pictos) et
  adulte expert (détail à la demande). Multi-crop prévu (tomates, aromatiques) : on dit `crop`, jamais
  « piment » pour la plante cultivée dans le code.
- Freemium : le contenu essentiel et la sauvegarde ne sont jamais bloqués ; premium sur les
  recommandations avancées, le doctor avancé, les outils.

## Technique

- **React Native + Expo** (SDK 57, React 19, nouvelle architecture), Expo Router, TypeScript strict,
  100 % JS (pas de module natif maison), Android d'abord, iOS via EAS Build (pas de Mac).
- **Hors ligne total, sans serveur** : contenu dans le bundle (JSON validé par Zod), données
  utilisateur dans **expo-sqlite + Drizzle** (tables setups, slots, candidates, seeds, plants, phases,
  events, photos, setup_events, taste_profile, entitlements), état d'écran en Zustand, formulaires
  RHF + Zod.
- **Photos** : dossier privé de l'app + copie dans la galerie ; jamais hébergées par nous.
- **Sauvegarde** : export/import manuel (zip) + sauvegarde système Android ; Google Drive direct plus
  tard. Jamais payante.
- **i18n** dès le premier jour : fr, en, de, es, it (i18next + expo-localization).
- **Design system maison** (pas Material, pas Paper) : charte crème / pinceau, blocs typés
  (definition, steps, stageTable, doDont, keyPoints, comparison…), react-native-svg, Reanimated.
- Moteur de recommandation pur (dossier `domain/`, sans React ni RN) : deux niveaux (adaptation puis
  préférences), un « non » plafonne le verdict, checks par critère (hauteur, lumière, température,
  volume de pot, saison, taille), stratégie de saison tardive (rocoto).
- Illustrations produites par Codex sur brief (`TODO-IMAGES.md`), style des fiches brouillon comme
  référence de densité, jamais leurs images.

## Pour et contre, vu des autres formats

- Pour : le seul format qui fait vraiment « suivre mes plantes » (photos, caméra, notifications,
  hors ligne fiable, base locale robuste) ; les stores sont un canal de découverte (« piment »,
  « chili grow ») ; la revue Google Play est légère pour une app sans compte.
- Contre : compte développeur (Google 25 $ une fois, Apple 99 $/an), délais de revue à chaque mise
  à jour de contenu (sauf si le contenu est chargé à distance, ce qui contredit « sans serveur »),
  pas d'URL partageable ni de référencement, iOS sans Mac plus lent à déboguer.
- Passerelle : `content/`, `domain/`, les jetons du design system et les schémas Zod sont
  réutilisables par la PWA et par le générateur de livre sans modification.
