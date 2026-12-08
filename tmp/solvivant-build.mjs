import fs from 'node:fs';

const OUT = 'C:/code/capsicum/packages/content/pages/';
const DOMAIN = '13-living-soil-et-no-till';

const SRC = {
  nrcs: { label: 'USDA NRCS, Dig a Little, Learn a Lot (fiche)', url: 'https://www.nrcs.usda.gov/sites/default/files/2023-07/NRCS-Dig-a-Little-Learn-a-Lot-Factsheet.pdf', grade: 'B' },
  umdsante: { label: 'University of Maryland Extension, Key points about soil health, drainage, and improving soil', url: 'https://extension.umd.edu/resource/soil-health-drainage-and-improving-soil', grade: 'B' },
  umnvivant: { label: 'University of Minnesota Extension, Living soil, healthy garden', url: 'https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/living-soil-healthy-garden', grade: 'B' },
  umnpiments: { label: 'University of Minnesota Extension, Growing peppers', url: 'https://extension.umn.edu/vegetables/growing-peppers', grade: 'B' },
  bc: { label: 'BC Ministry of Agriculture and Food, Assessing Compost (fiche, 2025)', url: 'https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/agriculture-and-seafood/agricultural-land-and-environment/waste-management/compost-management/assessing_compost_-_factsheet.pdf', grade: 'B' },
  unh: { label: 'UNH Extension, Using fertilizers and potting soil to grow plants', url: 'https://extension.unh.edu/resource/using-fertilizers-potting-soil-grow-plants', grade: 'B' },
  zakaria: { label: 'Zakaria et coll. 2020, Effect of root restriction on chilli grown in soilless culture, BioMed Research International', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7008264/', grade: 'A' },
  mejia: { label: 'Mejia Guerra, Salas Sanjuán et López 2018, Food Science & Nutrition 6(8):2066-2078', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6261231/', grade: 'A' },
  ecothrive: { label: 'Ecothrive, Living Soil Pot Size Guide (vendeur)', url: 'https://ecothrive.co.uk/blogs/living-soil-academy/pots-and-beds-choosing-the-right-size', grade: 'D' },
  couple: { label: 'Couple of Plants, Living Soil richtig anwenden (fabricant)', url: 'https://www.couple-of-plants.de/post/living-soil-anleitung', grade: 'D' },
  bas: { label: 'BuildASoil, How To Water Living Soil (vendeur)', url: 'https://buildasoil.com/blogs/news/how-to-water-living-soil-over-water-vs-under-water', grade: 'D' },
  cfp: { label: 'Cannabis Fabric Pots, Converting to No-Till by the Experts (vendeur, 2018)', url: 'https://www.cannabisfabricpots.com/blog/converting-to-no-till-by-the-experts/', grade: 'D' },
  dowding: { label: 'Charles Dowding, No Dig FAQs', url: 'https://charlesdowding.co.uk/blogs/no-dig-resources/faqs', grade: 'E' },
  paresseux: { label: 'Jardinier paresseux, Redonnez vie au terreau de vos bacs et contenants', url: 'https://jardinierparesseux.com/redonnez-vie-au-terreau-de-vos-bacs-et-contenants/', grade: 'C' },
};

const L = (fr) => ({ fr });
function screen(id, icon, title, text, detailsText, sources, extra = {}) {
  const s = { id, icon, ...extra, title: L(title), text: L(text) };
  s.details = { text: L(detailsText), sources: sources.map((k) => SRC[k]) };
  return s;
}
function page(o) {
  return {
    id: o.id, domain: DOMAIN, title: L(o.title), level: o.level, scope: 'universel', status: 'published',
    summary: L(o.summary), brief: L(o.brief), body: [], related: o.related, tags: o.tags, screens: o.screens,
  };
}
const write = (p) => fs.writeFileSync(OUT + p.id + '.json', JSON.stringify(p, null, 2) + '\n');

// ---------------------------------------------------------------- 1
write(page({
  id: 'reconnaitre-un-sol-en-bonne-sante', level: 1,
  title: 'Reconnaître un sol en bonne santé',
  summary: 'Tu sauras repérer un sol sain à l’œil, au nez et au toucher, et ce qu’ils ne prouvent pas.',
  brief: 'Page du chapitre Sol vivant et pleine terre, niveau 1. Message : les fiches de l’USDA NRCS et de l’université du Maryland décrivent un sol sain par l’œil (foncé, grumeleux, poreux), le nez (odeur douce de sous-bois contre aigre ou métallique), le toucher (facile à creuser), la vie visible (vers et insectes dans les 15 premiers cm), l’eau (s’infiltre, trou de 30 cm vidé en 8 h) et les racines. Ces fiches parlent de sols de ferme et de jardin : aucune source lue ne vérifie ces signes sur un terreau de pot ni sur un piment. Ce que les signes ne disent pas : quel élément manque (test de sol, voir fertilite-du-sol). Pour le pot, la page renvoie aux pages existantes sur l’air et les racines. Pas d’image : picto (todo dans tmp/todo-images-solvivant.md).',
  related: ['qu-est-ce-que-le-living-soil', 'qui-vit-dans-le-sol', 'fertilite-du-sol', 'connaitre-son-sol-le-test-du-trou-d-eau', 'racines-brunes', 'racines-asphyxiees', 'terreau-qui-reste-mouille', 'moucherons-du-terreau-sciarides', 'compost'],
  tags: ['sol vivant', 'sol sain', 'structure', 'odeur', 'vers de terre', 'infiltration'],
  screens: [
    screen('s-emiette', 'texture', 'Elle s’émiette dans la main',
      'Une bonne terre est plutôt foncée, souple et grumeleuse. Elle se creuse facilement et laisse passer l’air et l’eau.',
      'USDA NRCS : un sol sain est en général plus foncé, grumeleux et poreux ; il est facile à creuser, mou, humide et grumeleux, et sa structure poreuse garde l’eau que la plante utilisera. Un sol en mauvais état est tassé ou mal structuré, sec, croûteux ou en mottes qui ne s’émiettent pas, avec peu de racines et peu de vie, et il est en général plus clair. Maryland : le sol est grumeleux quand il est humide, et ses agrégats (petits grumeaux) gardent leur forme après une forte pluie ; la terre est assez meuble et profonde pour les racines. Ces fiches parlent de sols de ferme et de jardin. Aucune source lue ne dit quelle couleur ou quelle texture a un bon terreau de pot : un terreau du commerce est souvent foncé sans que cela prouve quoi que ce soit.',
      ['nrcs', 'umdsante']),
    screen('s-odeur', 'nose', 'Elle sent le sous-bois',
      'Une terre en bonne santé a une odeur douce de forêt. Une odeur aigre, piquante ou d’œuf pourri est un mauvais signe.',
      'USDA NRCS : un sol sain a un parfum doux et terreux, celui de la géosmine, produite par des microbes du sol appelés actinomycètes ; un sol déséquilibré sent l’aigre, le métal ou le produit ménager. BC (compost) : un compost mûr sent la terre, un compost pas fini peut sentir l’ammoniac, l’aigre ou le pourri. Dowding (grade E, jardinier) relie une mauvaise odeur de soufre et de l’eau qui reste longtemps après la pluie à un sol tassé. Dans un pot, une odeur d’œuf pourri va avec un terreau qui manque d’air : voir « Racines asphyxiées » et « Terreau qui reste mouillé ». Aucune source lue ne compare l’odeur d’un terreau de pot sain et malade.',
      ['nrcs', 'bc', 'dowding'], { block: { kind: 'doDont', do: ['Douce, de terre ou de sous-bois'], dont: ['Aigre, piquante, d’œuf pourri'] }.kind ? { kind: 'doDont', do: [L('Douce, de terre ou de sous-bois')], dont: [L('Aigre, piquante ou d’œuf pourri')] } : undefined }),
    screen('s-vie', 'eye', 'Des vers et des petites bêtes',
      'Au jardin, on voit des vers et des insectes dans les 15 premiers centimètres de terre. Dans un pot, on n’a pas de repère.',
      'Maryland : dans un sol sain, vers de terre, coléoptères et fourmis se voient facilement dans les six premiers pouces de terre, soit environ 15 cm. USDA NRCS : un sol sain abrite des vers et d’autres organismes qui rampent, sautent ou creusent. Ces fiches décrivent le jardin. Un terreau du commerce sorti du sac n’a pas de vers, et aucune source lue ne dit combien de vie un pot sain contient : voir « Qui vit dans le sol ? ». Des moucherons dans un pot ne prouvent pas un sol en bonne santé : voir « Moucherons du terreau ».',
      ['umdsante', 'nrcs']),
    screen('s-eau', 'drop', 'L’eau entre sans rester en flaque',
      'Dans un bon sol, l’eau s’enfonce au lieu de stagner. Au jardin, un trou rempli d’eau se vide en moins de huit heures.',
      'Maryland : après la pluie, l’eau de surface disparaît en quelques heures. Test d’infiltration : creuser un trou de 12 pouces de profondeur et de large (environ 30 cm), le remplir d’eau, le remplir encore le lendemain ; toute l’eau doit partir en moins de huit heures. Plus de 4 pouces par heure : sol très sableux ; moins de 1 pouce par heure : trop lent, signe possible de tassement, d’argile, de débris enfouis, de nappe haute ou de couche dure. Le test est détaillé dans « Connaître son sol : le test du trou d’eau ». Ce test vise un sol de jardin : pour un pot, regarde si l’eau sort par le fond, voir « Drainage et eau stagnante ».',
      ['umdsante'], { figure: { value: '8', unit: 'h', label: L('au plus pour vider un trou d’eau, au jardin') } }),
    screen('s-racines', 'plant', 'Beaucoup de racines fortes',
      'Un sol en bonne santé est plein de racines de plantes vigoureuses. Dans un pot, sors le plant et regarde si ses racines sont fermes.',
      'USDA NRCS : un sol qui fonctionne bien est plein des racines de plantes saines et fortes ; un sol en mauvais état contient peu de racines et peu de vie. Pour juger les racines d’un plant en pot, des racines brunes ne sont pas toujours malades : voir « Racines brunes », qui compare fermeté et couleur. Sortir un plant du pot pour regarder est un geste de la page « Racines brunes », pas de NRCS.',
      ['nrcs']),
    screen('s-limites', 'science', 'Ce que les signes taisent',
      'Ces signes viennent d’études de sols de jardin et de ferme. Aucune source lue ne les a vérifiés sur un piment en pot.',
      'Aucune des fiches lues ne parle d’un terreau en pot ni d’un piment. Elles ne disent pas non plus quel élément manque à la terre : pour cela, un test de sol, voir « Fertilité du sol ». Un sol qui a l’air bon peut manquer d’un élément, et un sol sans signe de vie visible n’est pas forcément mauvais : ces signes sont des repères de la page, pas un diagnostic. Le plant lui-même reste le meilleur témoin : voir « Mon plant a un problème ».',
      ['nrcs', 'umdsante'], { block: { kind: 'infoRow', items: [L('Décrit : sols de jardin et de ferme'), L('Pas vérifié : terreau de pot, piment'), L('Pas dit : quel élément manque')] } }),
  ].map((s) => { if (s.block === undefined) delete s.block; return s; }),
}));

// ---------------------------------------------------------------- 2
write(page({
  id: 'sol-vivant-en-petit-pot-possible', level: 2,
  title: 'Sol vivant en petit pot : possible ?',
  summary: 'Tu sauras ce qui change dans un petit pot, et ce que montrent les essais et les cultivateurs.',
  brief: 'Page du chapitre Sol vivant et pleine terre, niveau 2. Message : la réponse honnête est « on ne sait pas, mais un petit volume laisse moins de marge ». Mesuré : piment en 2,4 L contre 9,6 L, environ 23 % de fruits en moins en poids, 17 % en nombre (Zakaria 2020, un essai, une variété, substrat coco-compost sans terre, deux diamètres différents) ; substrat lombricompost-coco réutilisé quatre cultures en serre (Mejia Guerra 2018, taille de conteneur non donnée, apports non précisés). Pratique de cultivateurs, grades D : un petit pot sèche plus vite, la vie du sol ralentit à sec, moins de tampon (Ecothrive) ; petit pot et grande plante arrosés chaque jour (BuildASoil) ; 15 à 20 L minimum par plante, vers inutiles en 15-20 L (Couple of Plants) ; 45 à 60 L pour du cannabis (Ecothrive, non repris comme règle). Aucun volume minimum n’est donné comme règle : aucune source A à C sur le sol vivant en pot. La chaleur renvoie à « Le pot qui chauffe au soleil ». Picto à la place d’images.',
  related: ['quel-volume-de-pot', 'pot-trop-petit', 'choisir-son-pot', 'le-pot-qui-chauffe-au-soleil', 'arroser-en-terreau', 'pourquoi-pailler', 'qu-est-ce-que-le-living-soil', 'nourrir-le-sol-plutot-que-la-plante', 'vermicompost'],
  tags: ['sol vivant', 'petit pot', 'volume', 'arrosage', 'conteneur'],
  screens: [
    screen('s-reponse', 'pot', 'Possible, mais avec moins de marge',
      'On peut essayer le sol vivant dans un petit pot, mais une erreur y pèse plus lourd. Aucune étude lue n’a suivi un piment ainsi.',
      'Ecothrive (vendeur de sol vivant, grade D) : les petits pots peuvent bien marcher mais demandent une gestion plus fine, car ils tamponnent moins les écarts d’eau et d’engrais. Cet avis n’est pas mesuré. Aucune source A à C lue ne suit un piment en sol vivant dans un petit pot. Le plus proche : Mejia Guerra et coll. (2018), un substrat de lombricompost et de fibre de coco réutilisé pour quatre cultures de suite en serre, melon, tomate, melon, laitue ; la taille des conteneurs n’est pas donnée.',
      ['ecothrive', 'mejia']),
    screen('s-seche', 'drop', 'Ça sèche plus vite',
      'Peu de terre garde peu d’eau, donc elle sèche vite. Des cultivateurs disent que la vie du sol ralentit quand elle sèche trop.',
      'Ecothrive (D) : moins de sol garde moins d’eau et de nutriments et sèche plus vite ; une période sèche, même courte, peut ralentir ou arrêter l’activité biologique. Ce dernier point n’est pas mesuré dans la source. BuildASoil (D) : un petit conteneur avec une grande plante demande de l’eau chaque jour, un grand conteneur avec une petite plante environ une fois par semaine. Ces deux sources parlent surtout de cannabis. Pour juger quand arroser, voir « Arroser en terreau » : soupeser le pot ou toucher la terre.',
      ['ecothrive', 'bas']),
    screen('s-chaleur', 'heat', 'Un pot au soleil chauffe fort',
      'Un petit pot au soleil monte vite en température. On ne sait pas ce que cette chaleur fait à la vie du sol.',
      'Voir « Le pot qui chauffe au soleil » : des mesures sur des pots de jardinerie et sur des piments sans terre. Aucune source lue ne mesure la chaleur et la vie du sol dans un pot de piment. Une zone racinaire plus froide en petit volume la nuit existe aussi dans une étude de poivron en hydroponie, mais elle n’est pas reprise ici faute de lecture directe.',
      []),
    screen('s-essai', 'ruler', 'Un piment à l’étroit rend moins',
      'Dans un essai sans terre, un piment dans 2,4 litres a donné environ 23 % de fruits en moins que dans 9,6 litres.',
      'Zakaria et coll. (2020, Malaisie) : piment « Kulai » en colonnes de 2,4 L et de 9,6 L, un mélange de poussière de coco et de compost, avec goutte-à-goutte et solution nutritive, sous abri contre la pluie. À 112 jours après repiquage, le poids frais de fruits par plant était de 1 396 g contre 1 071 g (moins 23 %), le nombre de fruits de 114 contre 94 (moins 17 %), la surface de feuilles réduite de 25 %. Limites des auteurs : deux volumes seulement, deux diamètres différents, une saison, une variété, peu de plants. Ce n’est pas un sol vivant : voir « Pot trop petit ».',
      ['zakaria'], { figure: { value: '23', unit: '%', label: L('de fruits en moins en 2,4 L qu’en 9,6 L (un essai)') } }),
    screen('s-volume', 'container', 'Quel volume minimum ?',
      'Aucune étude ne donne de volume minimum pour un sol vivant. Des vendeurs et des cultivateurs annoncent au moins 15 à 20 litres par plante.',
      'Couple of Plants (fabricant, grade D, cannabis et cultures gourmandes) : 15 à 20 L au moins par plante, 20 L ou plus de préférence, 30 à 50 L pour un système plus stable. Ecothrive (D) : 45 à 60 L par pot pour du cannabis, ce qui ne se transpose pas à un piment. Ce sont des avis de vendeurs, jamais des mesures : ils ne servent pas de règle. Pour le volume d’un pot de piment en général, voir « Quel volume de pot ? ».',
      ['couple', 'ecothrive']),
    screen('s-vers', 'leaf', 'Des vers en petit pot ?',
      'Un fabricant juge les vers peu utiles dans un pot de 15 à 20 litres, secoué par l’humidité et la chaleur. Rien ne le vérifie.',
      'Couple of Plants (D) : les vers sont facultatifs ; très utiles dans de grands pots, vers 30 à 50 L, ou en bac ; moins intéressants dans des pots de 15 à 20 L, où les écarts d’humidité et de température les stressent. Aucun essai lu ne compare. Pour un lombricompost en mélange plutôt que des vers vivants, voir « Vermicompost ».',
      ['couple']),
    screen('s-gestes', 'magnifier', 'Si tu essaies quand même',
      'Soupèse le pot et touche la terre avant d’arroser. Un paillis en surface ralentit le séchage.',
      'Soupeser le pot est le geste de « Arroser en terreau ». BuildASoil (D) propose aussi de soupeser ou d’écouter le pot : léger et creux, il manque d’eau ; ses « 5 à 10 % du volume de terre par arrosage » viennent d’un vendeur et ne sont pas retenus comme règle. Le paillis est décrit dans « Pourquoi pailler ? » : dans un essai sur piment, la terre était plus fraîche et plus humide sous un paillis ; ce n’était pas en pot. Si le plant flétrit ou jaunit, regarde d’abord l’eau et les racines avant de toucher à la terre.',
      ['bas']),
  ],
}));

// ---------------------------------------------------------------- 3
write(page({
  id: 'les-erreurs-du-debutant-en-sol-vivant', level: 1,
  title: 'Les erreurs du débutant en sol vivant',
  summary: 'Tu sauras quelles erreurs des sources décrivent en sol vivant, et lesquelles ne sont pas prouvées.',
  brief: 'Page du chapitre Sol vivant et pleine terre, niveau 1. Message : des erreurs sont décrites, aucune n’est classée, car personne n’a compté leur fréquence. Documenté (B) : compost pas mûr (ammoniac, sels, azote retenu, odeur : BC 2025), trop d’azote donne un plant touffu qui fructifie tard (UMN piments), fumier frais à éviter (UMN), terre tassée (NRCS, UMN), microbes lents à s’installer dans un terreau sans terre, environ 10 % de compost (UNH). Pratique de cultivateurs (D/E) : sur-arrosage, trop de produits à la fois, chlore. Le chlore n’est pas présenté comme une erreur : la page publiée « Chlore et chloramine » (CSU) dit que les microbes reviennent vite à la dose du robinet. Les engrais minéraux : l’idée qu’ils tuent la vie du sol circule chez les cultivateurs ; aucune source lue ne le mesure en pot ; le risque documenté est de brûler les racines (page Engrais minéral ou organique). Picto.',
  related: ['qu-est-ce-que-le-living-soil', 'nourrir-le-sol-plutot-que-la-plante', 'compost', 'engrais-mineral-ou-organique', 'racines-asphyxiees', 'drainage-et-eau-stagnante', 'terreau-qui-reste-mouille', 'chlore-et-chloramine', 'exces-d-azote-feuilles-en-griffe', 'pourquoi-pailler', 'exces-d-engrais'],
  tags: ['sol vivant', 'erreurs', 'débutant', 'compost', 'arrosage'],
  screens: [
    screen('s-pas-classees', 'check', 'Décrites, pas classées',
      'Voici des erreurs que des sources décrivent. Personne n’a compté lesquelles sont les plus courantes, donc cette liste n’a pas d’ordre.',
      'Les sources sont de deux sortes. Les fiches d’universités et d’administrations décrivent le jardin ou le compost : grade B. Les conseils de vendeurs et de cultivateurs de sol vivant, surtout pour le cannabis, viennent de la pratique : grades D et E, jamais pris seuls comme règle. Aucune source lue ne compte ou ne classe les erreurs de débutants, et aucune ne les mesure sur un piment en pot.',
      []),
    screen('s-trop-d-eau', 'drop', 'Trop arroser',
      'Trop d’eau chasse l’air du pot, et les racines étouffent. Soupèse le pot ou touche la terre avant d’arroser.',
      'Les cultivateurs placent le sur-arrosage en tête : Couple of Plants (D) y voit l’erreur principale, car l’eau étouffe la vie du sol ; Cannabis Fabric Pots (D) cite un conseil à ne pas suivre, « les racines trouveront l’eau », qui pousse à noyer le pot. BuildASoil (D) propose de juger au poids du pot. Pour le piment, voir « Racines asphyxiées » et « Drainage et eau stagnante » : des piments en pot noyés quelques jours ont flétri. Ces avis ne disent pas combien d’eau convient à un sol vivant en pot.',
      ['couple', 'cfp', 'bas']),
    screen('s-trop-de-produits', 'flask', 'Trop de produits d’un coup',
      'Plusieurs amendements ou engrais en même temps compliquent tout. Trop d’azote donne un plant touffu, tout en feuilles, qui fructifie tard.',
      'Université du Minnesota (piments, plein champ) : trop d’azote donne des plants touffus et feuillus, lents à porter des fruits. Couple of Plants (D) : trop de produits ajoutent du risque sans ajouter de récolte, commence par une base simple. Cannabis Fabric Pots (D) : l’un des trois cultivateurs dit avoir acheté des produits inutiles et surdosé des amendements. Aucune source lue ne donne de dose pour un pot : voir « Excès d’engrais ».',
      ['umnpiments', 'couple', 'cfp']),
    screen('s-compost-pas-mur', 'recycle', 'Un compost pas mûr',
      'Un compost pas fini peut brûler les racines et retenir l’azote. Sens-le : un bon compost sent la terre, pas l’ammoniac.',
      'BC Ministry of Agriculture (fiche, 2025) : un compost immature continue de se décomposer après l’apport ; il peut brûler les racines par l’ammoniac, retenir l’azote des plantes, apporter trop de sels et manquer d’oxygène. Un compost qui chauffe de nouveau quand on le remue n’est pas mûr ; une odeur d’ammoniac, d’aigre ou de pourri aussi, et une odeur de vinaigre signale des acides toxiques. Les jeunes plants sont les plus sensibles. Dowding (E) : un compost livré encore chaud, 50 à 60 °C, donne une mauvaise croissance. Minnesota (piments) : pas de fumier frais, qui peut porter des bactéries dangereuses. Voir « Compost ».',
      ['bc', 'dowding', 'umnpiments']),
    screen('s-terreau-sans-vie', 'leaf', 'Attendre trop vite de la vie',
      'Un terreau sans terre n’a pas beaucoup de microbes au départ. Un peu de bon compost, environ un dixième, les aide à s’installer.',
      'UNH Extension (plantes en conteneur) : dans un mélange sans terre, il peut falloir du temps aux microbes pour devenir assez nombreux et variés pour libérer les engrais organiques ; environ 10 % de compost suffisent à rendre le mélange plus actif ; le compost seul ne suffira probablement pas à nourrir la plante, et le retard peut donner des plants chétifs. La fiche ne parle ni de piment ni de dose précise de nourriture. Voir aussi « Engrais minéral ou organique ».',
      ['unh']),
    screen('s-mineraux', 'scales', 'Et les engrais minéraux ?',
      'Certains disent qu’un engrais minéral abîme la vie du sol. Aucune source lue ne l’a mesuré en pot, mais trop d’engrais brûle les racines.',
      'L’idée qu’un engrais minéral soluble « tue » la vie du sol circule parmi les cultivateurs de sol vivant : aucune source lue ne l’a mesurée dans un pot, et la page ne la reprend pas comme un fait. Ce qui est documenté (voir « Engrais minéral ou organique ») : un engrais soluble mal dosé ou mal mélangé brûle les racines, un fumier frais ou un compost pas fini aussi, et certains engrais organiques font monter les sels du terreau. Les deux familles demandent donc une dose lue sur l’étiquette.',
      []),
    screen('s-tasse', 'texture', 'Tasser la terre',
      'Une terre tassée n’a plus de passages pour l’air et l’eau. Remplis le pot sans tasser.',
      'USDA NRCS : un sol qui fonctionne mal est tassé ou mal structuré, avec peu de racines et peu de vie. Minnesota : le tassement et le travail excessif du sol détruisent les petits espaces où vivent les organismes et gênent les racines ; on évite de marcher dans les planches. Remplir sans tasser est le conseil de « Terreau qui reste mouillé ». Dowding (E) relie l’eau qui stagne et une odeur de soufre au tassement.',
      ['nrcs', 'umnvivant', 'dowding']),
    screen('s-chlore', 'shield', 'Le chlore, erreur non prouvée',
      'Des cultivateurs craignent le chlore de l’eau du robinet. À la dose du robinet, les microbes d’un sol de jardin reviennent vite.',
      'Couple of Plants (D) : le chlore nuit à la vie du sol à chaque arrosage ; il conseille de laisser reposer l’eau 24 heures ou de la filtrer. La page « Chlore et chloramine » (extension de l’État du Colorado, grade B) dit que l’eau chlorée peut tuer des microbes tout en haut du sol, qu’ils se reproduisent vite et que les populations reviennent en deux jours après l’arrêt d’un chlore bien plus fort que celui du robinet. Cet essai porte sur un sol de jardin, pas sur un terreau de pot.',
      ['couple']),
  ],
}));

// ---------------------------------------------------------------- 4
write(page({
  id: 'passer-du-terreau-au-sol-vivant', level: 2,
  title: 'Passer du terreau au sol vivant',
  summary: 'Tu sauras les étapes des cultivateurs pour passer au sol vivant, et ce qui n’est pas prouvé.',
  brief: 'Page du chapitre Sol vivant et pleine terre, niveau 2. Message : aucun essai lu ne suit une transition terreau vers sol vivant sur piment ; les étapes viennent de cultivateurs (Jardinier paresseux, grade C ; Cannabis Fabric Pots, D ; Couple of Plants, D) et sont rapprochées des fiches B : terreau d’un plant sain seulement (page Réutiliser le terreau), compost mûr (BC), microbes lents dans un terreau sans terre et environ 10 % de compost (UNH), compost seul insuffisant (UNH). Retirer 10 à 30 % du vieux terreau et ajouter du compost (Jardinier paresseux, bacs de vivaces et potager) ; les pages sur le terreau réutilisé donnent 25 à 50 % de neuf : aucune proportion n’est mesurée. Divergence signalée : le sol vivant laisse les racines en place (Mejia Guerra 2018, Couple of Plants), alors que « Réutiliser le terreau » conseille de les trier ; aucun essai ne compare sur piment. Inoculants : aucun essai sur piment en pot (pages Trichoderma, mycorhizes). Attente : 1 à 4 semaines (Couple of Plants, pour un sol rechargé, D). Picto.',
  related: ['reutiliser-le-terreau', 'choisir-son-terreau', 'faire-son-melange', 'compost', 'vermicompost', 'qu-est-ce-que-le-living-soil', 'nourrir-le-sol-plutot-que-la-plante', 'trichoderma-et-bacteries-utiles', 'les-mycorhizes', 'pourquoi-pailler', 'les-bacteries-du-sol'],
  tags: ['sol vivant', 'transition', 'terreau', 'compost', 'réutilisation'],
  screens: [
    screen('s-terreau-sain', 'check', 'D’abord : un terreau sain ?',
      'Garde un terreau qui a porté un plant sain. Après une maladie, des insectes ou beaucoup de mauvaises herbes, prends du neuf.',
      'Voir « Réutiliser le terreau » : OSU Extension et LSU AgCenter déconseillent de réutiliser un terreau après une maladie, des insectes ou des mauvaises herbes, car virus, champignons et bactéries y restent longtemps. Cette page s’applique donc à un terreau issu d’un plant sain. Cannabis Fabric Pots (D) conseille aussi de faire analyser un sol réutilisé pour les résidus et les sels. Pour des sels visibles, voir « Accumulation de sels ».',
      ['cfp']),
    screen('s-pas-d-essai', 'science', 'Ce qu’on sait de la transition',
      'Aucun essai lu ne suit ce passage pour un piment en pot. Les étapes viennent de cultivateurs.',
      'Cannabis Fabric Pots (2018, trois cultivateurs) dit lui-même qu’il n’existe pas de méthode standard et ne donne ni durée de conversion ni quantité de vers. Jardinier paresseux (Québec, grade C) décrit le renouvellement du terreau des bacs de vivaces et de légumes. Le plus proche d’un essai : Mejia Guerra et coll. (2018), un substrat de lombricompost et de coco réutilisé quatre cultures en serre (melon, tomate, laitue). Aucune de ces sources ne traite d’un piment.',
      ['cfp', 'paresseux', 'mejia']),
    screen('s-etapes', 'timer', 'Cinq étapes, dans l’ordre',
      'Voici l’ordre que suivent des cultivateurs. Chaque étape est expliquée dans les écrans qui suivent.',
      'Ordre reconstitué à partir de Jardinier paresseux (diagnostiquer, retirer une partie du vieux terreau, ajouter terreau neuf et compost, pailler) et de Couple of Plants (laisser reposer, puis nourrir en surface). Les quantités sont celles des sources citées plus bas, aucune n’est mesurée sur piment. La page « Faire son mélange » donne une proportion de compost pour des mélanges de serre.',
      ['paresseux', 'couple'], { block: { kind: 'stepFlow', items: [L('Vérifie que le terreau vient d’un plant sain'), L('Retire une partie du vieux terreau'), L('Mélange terreau neuf et compost mûr'), L('Couvre la terre d’un paillis'), L('Attends, puis surveille le plant')] } }),
    screen('s-retirer', 'pot', 'Retire un peu de vieux terreau',
      'Remplace une partie du vieux terreau par du neuf et du compost. Des cultivateurs retirent entre un dixième et un tiers.',
      'Jardinier paresseux (C) : retirer 10 à 30 % du vieux terreau selon le tassement, ajouter environ une part de compost pour cinq de terreau, un engrais organique à libération lente, humidifier, puis pailler ; il vérifie d’abord la compaction, le drainage et une croûte de sels. Les pages sur le terreau réutilisé proposent 25 à 50 % de neuf, sans mesure : voir « Réutiliser le terreau ». UNH (B) : environ 10 % de compost suffisent à rendre un mélange sans terre plus actif pour les microbes. Les chiffres diffèrent : choisis dans la fourchette, rien ne prouve une proportion.',
      ['paresseux', 'unh']),
    screen('s-compost-mur', 'recycle', 'Choisis un compost mûr',
      'Un compost mûr sent la terre et ne chauffe plus. S’il sent l’ammoniac ou l’aigre, laisse-le mûrir.',
      'BC Ministry of Agriculture : un compost mûr a une odeur neutre de terre ; un compost qui reprend de la chaleur quand on le remue est immature ; l’ammoniac, l’aigre ou le pourri indiquent un compost pas fini, qui peut brûler les racines et retenir l’azote, surtout pour les jeunes plants. Test de la fiche : fermer un peu de compost dans un sac ou un bocal 2 à 3 jours, puis le sentir. Dowding (E) : attendre deux à trois mois qu’un compost livré chaud se calme. Voir « Compost ».',
      ['bc', 'dowding']),
    screen('s-inoculants', 'flask', 'Des produits vivants ?',
      'Les produits vivants vendus pour réveiller le sol n’ont pas fait leurs preuves sur un piment en pot. Du compost est plus simple.',
      'Voir « Trichoderma et bactéries utiles » et « Les mycorhizes » : les essais sur piment ne portent pas sur un pot de particulier, et les mycorhizes du commerce ont souvent peu d’effet dans des études sur jardins. Cannabis Fabric Pots (D) cite quand même des vers rouges, un couvert et des farines parmi les ajouts des cultivateurs. Aucune source lue ne dit combien de temps une vie du sol met à s’installer dans un pot.',
      ['cfp']),
    screen('s-racines', 'eye', 'On laisse les racines ?',
      'Le sol vivant laisse les racines du plant précédent, mais d’autres conseils les trient. Aucun essai ne tranche sur piment.',
      'Mejia Guerra et coll. (2018) : les racines de la culture précédente restent dans le substrat, nourri de thé de lombricompost ; Couple of Plants (D) fait de même et attend ensuite. La page « Réutiliser le terreau » conseille au contraire de vider le pot et d’en retirer racines et gros morceaux, d’après LSU AgCenter. Ce sont deux pratiques différentes pour deux objectifs : aucune source lue ne les compare sur un piment.',
      ['mejia', 'couple']),
    screen('s-attendre', 'hourglass', 'Laisse du temps, puis nourris',
      'Des cultivateurs laissent reposer le sol une à quatre semaines. Le compost seul ne suffira sans doute pas à nourrir le plant.',
      'Couple of Plants (D) : après une recharge du sol, un repos de une à quatre semaines avant de replanter, puis de la terre légèrement humide, un paillis et un contrôle de l’odeur ; une odeur de terre fraîche veut dire prêt, une odeur forte demande plus de temps. Ce délai vise un sol rechargé, pas un terreau neuf : aucune source ne chiffre l’attente pour passer d’un terreau à un sol vivant. UNH (B) : le compost seul ne suffira probablement pas comme seule source de nourriture. Pour nourrir en surface, voir « Nourrir le sol plutôt que la plante » : une couche mince, par prudence.',
      ['couple', 'unh']),
  ],
}));

// ---------------------------------------------------------------- chapitre
const chPath = 'C:/code/capsicum/packages/content/chapters/sol-vivant-pleine-terre.json';
const ch = JSON.parse(fs.readFileSync(chPath, 'utf8'));
const sec = ch.sections.find((s) => s.id === 'sol-vivant');
for (const id of ['reconnaitre-un-sol-en-bonne-sante', 'passer-du-terreau-au-sol-vivant', 'sol-vivant-en-petit-pot-possible', 'les-erreurs-du-debutant-en-sol-vivant']) {
  if (!sec.items.includes(id)) sec.items.push(id);
}
fs.writeFileSync(chPath, JSON.stringify(ch, null, 2) + '\n');
console.log('ok');
