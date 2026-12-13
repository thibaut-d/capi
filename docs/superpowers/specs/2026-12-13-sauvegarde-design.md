# Retrouver mon jardin sur un autre appareil

13 décembre 2026. Application de la vision § 19 et du contrat [socle](2026-09-16-capi-foundation-design.md)
§ sauvegarde. Sans compte et gratuit. Le jardin reste local. Une copie téléchargée
doit être conservée hors du téléphone. Elle contient des photos personnelles.

## Maquette mobile dans Réglages

    Mon jardin
    Langue
    Sauvegarde
    [Télécharger mon jardin]
    Conserve ce fichier privé sur un autre appareil.
    [Choisir une sauvegarde]
    Date du fichier
    Lieux · graines · plants · photos
    Ton jardin actuel sera remplacé.
    [Garder une copie du jardin actuel]
    [Restaurer ce jardin]  [Annuler]

Aucun changement avant confirmation. Vérifier le fichier et sa version, montrer
le contenu, laisser annuler. Si le jardin est rempli, proposer une copie préalable
et empêcher le remplacement si le jardin a changé entre-temps. En cas d’erreur,
garder le jardin intact. Restaurer les préférences et la progression des guides.
Prévenir en cas de stockage indisponible. Garder les boutons accessibles hors ligne.

Le ZIP contient manifest.json, data.json et les photos en deux tailles. La logique
pure vérifie les identifiants, les liens, le format et les versions. Le navigateur
vérifie l’intégrité des fichiers et remplace les tables ensemble. Tester un aller-retour
entre deux profils, l’annulation, les fichiers incomplets et les versions futures.
