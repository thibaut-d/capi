# Sources — Les piments increvables : qui résiste à quoi ?

Page créée le 2026-09-19 (plan v1.8, marque ⚒). Brief complet dans `docs/content/guide-plan-pages.json`
(slug `les-piments-increvables-qui-resiste-a-quoi`). Aucune recherche ciblée n'a encore été menée
pour cette page : ce fichier fixe le cadre et liste ce que le dépôt sait déjà, puis les pistes à lire.

## Ce que la page doit tenir

- **Pas de score global.** « Résistant » ne veut rien dire seul. La page sépare neuf axes, chacun
  adossé à un trait de la structure v2 (`docs/content/variety-card-structure.md`) :
  1. manque d'arrosage, oubli de plusieurs jours — `droughtTolerance`
  2. sol argileux, forte rétention d'eau, pot qui reste trempé — `waterloggingTolerance` (ajouté v1.8)
  3. nuits fraîches, printemps froid — `coldTolerance`
  4. canicule, plein soleil contre un mur sud, pot qui chauffe — `heatTolerance`
  5. manque de lumière, fenêtre, mi-ombre — `lightNeed` bas
  6. sol pauvre, jamais d'engrais, petit volume de terre — `lowFertilityTolerance` (ajouté v1.8)
  7. vent et pluie, tige souple ou cassante, maladies de feuillage — `diseaseResistance`
  8. gel léger — `frostTolerance` (à part : presque aucune variété)
  9. taille brutale et petit pot — `pruningTolerance`, `scores.smallContainer`
- **La question du goût en tête.** Black Pearl et la plupart des ornementales coriaces ont un goût
  correct mais quelconque ; on les plante pour le feuillage noir, les fruits dressés qui virent du
  noir au rouge, et la survie. La page le dit en une ligne et renvoie aux exceptions « bonnes ET
  solides » (collection « Increvables ET bons », vide tant que les traits ne sont pas remplis).
- **Un grade par affirmation**, comme pour la fenêtre sans LED : observé chez des cultivateurs,
  annoncé par l'obtenteur, mesuré en essai. Une jauge « sécheresse 5/5 » venue d'une fiche brouillon
  ne se transcrit pas sans source.
- **Ce que la résistance coûte** : moins de fruits, plus petits, souvent moins bons.

## Déjà dans le dépôt

- Fiches brouillon (famille collection, restent dans `sources/guide/collections/`) :
  `guide-illustre-des-piments-resistants.json` (« Piments de survie extrême », 12 variétés, 4 favoris :
  Black Pearl, Black Olive, Black Hawk F1, Basket of Fire ; mention explicite « pas un classement de
  goût ») et `chatgpt-image-10-sept-2026-16-13-20.json` (« Top piments ornementaux — résistance à la
  sécheresse & rapidité », 10 variétés, jauges sécheresse / vitesse / négligence, « source : USDA, AAS,
  NC State » non vérifiée). À reprendre comme **hypothèses à sourcer**, pas comme données.
- Goût de Black Pearl et Royal Black : « geschmacklich nichts besonderes » (forum chili-pepper.de,
  fil 1066, D.B.) — relu pour la fenêtre sans LED, voir
  `../../16-environnements/produire-des-fruits-derriere-une-baie-vitree/sources.md` et
  `docs/content/window-production-notes.md` (Black Pearl : « réussit en petit pot, goût quelconque »,
  grade B). Chris12345 (chili-pepper.de, fil 1639) : Black Pearl 20 fruits sur fenêtre.
- Setup « Le coin négligé du jardin » dans `docs/content/setups-from-the-field.md` : Black Pearl
  citée comme « annuum d'ornement, coriace ».
- Tolérance aux nuits fraîches : Rajametov 2021 (cité dans le plan pour la collection « nuits
  fraîches ») — trait variétal et continu, à réutiliser pour l'axe 3.
- Espèce : Psychedelic Black Pearl est un annuum « à sourcer avant d'écrire »
  (`docs/content/knowledge-base-organisation.md` § 5).

## Pistes à lire (aucune n'a encore été ouverte pour cette page)

- Notice de sortie de 'Black Pearl' par l'USDA-ARS (Stommel & Bosland, HortScience, vers 2005) et
  lauréat All-America Selections 2006 : ce que l'obtenteur revendique réellement (feuillage,
  port, chaleur) — et ce qu'il ne revendique pas (sécheresse ?). Idem pour 'Black Olive' et la
  série ornementale USDA (Stommel).
- Fiches d'essais universitaires sur les ornementales en massif (Texas A&M, NC State, universités
  du Sud des États-Unis) : conditions de plein soleil et d'arrosage réduit en jardin d'ornement.
- Littérature sur l'hypoxie racinaire du Capsicum (waterlogging) : chercher s'il existe des
  différences variétales documentées — sinon l'axe 2 dit honnêtement « aucune variété connue ».
- Essais de tolérance à la chaleur en floraison (avortement des fleurs au-dessus de 32-35 °C) avec
  comparaison de cultivars.
- Forums (chili-pepper.de, hot-pain.de, thehotpepper.com) : retours « oubliée trois semaines »,
  « dans l'argile du fond du jardin », à grader comme observations.
