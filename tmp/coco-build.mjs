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
      'Fais lire l’étiquette et préparer le produit par un adulte, avec gants et lunettes, sans mélanger deux produits',
      'Si ça touche l’œil : rince tout de suite à l’eau, et appelle un adulte en même temps. Ne frotte pas ton œil.',
      'Si ça touche la peau, rince longtemps à l’eau et préviens un adulte',
      'Si quelqu’un en avale, un adulte appelle un centre antipoison',
      'Range les produits fermés, hors de portée des enfants et des animaux',
    ], []),
    dTxt + ' Pour l’œil : voir « Que faire en cas de contact avec les yeux ». La formule œil est celle de « pH trop haut » et de « Corriger le pH vers le haut ».');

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
      'Une coco est un mélange de morceaux de tailles différentes. En général, les petits gardent l’eau et les gros laissent l’air circuler.',
      info('Poussière : elle garde le plus d’eau, mais trop de poussière tasse la coco et manque d’air', 'Fibres : elles forment des poches d’air et aident l’eau à se répartir', 'Chips : de gros morceaux qui aèrent beaucoup et laissent bien l’eau passer'),
      'Canna (D, fabricant) décrit les trois grades : la poussière retient le plus d’eau et, en excès, donne un mélange tassé et mal aéré ; la fibre grossière offre des poches d’air et une saturation plus régulière ; les chips aèrent et drainent bien. C’est un avis de fabricant, non une mesure. Purdue (B) dit seulement que la structure en fibres ou en poussière offre une grande surface, une bonne rétention d’eau et un excellent drainage par volume. Pour mêler la coco à de la perlite : voir « Coco et perlite ».',
      [CANNAFORMS, PURDUE]),
    S('eau-et-air', 'droplet', 'Elle garde l’eau et l’air',
      'La coco retient de l’eau et garde de l’air entre ses fibres, mais cela change d’une coco à l’autre. Contrairement à la tourbe, elle se remouille bien.',
      info('La part d’eau et d’air change beaucoup d’une coco à l’autre', 'Très sèche, mouille-la en plusieurs fois, par prudence : voir « Préparer la coco »'),
      'RHS (B) : le coco retient environ dix fois son poids sec en eau, une porosité à l’air de 10 à 20 % contre 5 à 15 % pour la tourbe, et reste stable grâce à sa lignine alors que la tourbe se tasse. Purdue (B) : contrairement à la tourbe, le coco est hydrophile, donc l’eau se répartit sur les fibres. Les A ne concordent pas avec ces chiffres généraux : Noguera et al. 1997 (A, deux cocos du commerce, résumé lu) trouve beaucoup d’air et une rétention d’eau plutôt faible ; Handreck 1993 (A, résumé) trouve que deux cocos avaient moins d’air que la tourbe testée et retenaient plus d’eau à 10 kPa. D’où « cela change d’une coco à l’autre ». Pour une coco très sèche, « Préparer la coco » conseille de mouiller en plusieurs fois par prudence.',
      [RHS, PURDUE, NOGUERA, HANDRECK]),
    S('d-ou-vient-le-sel', 'flask', 'D’où vient le sel ?',
      'La coco brute peut contenir beaucoup de sels : du potassium, du sodium (comme dans le sel de cuisine) et du chlorure. Leur quantité change beaucoup d’une coco à l’autre.',
      info('Treize cocos d’Asie, d’Amérique et d’Afrique : la plus salée avait environ quinze fois plus de sels que la moins salée', 'Une coco lavée a en général peu de sels (EC faible)', 'Rincer ou acheter lavée : voir « Préparer la coco » et « Rincer la coco »'),
      'Abad et al. 2002 (A) : treize poussières de coco, toutes les propriétés diffèrent entre origines et au sein d’une même origine ; salinité de 39 à 597 mS/m dans l’extrait saturé (rapport d’environ 15) ; potassium très élevé (2,97 à 52,66 mol/m³), sodium et chlorure élevés. Purdue (B) : si la coco n’a pas été trempée et rincée, son EC peut dépasser les niveaux conseillés à cause du potassium, du sodium et du chlorure. RHS (B) : la coco horticole est lavée à la source ; une coco lavée est spécifiée sous 500 µS, la moyenne étant probablement autour de 300 ou moins. L’EC est expliquée dans « Comprendre l’EC ».',
      [ABAD, PURDUE, RHS]),
    S('apporte-peu', 'plant', 'Elle nourrit très peu',
      'La coco tient les racines, mais elle apporte peu de nourriture. Elle manque d’azote, de calcium et de magnésium, ces éléments dont la plante se nourrit, et contient beaucoup de potassium.',
      info('La nourriture vient de l’engrais dissous dans l’eau', 'Pour des plantes en pot, on a dû y ajouter du calcium, du soufre, du cuivre et du fer', 'Voir « Fertiliser en coco » pour le geste'),
      'Noguera et al. 1997 (A, résumé lu) : peu d’azote minéral, de calcium et de magnésium disponibles, potassium naturel extrêmement élevé. Abad et al. 2002 (A) : azote, calcium, magnésium et oligo-éléments faibles, phosphore et potassium très élevés. Handreck 1993 (A, pétunias en pot) : il a fallu ajouter calcium, soufre, cuivre et fer, et un peu d’azote en plus quand la coco remplace la tourbe ; les engrais peuvent contenir moins de potassium. Purdue (B) : même liste, et une immobilisation de l’azote plus forte qu’avec la tourbe d’après des producteurs. Aucune de ces études ne porte sur le piment : aucune quantité n’est donnée ici.',
      [NOGUERA, ABAD, HANDRECK, PURDUE]),
    S('pas-tout-a-fait-inerte', 'science', 'Pas tout à fait inerte',
      'Ses fibres retiennent de la nourriture à leur surface. Dans la coco brute, beaucoup de cette place est tenue par du potassium et du sodium.',
      info('Plus de détails sur le calcium et le magnésium : voir « Tamponner la coco »'),
      'Mécanisme général (Purdue, B) : des charges électriques négatives fixes attirent et retiennent les éléments de nourriture chargés positivement ; Purdue range la coco parmi les composants à capacité d’échange élevée. La capacité d’échange de cations (CEC) n’est pas nulle, mais les chiffres diffèrent selon la méthode : 73 à 117 méq/100 g (Noguera 1997, A), 31,7 à 95,4 cmol/kg (Abad 2002, A, qui la qualifie d’élevée), 21 à 30 méq/L (Handreck 1993, A, contre 78 pour une tourbe : seul à parler d’une faible capacité). Ces unités ne se comparent pas directement. De Kreij et van Leeuwen 2001 (A) lient les manques de calcium et de magnésium de plantes en pot au potassium et au sodium élevés de la coco et à l’adsorption du calcium et du magnésium par la fibre. Le fait que la place soit tenue par du potassium et du sodium vient d’un fabricant (Botanicare, D). Aucun de ces essais ne porte sur le piment.',
      [PURDUE, NOGUERA, ABAD, HANDRECK, DEKREIJ, BOTANICARE]),
    S('brute-lavee-tamponnee', 'label', 'Brute, lavée, tamponnée',
      'Au magasin, trois mots reviennent sur les briques de coco : brute, lavée, tamponnée. Lis l’étiquette et suis la notice du fabricant.',
      info('Leur sens est expliqué dans « Préparer la coco »', 'Le tamponnage est expliqué dans « Tamponner la coco »'),
      'Les définitions sont celles de « Préparer la coco ». RHS (B) : la coco horticole est lavée à la source ; la coco tamponnée (au nitrate de calcium) existe pour les producteurs qui veulent maîtriser précisément la nutrition de plantes sensibles aux sels, et peu l’utilisent. RHS ne donne pas de définition formelle du mot « tamponnée ».',
      [RHS]),
  ],
});

