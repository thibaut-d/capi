import fs from 'node:fs';

const S = (id, icon, title, text, block, dText, sources = []) => {
  const s = { id, icon, title: { fr: title }, text: { fr: text } };
  if (block) s.block = block;
  s.details = { text: { fr: dText }, sources };
  return s;
};
const info = (...items) => ({ kind: 'infoRow', items: items.map((fr) => ({ fr })) });
const steps = (...items) => ({ kind: 'stepFlow', items: items.map((fr) => ({ fr })) });
const dd = (d, n) => ({ kind: 'doDont', do: d.map((fr) => ({ fr })), dont: n.map((fr) => ({ fr })) });
const src = (label, url, grade) => ({ label, url, grade });

const ABAD = src('Abad et al. 2002, Physico-chemical and chemical properties of some coconut coir dusts for use as a peat substitute for containerised ornamental plants, Bioresource Technology 82(3):241-245', 'https://doi.org/10.1016/S0960-8524(01)00189-4', 'A');
const NOGUERA = src('Noguera et al. 1997, Physical and chemical properties of coir waste and their relation to plant growth, Acta Horticulturae 450 (résumé)', 'https://doi.org/10.17660/ActaHortic.1997.450.45', 'A');
const HANDRECK = src('Handreck 1993, Properties of coir dust, and its use in the formulation of soilless potting media, Comm. Soil Sci. Plant Anal. 24 (résumé)', 'https://doi.org/10.1080/00103629309368804', 'A');
const DEKREIJ = src('de Kreij & van Leeuwen 2001, Growth of pot plants in treated coir dust as compared to peat, Comm. Soil Sci. Plant Anal. 32 (résumé)', 'https://doi.org/10.1081/css-120000281', 'A');
const PURDUE = src('Purdue Extension, HO-255-W, Evaluating Container Substrates and Their Components (Owen et Lopez)', 'https://www.extension.purdue.edu/extmedia/HO/HO-255-W.pdf', 'B');
const RHS = src('Royal Horticultural Society, How sustainable is coir for gardening?', 'https://www.rhs.org.uk/advice/peat/coir-questions-answered', 'B');
const CANNAFORMS = src('Canna, Coir: common forms and applications of coco (article de fabricant)', 'https://www.cannagardening.com/articles/coir-common-forms-and-applications-coco', 'D');
const BOTANICARE = src('Botanicare, Calcium, Magnesium, and Coco (article de fabricant)', 'https://www.botanicare.com/hydro-101/calcium-magnesium-and-coco/', 'D');
const YEO = src('Yeo et al. 2023, Development of Nutrient Solution Compositions for Paprika Cultivation in a Closed Coir Substrate Hydroponic System in Republic of Korea’s Winter Cropping Season, Horticulturae 9(4):412', 'https://doi.org/10.3390/horticulturae9040412', 'A');
const WAMSER = src('Wamser et al. 2017, Influence of drainage and nutrient-solution nitrogen and potassium concentrations on the agronomic behavior of bell-pepper plants cultivated in a substrate, PLoS ONE 12(7)', 'https://doi.org/10.1371/journal.pone.0180529', 'A');
const RUBIO = src('Rubio et al. 2011, Sweet pepper production in substrate in response to salinity, nutrient solution management and training system, Hort. Bras. 29(3):275-281', 'https://doi.org/10.1590/s0102-05362011000300003', 'A');
const PIMENTEL = src('Pimentel-Pujols et al. 2026, Effects of Fertigation Programs and Substrates on Growth, Fruit Quality, and Yield of Bell Pepper in Greenhouse Conditions, Foods 15(3):505', 'https://doi.org/10.3390/foods15030505', 'A');
const CANNACOCO = src('CANNA, CANNA COCO growing guide (fiche produit)', 'https://www.canna-uk.com/canna-coco', 'D');
const CANNAAQUA = src('CANNA, Everything about EC & pH using AQUA (fabricant, systèmes recirculants)', 'https://other.canna.com/everything_about_ec_and_ph_using_aqua', 'D');
const ATAMI = src('Atami, Growing with Coco Coir (blog de fabricant)', 'https://atami.com/blog/cultivation/growing-with-coco-and-what-to-consider', 'D');
const HG = src('House & Garden, Cocos A&B (fiche produit)', 'https://house-garden.us/products/cocos-ab/', 'D');

const securite = (txt, dTxt) =>
  S('securite', 'shield', 'Un adulte pour les produits', txt,
    dd([
      'Fais lire l’étiquette et préparer le produit par un adulte, avec gants et lunettes',
      'Si ça touche les yeux ou la peau, rince longtemps à l’eau courante et préviens un adulte',
      'Si quelqu’un en avale, un adulte appelle un centre antipoison',
      'Range les produits fermés, hors de portée des enfants et des animaux',
    ], ['Ne mélange jamais deux produits']),
    dTxt);

