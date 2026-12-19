# 0010 — Recharger une fiche locale du jardin

19 décembre 2026 · Complément à la décision 0006.

## Contexte

La compilation statique connaît les pages de l’application. Les lieux et les plantes
sont créés ensuite sur chaque appareil. Un lien direct vers une fiche locale renvoie
une erreur 404 avant que le service worker ne contrôle le navigateur.

## Décision

Le routeur conserve les chemins internes des fiches de lieux et de plantes.
Dans le navigateur, il place leur chemin relatif dans le fragment de la page
`/app/`, par exemple `/app/#/lieux/<identifiant>`. Les liens publics du guide et du
catalogue restent inchangés. La page 404 reconnaît les deux anciens formats de
fiche et les redirige uniquement vers le jardin du même site.

## Conséquences

Un rechargement en ligne demande au serveur la page statique du jardin et
le routeur ouvre la fiche sur l’appareil. Le fragment ne transmet pas l’identifiant
au serveur. Le lien ne transfère aucune donnée à un autre appareil. Si la fiche
manque, proposer le retour au jardin. Le mode hors ligne requiert toujours une
première mise en cache.
