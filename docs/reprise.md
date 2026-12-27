# Reprendre un chantier de Capi

[Méthode](../AGENTS.md) · [Chantiers](../TODO.md) · [État du produit](../SPEC.md)

Commencer par la décision que le lecteur doit pouvoir prendre. Pour une évolution, retrouver la [vision](product/vision.md), la [spécification](superpowers/specs/) et la [charte](design/charte-graphique.md) pertinentes. Vérifier les prérequis annoncés dans le plan avant de les utiliser.

| Si le problème concerne… | Suivre ce trajet |
| --- | --- |
| Une variété | [Identifiants et alias](content/variety-ids.json) → dossier source → [structure de fiche](content/variety-card-structure.md) et schéma de [contenu](../packages/content/) → page |
| Une note | Justificatif de l’axe dans [les preuves](content/) → [moteur](../scripts/lib/evidence-engine.mjs) → script de dérivation → valeur présentée. Appliquer [la revue de dérivation](../.agents/skills/verifier-derivation/SKILL.md). |
| Une recommandation | Choix utilisateur → persistance dans [l’application](../apps/web/) → règle pure dans [le domaine](../packages/domain/) → explication et traduction |
| Une image | [Méthode](content/images.md) → entrée de [la liste](../TODO-IMAGES.md) → manifeste, droits et rendu selon la charte |
| Un jeu de référence | Source documentée → [outils de construction](../tools/refs/) → sortie générée → consommateur. Vérifier les changements locaux avant toute régénération. |

## Passer le relais

Conserver le détail du lot dans sa fiche produit ou son plan. Indiquer le dernier résultat reproductible, le périmètre restant, les fichiers partagés en cours de modification et la prochaine action. Réserver les arbitrages durables aux [décisions](decisions/). Pour la rédaction, suivre [la notice](content/REDACTION.md).

Pour un audit seul, restituer les écarts et l’incertitude sans régénérer les données. Pour une livraison, distinguer les contrôles ciblés des neuf contrôles du § 9. Conserver le résultat de chaque commande. Un contrôle sur une seule variété ne valide pas le catalogue entier.
