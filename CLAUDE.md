# CLAUDE.md — spécificités Claude Code

Lis d'abord [AGENTS.md](AGENTS.md) : la méthode, l'autorité des documents et la règle **penser
utilisateur (UX → architecture de l'information → design) avant technique**. Ce fichier n'ajoute
que ce qui est propre à Claude Code sur ce dépôt.

- Windows 11, PowerShell ; le Bash Git est disponible pour les scripts POSIX courts. **Ne jamais
  écrire un script par heredoc dans l'outil Bash** : il transforme les `\b`, `\d`, `\s` des
  expressions régulières en caractères de contrôle invisibles (incident du 2026-09-20 : frontières
  de mot perdues, 276 faux dossiers). Écrire tout script ou fichier avec l'outil Write, puis
  l'exécuter.
- Pas encore de scaffold applicatif : le dépôt contient `docs/`, `sources/`, `ideas/`, `scripts/`.
  Node 22 pour les scripts `.mjs`, Python 3 pour les manipulations de texte.
- Sources web : ouvrir chaque URL avec WebFetch (ou curl) avant de la citer ; sur 403 ou page
  vide « enable JavaScript », essayer `scripts/fetch-with-chrome.mjs` (Chrome installé piloté par
  CDP — passe ASHS, Kokopelli, Pepperworld, OSU ; pas Cloudflare complet ni Reddit) ; noter les 403/404 dans la
  section « tentés sans succès » du `sources.md` concerné plutôt que de deviner. **Jamais** de
  « à lire / à visionner à la main », de journal à tenir ou de mesure à produire par le
  propriétaire : on fait avec ce qu'on atteint, on grade honnêtement, on continue (AGENTS.md § 5).
- Mémoire de session : les décisions du propriétaire vont dans le document d'autorité concerné le
  jour même (voir AGENTS.md § 2), pas seulement dans la mémoire de l'agent.
- Sessions parallèles fréquentes : `git status` avant de commiter, `git add` explicite de ses
  fichiers, jamais `git add -A`.
- Skills superpowers : brainstorming → spec → plan par feature ; pour un chantier de contenu ou de
  modèle, le « brainstorming » commence par les questions utilisateur, jamais par le schéma.
