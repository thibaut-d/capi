# Sources — Ce qu'on met dans le pot (premier lot : neuf fiches et le comparatif)

Fiches : `packages/content/things/{perlite,vermiculite,pouzzolane,pierre-ponce,fibre-de-coco,billes-d-argile,biochar,lombricompost,bti}.json`.
Comparatif : `packages/content/pages/perlite-pouzzolane-ou-pierre-ponce.json`.
Lues le 2026-12-02. Grades : A étude primaire ou revue à comité de lecture, B institution ou extension universitaire, C documentation spécialisée, D vendeur ou association de producteurs, E communauté.

## URL lues

| Grade | Source | Ce qu'on en a tiré |
| --- | --- | --- |
| B | Oklahoma State University Extension, *Soilless Growing Mediums*, HLA-6728, 2021 — https://extension.okstate.edu/fact-sheets/soilless-growing-mediums.html (lue via `scripts/fetch-with-chrome.mjs`, WebFetch 403) | perlite (poussière, 3 à 4 fois son poids d'eau, algues et moucherons, calibres), vermiculite (échange de cations, amiante possible, calibres, pas de stérilisation vapeur), coco (gonflement ×6, sodium et chlore, calcium et magnésium), billes d'argile (pH 7, drainage, flottent), ponce (coût élevé, neutre, réutilisable) |
| B | EPA, *I used vermiculite to enhance my potting soil, should I be concerned?* — https://www.epa.gov/asbestos/i-useused-vermiculite-enhance-my-potting-soil-should-i-be-concerned | vermiculite : risque minimal pour l'usage de jardin ; dehors ou aéré, garder humide, ne pas rapporter la poussière |
| B | CDC NIOSH, Pocket Guide to Chemical Hazards, perlite — https://www.cdc.gov/niosh/npg/npgd0491.html | REL 10 mg/m³ total, 5 mg/m³ respirable ; irritation yeux, peau, voies respiratoires |
| D | Perlite Institute, *Water-Holding Capacity of Perlite* (PDF, lu avec pdftotext) — https://www.perlite.org/wp-content/uploads/2019/06/Perlite-Water-Holding-Capacity.pdf | eau retenue 20-40, 30-50, 40-60, 60-90 % selon la taille ; chiffre de l'association des producteurs, donc grade D |
| B | UC IPM, Pest Notes : Fungus gnats — https://ipm.ucanr.edu/PMG/PESTNOTES/pn7448.html | Bti : larvicide, nontoxique pour les personnes, ne persiste pas en intérieur, renouveler environ tous les cinq jours ; Steinernema feltiae plus durable |
| B | NPIC (Oregon State University), *Bacillus thuringiensis general fact sheet* (PDF, lu avec pdftotext) — https://www.npic.orst.edu/factsheets/BTgen.pdf | Bt israelensis contre moustiques, mouches et moucherons immatures ; très peu toxique pour les mammifères par inhalation et ingestion ; pratiquement non toxique pour oiseaux et poissons |
| A | Santos Coello et Ríos Mesa, *Physical Properties of the Canary Islands' Volcanic Pyroclastic Materials as Horticultural Substrates*, Horticulturae 9(4), 2023 — https://www.mdpi.com/2311-7524/9/4/414 | tableau 3 : tuf grossier, intermédiaire, fin ; ponce 0-8 mm ; noms pouzzolane, tuf, tezontle, scorie. La valeur WBC du tezontle paraît aberrante dans l'extraction : non utilisée |
| D | HORIBA, *pH and Conductivity Measurements in Coconut Coir Substrate* — https://www.horiba.com/tur/water-quality/applications/agriculture-crop-science/ph-and-conductivity-measurements-in-coconut-coir-substrate/ | pH 5,4-6,2 ; EC 1:2 de 0,26 à 0,75 mS/cm ; coco lavée, parfois tamponnée au calcium. Fabricant d'appareils : grade D |
| B | University of Vermont Extension, *Potting mixes for organic growers* — https://www.uvm.edu/vtvegandberry/factsheets/pottingmix.html | coco : pH d'environ 6, jusqu'à 9 fois son poids d'eau, sels ; compost 20 à 50 % du volume ; compost jeune, ammoniac ; vermiculite apporte calcium et magnésium |
| A | Şahin, Geboloğlu et Kartal, *Effects of Adding Vermicompost to the Peat-Perlite Mixture on the Development of Pepper Seedlings*, Turkish J. Agric. Food Sci. Technol. 8(sp1), 2020 — https://agris.fao.org/search/fr/records/675981a4c7a957febdf99cb3 (résumé seulement) | 5, 10, 20 % ; 10 et 20 % améliorent poids et racines ; propriétés du lombricompost utilisé |
| A | Zulfiqar et al., *Biochar : an emerging recipe for designing sustainable horticulture under climate change scenarios*, Front. Plant Sci., 2022 — https://pmc.ncbi.nlm.nih.gov/articles/PMC9760838 (texte intégral lu via l'API Europe PMC, la page PMC exige une vérification de navigateur) | pH 5,9 à 12,3 (moyenne 8,9), porosité 50-70 %, surface 100-800 m²/g, densité < 0,6 g/cm³ |
| B | University of Georgia Extension, circulaire C1292-04 — https://fieldreport.caes.uga.edu/publications/C1292-04/ | 50 % de biochar de déchets verts à la place de la tourbe : porosité totale et capacité en eau inchangées, air réduit mais dans 15-30 % |

