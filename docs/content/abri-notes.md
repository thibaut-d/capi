## Abri · contrôle des hypothèses du 18 décembre 2026

Question du jardinier — « Est-ce que mon tunnel suffit pour cette variété ? »
La réponse doit distinguer l’avance possible au printemps, les nuits froides et
la fin de saison. Pour un tunnel non chauffé, ne pas promettre une température
minimale. Garder la mention d’estimation visible et expliquer ce qui la fait varier.

### D’où viennent les valeurs

La [spécification de saisie, § 3.5](../superpowers/specs/2026-09-17-setup-input-and-derivation-design.md)
associe +2 °C la nuit à un mur exposé au sud et trois semaines à chaque extrémité
de la saison à une serre froide. Le [calcul extérieur](../../packages/domain/src/recommend/outdoor.ts)
applique les deux à tout abri. Le gain s’ajoute à la fois aux minima nocturnes et
aux moyennes utilisées dans le cumul de chaleur. Ces deux effets sont distincts.

- [Utah State University, High Tunnels](https://extension.usu.edu/vegetableguide/production/high-tunnels)
  — B, lu le 18 décembre 2026, inspiration seule. Pour les piments sous grand tunnel,
  l’université propose un repiquage trois à quatre semaines avant la pleine terre.
  Elle prévoit une protection supplémentaire en cas de nuit froide. Ce conseil local
  ne démontre ni une protection fixe contre le gel ni une prolongation symétrique en automne.
- [University of Nevada, Reno, High Tunnel During Winter Conditions](https://extension.unr.edu/small-business-education/pub.aspx?PubID=8280)
  — B, lu le 18 décembre 2026, inspiration seule. Dans l’ouest du Nevada, les
  maxima augmentent sous tunnel, mais les minima restent proches de l’extérieur
  et peuvent descendre plus bas. Impossible d’en déduire une correction universelle
  pour un balcon français ou une serre chauffée.

### Sensibilité des verdicts

`pnpm exec tsx scripts/audit-garden-verdicts.mjs` après compilation. Même sélection
de 1 417 variétés, même option abri activée, chaque colonne comparée à la règle actuelle.

| Ville | Retirer seulement les 2 °C | Retirer seulement les 21 jours de chaque côté | Retirer les deux |
| --- | ---: | ---: | ---: |
| Lyon | 582 | 0 | 582 |
| Paris | 686 | 0 | 686 |
| Bordeaux | 583 | 90 | 583 |

Les colonnes ne s’additionnent pas. Un verdict inchangé peut masquer un calendrier
différent. Ces comptages ne mesurent pas la précision horticole. Avant de modifier
les règles, distinguer gain de jour et de nuit, vérifier séparément printemps et
automne, puis tester le calendrier et les recommandations sur plusieurs climats.
Aucun nouveau seuil n’est introduit.

### Contrôle saison par saison · 21 décembre 2026

Question pratique — « Si je gagne quelques jours au printemps, mon dernier
piment sera-t-il aussi protégé en automne ? » Les deux mesures ne se déduisent
pas l’une de l’autre.

- Printemps. [Tomates de plein champ et sous tunnel, figure 5](https://scispace.com/pdf/high-tunnel-and-field-production-of-organic-heirloom-3q14mivccz.pdf#page=6)
  — A, résultats et figure lus le 21 décembre, inspiration seule. Pendant
  l’épisode du 21 au 26 mars 2008, minimum rapporté de 2,5 °C sous tunnel
  contre 0 °C dehors. Les mesures d’air sont espacées de quinze minutes.
  La plantation en plein champ était plus tardive. L’accumulation de chaleur
  diurne a été plus rapide sous tunnel de mars à mai. Il s’agit d’une autre
  culture et d’un épisode particulier, insuffisant pour fixer une date de sortie.
- Été et automne. [Poivrons à Absaraka, Dakota du Nord, tableaux 1 et 2](https://www.frontiersin.org/journals/horticulture/articles/10.3389/fhort.2026.1804248/full)
  — A, tableaux et résultats lus le 21 décembre, inspiration seule. Essai
  d’irrigation, deux campagnes. Les différences ci-dessous sont calculées
  à partir du tableau 2 (2023), sous tunnel moins plein champ, en °C.

| Mois | Moyenne | Maximum | Minimum |
| --- | ---: | ---: | ---: |
| Juin | +2,6 | +2,3 | +5,2 |
| Septembre | +2,3 | +1,8 | +4,1 |
| Octobre | +2,4 | +0,5 | −0,8 |

En octobre, le minimum atteint −4,6 °C sous tunnel et −3,8 °C dehors.
Une moyenne supérieure peut donc coexister avec un minimum inférieur.
Les extrema mensuels ne sont pas des gains nocturnes mesurés à heure égale.
Utiliser les en-têtes des colonnes pour les calculs, car le commentaire de
juin intervertit moyenne et maximum. Novembre n’a pas de témoin extérieur.
Ni les trois semaines symétriques ni un bonus uniforme de 2 °C ne sont
établis par ces essais. Garder les paramètres comme estimations.
