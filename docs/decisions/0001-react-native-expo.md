# 0001 — React Native + Expo pour l'application mobile

Date : 2026-09-16. Statut : accepté (le calendrier est fixé par 0006 : mobile après la PWA).

**Contexte.** L'app mobile doit sortir sur Android puis iOS, sans Mac, avec un seul agent qui code.
Flutter et React Native sont à égalité sur le rendu et le hors ligne ; ils diffèrent sur le
pipeline de build et sur le partage de code avec le web.

**Décision.** React Native avec Expo (Expo Router, EAS Build), 100 % JavaScript/TypeScript, aucun
module natif Kotlin ou Swift écrit pour ce projet.

**Conséquences.** L'argument décisif est le pipeline iOS sans Mac (EAS Build) ; Flutter ne serait
à égalité qu'avec un Mac. Le contenu, le moteur et les jetons (0006) sont en TypeScript et se
partagent tels quels. Les modules natifs se limitent à ceux fournis par Expo.
