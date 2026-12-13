import { useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { suggestedPaths } from '@capi/domain';
import { repo } from '../repos';

export function PathsForYou() {
  const setups = useLiveQuery(() => repo.list());
  useEffect(() => {
    if (!setups) return;
    const matches = suggestedPaths(setups.filter((setup) => !setup.archived).map((setup) => setup.blocks));
    for (const mark of document.querySelectorAll<HTMLElement>('[data-path-match]')) {
      mark.hidden = !matches.includes(mark.dataset.pathMatch ?? '');
    }
  }, [setups]);
  return null;
}
