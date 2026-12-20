# CLAUDE.md — spécificités Claude Code

Lis d'abord [AGENTS.md](AGENTS.md) : la méthode, l'autorité des documents et la règle **penser
utilisateur (UX → architecture de l'information → design) avant technique**. Ce fichier n'ajoute
que ce qui est propre à Claude Code sur ce dépôt.

- Windows 11, PowerShell ; le Bash Git est disponible pour les scripts POSIX courts. **Ne jamais
  écrire un script ou un fichier par heredoc dans l'outil Bash** : il transforme les `\b`, `\d`,
  `\s` des expressions régulières en caractères de contrôle invisibles (incident du 2026-09-20 :
  frontières de mot perdues, 276 faux dossiers) et fait disparaître backticks et `$` d'une chaîne
  entre guillemets doubles (`node -e "…"` compris). Écrire tout script en `.mjs` avec l'outil
  Write (dans `tmp/` s'il est jetable), puis l'exécuter.
- Monorepo pnpm (Node 22) : `pnpm install`, `pnpm --filter web dev` (site), le gate d'AGENTS.md § 9.
  Pour vérifier le site construit : `pnpm --filter web build` puis `pnpm --filter web preview` —
  depuis un agent, Astro 7 met `preview` **en arrière-plan** (daemon) ; l'arrêter par
  `pnpm --filter web exec astro preview stop`. Playwright lance le sien avec `--ignore-lock`
  (premier plan) ; Lighthouse sert `dist/` lui-même.
- Ressources partagées, voir AGENTS.md § 5 et § 9. Playwright démarre son propre serveur sur
  un port libre. Utiliser `pnpm --filter web e2e` et laisser la file commune gérer l'attente.
  Les rapports de succès sont temporaires. `CAPI_KEEP_REPORTS=1` les conserve pour analyse.
  Pour les captures, `--update-snapshots` ne réécrit une
  référence que si l'écart dépasse la tolérance : un petit changement voulu (un texte d'aide) exige
  `--update-snapshots=all`. Pour « caché », tester `toBeHidden()`, jamais l'attribut `hidden` seul
  (un `display` en CSS l'annule).
- L'agent ne voit pas l'écran : toute page se vérifie par capture Playwright
  (`apps/web/e2e/*.spec.ts`, `toHaveScreenshot`, références dans `e2e/*-snapshots/`) comparée à
  `docs/design/reference/charte-2026-11/` selon [la charte](docs/design/charte-graphique.md), puis par le
  propriétaire. Une tâche UI est « écrite, non vérifiée »
  tant que la capture n'est pas validée.
- Python 3 pour les manipulations de texte de `sources/` et `docs/` ; `scripts/*.mjs` pour les
  pipelines hérités (climat, scores) en cours de migration vers `tools/refs`.
- Sources web : ouvrir chaque URL avec WebFetch (ou curl) avant de la citer ; sur 403 ou page
  vide « enable JavaScript », essayer `scripts/fetch-with-chrome.mjs` (Chrome installé piloté par
  CDP — passe ASHS, Kokopelli, Pepperworld, OSU ; pas Cloudflare complet ni Reddit) ; noter les
  403/404 dans la section « tentés sans succès » du `sources.md` concerné plutôt que de deviner.
  **Jamais** de « à lire / à visionner à la main », de journal à tenir ou de mesure à produire par
  le propriétaire : on fait avec ce qu'on atteint, on grade honnêtement, on continue (AGENTS.md § 5).
- Questions au propriétaire : **une par une**, avec l'outil AskUserQuestion, une seule question par
  appel, contexte en langage simple et recommandation en premier (AGENTS.md § 5 ; confirmé le
  2026-12-01, « bien mieux »). Après une relecture ou une analyse, ne pas lui résumer le rapport :
  lui poser les décisions qui en sortent. Il dicte souvent et répond hors des options proposées :
  lire sa réponse libre, la reporter, et en tirer la question suivante.
- Mémoire de session : les décisions du propriétaire vont dans le document d'autorité concerné le
  jour même (voir AGENTS.md § 2), pas seulement dans la mémoire de l'agent.
- Sessions parallèles fréquentes : `git status` avant de commiter, `git add` explicite de ses
  fichiers, jamais `git add -A` ni `commit -am` ; on ne touche pas aux fichiers modifiés par
  l'autre session (`sources/`, `.dev/`, souvent `TODO.md`).
- Skills superpowers, par feature : brainstorming → spec (`docs/superpowers/specs/`) → plan
  (`docs/superpowers/plans/`) → exécution par sous-agents (une tâche, un gate vert, un commit) →
  revue. Pour un chantier de contenu ou de modèle, le « brainstorming » commence par les questions
  utilisateur, jamais par le schéma.
