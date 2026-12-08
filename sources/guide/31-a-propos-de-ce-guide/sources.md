# Sources — 31. À propos de ce guide

Domaine essentiellement méthodologique (comment le guide calcule ses notes, comment fonctionne la
recommandation, crédits) : rien à chercher sur le web, à l'exception des unités et conversions.

## Guides et articles

- [Wikipedia — Conversion of units](https://en.wikipedia.org/wiki/Conversion_of_units) — Wikipédia (anglais), encyclopédie
  · Droits : **réutilisable** (CC BY-SA 4.0, attribution « Wikipedia contributors »)
  · Pages : « Unités et conversions »
  · Ce qu'on y prend : la formule Celsius ↔ Fahrenheit (relation affine, pas un simple facteur). Ne couvre pas les conversions cm/pouces ni litres/gallons : à compléter avec un tableau standard (facteurs fixes bien connus, pas besoin de source pour de l'arithmétique).

## Notes

- Les autres pages du domaine (comment sont calculées les notes, comment marche la recommandation, ce que « très adaptée » veut dire, d'où viennent nos données, crédits des images, le piment n'est pas une note) décrivent le fonctionnement interne de Capi : elles se rédigent à partir de la conception du produit, pas de recherche web.

## Page « Unités et conversions » (2026-12-08)

Wikipédia (Conversion of units, grade E) n'est plus la source des formules : elle est remplacée par le NIST. Copies de lecture dans `tmp/hi/`.

- NIST Guide to the SI, annexe B.8 (alphabétique), https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8 — niveau **B**, lu avec curl (`tmp/hi/nist-b8.txt`) : t/°C = (t/°F − 32)/1,8, écart de température 0,555 556, gallon américain 3,785 412 L, gallon impérial 4,546 09 L, pouce 2,54 cm.
- NIST, annexe B.9 (par grandeur), https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9 — niveau **B**, lu avec curl (`tmp/hi/nist-b9.txt`) : pouce 2,54 cm en gras (exact), livre avoirdupois 0,453 592 4 kg. Le gallon et la livre ne sont pas en gras dans le tableau : la page écrit « environ ».
- NIST, préfixes SI, https://www.nist.gov/pml/owm/metric-si-prefixes — niveau **B**, lu avec curl (`tmp/hi/nist-prefix.txt`) : micro 10⁻⁶, milli 10⁻³.
- Oklahoma State University Extension, LED grow lights for plant production, https://extension.okstate.edu/fact-sheets/led-grow-lights-for-plant-production.html — niveau **B**, lu avec `scripts/fetch-with-chrome.mjs` (curl renvoie 403 ; `tmp/hi/osu-led.txt`) : PPF et PPFD en µmol par m² et par seconde, DLI en mol par m² et par jour.
- Oklahoma State University Extension, Electrical conductivity and pH guide for hydroponics (HLA-6722), https://extension.okstate.edu/fact-sheets/electrical-conductivity-and-ph-guide-for-hydroponics.html — niveau **B**, lu avec le script Chrome (`tmp/hi/osu-ec.txt`) : EC en mS/cm, parfois en µS/cm. Sa phrase de conversion est à l'envers (« multiplié par 1 000 ») : corrigée par les préfixes du NIST, dit dans le détail.
- UMass Amherst, How to use pH and EC pens, https://www.umass.edu/agriculture-food-environment/greenhouse-floriculture/fact-sheets/how-to-use-ph-ec-pens-to-monitor-greenhouse-crop-nutrition — niveau **B**, lu avec le script Chrome (`tmp/hi/umass-ec.txt`) : 1,0 mmhos/cm = 1,0 dS/m = 1,0 mS/cm.
- Bluelab, What are the different conductivity scales ?, https://support.bluelab.com/hc/en-us/articles/205237090-what-are-the-different-conductivity-scales-what-do-they-mean- — niveau **D** (fabricant), lu avec curl (`tmp/hi/bluelab.txt`) : ppm 500 = EC × 500, ppm 700 = EC × 700, exemple 2,4. Dit comme une convention d'appareil, jamais comme une règle de culture.
- Bosland et Baral 2007, HortScience 42(2), copie UC Davis, https://asi.ucdavis.edu/sites/g/files/dgvnsk5751/files/inline-files/pepperproject-bhutjolokiahortsciart_0.pdf — niveau **A**, relu (`tmp/sh/bosland2007.txt`) : ppm de capsaïcinoïdes mesurés par HPLC sur fruits séchés et moulus, convertis en SHU en multipliant par 16.
- Tentés sans succès : une page de l'association ASTA (méthode 21.3, correction du facteur de réponse de la capsaïcine, baisse des SHU d'environ 5,6 à 5,78 %) a été lue mais son adresse exacte n'est pas conservée : non citée.
