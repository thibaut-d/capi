import {
  backupSources,
  findRepositoryRoot,
  inspectStatus,
  restoreSources,
  saveConfiguration,
} from './sync.js';

function usage(): never {
  console.error(`Usage :
  pnpm sources:configure -- <dossier-Google-Drive>
  pnpm sources:status
  pnpm sources:backup
  pnpm sources:restore [--overwrite]

La restauration normale ne remplace jamais un fichier local différent. Utilisez --overwrite
uniquement après avoir examiné les conflits avec sources:status.`);
  process.exitCode = 2;
  throw new Error('Commande invalide');
}

function printPaths(title: string, paths: string[]): void {
  if (paths.length === 0) return;
  console.log(`${title} (${paths.length}) :`);
  for (const filePath of paths) console.log(`  ${filePath}`);
}

async function main(): Promise<void> {
  const [command, ...arguments_] = process.argv.slice(2);
  const root = findRepositoryRoot();
  switch (command) {
    case 'configure': {
      const backupDirectory = arguments_[0];
      if (!backupDirectory || arguments_.length !== 1) usage();
      const configured = await saveConfiguration(root, backupDirectory);
      console.log(`Sauvegarde configurée dans ${configured}`);
      console.log('Lancez maintenant pnpm sources:backup.');
      break;
    }
    case 'status': {
      if (arguments_.length !== 0) usage();
      const status = await inspectStatus(root);
      console.log(`${status.synchronized} fichier(s) synchronisé(s).`);
      printPaths('À sauvegarder', status.localOnly);
      printPaths('Conflits locaux', status.conflicts);
      printPaths('Récupérables depuis Drive', status.remoteOnly);
      printPaths('Référencés mais absents/incomplets sur Drive', status.missingFromBackup);
      if (
        status.localOnly.length +
          status.conflicts.length +
          status.remoteOnly.length +
          status.missingFromBackup.length >
        0
      ) {
        process.exitCode = 1;
      }
      break;
    }
    case 'backup': {
      if (arguments_.length !== 0) usage();
      const result = await backupSources(root);
      console.log(
        `Sauvegarde terminée : ${result.copied} copié(s), ${result.skipped} déjà à jour, ` +
          `${result.preservedRemoteOnly} conservé(s) uniquement sur Drive.`,
      );
      break;
    }
    case 'restore': {
      if (arguments_.some((argument) => argument !== '--overwrite') || arguments_.length > 1) usage();
      const result = await restoreSources(root, arguments_.includes('--overwrite'));
      console.log(
        `Restauration terminée : ${result.copied} restauré(s), ${result.overwritten} remplacé(s), ` +
          `${result.skipped} déjà présent(s).`,
      );
      printPaths('Conflits non remplacés', result.conflicts);
      if (result.conflicts.length > 0) {
        console.log('Relancez avec --overwrite seulement si la copie Drive doit remplacer ces fichiers.');
        process.exitCode = 1;
      }
      break;
    }
    default:
      usage();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
