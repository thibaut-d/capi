import type { Content } from '@capi/content';
import type { Refs } from '@capi/content/node';

export type ValidateOptions = { imageExists: (path: string) => boolean; refs: Pick<Refs, 'breeders'> };

export function validateContent(c: Content, opts: ValidateOptions): { errors: string[]; warnings: string[] } {
  const errors: string[] = []; const warnings: string[] = [];
  const pageIds = new Set(c.pages.map((p) => p.id)); const varietyIds = new Set(c.varieties.map((v) => v.id));
  const breederIds = new Set(opts.refs.breeders.map((b) => b.id));
  const manifest = new Map(c.images.map((i) => [i.path, i]));
  // Deux entrées pour la même image : laquelle porte l'auteur et la licence ? On refuse.
  const seen = new Set<string>();
  for (const i of c.images) { if (seen.has(i.path)) errors.push(`images.json : chemin ${i.path} en double`); seen.add(i.path); }
  for (const p of c.paths) for (const id of p.pages) if (!pageIds.has(id)) errors.push(`parcours ${p.id} : page ${id} introuvable`);
  for (const v of c.varieties) {
    if (!c.crops.some((cr) => cr.id === v.crop)) errors.push(`variété ${v.id} : culture ${v.crop} inconnue`);
    for (const r of v.related) if (!varietyIds.has(r)) warnings.push(`variété ${v.id} : related ${r} sans fiche (accepté tant que le catalogue est incomplet)`);
    // Le lieu de sélection renvoie au référentiel refs/breeders-geography.json : un id inconnu n'est
    // qu'un avertissement, la fiche reste publiable avec « non documenté ».
    const breederId = v.identity.selectedAt?.breederId;
    if (breederId !== undefined && !breederIds.has(breederId)) warnings.push(`variété ${v.id} : selectedAt.breederId ${breederId} absent de refs/breeders-geography.json`);
    for (const [slot, path] of Object.entries(v.images)) {
      if (!path) continue;
      if (!manifest.has(path)) errors.push(`variété ${v.id} : image ${slot} ${path} sans entrée de manifeste`);
      else if (!opts.imageExists(path)) errors.push(`variété ${v.id} : image ${path} sans fichier`);
    }
  }
  for (const g of c.glossary) for (const r of g.related) if (!varietyIds.has(r) && !pageIds.has(r)) warnings.push(`glossaire ${g.id} : related ${r} inconnu`);
  return { errors, warnings };
}
