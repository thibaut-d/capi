# Sources — Black Pearl (*Capsicum annuum*, USDA-ARS / U.S. National Arboretum, 2005)

Variété du backlog (annexe A du plan), tête d'affiche de la page « Les piments increvables : qui
résiste à quoi ? » et de la collection « Piments qui pardonnent la négligence ». Fiches détaillées,
grades et axes dans
[`../../01-bases/les-piments-increvables-qui-resiste-a-quoi/sources.md`](../../01-bases/les-piments-increvables-qui-resiste-a-quoi/sources.md)
(sections 1 et 2) ; ici, l'essentiel par champ de la fiche variété v2. La variante à feuillage
panaché a son dossier : [psychedelic-black-pearl](../psychedelic-black-pearl/sources.md) (photo
Commons CC BY-SA du Black Pearl parent).

## Identité et lignée (obtenteur)

- [USNA Plant Introduction — 'Black Pearl' (PDF, mars 2006)](https://www.usna.usda.gov/assets/images/as_standard_image/Capsicum_annuum_Black_Pearl.pdf) — **lu** ; copie locale `usna-black-pearl-plant-introduction-2006.pdf` (hors git)
  · John Stommel (USDA Vegetable Laboratory) et Robert J. Griesbach (USNA) ; croisement 94C27 (sélection pourpre d'une population *open-pollinated* de **'Royal Black'**) × 86-Arb-1 (vert, grappes de petits fruits ronds) ; essais IL, MD, FL et AAS 2004 ; CRADA avec Pan American Seed ; AAS 2006.
- [Stommel & Griesbach 2005, HortScience 40(5):1571-1573](https://doi.org/10.21273/HORTSCI.40.5.1571) — abstract lu : F8 vraie de semence ; '86 Arboretum-1' introduit par Thomas Barksdale (jardin de démonstration USNA, 1986). Corps de l'article à lire.
- `lineage` : parent 'Royal Black' ; variante 'Psychedelic Black Pearl' (mutation panachée, à sourcer).

## Plante et fruit

- 18 in × 12 in (≈ 45 × 30 cm), 2-3 ft en climat chaud (USNA) ; 14-18 in, jusqu'à 3 ft (Pan American) ; 1-1,5 ft (MOBOT) ; 20 cm à ≈ 1 m selon le pot chez les cultivateurs allemands (Hot-Pain 20891).
- Feuillage vert jeune, noir brillant au soleil (« matures to glossy black with high light and heat », Pan American) ; fleurs violettes en fascicules, « not ornamental » (USNA) ; fruits ronds 0,6 in, 6-8 par grappe dressée, noir → rouge cerise ; affichage 80-120 (140) j (USNA) ; « take 100 days or longer » (Pepper Geek) ; levée lente en premier essai français (Nanie 2021).
- `plant.decorative` : élevé — feuillage noir, fruits dressés, tient sa forme sans taille (USNA, AAS, MOBOT).

## Piquant et goût

- 10 000-30 000 SHU (Wikipedia) ; ≈ 30 000 (Pepper Geek, Central Texas Gardener) ; 25 000 avec forte variabilité de plant à plant (chili-plants.com) ; 50 000-100 000 chez un vendeur français — chiffre à écarter.
- Goût : « similar to a red bell pepper, but with a strong kick of heat » (Pepper Geek) ; « citrus undertone with a slow burn » (Wikipedia/PepperScale) ; **« schmeckt nicht gut », « wie bei einer Zierchili », « bescheiden »** (trois cultivateurs, Hot-Pain 2014) ; « geschmacklich nichts besonderes » (chili-pepper.de 1066). Le seul « damn good » vient d'un vendeur.
- `scores.taste` : correct mais quelconque ; graines nombreuses, chair fine (phönix4). `chili.scovilleEvidence` : `vendorEstimate`.

## Traits : ce que chaque source soutient

| Trait | Valeur proposée | Preuve | Grade |
| --- | --- | --- | --- |
| `heatTolerance` (feuillage, affichage) | high | « withstand high heat and humidity » (USNA) ; MOBOT ; Central Texas ; LSU | C |
| `heatTolerance` (nouaison) | **low** | classée *heat-sensitive* par le pollen, Gajanayake 2011 | A |
| `droughtTolerance` | medium | biomasse inchangée sous déficit modéré en serre, Niu 2006 ; claims AAS / Pepper Geek | B |
| `waterloggingTolerance` | low | sol drainé exigé (USNA, MOBOT) ; « don't overwater » en argile (Central Texas) | C |
| `lightNeed` | high pour le noir ; produit à la fenêtre | Pan American ; 20 fruits à la fenêtre (chili-pepper 1639) ; fleurit en février sur rebord mais mûrit mal (Hot-Pain 9426) | B |
| `lowFertilityTolerance` | medium (à confirmer) | « minimal fertilizer » (AAS, chili-plants.com) ; MOBOT demande un sol riche | D |
| `coldTolerance` | low | non classée tolérante au froid (Gajanayake 2011) ; > 18 °C pour fleurir (vendeur) | B |
| `frostTolerance` | none | annuelle, rentrer avant 40 °F (Central Texas) | C |
| `pruningTolerance` | non requis | « do not require pruning » (USNA) ; « pinch young plants » (MOBOT) | C |
| `smallContainer` | bon | 6-8 in pots (Pan American) ; petit pot (chili-pepper 1066) | B |
| pH | large | « tolerate a wide range of soil pH » (USNA) ; 7-8,5 (vendeur) | C |
| `perennial` | oui si rentrée | hivernée sur fenêtre (Hot-Pain 9426) ; « can live much longer » (Central Texas) | B |

## Photos

- Commons : *Capsicum annuum Black Pearl 5zz.jpg* (David J. Stang, 2006, US National Arboretum) — CC BY-SA 4.0 ; déjà relevée dans [psychedelic-black-pearl/sources.md](../psychedelic-black-pearl/sources.md).

## À lire encore

Stommel & Griesbach 2005 (corps), Gajanayake 2011 (tableau CTRI), Niu 2006 (chiffres), garden.org
(avis IL et WA), Oklahoma Proven — tous bloqués aux robots le 2026-09-19, voir la section 10 des
sources de la page.

<!-- window-production:start -->

## Production derrière une fenêtre sans LED ⌂

Candidat **secondaire** de l'axe `WINDOW_NATURAL_LIGHT_PRODUCTION` ([window-production-notes.md](../../../../docs/content/window-production-notes.md) § 7) — état de la documentation : **B**, pas une note.

Bloc `evidence.windowProduction` de la fiche ([structure v2 § 4.5](../../../../docs/content/variety-card-structure.md)) : `grade` = B, `observations` = `obs-black-pearl-chris`.

### Observations

- `obs-black-pearl-chris` — Chris12345, DE · grade B
  · Chaîne : floraison → nouaison → grossissement ; rien en période sombre
  · Conditions : fenêtre · orientation non dite · éclairage non précisé · mois 5 · 20 fruits
  · Limites : 20 fruits et fleurs en cours en mai 2021 sur fenêtre ; goût quelconque (1066)
  · Source : [mph, HatchChileFestival, Lauser, Chris12345, Dropselmops — forum, 2020](https://chili-pepper.de/threads/chilisorten-fuer-die-fensterbank-indoor.1639/) · Droits : **inspiration seule** · relue : oui
  · Source : [mph, D.B. — forum](https://chili-pepper.de/threads/aromatische-chili-fuer-das-zimmer.1066/) · Droits : **inspiration seule** · relue : oui

Règles : jamais « produit en hiver » à partir d'une recommandation de vendeur ; « fruits mûrs en décembre » ≠ nouaison hivernale ; une fenêtre est un budget lumineux (orientation, heures de soleil direct, latitude, saison) — le verdict est celui du moteur pour le setup de l'utilisateur, la preuve ci-dessus est ce qu'il a le droit d'afficher comme « observé ».

<!-- window-production:end -->
