const KEY = 'capi.compare';
const MAX = 4;
const EVENT = 'capi:compare';

const validIds = (value: unknown): string[] => {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((id): id is string => typeof id === 'string' && id.length > 0))].slice(-MAX);
};

export function getBasket(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? validIds(JSON.parse(raw)) : [];
  } catch {
    return [];
  }
}

const save = (ids: string[]): string[] => {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
    window.dispatchEvent(new CustomEvent<string[]>(EVENT, { detail: ids }));
    return ids;
  } catch {
    return [];
  }
};

export function addToBasket(id: string): { ids: string[]; replaced?: string } {
  const current = getBasket();
  if (!id || current.includes(id)) return { ids: current };
  const replaced = current.length >= MAX ? current[0] : undefined;
  const ids = save([...current.slice(replaced ? 1 : 0), id]);
  return { ids, ...(replaced && ids.length > 0 ? { replaced } : {}) };
}

export function removeFromBasket(id: string): string[] {
  return save(getBasket().filter((entry) => entry !== id));
}

export function onBasketChange(callback: (ids: string[]) => void): () => void {
  const local = (event: Event) => callback((event as CustomEvent<string[]>).detail);
  const storage = (event: StorageEvent) => {
    if (event.key === KEY) callback(getBasket());
  };
  window.addEventListener(EVENT, local);
  window.addEventListener('storage', storage);
  return () => {
    window.removeEventListener(EVENT, local);
    window.removeEventListener('storage', storage);
  };
}
