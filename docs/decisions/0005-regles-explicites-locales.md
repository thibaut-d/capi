# 0005 — Recommandations et diagnostic par règles explicites, en local

Date : 2026-09-16. Statut : accepté.

**Contexte.** L'app doit dire quoi planter, où et quand, et expliquer pourquoi ; le plant doctor
part de ce qu'on voit et propose plusieurs diagnostics. Tout doit marcher hors ligne, sans compte,
et rester compréhensible par un enfant comme par un expert.

**Décision.** Pas de LLM ni de service distant : des fonctions pures dans `packages/domain`
(`checkHeight` et `usablePlantHeightCm` en premier) qui rendent un verdict `{ status, reason }` à
partir des attributs structurés des fiches et du setup ; un arbre de diagnostic écrit dans le
contenu. Les seuils sont sourcés (grades A à E) ou marqués « règle à sourcer ».

**Conséquences.** Testable en Vitest pur (chaque règle a un test et un cas de refus), explicable
(la raison est une clé i18n), hors ligne, gratuit à exécuter. Le moteur avance règle par règle,
avec sa spec (feature 6) ; ce qu'il ne sait pas, il le dit (« donnée manquante »).
