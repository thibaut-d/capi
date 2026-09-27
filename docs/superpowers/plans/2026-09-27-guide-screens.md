# Parcours du guide en écrans — plan d'implémentation (phase 1 : gabarit + « Semer »)

> **Exécution :** par Opus (demande du propriétaire), superpowers:executing-plans, tâche par tâche.
> La phase 2 (les six autres pages) se planifie après la validation du pilote par le propriétaire.

**But :** remplacer le rendu actuel des pages de parcours par des écrans (spec § 3), sortir les
consignes internes du texte public, et refaire « Semer » comme page pilote.

**Spec :** [2026-09-27-guide-screens-design.md](../specs/2026-09-27-guide-screens-design.md).

## Contraintes globales

AGENTS.md (couches, i18n, gate § 9, git explicite) et CLAUDE.md (pas de heredoc ; port 4321 libre avant
`e2e` ; `--update-snapshots=all` pour un changement sous la tolérance ; `toBeHidden()` pour « caché »).
Aucun texte interne rendu. Aucun fait sans source dans les écrans.

## Points d'attention de la revue

1. Une page de parcours encore `planned` : la carte du parcours dit « Bientôt » **sans** consigne
   interne, et « Étape suivante » la saute. Test tâche 3.
2. Un écran sans image ni chiffre clé : titre + texte seuls, sans cadre vide. Test tâche 2.
3. `localStorage` indisponible (navigation privée) : la progression ne s'affiche pas, rien ne casse.
   Test tâche 3.
4. Anglais absent : repli sur le français sans champ vide. Test tâche 2.
5. Une page hors parcours (sans `screens`) garde son rendu par `body`. Test tâche 2.

---

### Tâche 1 : le modèle (`brief`, `summary`, `screens`)

**Fichiers :** `packages/content/schemas/page.ts`, `tools/validate-content/src/validate.ts`, tests
associés, `docs/content/REDACTION.md` (section pages), les 5 JSON de `packages/content/pages/`.

- Schéma : `brief: localizedText.optional()` ; `screens: z.array(screenSchema).default([])` avec
  `screenSchema = z.strictObject({ id, title, text, figure?: { value: string, unit?: string, label: localizedText }, image?: string, icon?: string, block?: pageBlockSchema, details?: { text: localizedText, sources: [{ label: string, url?: url, grade: 'A'|'B'|'C'|'D'|'E' }] } })`.
- Validateur (erreurs, messages qui disent quoi raccourcir) : `summary.fr` une phrase et ≤ 20 mots ;
  refus si `summary` contient « Forme attendue », « Message principal », « Explique » ; écran : titre
  ≤ 6 mots, texte ≤ 2 phrases et ≤ 45 mots, bloc ≤ 5 lignes ; page `published` d'un parcours : 3 à
  8 écrans ; `image` doit exister dans `images.json` ; ids d'écran uniques.
- Migration : pour chaque page, déplacer l'actuel `summary` dans `brief`, écrire un vrai `summary`
  « tu sauras… » (pour les pages `planned`, une phrase neutre tirée du titre).
- Tests : un fixture de chaque refus ; une page valide avec écrans ; une page sans écrans reste valide.
- Gate ; commit « Pages du guide : consigne interne dans brief (jamais rendue), summary public d'une phrase, écrans bornés ».

### Tâche 2 : le rendu d'une page en écrans

**Fichiers :** `apps/web/src/ui/astro/GuideScreen.astro`, `ScreenFigure.astro`,
`apps/web/src/lib/page-screens.ts` (+ test : projection pure écran → vue, langue, repli fr),
`apps/web/src/pages/[lang]/guide/page/[id].astro`, `apps/web/src/styles/global.css`,
`apps/web/src/i18n/ui.ts`.

- Si `screens.length > 0` : en-tête (« Étape N sur 7 », points, titre, `summary` en police de lecture
  casse normale), écrans, fin de page (« ✓ Étape N terminée », bouton « Étape suivante », « Pour aller
  plus loin » = `related`). Sinon : rendu `body` actuel inchangé.
- Écran : image (`images.json` + crédit CC existant) ou `figure` (picto + valeur en très grand) ou rien ;
  titre `h2` ; texte ; bloc via les composants existants (KeyPoints, NumberedSteps, TintedPanel,
  Callout) ; `details` dans le composant `Details` existant avec liste des sources et grade.
- Typo : corps 19-20 px mobile, interligne 1,5, `max-width: 45ch` pour le texte d'écran, sous-titre
  de page en police de lecture (corriger `PageHeader` : le sous-titre n'est plus en capitales).
- Tests unitaires de la projection ; e2e : aucun texte du `brief` dans le HTML ; écran sans image montre
  le chiffre ; « En savoir plus » replié (`toBeHidden` sur son contenu) puis ouvert.

### Tâche 3 : la page du parcours et la progression

**Fichiers :** `apps/web/src/pages/[lang]/guide/[path].astro`, `apps/web/src/ui/astro/StepList.astro`,
`apps/web/src/app/islands/PathProgress.tsx` (+ test), `apps/web/src/lib/guide.ts`.

- Cartes : vignette (image du 1er écran ou picto), titre, `summary`, durée de lecture (mots / 150 par
  minute, arrondie), « Bientôt » sans texte interne pour une page `planned`.
- Îlot `PathProgress` : lit/écrit `capi.pathProgress` (try/catch) ; coche les cartes lues ; bouton
  « Commencer » ou « Reprendre à l'étape N » ; sur une page, marque la page lue quand le dernier écran
  entre dans la vue (IntersectionObserver) et coche les points de l'en-tête.
- « Étape suivante » : première page publiée après celle-ci (logique existante de `pathNeighbours`).
- Tests : `localStorage` qui lève ⇒ aucune erreur, pas de coches ; page planned sans consigne ; suivante
  saute les pages planned.

### Tâche 4 : le parcours à sept pages et « Semer » en pilote

**Fichiers :** `packages/content/paths/commencer.json`, deux JSON `planned` nouveaux
(`les-premieres-semaines.json`, `recolter.json`), `semer-une-graine-de-piment.json`, `TODO-IMAGES.md`.

- `commencer.json` : les sept pages dans l'ordre de la spec § 2.3 ; intro « Sept étapes pour ton
  premier piment, de la graine à la récolte. »
- « Semer » en 6 écrans à partir du contenu actuel et de
  `sources/guide/02-graines-et-germination/semer-une-graine-de-piment/` (sources.md relu : chaque
  chiffre d'« En savoir plus » cité avec sa source et son grade) : Le matériel · Humidifie le terreau ·
  Une graine, à plat · Recouvre d'un centimètre · Au chaud, à 25 °C · Patience.
- `TODO-IMAGES.md` : section « Parcours Commencer » avec le style commun, puis une entrée par écran
  illustré (ce que l'image montre, mesures exactes, format 1200×900, chemin
  `assets/content/guide/<page>/<écran>.webp`, statut « à faire »).
- Captures Playwright à 390 px : page du parcours, « Semer » en entier ; gate complet ; push (la CI
  déploie sur brindilo.com) ; **le propriétaire relit sur son téléphone** avant la phase 2.
