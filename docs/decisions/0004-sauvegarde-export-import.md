# 0004 — Sauvegarde par export/import et backup système ; Drive direct différé

Date : 2026-09-16. Statut : accepté.

**Contexte.** Les données utilisateur (setups, plants, photos) vivent en local, sans serveur. Une
perte de téléphone ne doit pas tout effacer, et la sauvegarde ne doit jamais dépendre d'un paiement
(vision § 19). La synchronisation Google Drive / iCloud demande OAuth, un development build sur
mobile et une gestion des conflits.

**Décision.** Première version : export/import manuel d'une archive (téléchargement ou partage de
fichier sur le web, outils de l'OS sur mobile), plus le backup système sur mobile (Android Auto
Backup, iCloud) ; sur le web, `navigator.storage.persist()` demandé. La synchronisation directe
(Drive appData, iCloud) vient après, comme feature séparée.

**Conséquences.** Zéro OAuth, zéro backend, zéro development build pour sortir. Le format d'archive
(manifeste, données, photos) sera défini dans `packages/domain` par la feature 9 et servira aux
deux sauvegardes. La sauvegarde reste toujours gratuite.
