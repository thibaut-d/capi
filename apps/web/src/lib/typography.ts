// Ponctuation du texte affiché. En français, ? ! : ; sont précédés d'une espace fine insécable
// (U+202F) : le signe ne passe jamais seul à la ligne. Appliquée une seule fois, au rendu, pour que le
// contenu reste écrit avec l'espace ordinaire que le rédacteur tape.

/** Remplace l'espace avant ? ! : ; par U+202F quand la langue est le français ; sinon le texte tel quel. */
export const frenchSpacing = (text: string, lang: string): string =>
  lang === 'fr' ? text.replace(/[  ]+([?!:;])/g, ' $1') : text;