const pages = [];

// ---------- 1. comprendre-la-fibre-de-coco ----------
pages.push({
  id: 'comprendre-la-fibre-de-coco', domain: '12-coco',
  title: { fr: 'Comprendre la fibre de coco' }, level: 1, scope: 'universel', status: 'published',
  summary: { fr: 'Tu sauras ce qu’est la fibre de coco, pourquoi elle garde eau et air, et d’où vient son sel.' },
  brief: { fr: 'Page « Comprendre la fibre de coco » du chapitre Terreau et coco, niveau 1. Ce qu’est la coco (enveloppe broyée, poussière, fibres, chips), eau et air (RHS B, Purdue B, Noguera A), sel d’origine très variable (Abad A, Purdue B), pauvre en azote, calcium, magnésium et riche en potassium (Noguera A, Handreck A), pas tout à fait inerte (capacité d’échange mesurée différemment selon les études), brute, lavée, tamponnée. Renvoie vers Préparer la coco, Tamponner la coco, Rincer la coco, Fertiliser en coco sans les contredire. Aucune dose. Les chiffres viennent d’essais sur plantes d’ornement ou de laboratoire, jamais d’un pot de piment.' },
  body: [],
  related: ['fibre-de-coco', 'cultiver-en-coco', 'preparer-la-coco', 'tamponner-la-coco', 'rincer-la-coco', 'fertiliser-en-coco', 'coco-et-perlite', 'arroser-en-coco', 'comprendre-l-ec', 'accumulation-de-sels', 'substrat'],
  tags: ['coco', 'fibre de coco', 'substrat', 'sels', 'capacité d’échange'],
  screens: [
    S('c-est-quoi', 'package', 'La coco, c’est quoi ?',
      'La fibre de coco vient de l’enveloppe de la noix de coco, un déchet de sa transformation. On la broie, on la sèche, puis on la presse en briques.',
      null,
      'RHS (B) : le coco vient de l’enveloppe fibreuse de la noix, sous-produit de sa transformation. Purdue (B) : le coco horticole est broyé et tamisé à moins de 2 cm, séché à l’air, puis comprimé trois à quatre fois en balles ou en briques ; frais, il est brun clair. Ces textes ne parlent pas du piment : la page décrit la matière, pas un geste.',
      [RHS, PURDUE]),
    S('trois-tailles', 'texture', 'Poussière, fibres ou chips',
      'Une coco est un mélange de morceaux de tailles différentes. Les petits gardent l’eau, les gros laissent l’air circuler.',
      info('Poussière : elle garde le plus d’eau, mais trop de poussière tasse la coco et manque d’air', 'Fibres : elles forment des poches d’air et aident l’eau à se répartir', 'Chips : de gros morceaux qui aèrent beaucoup et laissent bien l’eau passer'),
      'Canna (D, fabricant) décrit les trois grades : la poussière retient le plus d’eau et, en excès, donne un mélange tassé et mal aéré ; la fibre grossière offre des poches d’air et une saturation plus régulière ; les chips aèrent et drainent bien. C’est un avis de fabricant, non une mesure. Purdue (B) dit seulement que la structure en fibres ou en poussière offre une grande surface, une bonne rétention d’eau et un excellent drainage par volume. Pour mêler la coco à de la perlite : voir « Coco et perlite ».',
      [CANNAFORMS, PURDUE]),
    S('eau-et-air', 'droplet', 'Elle garde l’eau et l’air',
      'La coco retient beaucoup d’eau et garde de l’air entre ses fibres. Contrairement à la tourbe, elle se remouille bien quand elle a séché.',
      info('Elle garde environ dix fois son poids sec en eau', 'Elle contient entre 10 et 20 % d’air, contre 5 à 15 % pour la tourbe', 'Très sèche, elle boit mal d’un coup : voir « Préparer la coco »'),
      'RHS (B) : le coco retient environ dix fois son poids sec en eau, une porosité à l’air de 10 à 20 % contre 5 à 15 % pour la tourbe, et reste stable grâce à sa lignine alors que la tourbe se tasse. Purdue (B) : contrairement à la tourbe, le coco est hydrophile, donc l’eau se répartit sur les fibres. Noguera et al. 1997 (A, deux cocos du commerce, résumé lu) : porosité totale très haute, beaucoup d’air et une rétention d’eau plutôt faible, ce qui nuance « garde beaucoup d’eau » : cela dépend de la coco. Pour une coco très sèche, « Préparer la coco » conseille de mouiller en plusieurs fois par prudence.',
      [RHS, PURDUE, NOGUERA]),
    S('d-ou-vient-le-sel', 'flask', 'D’où vient le sel ?',
      'La coco brute peut contenir beaucoup de sels, surtout du potassium, du sodium et du chlorure. Leur quantité change beaucoup d’une coco à l’autre.',
      info('Treize cocos d’Asie, d’Amérique et d’Afrique : les sels allaient de 39 à 597 dans l’unité de l’étude, soit environ quinze fois plus', 'Une coco lavée pour les jardiniers a en général une EC faible', 'Rincer ou acheter lavée : voir « Préparer la coco » et « Rincer la coco »'),
      'Abad et al. 2002 (A) : treize poussières de coco, toutes les propriétés diffèrent entre origines et au sein d’une même origine ; salinité de 39 à 597 mS/m dans l’extrait saturé (rapport d’environ 15) ; potassium très élevé (2,97 à 52,66 mol/m³), sodium et chlorure élevés. Purdue (B) : si la coco n’a pas été trempée et rincée, son EC peut dépasser les niveaux conseillés à cause du potassium, du sodium et du chlorure. RHS (B) : la coco horticole est lavée à la source ; une coco lavée est spécifiée sous 500 µS, la moyenne étant probablement autour de 300 ou moins. L’EC est expliquée dans « Comprendre l’EC ».',
      [ABAD, PURDUE, RHS]),
    S('apporte-peu', 'plant', 'Elle nourrit très peu',
      'La coco tient les racines, mais elle apporte peu de nourriture. Elle manque d’azote, de calcium et de magnésium, et contient beaucoup de potassium.',
      info('La nourriture vient de l’engrais dissous dans l’eau', 'Une étude demande d’y ajouter du calcium, du soufre, du cuivre et du fer', 'Voir « Fertiliser en coco » pour le geste'),
      'Noguera et al. 1997 (A, résumé lu) : peu d’azote minéral, de calcium et de magnésium disponibles, potassium naturel extrêmement élevé. Abad et al. 2002 (A) : azote, calcium, magnésium et oligo-éléments faibles, phosphore et potassium très élevés. Handreck 1993 (A, pétunias en pot) : il a fallu ajouter calcium, soufre, cuivre et fer, et un peu d’azote en plus quand la coco remplace la tourbe ; les engrais peuvent contenir moins de potassium. Purdue (B) : même liste, et une immobilisation de l’azote plus forte qu’avec la tourbe d’après des producteurs. Aucune de ces études ne porte sur le piment : aucune quantité n’est donnée ici.',
      [NOGUERA, ABAD, HANDRECK, PURDUE]),
    S('pas-tout-a-fait-inerte', 'science', 'Pas tout à fait inerte',
      'Ses fibres retiennent un peu de nourriture à leur surface. Au départ, cette place est prise surtout par du potassium et du sodium.',
      info('Plus de détails sur le calcium et le magnésium : voir « Tamponner la coco »'),
      'La capacité d’échange de cations (CEC) de la coco n’est pas nulle, mais les chiffres diffèrent selon la méthode : 73 à 117 méq/100 g (Noguera 1997, A), 31,7 à 95,4 cmol/kg (Abad 2002, A), 21 à 30 méq/L (Handreck 1993, A, contre 78 pour une tourbe, ce qui l’amène à parler d’une faible capacité à tamponner le pH). Ces unités ne se comparent pas directement. De Kreij et van Leeuwen 2001 (A) lient les manques de calcium et de magnésium de plantes en pot au potassium et au sodium élevés de la coco et à l’adsorption du calcium et du magnésium par la fibre. Aucun de ces essais ne porte sur le piment.',
      [NOGUERA, ABAD, HANDRECK, DEKREIJ]),
    S('brute-lavee-tamponnee', 'label', 'Brute, lavée, tamponnée',
      'Au magasin, trois mots reviennent sur les briques de coco. Lis l’étiquette et suis la notice du fabricant.',
      info('Brute : à rincer toi-même', 'Lavée : sels enlevés avant la vente', 'Tamponnée : lavée, puis traitée au calcium'),
      'Mêmes définitions que « Préparer la coco ». RHS (B) : la coco horticole est lavée à la source ; la coco tamponnée au nitrate de calcium existe pour les producteurs qui veulent maîtriser précisément la nutrition, et peu l’utilisent. Le mot « tamponnée » n’a pas de définition légale : chaque fabricant décide, d’où la lecture de l’étiquette. Suite : « Préparer la coco » et « Tamponner la coco ».',
      [RHS]),
  ],
});

