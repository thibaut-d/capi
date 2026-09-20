# 0003 — Contenu éditorial dans le dépôt, en JSON validé par Zod

Date : 2026-09-16. Statut : accepté.

**Contexte.** Le catalogue (toutes les variétés du commerce), le guide et le diagnostic sont du
contenu structuré, multilingue, relu par des agents et par le propriétaire, et réutilisable hors de
l'app (site, livre, fiches papier). Un CMS ou du texte libre dans le code rendrait la relecture et
la validation impossibles.

**Décision.** Une fiche = un fichier JSON dans `packages/content/`, un schéma Zod par type dans
`packages/content/schemas/`, validation en CI (`tools/validate-content` : Zod, références croisées,
images, licences). Le code n'y lit rien directement : il passe par `content/src/index.ts` ou par les
collections Astro déclarées sur les mêmes schémas. Les scores sont dérivés des preuves par script,
jamais saisis.

**Conséquences.** Chaque changement de contenu est un diff lisible ; une fiche invalide casse le
build, pas la production. Le contenu est embarqué au build, servi en deux niveaux (index léger +
fiches à la demande). Le schéma et `docs/content/variety-card-structure.md` changent ensemble.
