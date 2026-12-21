# Allemagne et Autriche · Premier relevé du 21 décembre 2026

Quand quelqu’un demande une variété, distinguer la lignée, ses couleurs et
les lots mélangés avant de proposer sa fiche. Les [146 lignes du relevé](releve-at-de-2026-12-21.tsv)
comptent les produits de trois vendeurs, avec recoupements entre catalogues.
40 noms ont une piste dans le catalogue, trois correspondent à des assortiments
et 103 restent à identifier. Aucun changement de priorité commerciale sur la
seule ressemblance d’un nom.

## Ce qui a été lu

- [Samen Maier](<https://www.samen-maier.at/produkt-kategorie/bio-saatgut/bio-gemuesesamen/bio-paprika-chillis>) · D, inspiration seule. 10 produits bio.
- [ReinSaat, piments](<https://www.reinsaat.at/shop/DE/pfefferoni_chili/>) · D, inspiration seule. 54 produits.
- [ReinSaat, poivrons](<https://www.reinsaat.at/shop/DE/paprika/>) · D, inspiration seule. 55 produits.
- [Bingenheimer Saatgut, catalogue 2025–2026](<https://info.bingenheimersaatgut.de/dateien/downloads/2025-2026_Hauptkatalog_DE_web.pdf>) · D,
  inspiration seule. Tableau p. 60, références individuelles p. 61 à 64.
  27 références distinctes. Les espèces sont celles qu’annonce ce catalogue.

Pour les trois rubriques autrichiennes, exécuter
`node scripts/survey-austria.mjs tmp/autriche.tsv` vers un fichier neuf.
Les 119 titres ont été retrouvés dans les pages produit. Le premier tri
par identifiants donne 29 correspondances possibles. Une seconde lecture
des noms de fiche, des alias et des formes ajoute cinq pistes, dont
NuMex Suave Red après séparation de la référence Pa44.
En Allemagne, six noms ont une correspondance possible. La comparaison
ignore accents, casse et ponctuation. Elle n’établit ni la stabilité
ni la disponibilité en stock.

## Cas à ne pas fusionner automatiquement

- NuMex Suave G777 est jaune d’après le tableau allemand. Ne pas l’ajouter
  aux vendeurs des lignées rouge ou orange sur la seule base du nom.
- Corno di Bue figure parmi les autres noms de Corno di Toro. Vérifier les
  lots Rosso et Giallo avant de les rattacher aux formes. Conserver aussi
  les noms courts Corno Rosso et Corno Giallo du catalogue allemand.
- Thunder Cacho Brown ressort parmi les formes de Thunder Mountain Longhorn.
  Conserver cette piste comme telle tant que la parenté n’est pas établie.
- Les trois mélanges de ReinSaat restent hors du compte des lignées.
  Conserver chacun des codes de sélection RS-Pa et les précisions de sélection.

Pour la suite, confronter les 103 titres sans correspondance aux documents
des obtenteurs et aux dénominations locales, puis seulement verser les
produits retenus dans le relevé commun et recalculer la diffusion. Ces trois
vendeurs ne représentent pas la totalité des deux marchés.