// ---------- 2. tamponner-la-coco ----------
pages.push({
  id: 'tamponner-la-coco', domain: '12-coco',
  title: { fr: 'Tamponner la coco' }, level: 2, scope: 'universel', status: 'published',
  summary: { fr: 'Tu sauras pourquoi on tamponne la coco au calcium et au magnésium, et lire l’étiquette.' },
  brief: { fr: 'Page « Tamponner la coco » du chapitre Terreau et coco, niveau 2. Pourquoi : de Kreij et van Leeuwen 2001 (A, plantes d’ornement en pot) lient les manques de calcium et de magnésium à la richesse en potassium et sodium et à l’adsorption par la fibre ; la coco lavée avec une solution calcium-magnésium a égalé la tourbe. Mécanisme d’échange expliqué par un fabricant (D), dit comme tel. Coco du commerce : brute, lavée, tamponnée, lecture de l’étiquette. Aucune dose ni durée de tamponnage maison : aucune source A ou B lue n’en donne. Aucun essai sur piment. Sécurité des produits de calcium et de magnésium dite. Cohérente avec Préparer la coco, Fertiliser en coco et Rincer la coco.' },
  body: [],
  related: ['comprendre-la-fibre-de-coco', 'preparer-la-coco', 'fertiliser-en-coco', 'rincer-la-coco', 'cultiver-en-coco', 'calmag', 'calcium', 'magnesium', 'lire-une-etiquette-d-engrais', 'comprendre-l-ec', 'fibre-de-coco'],
  tags: ['coco', 'tamponner', 'calcium', 'magnésium', 'potassium', 'sodium'],
  screens: [
    S('pourquoi', 'search', 'Pourquoi tamponner ?',
      'La coco brute contient beaucoup de potassium et de sodium. Aux Pays-Bas, des plantes d’ornement en pot y ont manqué de calcium et de magnésium.',
      null,
      'De Kreij et van Leeuwen 2001 (A, résumé lu) : à l’arrivée de la coco en horticulture néerlandaise, des cultures ont poussé moins bien ; les analyses du substrat et des plantes ont montré des manques de calcium et de magnésium, liés à la forte teneur en potassium et en sodium et à l’adsorption du calcium et du magnésium sur la coco. L’essai porte sur begonia, chrysanthème, schefflera et kalanchoé, pas sur le piment : on ne sait pas dans quelle mesure c’est le même pour un piment en pot. Abad et al. 2002 (A) confirme un potassium très élevé et peu de calcium et de magnésium disponibles dans treize cocos.',
      [DEKREIJ, ABAD]),
    S('echange', 'flask', 'Un échange de places',
      'Les fibres retiennent des éléments de nourriture par de petites charges électriques. Le calcium et le magnésium, plus fortement chargés, prennent la place du potassium et du sodium.',
      info('Potassium et sodium : une seule charge, ils tiennent moins fort', 'Calcium et magnésium : deux charges, ils tiennent plus fort'),
      'Cette explication de l’échange vient d’un fabricant (Botanicare, D) : le calcium a une double charge positive et se fixe plus fort que le potassium ou le sodium ; traiter la coco avec une source de calcium, ici du nitrate de calcium, remplace une partie du potassium et du sodium avant l’usage. De Kreij et van Leeuwen (A) observent le résultat (adsorption du calcium et du magnésium, coco lavée avec une solution qui en contient), pas le détail de la charge. Handreck 1993 (A) parle d’une capacité à retenir les cations : voir « Comprendre la fibre de coco ». Le magnésium n’est pas détaillé dans le texte du fabricant : la page reste prudente.',
      [BOTANICARE, DEKREIJ, HANDRECK]),
    S('essai', 'plant', 'Ce que le tamponnage a donné',
      'Dans l’essai, une coco lavée avec du calcium et du magnésium a fait pousser les plantes aussi bien que la tourbe. Pour le kalanchoé, elle a même donné une plus forte pousse.',
      info('Quatre plantes d’ornement en pot, aucun piment', 'Les auteurs conseillent d’éviter le risque de manque : utiliser la coco traitée', 'Cet essai n’indique ni dose ni durée à copier'),
      'De Kreij et van Leeuwen 2001 (A, résumé lu) : la coco lavée avec une solution contenant calcium et magnésium, pour chasser l’excès de potassium et de sodium, est appelée « traitée ». Begonia, Dendranthema et Schefflera y ont poussé comme sur la tourbe, le kalanchoé plus fort. Les auteurs recommandent aux producteurs d’utiliser la coco traitée. Le résumé ne donne ni quantités ni durée ; le texte complet est payant et n’a pas été lu. Aucune dose n’est donc indiquée sur cette page.',
      [DEKREIJ]),
    S('du-commerce', 'label', 'Une coco déjà tamponnée',
      'Beaucoup de cocos du commerce sont déjà lavées, et certaines tamponnées. Lis l’étiquette et suis la notice du fabricant.',
      info('Brute : à rincer toi-même', 'Lavée : sels enlevés avant la vente', 'Tamponnée : lavée, puis traitée au calcium', 'Un fabricant d’engrais recommande une coco déjà tamponnée plutôt que brute'),
      'RHS (B) : la coco tamponnée au nitrate de calcium est faite pour les producteurs qui veulent maîtriser précisément la nutrition de plantes sensibles aux sels, et peu en utilisent. Botanicare (D) et Atami (D) recommandent ou vendent une coco déjà tamponnée ; Botanicare écrit qu’une coco non tamponnée peut poser problème. Ce sont des fabricants qui vendent ces produits. Purdue (B) : si le coco n’est pas bien traité (trempé et rincé), son EC peut être trop haute à cause du potassium, du sodium et du chlorure : voir « Préparer la coco » pour le rinçage.',
      [RHS, BOTANICARE, ATAMI, PURDUE]),
    S('maison', 'pot', 'Tamponner soi-même ?',
      'Aucune source lue de qualité ne donne la quantité ni la durée pour tamponner une coco chez soi. Le plus simple est d’acheter une coco déjà tamponnée.',
      info('Pas de dose sur cette page, par choix', 'Des fabricants décrivent leur propre méthode : suis leur notice, avec un adulte', 'Pour une coco brute, commence par la rincer : voir « Préparer la coco »'),
      'Les articles lus qui décrivent un tamponnage (Botanicare, D) n’en donnent pas de quantité vérifiable ; les essais A et B lus (de Kreij et van Leeuwen, RHS, Purdue) ne donnent ni dose ni durée applicables à un pot. Des guides de vendeurs décrivent des protocoles maison : aucun n’est repris, car aucune source A ou B ne les appuie. « Acheter déjà tamponnée » est un conseil de prudence de la page, pas un résultat d’essai.',
      [BOTANICARE, DEKREIJ, RHS]),
    S('ensuite', 'leaf', 'Et après le tamponnage ?',
      'La coco demande plus de calcium que la tourbe. Les engrais pour coco n’en contiennent pas tous : lis l’étiquette.',
      info('Voir « Fertiliser en coco » pour le calcium et le magnésium', 'Pour un piment en pot de coco, on ne connaît ni fréquence ni dose'),
      'Purdue (B) : les substrats à base de coco demandent plus de calcium, de soufre, de cuivre et de fer, et moins de potassium. Handreck 1993 (A, pétunias en pot) : calcium, soufre, cuivre et fer à ajouter. Ni l’un ni l’autre ne dit si un tamponnage initial suffit pour toute la culture : des guides de fabricants (D) disent qu’il ne suffit pas, mais ils n’ont pas été retenus ici faute de lecture. « Fertiliser en coco » reste la page de référence pour le geste.',
      [PURDUE, HANDRECK]),
    securite('Le calcium et le magnésium concentrés, le nitrate de calcium et les engrais pour coco se manipulent avec précaution. C’est un travail d’adulte.',
      'Prudence de la page, d’après les règles de « Lire une étiquette d’engrais » et de « Fertiliser en coco » : leur application aux produits de calcium et de magnésium est une prudence de la page. Aucune source lue ne donne de consigne de sécurité propre à la coco.'),
  ],
});

