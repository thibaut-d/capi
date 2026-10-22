# Comprendre les actions de la fiche variété

Retour du propriétaire du 2026-10-22 : les icônes seules ne permettent ni de
comprendre le rôle du cœur et du paquet, ni de voir la conséquence du clic.

Le lecteur doit reconnaître deux actions : « Ça m’intéresse » et « J’ai les
graines ». Le statut actif reste visible. Après écriture réussie, un court message
confirme le résultat et un lien mène à Mes graines. Sur la fiche, un rappel explique
que les listes se retrouvent sur cet appareil. Les cartes reprennent les mêmes
libellés. Un second clic sur le statut actif retire la variété ; changer de statut
la déplace. Cette logique existante de la spec parcours du jardinier § 2.7 demeure.

Maquette avant code : `docs/design/mockups/actions-mes-graines.html`. Pas de nouveau
stock, de compte ni de semis créé par ces actions. Prévoir un retour d'erreur et
bloquer les doubles clics pendant l'enregistrement. Textes fr/en dans l'i18n existante.

Vérification : transition envie → possédée → retrait, persistance après navigation,
lien vers les deux listes, confirmation accessible, absence de débordement à 320 px.
Gate complet, commit des seuls fichiers de ce chantier, push et contrôle en ligne.

Le contrôle réel a également trouvé que le lien étiré de la carte interceptait les
clics sur les icônes du catalogue. Les contrôles passent devant cette surface ;
un test navigateur vérifie le clic et l'accès à la liste à 320 px.

La relecture de la destination a révélé que le nom des variétés occupait la
colonne de 2 rem réservée aux pictogrammes du guide. Une classe dédiée aux listes
de graines rend le nom sur sa largeur normale et garde les boutons tactiles.
La couleur de sélection utilise le jeton existant `color-accent-sun` : l'ancien
nom de variable ne correspondait à aucun jeton et la sélection restait grise.

## Vérification du 2026-10-22

Les neuf commandes du gate local sont à zéro : lint, types, 554 tests unitaires,
contenu, références, jetons, build, 73 tests navigateur et Lighthouse. L'avertissement
SEO prévu de `/app` (`noindex`) reste inchangé. Le parcours vérifie le déplacement
et le retrait, la persistance après navigation, les erreurs de stockage et les
clics du catalogue. Captures à 320 px relues dans `tmp/seed-actions/` ; la référence
de la fiche Reaper a été actualisée après contrôle du nouveau bloc d'actions.