// ---------- 2. tamponner-la-coco ----------
pages.push({
  id: 'tamponner-la-coco', domain: '12-coco',
  title: { fr: 'Tamponner la coco' }, level: 2, scope: 'universel', status: 'published',
  summary: { fr: 'Tu sauras pourquoi on tamponne la coco au calcium et au magnésium, et comment lire l’étiquette.' },
  brief: { fr: 'Page « Tamponner la coco » du chapitre Terreau et coco, niveau 2. Pourquoi : de Kreij et van Leeuwen 2001 (A, plantes d’ornement en pot) lient les manques de calcium et de magnésium à la richesse en potassium et sodium et à l’adsorption par la fibre ; la coco lavée avec une solution calcium-magnésium a égalé la tourbe. Mécanisme d’échange expliqué par un fabricant (D), dit comme tel. Coco du commerce : brute, lavée, tamponnée, lecture de l’étiquette. Aucune dose ni durée de tamponnage maison : aucune source A ou B lue n’en donne. Aucun essai sur piment. Sécurité des produits de calcium et de magnésium dite. Cohérente avec Préparer la coco, Fertiliser en coco et Rincer la coco.' },
  body: [],
  related: ['comprendre-la-fibre-de-coco', 'preparer-la-coco', 'fertiliser-en-coco', 'rincer-la-coco', 'cultiver-en-coco', 'calmag', 'calcium', 'magnesium', 'lire-une-etiquette-d-engrais', 'comprendre-l-ec', 'fibre-de-coco', 'que-faire-en-cas-de-contact-avec-les-yeux'],
  tags: ['coco', 'tamponner', 'calcium', 'magnésium', 'potassium', 'sodium'],
  screens: [
    S('pourquoi', 'search', 'Pourquoi tamponner ?',
      'Tamponner la coco, c’est la laver avec du calcium et du magnésium pour chasser le potassium et le sodium en trop. La coco brute en contient beaucoup, et aux Pays-Bas des cultures y ont manqué de calcium et de magnésium.',
      info('Potassium, sodium, calcium, magnésium : des éléments minéraux dissous dans l’eau', 'Les essais cités portent sur des plantes d’ornement, aucun sur le piment'),
      'De Kreij et van Leeuwen 2001 (A, résumé lu) : à l’arrivée de la coco en horticulture néerlandaise, des cultures ont poussé moins bien ; les analyses du substrat et des plantes ont montré des manques de calcium et de magnésium, liés à la forte teneur en potassium et en sodium et à l’adsorption du calcium et du magnésium sur la coco. L’essai porte sur begonia, chrysanthème, schefflera et kalanchoé, pas sur le piment : on ne sait pas dans quelle mesure c’est le même pour un piment en pot. Abad et al. 2002 (A) confirme un potassium très élevé et peu de calcium et de magnésium disponibles dans treize cocos.',
      [DEKREIJ, ABAD]),
    S('echange', 'flask', 'Un échange de places',
      'Les fibres retiennent des éléments de nourriture par de petites charges électriques. Le calcium, plus fortement chargé, prend la place du potassium et du sodium.',
      info('Potassium et sodium : une seule charge, ils tiennent moins fort', 'Calcium : deux charges, il tient plus fort'),
      'Mécanisme des charges : Purdue (B), des charges négatives fixes retiennent les éléments positifs ; le fait que le calcium, à double charge, se fixe plus fort que le potassium ou le sodium vient d’un fabricant (Botanicare, D), qui parle du nitrate de calcium et ne décrit rien pour le magnésium. De Kreij et van Leeuwen (A) observent le résultat : calcium et magnésium adsorbés par la coco, et coco lavée avec une solution qui contient les deux ensemble pour chasser le potassium et le sodium. Aucune source lue ne rapporte le rôle du magnésium à la charge : la page reste prudente. Handreck 1993 (A) parle d’une capacité à retenir les cations : voir « Comprendre la fibre de coco ».',
      [PURDUE, BOTANICARE, DEKREIJ, HANDRECK]),
    S('essai', 'plant', 'Ce que le tamponnage a donné',
      'Dans l’essai, une coco lavée avec du calcium et du magnésium a fait pousser les plantes aussi bien que la tourbe. Pour le kalanchoé, elle a même donné une plus forte pousse.',
      info('Quatre plantes d’ornement en pot, aucun piment', 'Les auteurs conseillent d’éviter le risque de manque : utiliser la coco traitée', 'Cet essai n’indique ni dose ni durée à copier'),
      'De Kreij et van Leeuwen 2001 (A, résumé lu) : la coco lavée avec une solution contenant calcium et magnésium, pour chasser l’excès de potassium et de sodium, est appelée « traitée ». Begonia, Dendranthema et Schefflera y ont poussé comme sur la tourbe, le kalanchoé plus fort. Les auteurs recommandent aux producteurs d’utiliser la coco traitée. La comparaison se fait avec la tourbe : le résumé ne donne pas de comparaison avec la coco non traitée. Le résumé ne donne ni quantités ni durée ; le texte complet est payant et n’a pas été lu. Aucune dose n’est donc indiquée sur cette page.',
      [DEKREIJ]),
    S('du-commerce', 'label', 'Une coco déjà tamponnée',
      'Beaucoup de cocos du commerce sont déjà lavées, et certaines tamponnées. Lis l’étiquette et suis la notice du fabricant.',
      info('Tamponnée : lavée, puis traitée au calcium', 'Brute, lavée, tamponnée : voir « Préparer la coco »'),
      'RHS (B) : dans la plupart des cas, les plantes n’ont pas besoin de coco tamponnée ; elle sert surtout aux producteurs qui veulent maîtriser précisément l’absorption de plantes sensibles aux sels, et la tamponnée est faite au nitrate de calcium. Botanicare (D) et Atami (D) recommandent ou vendent une coco déjà tamponnée ; ce sont des fabricants qui vendent ces produits, et la page ne les suit pas là-dessus. Purdue (B) : si le coco n’est pas bien traité (trempé et rincé), son EC peut être trop haute à cause du potassium, du sodium et du chlorure : voir « Préparer la coco » pour le rinçage.',
      [RHS, BOTANICARE, ATAMI, PURDUE]),
    S('maison', 'pot', 'Tamponner soi-même ?',
      'On ne connaît ni la quantité ni la durée pour tamponner chez soi. Une coco lavée du commerce suffit dans la plupart des cas.',
      info('Pas de dose sur cette page, par choix', 'Pour un produit tamponneur du commerce, suis la notice, avec un adulte', 'Pour une coco brute, commence par la rincer : voir « Préparer la coco »'),
      'Les articles lus qui décrivent un tamponnage (Botanicare, D) n’en donnent pas de quantité vérifiable ; les essais A et B lus (de Kreij et van Leeuwen, RHS, Purdue) ne donnent ni dose ni durée applicables à un pot. Des guides de vendeurs décrivent des protocoles maison : aucun n’est repris, car aucune source A ou B ne les appuie. RHS (B) : dans la plupart des cas, les plantes n’ont pas besoin de coco tamponnée ; réservée aux producteurs qui veulent maîtriser la nutrition de plantes sensibles aux sels.',
      [BOTANICARE, DEKREIJ, RHS]),
    S('ensuite', 'leaf', 'Et après le tamponnage ?',
      'La coco demande plus de calcium que la tourbe. Lis l’étiquette de ton engrais : elle dit s’il apporte du calcium.',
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
  summary: { fr: 'Tu sauras quelles plages de pH on donne pour la coco, comment le mesurer, et qui corrige.' },
  brief: { fr: 'Page « pH en coco » du chapitre Terreau et coco, niveau 2. Aucune source A à C ne donne un pH sûr pour un piment en pot de coco : plages de fabricants (CANNA 5,2 à 6,2, Atami 5,5 à 6,5, House & Garden 5,8 à 6,3, grade D, comme Fertiliser en coco) et une serre de paprika en coco (Yeo 2023, A, 5,8 à 6,0). Faible tampon de pH de la coco (Handreck 1993, A, déduit de la capacité d’échange), pH naturel plus haut que la tourbe (Purdue B). Mesure de l’eau qui sort renvoie à Mesurer le runoff. Correction : adulte, gants, lunettes. Renvoie vers Comprendre le pH, pH trop haut, pH trop bas, Mesurer le pH.' },
  body: [],
  related: ['comprendre-le-ph', 'mesurer-le-ph', 'ph-trop-haut', 'ph-trop-bas', 'corriger-le-ph-vers-le-haut', 'corriger-le-ph-vers-le-bas', 'mesurer-le-runoff', 'fertiliser-en-coco', 'cultiver-en-coco', 'comprendre-la-fibre-de-coco', 'ph-metre-choisir', 'ec-en-coco', 'que-faire-en-cas-de-contact-avec-les-yeux'],
  tags: ['coco', 'pH', 'runoff', 'acidité'],
  screens: [
    S('quelle-plage', 'ruler', 'Quel pH viser en coco ?',
      'Pour un piment en pot de coco, on ne connaît pas de pH sûr. Les engrais pour coco donnent des plages un peu différentes.',
      info('Le pH dit si l’eau est acide', 'Les engrais pour coco indiquent des plages de pH de 5,2 à 6,5 selon le produit', 'Une serre de poivrons en coco, en Corée, circuit fermé : solution à 5,8–6,0'),
      'Fabricants (D) : CANNA, guide Coco, 5,2 à 6,2 ; Atami, article sur la coco, 5,5 à 6,5 ; House & Garden, Cocos A&B, 5,8 à 6,3. Ce sont des conseils pour leurs engrais, non des mesures sur piment. Yeo et al. 2023 (A, paprika en dalles de coco, culture d’hiver en Corée, circuit fermé en hydroponie, solution recyclée : ce n’est pas un pot) : solution apportée à pH 5,8–6,0 ; la même étude mesure, dans la zone racinaire, un pH monté à 6,5–7,3 dès 15 jours après la plantation, puis redescendu à 6,0–6,2 après 50 jours : valeurs observées, pas des cibles. Aucune source A à C lue ne donne un pH pour un piment en pot de coco. Même constat que « Fertiliser en coco » (plages de 5,2 à 6,5). Le pH est expliqué dans « Comprendre le pH ».',
      [YEO, CANNACOCO, ATAMI, HG]),
    S('bouge-vite', 'thermometer', 'Le pH peut dériver',
      'On ne sait pas si la coco résiste bien aux écarts de pH. Par prudence, mesure plus souvent qu’en terreau.',
      info('Une coco neuve a en général un pH plus haut qu’une tourbe', 'En circuit fermé sur coco, le pH des racines est monté de 5,8–6,0 à 6,5–7,3 avant de redescendre'),
      'Handreck 1993 (A, pétunias en pot, résumé lu) déduit d’une faible capacité d’échange (21–30 méq/L) une faible capacité à tamponner le pH. Mais Abad 2002 (A) qualifie la capacité d’échange d’élevée, Noguera 1997 (A) donne 73 à 117 méq/100 g et Purdue (B) range la coco parmi les composants à capacité d’échange élevée : les sources se contredisent, d’où « on ne sait pas ». Purdue (B) : la coco a en général un pH plus haut que la tourbe, donc demande moins de chaux. Yeo et al. 2023 (A, circuit fermé, poivron en coco) : pH de la zone racinaire monté à 6,5–7,3 puis redescendu, la seule mesure A d’une dérive de pH en coco lue. « Mesure plus souvent qu’en terreau » est une prudence de la page, non un résultat d’essai.',
      [HANDRECK, ABAD, NOGUERA, PURDUE, YEO]),
    S('mesurer', 'search', 'Mesure l’eau qui sort',
      'Arrose comme d’habitude, recueille l’eau qui sort par le fond et fais-en mesurer le pH. Compare avec le pH de l’eau que tu as versée.',
      info('Même appareil, même façon de mesurer à chaque fois', 'Mesure l’eau versée et l’eau recueillie', 'Pour le geste complet : voir « Mesurer le runoff »', 'Pour l’appareil : voir « Mesurer le pH »'),
      'Le geste est celui de « Mesurer le runoff ». Aucune source A à C lue ne donne de pH cible pour l’eau qui sort d’un pot de coco de piment : on compare l’entrée et la sortie et on regarde la tendance. Le pH d’un pot dérive : CANNA (D, systèmes recirculants, non pot) dit que les plantes tendent à faire monter le pH en croissance et que le contraire arrive en floraison, et ne vaut pas pour un pot : la page ne retient aucun seuil de ce texte.',
      [CANNAAQUA]),
    S('ce-qui-le-bouge', 'drop', 'Ce qui le fait bouger',
      'L’eau d’arrosage, l’engrais et la plante peuvent déplacer le pH du pot. Mesurer avant de corriger évite de corriger pour rien.',
      info('On ne sait pas comment cela joue en coco', 'Eau du robinet riche en calcaire : en terreau, le pH a tendance à monter', 'Engrais : plus ou moins acide ou basique selon le produit', 'Plante : on ne sait pas comment le piment agit sur son pot'),
      'Même logique que « Comprendre le pH » et « pH trop haut » (voir ces pages pour les sources), écrites surtout pour le terreau : l’effet de l’eau calcaire et des engrais n’est pas mesuré ici en coco. CANNA (D, systèmes recirculants) décrit une dérive naturelle du pH selon le stade de la plante. Aucune source lue ne mesure cette dérive dans un pot de coco de piment.',
      [CANNAAQUA]),
    S('corriger', 'shield', 'Corriger : un travail d’adulte',
      'Mesure d’abord, puis laisse un adulte corriger si le pH sort de la plage de ton engrais. Les produits pour monter ou baisser le pH sont concentrés.',
      dd([
        'Un adulte lit l’étiquette et prépare le produit, avec gants et lunettes',
        'Si ça touche l’œil : rince tout de suite à l’eau, et appelle un adulte en même temps. Ne frotte pas ton œil.',
        'Range les flacons fermés, hors de portée des enfants et des animaux',
      ], [
        'Ne mélange jamais un produit qui monte le pH avec un produit qui le baisse',
        'Ne verse jamais d’eau dans un acide : un adulte verse l’acide dans l’eau',
      ]),
      'CANNA (D, guide Coco) : mesurer l’EC avant de décider d’ajuster le pH ; ne pas cumuler pH+ et pH−, ce qui dérègle le tampon bicarbonate de l’eau ; les produits sont concentrés et difficiles à doser ; toujours verser l’acide dans l’eau, jamais l’inverse. Les gants et lunettes, et « un adulte prépare le produit », sont les règles de « Comprendre le pH » et de « Lire une étiquette d’engrais ». Le visible « ne mélange jamais pH+ et pH− » est plus fort que la source (« n’en utilise pas trop des deux ») : prudence de la page. Peau : rince longtemps à l’eau et préviens un adulte ; œil : voir « Que faire en cas de contact avec les yeux ». Aucune dose n’est donnée sur cette page. Pour les gestes détaillés : « Corriger le pH vers le haut » et « Corriger le pH vers le bas ».',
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
  related: ['comprendre-l-ec', 'mesurer-l-ec', 'ec-entree-et-ec-sortie', 'ec-trop-elevee', 'ec-trop-basse', 'accumulation-de-sels', 'mesurer-le-runoff', 'rincer-la-coco', 'arroser-en-coco', 'fertiliser-en-coco', 'ph-en-coco', 'cultiver-en-coco', 'lire-une-etiquette-d-engrais', 'que-faire-en-cas-de-contact-avec-les-yeux'],
  tags: ['coco', 'EC', 'sels', 'drainage', 'runoff'],
  screens: [
    S('pourquoi-ca-compte', 'flask', 'Pourquoi l’EC compte en coco',
      'La coco nourrit très peu : toute la nourriture vient de l’engrais dissous dans l’eau. L’EC, qui indique les sels de l’eau, dit donc beaucoup.',
      info('Entrée : l’EC de l’eau que tu verses', 'Sortie : l’EC de l’eau qui ressort par le fond', 'mS/cm est l’unité de l’EC : voir « Comprendre l’EC »'),
      'La coco apporte peu d’azote, de calcium et de magnésium (Noguera 1997, A ; Abad 2002, A) : voir « Comprendre la fibre de coco ». Purdue (B) : l’EC d’une coco peut dépasser les niveaux conseillés si elle n’a pas été bien trempée et rincée. Les termes entrée et sortie sont ceux de « EC entrée et EC sortie ». L’EC totale ne dit pas quels sels sont là : voir « Comprendre l’EC ».',
      [PURDUE]),
    S('quelle-ec', 'ruler', 'Quelle EC viser ?',
      'Pour un piment en pot de coco, aucun chiffre n’est sûr. Les essais de serre sur poivron, un cousin du piment, vont de 1,2 à 3,5 mS/cm selon l’essai.',
      info('Une serre : trois programmes de 1,2 à 2,2, le plus faible a eu le rendement le plus bas', 'Une serre en Espagne : 1,7 donné huit fois par jour a donné une récolte plus lourde que 2,3 donné quatre fois par jour', 'Une serre coréenne d’hiver : de 2,0 à 3,5 à l’arrosage', 'Dans la coco elle-même, la même serre coréenne a mesuré jusqu’à 5 ou 6', 'Aucun de ces chiffres n’est un chiffre de pot'),
      'Pimentel-Pujols et al. 2026 (A, poivron, serre, 141 jours) : trois programmes de 1,2–1,4 à 1,9–2,2 dS/m ; le plus faible a eu le rendement le plus bas, surtout en coco seule, qui draine vite et a donné les fruits les plus légers. Rubio et al. 2011 (A, poivron, coco, serre en Espagne) : solution à demi-force, EC 1,7, donnée huit fois par jour, a donné un rendement plus élevé (poids moyen des fruits) que la pleine force, EC 2,3, donnée quatre fois par jour : les deux solutions différaient aussi par le nombre d’arrosages ; moins de fruits noirs au bout surtout pour la demi-force à trois tiges. Yeo et al. 2023 (A, paprika, coco, hiver en Corée) : 2,0 à 3,5 à l’arrosage selon le stade, avec suivi continu du drainage ; l’EC visée dans la zone racinaire est de 5,0 dS/m (mesurée jusqu’à 5–6 pendant la nouaison). Les trois essais diffèrent en rythme d’arrosage, en saison et en lieu : le climat n’est pas testé séparément. mS/cm et dS/m sont la même unité. Même lecture que « Fertiliser en coco ».',
      [PIMENTEL, RUBIO, YEO]),
    S('sans-ecoulement', 'timer', 'Sans écoulement, les sels montent',
      'En serre, sur poivron en coco, des auteurs ont retenu 1,5 dS/m comme limite d’EC dans la coco. Sans écoulement elle a été dépassée vers six mois, avec 10 à 20 % d’eau qui sort, bien plus tard.',
      info('Sans écoulement : limite dépassée au plus tard à 181 jours', 'Avec 10 à 20 % d’eau qui sort : limite atteinte seulement en fin de culture, à 252 jours', 'Pour un pot, on ne connaît pas de limite', 'Pour comprendre les sels qui restent : « Accumulation de sels »'),
      'Wamser et al. 2017 (A, poivron doux, coco, serre, 252 jours, bacs de 240 L au Brésil) : 1,5 dS/m est la limite d’EC retenue pour le substrat (extrait aqueux 1:1,5 ou solution du substrat). Elle est dépassée dès 132 jours pour les plus fortes doses d’azote et de potassium, et au plus tard à 181 jours dans tous les traitements sans drainage ; avec drainage, à 252 jours seulement. Rendement : 9,35 contre 8,00 kg/m² en fin de culture, écart surtout à la dernière récolte. Les auteurs conseillent d’augmenter le drainage quand la limite est dépassée, ou de baisser la concentration de la solution, et notent que le système sans écoulement reste possible. Yeo et al. 2023 (A) visent au contraire une EC de 5 dS/m dans la zone racinaire de paprika en coco, avec un autre mode de mesure : la limite de 1,5 n’est donc pas un chiffre général. Un chiffre mesuré dans la coco ne se compare pas à celui de l’eau qui sort : voir « Mesurer le runoff ». Chiffres d’une serre, non d’un pot. Même résultat que dans « Rincer la coco ».',
      [WAMSER, YEO]),
    S('laisse-sortir', 'recycle', 'Laisse sortir un peu d’eau',
      'À chaque arrosage, laisse sortir un peu d’eau par le fond. Fais mesurer l’EC de l’eau qui sort : si elle monte, préviens un adulte.',
      dd([
        'Arrose jusqu’aux premières gouttes au fond, sans laisser le pot dans l’eau',
        'Fais mesurer l’EC de l’eau qui sort, de la même façon à chaque fois',
        'Si l’EC monte à peine, arrête l’engrais, donne quelques arrosages à l’eau claire, puis fais remesurer',
        'Préviens un adulte si elle reste haute',
      ], [
        'Ne rince pas un pot sans trous',
      ]),
      'Les gestes sont ceux d’« Arroser en coco », de « Mesurer le runoff » et de « Rincer la coco » : l’écoulement à chaque arrosage s’appuie sur Wamser et al. 2017 (A, serre) et reste une prudence pour un pot. Les 10 à 20 % de Wamser sont un volume d’eau bien supérieur à quelques gouttes : le chiffre vient d’une serre, pas d’un pot. Si l’EC monte à peine, le geste (arrêter l’engrais, quelques arrosages à l’eau claire) est celui d’« EC trop élevée », écrit pour le terreau : son application à la coco est une prudence de la page. Wamser dit seulement : baisser la concentration de la solution ou drainer davantage. Pour comparer entrée et sortie : « EC entrée et EC sortie ». Si l’EC est trop haute ou trop basse : « EC trop élevée », « EC trop basse ». Aucune quantité d’eau ni fréquence de grand rinçage pour un piment en pot de coco n’est donnée par les sources A à C lues.',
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