// ---------- 3. ph-en-coco ----------
pages.push({
  id: 'ph-en-coco', domain: '12-coco',
  title: { fr: 'pH en coco' }, level: 2, scope: 'piment', status: 'published',
  summary: { fr: 'Tu sauras quelle plage de pH on lit pour la coco, comment la mesurer, et qui corrige.' },
  brief: { fr: 'Page « pH en coco » du chapitre Terreau et coco, niveau 2. Aucune source A à C ne donne un pH sûr pour un piment en pot de coco : plages de fabricants (CANNA 5,2 à 6,2, Atami 5,5 à 6,5, House & Garden 5,8 à 6,3, grade D, comme Fertiliser en coco) et une serre de paprika en coco (Yeo 2023, A, 5,8 à 6,0). Faible tampon de pH de la coco (Handreck 1993, A, déduit de la capacité d’échange), pH naturel plus haut que la tourbe (Purdue B). Mesure de l’eau qui sort renvoie à Mesurer le runoff. Correction : adulte, gants, lunettes. Renvoie vers Comprendre le pH, pH trop haut, pH trop bas, Mesurer le pH.' },
  body: [],
  related: ['comprendre-le-ph', 'mesurer-le-ph', 'ph-trop-haut', 'ph-trop-bas', 'corriger-le-ph-vers-le-haut', 'corriger-le-ph-vers-le-bas', 'mesurer-le-runoff', 'fertiliser-en-coco', 'cultiver-en-coco', 'comprendre-la-fibre-de-coco', 'ph-metre-choisir', 'ec-en-coco'],
  tags: ['coco', 'pH', 'runoff', 'acidité'],
  screens: [
    S('quelle-plage', 'ruler', 'Quel pH viser en coco ?',
      'Pour un piment en pot de coco, aucune étude ne donne de pH sûr. Les fabricants d’engrais donnent des plages un peu différentes.',
      info('CANNA : de 5,2 à 6,2', 'Atami : de 5,5 à 6,5', 'House & Garden : de 5,8 à 6,3', 'Une serre de paprika en coco, en Corée : solution à 5,8–6,0'),
      'Fabricants (D) : CANNA, guide Coco, 5,2 à 6,2 ; Atami, article sur la coco, 5,5 à 6,5 ; House & Garden, Cocos A&B, 5,8 à 6,3. Ce sont des conseils pour leurs engrais, non des mesures sur piment. Yeo et al. 2023 (A, paprika en dalles de coco, culture d’hiver en Corée) : solution apportée à pH 5,8–6,0 ; la même étude vise 6,0 à 6,2 dans la zone racinaire après les cinquante premiers jours, mais ce sont des pilotages de serre. Aucune source A à C lue ne donne un pH pour un piment en pot de coco. Même constat que « Fertiliser en coco » (plages de 5,2 à 6,5). Le pH est expliqué dans « Comprendre le pH ».',
      [YEO, CANNACOCO, ATAMI, HG]),
    S('bouge-vite', 'thermometer', 'Il peut bouger vite',
      'Une étude estime que la coco encaisse mal les écarts de pH. Par prudence, mesure plus souvent qu’en terreau.',
      info('Une coco neuve a en général un pH plus haut qu’une tourbe', 'Le pH de l’eau d’arrosage compte donc beaucoup'),
      'Handreck 1993 (A, pétunias en pot, résumé lu) : la faible capacité d’échange de la coco « indique une faible capacité à retenir les cations et à tamponner le pH » ; c’est une déduction des auteurs à partir de la capacité d’échange, que les autres études mesurent plus haut (Noguera 1997 et Abad 2002, A) : la conclusion est donc incertaine. Purdue (B) : la coco a en général un pH plus haut que la tourbe, donc demande moins de chaux. « Mesure plus souvent qu’en terreau » est une prudence de la page, non un résultat d’essai.',
      [HANDRECK, PURDUE]),
    S('mesurer', 'search', 'Mesure l’eau qui sort',
      'Arrose comme d’habitude, recueille l’eau qui sort par le fond et fais-en mesurer le pH. Compare avec le pH de l’eau que tu as versée.',
      info('Même appareil, même façon de mesurer à chaque fois', 'Mesure l’eau versée et l’eau recueillie', 'Pour le geste complet : voir « Mesurer le runoff »', 'Pour l’appareil : voir « Mesurer le pH »'),
      'Le geste est celui de « Mesurer le runoff ». Aucune source A à C lue ne donne de pH cible pour l’eau qui sort d’un pot de coco de piment : on compare l’entrée et la sortie et on regarde la tendance. Le pH d’un pot dérive : CANNA (D, systèmes recirculants, non pot) dit que les plantes tendent à faire monter le pH en croissance et que le contraire arrive en floraison, et conseille un ajustement si le pH reste sous 5,0 ou au-dessus de 6,4 quelques jours. Ces repères ne sont pas ceux d’un pot et la page ne les retient pas comme seuils.',
      [CANNAAQUA]),
    S('ce-qui-le-bouge', 'drop', 'Ce qui le fait bouger',
      'L’eau d’arrosage, l’engrais et la plante peuvent déplacer le pH du pot. Mesurer avant de corriger évite de corriger pour rien.',
      info('Eau du robinet riche en calcaire : le pH a tendance à monter', 'Engrais : plus ou moins acide ou basique selon le produit', 'Plante : on ne sait pas comment le piment agit sur son pot'),
      'Même logique que « Comprendre le pH » et « pH trop haut », écrites surtout pour le terreau. CANNA (D, systèmes recirculants) décrit une dérive naturelle du pH selon le stade de la plante. Aucune source lue ne mesure cette dérive dans un pot de coco de piment.',
      [CANNAAQUA]),
    S('corriger', 'shield', 'Corriger : un travail d’adulte',
      'Mesure d’abord, puis laisse un adulte corriger si le pH sort de la plage de ton engrais. Les produits pour monter ou baisser le pH sont concentrés.',
      dd([
        'Un adulte lit l’étiquette et prépare le produit, avec gants et lunettes',
        'Si un produit touche la peau ou les yeux, rince longtemps à l’eau et préviens un adulte',
        'Range les flacons fermés, hors de portée des enfants et des animaux',
      ], [
        'Ne mélange jamais un produit qui monte le pH avec un produit qui le baisse',
        'Ne verse jamais d’eau dans un acide : un adulte verse l’acide dans l’eau',
      ]),
      'CANNA (D, guide Coco) : mesurer l’EC avant de décider d’ajuster le pH ; ne pas cumuler pH+ et pH−, ce qui dérègle le tampon bicarbonate de l’eau ; les produits sont concentrés et difficiles à doser ; toujours verser l’acide dans l’eau, jamais l’inverse. Les gants et lunettes, et « un adulte prépare le produit », sont les règles de « Comprendre le pH » et de « Lire une étiquette d’engrais ». Aucune dose n’est donnée sur cette page. Pour les gestes détaillés : « Corriger le pH vers le haut » et « Corriger le pH vers le bas ».',
      [CANNACOCO]),
    S('si-ca-sort', 'magnifier', 'Et si le pH sort ?',
      'Un pH trop haut ou trop bas peut gêner la prise de certains éléments, mais d’autres causes donnent les mêmes signes. Mesure avant de conclure.',
      info('pH trop haut : voir « pH trop haut »', 'pH trop bas : voir « pH trop bas »', 'Signes proches : voir « Carence ou problème de pH »'),
      'Les signes et les causes sont détaillés dans « pH trop haut », « pH trop bas » et « Carence ou problème de pH », écrites pour tous les milieux. Aucune source A à C lue ne décrit ces signes sur un piment en coco.',
      []),
  ],
});

