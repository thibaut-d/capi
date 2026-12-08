import fs from 'node:fs';
const txt = `

## Lot « coco » — pages Comprendre la fibre de coco, Tamponner la coco, pH en coco, EC en coco (2026-12-08)

Vérification de rétractation (api.crossref.org, champ updated-by) : aucun retrait pour de Kreij & van Leeuwen 2001, Handreck 1993, Abad 2002, Noguera 1997, Yeo 2023, Wamser 2017, Rubio 2011, Pimentel-Pujols 2026.

Lus en entier (WebFetch ou fichier local) : Wamser 2017 (PLOS ONE), Rubio 2011 (SciELO), Pimentel-Pujols 2026 (PMC), Yeo 2023 (MDPI), RHS (coir), Canna (formes de coco), Botanicare (calcium, magnésium et coco), CANNA COCO (canna-uk), Atami (growing with coco), House & Garden (Cocos A&B), CANNA AQUA, Purdue HO-255-W (PDF local, texte extrait avec pypdf).
Lus par le résumé seulement : de Kreij & van Leeuwen 2001, Handreck 1993, Noguera 1997 (via OpenAlex, texte du résumé), Abad 2002 (via PubMed, résumé).

Tentés sans succès :
- tandfonline.com (de Kreij 2001, Handreck 1993) : 403 en WebFetch, « not captured » avec scripts/fetch-with-chrome.mjs ; résumés lus par OpenAlex.
- sciencedirect.com (Abad 2002) : « not captured » avec scripts/fetch-with-chrome.mjs ; résumé lu par PubMed.
- extension.okstate.edu (HLA-6722, EC et pH pour l'hydroponie) : 403 en WebFetch ; non citée dans les nouvelles pages.
- scielo.br (lien direct de l'article Rubio 2011) : 404 ; texte lu par le lien de redirection du DOI.
- CANNA AQUA (other.canna.com) ne donne pas de plage de pH pour la coco, seulement pour AQUA en circuit recirculant : utilisée seulement pour la dérive du pH (grade D).
- Coco For Cannabis (protocoles de tamponnage maison) : non rouverte pour ce lot, donc aucune dose ni durée reprise.
`;
fs.appendFileSync('sources/guide/12-coco/sources.md', txt, 'utf8');

const img = `## Pages Coco, comprendre, tamponner, pH, EC (2026-12-08)

Aucune photo libre posée. Une image serait utile.

### guide/comprendre-la-fibre-de-coco/trois-tailles.webp
- Statut : todo
- Écran : comprendre-la-fibre-de-coco / trois-tailles (non branché : la page est publiée avec un picto)
- Taille : 1200 × 900, paysage 4:3
- Style : photoréaliste (style commun de la charte § 2)
- Référence : docs/design/reference/charte-2026-11/ (pour l'ambiance, jamais pour le contenu)
- Prompt : Photographie macro éditoriale réaliste, lumière naturelle douce. Trois petits tas de coco horticole côte à côte sur un plan clair : de la fine poussière brune, des fibres brunes enchevêtrées, de gros morceaux irréguliers (chips). Fond calme. Aucun texte, aucun chiffre, aucune lettre, aucune marque, aucune main.
`;
fs.writeFileSync('tmp/todo-images-coco.md', img, 'utf8');
