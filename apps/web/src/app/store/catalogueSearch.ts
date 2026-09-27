import { create } from 'zustand';

// Le texte tapé dans la barre de recherche des Variétés (plan catalogue, tâche 6) : un seul état
// partagé, que la barre de recherche filtre déjà et que la future barre de filtres (tâche 7) lira
// et écrira à son tour — une seule source de vérité pour ce que montre la grille de cartes statiques.
type CatalogueSearchState = { query: string; setQuery: (query: string) => void };

export const useCatalogueSearchStore = create<CatalogueSearchState>((set) => ({
  query: '',
  setQuery: (query) => set({ query }),
}));