// ---------- 4. ec-en-coco ----------
pages.push({
  id: 'ec-en-coco', domain: '12-coco',
  title: { fr: 'EC en coco' }, level: 2, scope: 'piment', status: 'published',
  summary: { fr: 'Tu sauras ce que l’EC dit en coco, ce que donnent les essais de serre, et pourquoi drainer.' },
  brief: { fr: 'Page « EC en coco » du chapitre Terreau et coco, niveau 2. Aucune source A à C ne donne une EC sûre pour un piment en pot de coco. Repères de serre sur poivron en coco : Pimentel-Pujols 2026 (A, 1,2 à 2,2), Rubio 2011 (A, 1,7 contre 2,3), Yeo 2023 (A, 2,0 à 3,5, hiver coréen). Limite d’EC du substrat 1,5 dS/m et drainage 10 à 20 % (Wamser 2017, A). Entrée et sortie : renvoi vers EC entrée et EC sortie. Cohérente avec Fertiliser en coco, Rincer la coco, EC trop élevée, EC trop basse. Aucune dose d’engrais. Sécurité des engrais dite.' },
  body: [],
  related: ['comprendre-l-ec', 'mesurer-l-ec', 'ec-entree-et-ec-sortie', 'ec-trop-elevee', 'ec-trop-basse', 'accumulation-de-sels', 'mesurer-le-runoff', 'rincer-la-coco', 'arroser-en-coco', 'fertiliser-en-coco', 'ph-en-coco', 'cultiver-en-coco', 'lire-une-etiquette-d-engrais'],
  tags: ['coco', 'EC', 'sels', 'drainage', 'runoff'],
  screens: [
    S('pourquoi-ca-compte', 'flask', 'Pourquoi l’EC compte en coco',
      'La coco nourrit très peu : toute la nourriture vient de l’engrais dissous dans l’eau. L’EC, qui indique les sels de l’eau, dit donc beaucoup.',
      info('Entrée : l’EC de l’eau que tu verses', 'Sortie : l’EC de l’eau qui ressort par le fond', 'Voir « Comprendre l’EC » pour les unités'),
      'La coco apporte peu d’azote, de calcium et de magnésium (Noguera 1997, A ; Abad 2002, A) : voir « Comprendre la fibre de coco ». Purdue (B) : l’EC d’une coco peut dépasser les niveaux conseillés si elle n’a pas été bien trempée et rincée. Les termes entrée et sortie sont ceux de « EC entrée et EC sortie ». L’EC totale ne dit pas quels sels sont là : voir « Comprendre l’EC ».',
      [PURDUE]),
    S('quelle-ec', 'ruler', 'Quelle EC viser ?',
      'Pour un piment en pot de coco, aucun chiffre n’est sûr. Les essais de serre sur poivron vont de 1,2 à 3,5 mS/cm, selon le stade et le climat.',
      info('Une serre : trois programmes de 1,2 à 2,2, le plus faible a été le moins bon', 'Une serre en Espagne : 1,7 a donné plus de fruits que 2,3', 'Une serre coréenne d’hiver : de 2,0 à 3,5', 'Aucun de ces chiffres n’est un chiffre de pot'),
      'Pimentel-Pujols et al. 2026 (A, poivron, serre, 141 jours) : trois programmes de 1,2–1,4 à 1,9–2,2 dS/m ; le plus faible a donné le moins de fruits, surtout en coco seule, qui draine vite et a donné les fruits les plus légers. Rubio et al. 2011 (A, poivron, coco, serre en Espagne) : solution à demi-force, EC 1,7, mieux que pleine force, EC 2,3, avec ou sans sel ; moins de fruits noirs au bout. Yeo et al. 2023 (A, paprika, coco, hiver en Corée) : 2,0 à 3,5 selon le stade, avec suivi continu du drainage. Les trois tests diffèrent en climat et en rythme d’arrosage : la cible dépend de la lumière et de la chaleur. mS/cm et dS/m sont la même unité. Même lecture que « Fertiliser en coco ».',
      [PIMENTEL, RUBIO, YEO]),
    S('limite-substrat', 'search', 'Une limite dans le substrat',
      'En serre, sur poivron en coco, des auteurs ont gardé l’EC du substrat sous 1,5 dS/m. Pour un pot, on ne connaît pas de limite.',
      info('Les auteurs conseillent de laisser sortir plus d’eau quand le substrat dépasse 1,5', 'L’autre levier : moins d’engrais dans la solution', 'Cette mesure se fait sur le substrat, pas sur l’eau de sortie'),
      'Wamser et al. 2017 (A, poivron doux, coco, serre, 252 jours, bacs de 240 L au Brésil) : 1,5 dS/m est la limite d’EC retenue pour le substrat ; les auteurs conseillent d’augmenter le drainage quand elle est dépassée et notent qu’on peut aussi baisser la concentration de la solution. Pour les pots, la page « EC trop élevée » donne le même repère de serre. Un chiffre mesuré sur le substrat ne se compare pas à celui de l’eau qui sort : voir « Mesurer le runoff ».',
      [WAMSER]),
    S('sans-ecoulement', 'timer', 'Sans écoulement, les sels montent',
      'En serre, sur poivron en coco, laisser sortir 10 à 20 % de l’eau a donné une récolte plus lourde qu’aucun écoulement. Sans écoulement, les sels ont atteint la limite vers six mois.',
      info('Sans écoulement : limite dépassée au plus tard à 181 jours', 'Avec 10 à 20 % d’eau qui sort : limite dépassée à 252 jours', 'Pour comprendre les sels qui restent : « Accumulation de sels »'),
      'Wamser et al. 2017 (A) : le substrat dépasse 1,5 dS/m dès 132 jours pour les plus fortes doses d’azote et de potassium, et au plus tard à 181 jours dans tous les traitements sans drainage ; avec drainage, à 252 jours seulement. La production est plus faible sans drainage, au total (8,00 contre 9,35 kg/m²) comme en fin de culture. Les auteurs notent que le système sans écoulement reste possible et que l’écart apparaît surtout tard. Chiffres d’une serre et de canaux de 240 L, non d’un pot. Même résultat que dans « Rincer la coco ».',
      [WAMSER]),
    S('laisse-sortir', 'recycle', 'Laisse sortir un peu d’eau',
      'À chaque arrosage, laisse sortir quelques gouttes par le fond. Fais mesurer l’EC de l’eau qui sort : si elle monte, préviens un adulte.',
      dd([
        'Arrose jusqu’aux premières gouttes au fond, sans laisser le pot dans l’eau',
        'Fais mesurer l’EC de l’eau qui sort, de la même façon à chaque fois',
        'Si l’EC monte, ne donne plus d’engrais le temps de vérifier, et préviens un adulte',
      ], [
        'Ne rince pas un pot sans trous',
        'Ne conclus pas d’une seule mesure',
      ]),
      'Les gestes sont ceux d’« Arroser en coco », de « Mesurer le runoff » et de « Rincer la coco » : l’écoulement à chaque arrosage s’appuie sur Wamser et al. 2017 (A, serre) et reste une prudence pour un pot. Pour comparer entrée et sortie : « EC entrée et EC sortie ». Si l’EC est trop haute ou trop basse : « EC trop élevée », « EC trop basse ». Aucune quantité d’eau ni fréquence de grand rinçage pour un piment en pot de coco n’est donnée par les sources A à C lues.',
      [WAMSER]),
    securite('Doser et mélanger un engrais est un travail d’adulte. Les engrais concentrés se rangent hors de portée des enfants et des animaux.',
      'Mêmes règles que « Fertiliser en coco » et « Lire une étiquette d’engrais » : application aux engrais pour coco par prudence de la page.'),
  ],
});

fs.mkdirSync('packages/content/pages', { recursive: true });
for (const p of pages) {
  fs.writeFileSync(`packages/content/pages/${p.id}.json`, JSON.stringify(p, null, 2) + '\n', 'utf8');
  console.log('écrit', p.id, p.screens.length, 'écrans');
}
