// L'avancement dans un parcours du guide (spec « guide en écrans », § 3.2) : les pages lues, gardées
// sur l'appareil (`localStorage`, clé `capi.pathProgress`), sans compte ni base. Une commodité : si
// le stockage est refusé (navigation privée), rien ne s'affiche et rien ne casse.
const KEY = 'capi.pathProgress';
type Store = Record<string, string[]>;

function load(): Store {
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? (parsed as Store) : {};
  } catch {
    return {};
  }
}

export function readPages(pathId: string): string[] {
  const list = load()[pathId];
  return Array.isArray(list) ? list.filter((x) => typeof x === 'string') : [];
}

export function markRead(pathId: string, pageId: string): string[] {
  const store = load();
  const list = new Set(readPages(pathId));
  list.add(pageId);
  store[pathId] = [...list];
  try {
    window.localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    // Stockage refusé : on garde l'état du moment, rien de plus.
  }
  return store[pathId];
}

/** La première page du parcours pas encore lue, dans l'ordre ; `undefined` si tout est lu. */
export function firstUnread(order: string[], read: string[]): string | undefined {
  const done = new Set(read);
  return order.find((id) => !done.has(id));
}