## Tentés sans succès

- https://ucanr.edu/node/101549 (UC ANR, tableau des propriétés physiques de milieux en conteneur) : 403.
- https://journals.ashs.org/downloadpdf/view/journals/hortsci/42/5/article-p1274.pdf (Gizas et al., 2007, pierre ponce en culture hors-sol) : 403 à WebFetch, et `scripts/fetch-with-chrome.mjs` n'a capturé aucun PDF. Non cité.
- https://ouci.dntb.gov.ua/en/works/9jAO2Jwl/ : 403 ; l'article des Canaries a été lu directement chez MDPI.
- https://ask.ifas.ufl.edu/publication/ep623 (UF IFAS EP623) : trop de redirections.
- https://www.ctahr.hawaii.edu/oc/freepubs/pdf/GHGS-10.pdf (CTAHR Hawaï) : PDF numérisé sans texte lisible. Non cité.
- https://www.gardenorganic.org.uk/news/biochar (Garden Organic) : 403, et la page rendue par Chrome n'a rien rendu de lisible. Non cité : le « chargement » du biochar n'est donc pas affirmé.
- https://pods.okstate.edu/fact-sheets/HLA-6728pod.pdf : non ouverte (la fiche HTML a servi).
- https://www.cdc.gov/niosh/chemicals/pel88/pell-pages/PERLITE.html : non ouverte ; le statut juridique de la valeur OSHA (15 mg/m³) n'est pas tranché, on ne cite que les REL du NIOSH.
- Cornell eCommons (bitstream a4df0ec3…) : redirige vers un PDF « temperaturetrials », sans rapport. Non cité.

## Limites connues

- Aucune source lue ne donne de valeurs mesurées pour la pouzzolane française elle-même : les chiffres viennent d'un tuf des Canaries (même famille, nom différent). La fiche le dit.
- Les valeurs de la ponce sont reprises par l'étude des Canaries d'autres travaux, avec d'autres granulométries.
- Biochar : aucun essai sur le piment lu. Lombricompost : un seul essai sur piment (résumé).
- Vermiculite : la mention de l'amiante est celle de l'extension d'Oklahoma ; la contamination historique de la mine de Libby n'a pas été lue sur une page ouverte et n'est pas écrite.

## Images (Wikimedia Commons, licence lue via l'API par fichier)

| Fiche | Fichier | Licence | Auteur |
| --- | --- | --- | --- |
| perlite | File:Expanded & popped perlite (Hollinger Quarry, Wilson Creek Range, Nevada, USA).jpg | CC-BY-2.0 | James St. John |
| vermiculite | File:Vermiculite1.jpg | CC-BY-SA-3.0 | KENPEI |
| pouzzolane | File:Scoria Macro Digon3.jpg | CC-BY-SA-3.0 | Jonathan Zander (Digon3) |
| pierre-ponce | File:Pumice stones.JPG | CC-BY-SA-3.0 | Mauro Cateb |
| fibre-de-coco | File:Brick of coco coir.JPG | CC-BY-3.0 | MatiasMiika |
| billes-d-argile | File:Hydroton.jpg | CC-BY-SA-3.0 | Lucis |
| biochar | File:Biochar ready for application.jpg | CC-BY-SA-4.0 | GIZ Bush Control and Biomass Utilisation Project |
| lombricompost | File:Worm.casts.jpg | CC-BY-3.0 | Red58bill |
| bti | File:A mosquito dunk (cropped).jpg | CC0 | Inpacod2 |
