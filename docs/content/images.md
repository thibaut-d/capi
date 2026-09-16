# Images de contenu : provenance, format, pipeline

Établi le 2026-09-17. Les fiches sont **très visuelles et peu textuelles** ; les images en sont la
moitié. Ce document dit d'où elles viennent, comment elles sont nommées, validées et produites.

## 1. Deux sources autorisées

| Source | Quand | Obligations |
| --- | --- | --- |
| **Libre de droits** : Wikimedia Commons, Creative Commons (CC0, CC BY, CC BY-SA), domaine public, banques libres (Unsplash, Pexels…) | photos réelles de variétés, de symptômes, de matériel | licence compatible avec une app distribuée ; auteur, URL et licence enregistrés ; attribution affichée dans l'app (écran « Crédits ») pour CC BY / BY-SA ; **pas de NC ni de ND** |
| **Générée** par ChatGPT / Codex à partir d'un prompt écrit par un agent | héros de fiche, illustrations pédagogiques, coups de pinceau, décors végétaux, tout ce que Commons n'a pas | prompt conservé dans le manifeste pour pouvoir régénérer ; style conforme à la [charte](prompts/visual-charter.md) |

Jamais : image sous copyright sans licence, capture d'un site marchand, logo de marque (Plagron,
Root Riot…) autrement que par une photo libre ou une illustration générique « flacon A / flacon B ».

## 2. Où et comment

- Dossier : `assets/content/<collection>/<id>/<nom>.webp` — collections `varieties`, `guides`,
  `doctor`, `setups`, `ui` (pinceaux, décors).
- Format : **WebP**, qualité 80. Largeur : 1600 px pour un héros ou une image pédagogique, 800 px
  pour une vignette, 400 px pour une icône ou un décor. Pas de texte incrusté dans l'image : le
  texte est rendu par l'app, localisé, en grand.
- Nommage : minuscules, tirets, sens avant style : `hero`, `fruit`, `fruit-cut`, `flower`, `plant`,
  `step-1`, `symptom-lower-leaves`, `leaf-good`, `leaf-bad`.

## 3. Le manifeste

Chaque image référencée par le contenu a une entrée dans `src/content/images.json` :

```jsonc
{
  "varieties/carolina-reaper/hero.webp": {
    "kind": "generated",
    "prompt": "Photo réaliste premium d'un Carolina Reaper rouge vif sur pied, feuillage vert, lumière naturelle, fond flou, sans texte",
    "generator": "chatgpt-image",
    "generatedAt": "2026-10-02",
    "alt": { "fr": "Un Carolina Reaper rouge vif sur la plante" }
  },
  "doctor/magnesium-deficiency/symptom-interveinal.webp": {
    "kind": "licensed",
    "author": "Jane Doe",
    "url": "https://commons.wikimedia.org/wiki/File:…",
    "license": "CC BY-SA 4.0",
    "modified": true,
    "alt": { "fr": "Feuille de piment jaune entre les nervures, nervures vertes" }
  }
}
```

`npm run validate:content` vérifie : chaque image référencée par une fiche existe sur le disque
**et** dans le manifeste ; chaque entrée `licensed` a `author`, `url`, `license` dans la liste
autorisée ; chaque entrée `generated` a `prompt` ; chaque image a un `alt` en `fr`. Une image sur le
disque sans entrée est une erreur (on ne garde pas d'images orphelines).

## 4. Le pipeline Codex

ChatGPT Codex est le second agent du projet, en charge des illustrations (et, à l'occasion, de code
sur la partie illustration de l'app). Il lit [AGENTS.md](../../AGENTS.md) comme tout agent, puis
[TODO-IMAGES.md](../../TODO-IMAGES.md), la liste des images à produire.

Le cycle :

1. Un agent (Claude Code, en écrivant une fiche) ajoute à `TODO-IMAGES.md` une entrée par image
   manquante : chemin cible, taille, prompt complet, référence de style, statut `todo`.
2. Codex génère l'image, la place au chemin cible au bon format, ajoute l'entrée `generated` au
   manifeste avec le prompt réellement utilisé, passe le statut à `done`, lance
   `npm run validate:content`, commit.
3. Le propriétaire regarde le rendu sur Expo Go ; s'il refuse, l'entrée repasse à `todo` avec un
   commentaire, et le prompt est corrigé.

Un prompt d'image dit toujours : le sujet précis, « photo réaliste premium » ou « illustration
simple et colorée » ou « pictogramme plein », la lumière et le fond, **« sans texte »**, et le format
(vertical / carré / bandeau). Il ne demande jamais une fiche entière.

## 5. Les pictogrammes

Les pictogrammes (cœur, piment, éclair, pousse, panier, soleil, fenêtre, ciseaux, lampe, pot,
calendrier, flamme, goutte, coche, croix…) ne sont **pas** des images de contenu : ce sont des SVG
du design system (`src/ui/icons`), pleins et colorés, rendus en code pour être nets à toute taille
et recolorables par l'accent de la fiche. Ils sont dessinés ou générés une fois, puis versionnés
comme du code.
