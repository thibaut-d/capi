import type { Verdict } from '@capi/domain';
import { VERDICT_ICON } from '../engine/format';

/** Le pictogramme dessiné d'un verdict, devant son mot ; décoratif (le mot le dit déjà). */
export function VerdictIcon({ verdict }: { verdict: Verdict }) {
  return <span className="icon icon--inline" data-icon={VERDICT_ICON[verdict]} aria-hidden="true" />;
}
