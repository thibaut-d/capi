import { z } from 'zod';
import { setupSchema } from '@capi/domain';
import { id, localizedText } from './common';

/** Modèle de lieu de culture proposé dans l'app (« Partir d'un modèle ») : ses blocs sont ceux du domaine. */
export const setupModelSchema = z.object({ id, name: localizedText, description: localizedText, blocks: setupSchema });
export type SetupModel = z.infer<typeof setupModelSchema>;
