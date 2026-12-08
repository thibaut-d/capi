import fs from 'node:fs';

const S = {
  umass: { label: 'UMass Amherst, How to use pH and EC pens to monitor greenhouse crop nutrition', url: 'https://www.umass.edu/agriculture-food-environment/greenhouse-floriculture/fact-sheets/how-to-use-ph-ec-pens-to-monitor-greenhouse-crop-nutrition', grade: 'B' },
  okhla: { label: 'Oklahoma State University Extension, Electrical conductivity and pH guide for hydroponics (HLA-6722)', url: 'https://extension.okstate.edu/fact-sheets/electrical-conductivity-and-ph-guide-for-hydroponics.html', grade: 'B' },
  okfood: { label: 'Oklahoma State University Extension, Choosing and using a pH meter for food products (fiche sur des aliments, non sur des plantes)', url: 'https://extension.okstate.edu/fact-sheets/choosing-and-using-a-ph-meter-for-food-products.html', grade: 'B' },
  nmsu: { label: 'NMSU, Guide H-336, Selecting, operating, and maintaining pH meters and electrodes for wineries (la fiche dit que les gestes valent pour tout pH-mètre)', url: 'https://pubs.nmsu.edu/_h/H336.pdf', grade: 'B' },
  purdue: { label: 'Purdue Extension, HO-286-W, Details of electrical conductivity measurements in greenhouse production', url: 'https://www.extension.purdue.edu/extmedia/HO/HO-286-w.pdf', grade: 'B' },
  uky: { label: 'University of Kentucky, CCD-TA-01, Monitoring pH and EC in greenhouse production', url: 'https://ccd.uky.edu/sites/default/files/2025-06/ccd-ta-01_monitoring-ph-ec.pdf', grade: 'B' },
  ars: { label: 'USDA ARS, U.S. Salinity Laboratory, page 7 de la foire aux questions : mesure de la conductivité, étalonnage et température', url: 'https://www.ars.usda.gov/pacific-west-area/riverside-ca/agricultural-water-efficiency-and-salinity-research-unit/docs/about/frequently-asked-questions-about-salinity/page-7/', grade: 'B' },
  gg: { label: 'Greenhouse Grower, How (and why) you should calibrate pH and EC at your greenhouse (presse spécialisée, reprend un article de MSU Extension)', url: 'https://www.greenhousegrower.com/technology/how-and-why-you-should-calibrate-ph-and-electrical-conductivity-ec-at-your-greenhouse/', grade: 'C' },
  bluelab: { label: 'Bluelab, Care, calibration and maintenance (fabricant)', url: 'https://bluelab.com/pages/care-calibration-maintenance', grade: 'D' },
  cornell: { label: 'Cornell, Mattson, Testing container media (document de cours)', url: 'https://dlc.cce.cornell.edu/pluginfile.php/342377/mod_page/content/36/Media%20testing.pdf', grade: 'B' },
  msu: { label: 'MSU Extension, Corrective procedures for high and low substrate pH and EC', url: 'https://www.canr.msu.edu/news/corrective_procedures_for_high_and_low_substrate_ph_and_ec', grade: 'B' },
  colo: { label: 'Colorado State University, PlantTalk 1339, Leaching salts from potting mixes', url: 'https://planttalk.colostate.edu/topics/houseplants/1339-leaching-salts-potting-mixes/', grade: 'B' },
  umdsalt: { label: 'Université du Maryland, Mineral and fertilizer salt deposits on indoor plants', url: 'https://extension.umd.edu/resource/mineral-and-fertilizer-salt-deposits-indoor-plants', grade: 'B' },
  umdtox: { label: 'Université du Maryland, Fertilizer toxicity or high soluble salts in indoor plants', url: 'https://extension.umd.edu/resource/fertilizer-toxicity-or-high-soluble-salts-indoor-plants', grade: 'B' },
  wamser: { label: 'Wamser et al. 2017, Influence of drainage and nutrient-solution nitrogen and potassium concentrations on the agronomic behavior of bell-pepper plants cultivated in a substrate, PLoS ONE 12(7)', url: 'https://doi.org/10.1371/journal.pone.0180529', grade: 'A' },
  ncsu: { label: 'NC State Extension, The Pour-Through Extraction Procedure (AG-717-W)', url: 'https://content.ces.ncsu.edu/pdf/the-pour-through-extraction-proc/2014-09-29/the-pour-through-extraction-procedure-a-nutrient-management-tool-for-nursery-crops.pdf', grade: 'B' },
};

const EYE = "Rince tout de suite à l'eau, et appelle un adulte en même temps. Ne frotte pas ton œil.";
const SWALLOW = "Si tu en avales, préviens tout de suite un adulte : il appelle le centre antipoison.";
const fr = (t) => ({ fr: t });
const items = (a) => a.map(fr);
const scr = (id, icon, title, text, block, det, srcs) => {
  const s = { id, icon, title: fr(title), text: fr(text) };
  if (block) s.block = block;
  s.details = { text: fr(det), sources: srcs.map((k) => S[k]) };
  return s;
};
const info = (a) => ({ kind: 'infoRow', items: items(a) });
const steps = (a) => ({ kind: 'stepFlow', items: items(a) });
const dd = (d, n) => ({ kind: 'doDont', do: items(d), dont: items(n) });

const pages = [];

// ---------- 1. calibrer-un-ph-metre
pages.push({
  id: 'calibrer-un-ph-metre',
  domain: '09-ph-et-ec',
  title: fr('Calibrer un pH-mètre'),
  level: 2,
  scope: 'universel',
  status: 'published',
  summary: fr("Tu sauras régler un pH-mètre avec des tampons, à quel rythme, et reconnaître une sonde qui s'écarte."),
  brief: fr("Page 'Calibrer un pH-mètre' du chapitre pH et EC, niveau 2. Gestes : UMass (B, tampon pH 7 ou pH 4 et 7, gobelet, lecture stable, ajuster, jeter), Oklahoma State fiche aliments (B, tampon frais, contrôle sur un tampon, sonde lente ou instable = sale, vie de un à trois ans, compensation de température automatique ou non), NMSU (B, tampons 4,005 / 7,000 / 10,012). Rythme : UMass début de chaque séance, OSU aliments au moins chaque jour d'usage, Bluelab (D) une fois par mois : désaccord dit. Aucune fiche de plante ne chiffre l'écart d'un stylo ni l'ordre pH 4 / pH 7 (Bluelab D : pH 7 d'abord). Sources : sources/guide/09-ph-et-ec/sources.md, lot sondes (2026-12-08)."),
  body: [],
  related: ['mesurer-le-ph', 'ph-metre-choisir', 'comprendre-le-ph', 'entretenir-ses-sondes', 'calibrer-un-ec-metre', 'produits-de-culture-et-securite', 'que-faire-en-cas-de-contact-avec-les-yeux'],
  tags: ['ph', 'calibrage', 'pH-mètre', 'tampon', 'sonde'],
  screens: [
    scr('pourquoi', 'check', 'Pourquoi le régler ?',
      "Un pH-mètre s'écarte peu à peu du vrai chiffre. Le calibrer, c'est le remettre d'aplomb avec un liquide de pH connu, appelé tampon.",
      info(['Un point : le tampon pH 7', 'Deux points : les tampons pH 4 et pH 7', 'Il existe aussi un tampon pH 10 : lis ta notice', 'Un appareil qu\'on ne peut pas régler donne sans doute de mauvais chiffres']),
      "UMass (serre, B) : tous les stylos et appareils doivent être calibrés, car leurs lectures dérivent avec le temps, même sur les meilleurs. Un appareil sans moyen de calibrage ne donne probablement pas de bons résultats. Pour un pH-mètre, on règle avec le tampon pH 7, ou en deux points avec les tampons pH 4 et pH 7. Oklahoma State (hydroponie, B) : les tampons se vendent en pH 4, 7 ou 10. NMSU (B, fiche pour des caves, qui dit valoir pour tout pH-mètre) : les valeurs courantes sont 4,005, 7,000 et 10,012. Aucune de ces fiches ne dit quel point choisir pour un piment en pot, ni de combien un stylo s'écarte.",
      ['umass', 'okhla', 'nmsu']),
    scr('gestes', 'flask', 'Les gestes du réglage',
      "Les gestes changent d'une marque à l'autre : suis ta notice. Voici l'ordre que suivent la plupart des appareils.",
      steps(['Verse un peu de tampon frais dans un petit gobelet propre.', 'Rince le bout du stylo, essuie-le sans frotter, puis plonge-le dans le tampon.', 'Attends que le chiffre ne bouge plus, puis ajuste-le à celui du flacon.', "Rince le bout. Pour un réglage en deux points, recommence avec le second tampon, dans l'ordre de ta notice.", 'Jette le tampon utilisé.']),
      "UMass : poser le stylo dans un petit gobelet de tampon, attendre une lecture stable, ajuster si besoin la valeur affichée à celle du tampon (un bouton sur certains stylos, une petite vis sur d'autres), puis jeter les solutions utilisées. Oklahoma State (aliments) : utiliser un tampon fraîchement versé, car un tampon resté à l'air change de pH par évaporation et par absorption du gaz carbonique, et sécher la sonde en la tamponnant avec un papier doux, sans la frotter, ce qui peut abîmer la membrane ou créer de l'électricité statique. Un fabricant de sondes (Bluelab, D) règle d'abord à pH 7, puis à pH 4 ou pH 10 : aucune fiche de grade A à C lue ne fixe l'ordre, d'où « dans l'ordre de ta notice ». « Sans frotter » vient d'Oklahoma State, qui l'écrit pour des sondes de laboratoire alimentaire.",
      ['umass', 'okfood', 'bluelab']),
    scr('verifier', 'magnifier', 'Contrôle après le réglage',
      "Plonge la sonde dans un tampon, sans régler. Le chiffre doit être celui du flacon, ou très proche.",
      info(['Si oui : tu peux mesurer', 'Si non : nettoie la sonde (voir « Entretenir ses sondes »), puis règle encore', 'Si ça ne change rien : la sonde est peut-être usée']),
      "Oklahoma State (aliments, B) : après la calibration, contrôler la justesse en mesurant un tampon, par exemple pH 4 ; une sonde très lente ou qui refuse de se régler doit peut-être être nettoyée. NMSU (B) : contrôler au moins l'appareil contre un étalon avant l'usage, et régler si l'écart dépasse la tolérance acceptable (la fiche cite ±0,01 pour une cave). Cette tolérance n'est pas reprise : aucune fiche de plante ne dit l'écart tolérable pour un stylo de poche. Sonde peut-être usée : voir l'écran « Signes d'une sonde qui dérive ».",
      ['okfood', 'nmsu']),
    scr('quand', 'timer', 'À quel rythme ?',
      "Règle-le au début de chaque série de mesures, tant que tu ne sais pas de combien il s'écarte. Le bon rythme dépend de ton appareil : sa notice le dit.",
      info(['Chaque série de mesures, au début', 'Après un nettoyage de la sonde', 'Après un changement de pile, par prudence', "Quand un chiffre te surprend, par prudence : règle avant de conclure", 'Un appareil peu servi : la notice dit à quel rythme']),
      "UMass (B) : calibrer au début de chaque séance de test tant qu'on ne connaît pas la dérive. Oklahoma State (aliments, B) : au moins une fois par jour d'usage, en laboratoire. Bluelab (fabricant de sondes, D) : une fois par mois, plus souvent en usage intensif, après un nettoyage, quand les lectures ne se stabilisent pas ou s'écartent beaucoup de l'attendu. Oklahoma State (B) demande aussi de régler après un nettoyage. Le réglage avant la première utilisation et après un changement de piles est une prudence de la page, sans source lue. Les rythmes diffèrent : ils viennent de situations différentes (serre, laboratoire, notice d'une marque) et la page ne tranche pas. Le bon rythme est celui de ta notice.",
      ['umass', 'okfood', 'bluelab']),
    scr('temperature', 'thermometer', 'La température',
      "Mesure à la température de la pièce, avec des liquides à la même température. Beaucoup d'appareils corrigent seuls la température, d'autres non : la notice le dit.",
      null,
      "Oklahoma State (aliments, B) : beaucoup de pH-mètres ont une compensation automatique de température et la détection automatique du tampon ; sans ces fonctions, on règle à la main, au réglage ou à la mesure. Les échantillons doivent être à une température constante, de préférence ambiante. Aucune fiche de plante lue ne chiffre l'effet de la température sur le pH d'un tampon ou d'un terreau. « Liquides à la même température » est une prudence de la page, tirée de la phrase sur la température constante.",
      ['okfood']),
    scr('derive', 'search', "Signes d'une sonde qui dérive",
      "Une sonde sale, sèche ou vieille répond mal. Quand ces signes reviennent, nettoie-la, puis règle-la de nouveau.",
      info(['Le chiffre met très longtemps à se stabiliser', 'Il saute sans raison', "L'appareil refuse de se régler", 'Le tampon de contrôle ne donne pas son pH après réglage', 'Si ça continue, un adulte remplace la sonde ou le stylo']),
      "Oklahoma State (aliments, B) : un pH-mètre lent à répondre ou aux lectures erratiques a peut-être une sonde encrassée ; une sonde très lente ou qui refuse de se régler doit peut-être être nettoyée ; toutes les sondes de pH ont une durée de vie finie, d'environ un à trois ans selon l'usage, et celles à sonde détachable se remplacent seules. Bluelab (D) : le verre et la jonction changent avec le temps, et les lectures se décalent ; la sonde séchée peut donner des chiffres faux. Ces signes sont ceux de fiches de laboratoire et de fabricants : aucune fiche de plante ne les teste sur un stylo de culture. Le geste de nettoyage est dans « Entretenir ses sondes ».",
      ['okfood', 'bluelab']),
    scr('securite', 'shield', 'Les tampons, hors de portée',
      "Les tampons sont des produits : un adulte les range fermés, hors de portée des plus petits. Par prudence, ne les goûte jamais.",
      dd([`Si du liquide touche l'œil : ${EYE}`, SWALLOW, 'Jette le tampon utilisé, ne le reverse pas dans le flacon'], ['Ne bois pas ces liquides et ne les réutilise pas']),
      "UMass (B) : les liquides utilisés pour le réglage sont jetés. Ranger les flacons fermés et loin des enfants, ne jamais les goûter, la conduite pour l'œil et la conduite en cas d'avalement sont des prudences de la page, reprises de « Mesurer le pH », « Choisir un pH-mètre » et « Que faire en cas de contact avec les yeux ? » : aucune des fiches de réglage lues ne les écrit.",
      ['umass']),
  ],
});

// ---------- 2. calibrer-un-ec-metre
pages.push({
  id: 'calibrer-un-ec-metre',
  domain: '09-ph-et-ec',
  title: fr('Calibrer un EC-mètre'),
  level: 2,
  scope: 'universel',
  status: 'published',
  summary: fr("Tu sauras régler un EC-mètre avec un liquide étalon, tenir compte de la température et du rythme."),
  brief: fr("Page 'Calibrer un EC-mètre' du chapitre pH et EC, niveau 2. Purdue HO-286-W (B) : toujours régler avant de mesurer, verser un peu d'étalon dans un récipient, mesure à 5 % près de la valeur, ne pas tremper dans le flacon, ne pas reverser, étalon non périmé. OSU hydroponie (B) : étalon le plus souvent 1,41 mS/cm. USDA ARS Salinity Lab (B) : étalon KCl 0,01 M = 1 412 µS/cm à 25 °C, 2,1 % par degré, compensation automatique par thermistance, l'étalonnage compense la constante de cellule qui change avec l'âge. Greenhouse Grower (C, relais de MSU) : ne pas puiser des années dans le même flacon. Bluelab (D) : une fois par mois. Aucune fiche ne donne le rythme pour un stylo de culture à la maison. Sources : sources/guide/09-ph-et-ec/sources.md, lot sondes (2026-12-08)."),
  body: [],
  related: ['mesurer-l-ec', 'ec-metre-choisir', 'comprendre-l-ec', 'ms-cm-ppm-500-ppm-700-les-unites-de-l-ec', 'calibrer-un-ph-metre', 'entretenir-ses-sondes', 'produits-de-culture-et-securite', 'que-faire-en-cas-de-contact-avec-les-yeux'],
  tags: ['ec', 'calibrage', 'EC-mètre', 'étalon', 'sonde'],
  screens: [
    scr('pourquoi', 'check', "Le liquide étalon",
      "Régler un EC-mètre s'appelle aussi le calibrer. On utilise un liquide étalon, dont l'EC est écrite sur le flacon, le plus souvent environ 1,41 mS/cm.",
      info(['Le chiffre exact est sur le flacon', 'Un étalon donne sa valeur à une température précise, souvent 25 °C', 'Sans étalon, les chiffres de ton appareil ne se vérifient pas']),
      "Oklahoma State (hydroponie, B) : chaque solution étalon a une EC précise, le plus souvent 1,41 mS/cm ; on met la sonde dedans et on règle l'appareil à cette valeur. USDA ARS (B) : l'étalon le plus courant est le chlorure de potassium 0,01 M, qui vaut 1 412 µS/cm à 25 °C (certaines sources écrivent 1 409 ou 1 413, écart sans importance pour un réglage normal en laboratoire) ; l'étalonnage sert à compenser le fait que la constante de la cellule n'est pas connue exactement et qu'elle change quand l'électrode vieillit. UMass (B) : tous les stylos d'EC et de pH doivent être calibrés. Le chiffre de ton flacon est celui de la notice.",
      ['okhla', 'ars', 'umass']),
    scr('gestes', 'flask', 'Les gestes du réglage',
      "Les gestes changent d'une marque à l'autre : suis ta notice. Voici l'ordre commun.",
      steps(["Verse un peu d'étalon dans un gobelet propre. Ne trempe jamais le stylo dans le flacon.", 'Rince le bout, puis plonge-le dans le gobelet.', 'Attends que le chiffre ne bouge plus.', "Ajuste-le à la valeur du flacon, avec le bouton ou la vis de ton appareil.", "Jette l'étalon utilisé, sans le reverser dans le flacon."]),
      "Purdue (serre, B) : verser un petit volume d'étalon dans un récipient et mesurer son EC ; l'EC mesurée doit être à moins de 5 % de celle de l'étalon, sinon on règle le stylo au plus près, puis on remesure une dernière fois. Ne pas tremper le capteur dans le flacon (on le souillerait), jeter l'étalon utilisé sans le reverser, vérifier que l'étalon n'est pas périmé. UMass (B) : l'étalon s'emploie comme les tampons de pH, le stylo posé dans un petit gobelet jusqu'à une lecture stable, avec un ajustement si besoin, et les solutions utilisées sont jetées. Oklahoma State (hydroponie, B) : on règle l'EC lue sur celle de l'étalon en tournant un bouton. Greenhouse Grower (C) : si l'étalon est en sachet individuel, la sonde se plonge directement dans le sachet.",
      ['purdue', 'umass', 'okhla', 'gg']),
    scr('verifier', 'magnifier', 'Contrôle après le réglage',
      "Mesure encore une fois l'étalon, sans régler. Le chiffre doit être très proche de celui du flacon.",
      info(['Dans une serre, on accepte 5 % d\'écart au plus', 'Au-delà : règle de nouveau', 'Si ça ne se stabilise pas : nettoie la sonde (voir « Entretenir ses sondes »)']),
      "Purdue (B) : après l'ajustement, mesurer l'EC de l'étalon une dernière fois et vérifier qu'elle reste à moins de 5 % de la valeur cible. Ce seuil est celui d'une fiche de serre, il n'a pas été testé sur un stylo de maison. Bluelab (fabricant, D) : si les lectures ne se stabilisent pas ou sont très éloignées de ce qu'on attend, régler de nouveau et vérifier la sonde. Le nettoyage de la sonde est dans « Entretenir ses sondes ».",
      ['purdue', 'bluelab']),
    scr('temperature', 'thermometer', 'La température',
      "L'EC change avec la chaleur : environ 2 % de plus par degré. Beaucoup d'appareils corrigent seuls vers une température de référence, souvent 25 °C.",
      info(['Règle et mesure avec des liquides à peu près à la même température', 'Note la température, comme dans « Mesurer l\'EC »', 'Un thermomètre faux fausse aussi la correction automatique']),
      "USDA ARS (B) : la conductivité d'une solution change avec la température ; on la ramène à une température de référence, 25 °C ou 20 °C, avec un coefficient d'environ 2,1 % par degré pour la plupart des eaux (la valeur apparente est trop haute de 2,1 % par degré au-dessus de la référence, trop basse en dessous) ; beaucoup de conductimètres compensent seuls si la sonde porte une thermistance, mais une thermistance inexacte ou un mauvais étalonnage sont une source d'erreur majeure. Les calculs manuels de la page ARS ne sont pas repris. La page ARS est un texte de laboratoire sur les eaux : aucune fiche lue ne mesure l'effet de la température sur un stylo de culture dans un terreau. Le « 2 % » du visible arrondit 2,1 % par degré Celsius. Les deux conseils « liquides à peu près à la même température » et « note la température » sont des prudences de la page, cohérentes avec « Mesurer l'EC ».",
      ['ars']),
    scr('quand', 'timer', 'À quel rythme ?',
      "Règle-le avant chaque série de mesures, tant que tu ne connais pas son écart. Si un chiffre te surprend, règle-le de nouveau avant de conclure.",
      info(['Chaque série de mesures, au début', 'Un étalon périmé ou souillé donne un mauvais réglage : regarde la date', 'Ne puise pas pendant des années dans le même flacon ouvert', 'Un appareil peu servi : la notice dit à quel rythme']),
      "Purdue (B) : toujours calibrer avant de prendre des mesures, chaque jour d'usage ; ne pas utiliser un étalon périmé. UMass (B) : calibrer au début de chaque séance tant qu'on ne connaît pas la dérive. Greenhouse Grower (C, d'après MSU Extension, dont la page n'a pas pu être lue) : ne pas puiser des années dans le même flacon, car l'étalon peut changer, et les vendeurs proposent des sachets individuels. Bluelab (fabricant de sondes, D) : un réglage par mois, plus souvent en usage intensif. Les rythmes diffèrent selon la situation et la page ne tranche pas : la notice prime. « Si un chiffre te surprend, règle de nouveau » est une prudence de la page, appuyée sur Bluelab.",
      ['purdue', 'umass', 'gg', 'bluelab']),
    scr('securite', 'shield', "L'étalon, hors de portée",
      "Le liquide étalon est un produit : un adulte le range fermé, hors de portée des plus petits. Par prudence, ne le goûte jamais.",
      dd([`Si du liquide touche l'œil : ${EYE}`, SWALLOW, "Jette l'étalon utilisé, ne le reverse pas dans le flacon"], ['Ne bois pas ce liquide et ne le réutilise pas']),
      "Purdue (B) : l'étalon utilisé est jeté, pas reversé dans le flacon. Le rangement hors de portée, l'interdiction de goûter, la conduite pour l'œil et celle en cas d'avalement sont des prudences de la page, reprises de « Que faire en cas de contact avec les yeux ? » et de « Produits de culture et sécurité » : aucune fiche de réglage lue ne les écrit. La notice du flacon prime.",
      ['purdue']),
  ],
});

// ---------- 3. entretenir-ses-sondes
pages.push({
  id: 'entretenir-ses-sondes',
  domain: '09-ph-et-ec',
  title: fr('Entretenir ses sondes'),
  level: 2,
  scope: 'universel',
  status: 'published',
  summary: fr("Tu sauras rincer, ranger et nettoyer une sonde de pH ou d'EC, et savoir quand elle est usée."),
  brief: fr("Page 'Entretenir ses sondes' du chapitre pH et EC, niveau 2. Stockage du pH (B) : NMSU H-336 (humide, solution de conservation obligatoire, jamais d'eau distillée, tampon 7 ou 4 pour dépanner), OSU aliments (jamais l'eau pure, tampon 7 ou 4 ou KCl selon le fabricant, changer le liquide, sondes à l'état solide parfois rangées à sec), Kentucky (la plupart des électrodes dans un tampon pH 4). Nettoyage et vie : OSU aliments (sonde lente = sale, rinçage, brosse douce, un à trois ans ; la procédure à soude, acide et acétone n'est pas reprise). Bluelab (D) : KCl changé chaque semaine, réhydratation 24 h, ne pas toucher le bulbe, nettoyage de la sonde d'EC. Désaccord sur le liquide de rangement dit. Sources : sources/guide/09-ph-et-ec/sources.md, lot sondes (2026-12-08)."),
  body: [],
  related: ['calibrer-un-ph-metre', 'calibrer-un-ec-metre', 'ph-metre-choisir', 'ec-metre-choisir', 'mesurer-le-ph', 'mesurer-l-ec', 'produits-de-culture-et-securite', 'que-faire-en-cas-de-contact-avec-les-yeux'],
  tags: ['sonde', 'entretien', 'stockage', 'pH-mètre', 'EC-mètre'],
  screens: [
    scr('apres-mesure', 'drop', 'Après chaque mesure',
      "La sonde est le bout du stylo qui touche le liquide. Rince-la après chaque mesure, sans frotter : la partie sensible est fragile.",
      dd(["Rince le bout à l'eau, de préférence de l'eau distillée, sinon du robinet", 'Essuie-le avec un papier doux, en tapotant', 'Par prudence, évite de toucher la petite boule de verre du bout avec les doigts'], ['Ne frotte pas le bout pour l\'essuyer', "Ne laisse pas sécher du liquide sur la sonde"]),
      "Oklahoma State (aliments, B) : rincer la sonde à l'eau distillée ou déminéralisée avant chaque échantillon et avant de la ranger, la sécher en la tamponnant avec un papier doux sans frotter (la membrane est délicate), ne pas laisser sécher l'échantillon sur la sonde. NMSU (B) : sans eau distillée, de l'eau purifiée ou du robinet conviennent, mais il faut nettoyer la sonde en fin de journée. Oklahoma State (hydroponie, B) : rincer à l'eau du robinet puis ranger. Bluelab (D) : ne pas toucher le bulbe de verre, qui peut dériver ou se souiller : c'est un avis de fabricant, gardé « par prudence », en accord avec la fragilité de la membrane notée par Oklahoma State.",
      ['okfood', 'nmsu', 'okhla', 'bluelab']),
    scr('stocker-ph', 'flask', 'Ranger la sonde de pH',
      "Une sonde de pH à bulbe de verre se range humide, dans un liquide de conservation. Jamais dans de l'eau pure.",
      dd(['Range le bout dans le liquide de conservation, comme le dit la notice', 'Change ce liquide de temps en temps', 'Sans liquide de conservation, un tampon pH 7 ou pH 4 dépanne un moment'], ["Ne la laisse pas sécher, sauf si ta notice dit qu'elle se range à sec", "Ne la range pas dans de l'eau distillée ou du robinet"]),
      "NMSU (B) : garder les électrodes humides pour des lectures justes et une longue vie ; l'eau distillée ne peut pas servir au rangement, il faut une solution de conservation (un électrolyte) ; à défaut, les tampons pH 7,000 ou 4,005 dépannent pour un court moment. Oklahoma State (aliments, B) : ranger dans un liquide, jamais dans l'eau simple ; pH 7, pH 4 ou chlorure de potassium selon le fabricant, liquide à renouveler de temps en temps ; certaines sondes à l'état solide se rangent à sec. Kentucky (B) : la plupart des électrodes se rangent dans un tampon pH 4 : les fiches ne s'accordent donc pas sur le liquide, et la notice de ta sonde tranche. Bluelab (D) : conservation dans du KCl, renouvelé chaque semaine. Aucune de ces fiches ne dit combien de temps une sonde peut rester au sec sans dommage.",
      ['nmsu', 'okfood', 'uky', 'bluelab']),
    scr('sonde-ec', 'drop', "Et la sonde d'EC ?",
      "Rince-la à l'eau et range-la comme le dit sa notice. Certaines se rangent dans un liquide de nettoyage de sonde.",
      info(["Rince-la à l'eau après chaque mesure", 'Garde-la propre : sels, huile et saleté peuvent fausser le chiffre', 'Rien ne dit que le liquide de conservation du pH convient aussi à l\'EC']),
      "Oklahoma State (hydroponie, B) : rincer la sonde d'EC à l'eau du robinet puis la ranger dans un liquide de nettoyage de sonde. Bluelab (D) : des dépôts de saleté, d'huile et de sels s'accumulent sur les capteurs et faussent les chiffres ; le liquide de conservation KCl n'est décrit que pour la sonde de pH. USDA ARS (B) : la constante de la cellule change quand l'électrode vieillit, ce que l'étalonnage compense (voir « Calibrer un EC-mètre »). Aucune source de grade A à C lue n'écrit que la saleté fausse une sonde d'EC, ni ne donne de liquide de rangement précis pour une sonde d'EC de stylo.",
      ['okhla', 'bluelab', 'ars']),
    scr('nettoyer', 'check', 'Nettoyer une sonde sale',
      "Une sonde sale répond lentement ou saute. Un adulte la nettoie doucement à l'eau, sans autre produit que ceux de la notice.",
      steps(["Débranche la sonde ou éteins l'appareil.", "Rince le bout sous l'eau du robinet pendant quelques minutes.", 'Si de la saleté reste visible, un adulte la retire en tapotant avec une brosse très douce, sans forcer.', "Rince encore, puis règle l'appareil de nouveau."]),
      "Oklahoma State (aliments, B) : pour une sonde lente ou erratique, éteindre l'appareil, rincer le bout à l'eau du robinet environ trois minutes, retirer la saleté visible avec une brosse ou une éponge très douce en forçant le moins possible, rincer encore environ deux minutes, puis régler. La même fiche décrit ensuite un trempage dans de la soude 0,1 M puis de l'acide chlorhydrique 0,1 M, et un essuyage à l'acétone pour une sonde grasse : ces produits dangereux ne sont pas repris, c'est un travail de laboratoire. Bluelab (D) : pour la sonde d'EC, quelques gouttes de nettoyant à récurer de cuisine et un chiffon, puis rincer jusqu'à ce que l'eau forme un film sans perles ; c'est le geste d'un fabricant pour ses stylos, la notice prime, et le nettoyage par un adulte est une prudence de la page.",
      ['okfood', 'bluelab']),
    scr('secher', 'timer', 'Une sonde qui a séché',
      "Si le bout a séché, remets-le dans son liquide de conservation, le temps que dit la notice. Puis règle l'appareil de nouveau.",
      null,
      "Bluelab (D) : une sonde de pH séchée est à réhydrater 24 heures dans le liquide de conservation, puis à régler en deux points, car les lectures d'une sonde séchée peuvent être fausses. Greenhouse Grower (C, d'après MSU Extension, dont la page n'a pas pu être lue) : après une longue période sans usage, l'électrode a probablement séché ; il faut la remouiller en suivant les instructions du fabricant, puis régler de nouveau. « Le temps que dit la notice » remplace le chiffre de 24 heures, qui est celui d'un seul fabricant. Aucune fiche de grade A à C lue ne décrit la récupération d'une sonde séchée.",
      ['bluelab', 'gg']),
    scr('duree', 'hourglass', "Durée de vie d'une sonde",
      "Une sonde de pH s'use : au mieux un à trois ans. Quand elle ne se règle plus, même propre, un adulte remplace la sonde ou le stylo.",
      null,
      "Oklahoma State (aliments, B) : toutes les sondes de pH ont une durée de vie finie ; même dans le meilleur cas, on peut compter environ un à trois ans, et l'usage, bon ou mauvais, pèse beaucoup. Les appareils à sonde détachable permettent de ne changer que la sonde. Bluelab (D) : une bonne tenue et un réglage régulier prolongent la vie, mais le verre et la jonction changent avec le temps ; la page ne donne ni durée ni critère de remplacement. NMSU (B) : avec de bons soins, la sonde dure la vie prévue du produit. Le critère de remplacement est une prudence de la page : Oklahoma State conseille de nettoyer d'abord, aucune fiche lue ne donne un critère de remplacement. Ces durées sont celles de laboratoires alimentaires, pas de stylos de culture : aucune fiche de grade A à C lue ne donne la durée d'une sonde d'EC.",
      ['okfood', 'bluelab', 'nmsu']),
    scr('securite', 'shield', 'Les liquides, hors de portée',
      "Le liquide de conservation et le nettoyant sont des produits : un adulte les range hors de portée des plus petits. Par prudence, ne les goûte jamais.",
      dd([`Si du liquide touche l'œil : ${EYE}`, SWALLOW, 'Un adulte range les flacons fermés'], ['Ne bois pas ces liquides', "Ne mélange pas deux produits"]),
      "NMSU (B) décrit le liquide de conservation comme une solution d'électrolyte. Le rangement hors de portée, l'interdiction de goûter, la conduite pour l'œil et celle en cas d'avalement sont des prudences de la page, reprises de « Que faire en cas de contact avec les yeux ? » et de « Produits de culture et sécurité » : aucune fiche d'entretien lue ne les écrit. « Ne mélange pas deux produits » est la règle générale de « Produits de culture et sécurité ».",
      ['nmsu']),
  ],
});

// ---------- 4. quand-rincer
pages.push({
  id: 'quand-rincer',
  domain: '09-ph-et-ec',
  title: fr('Quand rincer ?'),
  level: 2,
  scope: 'universel',
  status: 'published',
  summary: fr("Tu sauras quand rincer un pot est utile, quand c'est inutile, et comment le faire sans abîmer les racines."),
  brief: fr("Page 'Quand rincer ?' du chapitre pH et EC, niveau 2. Décision, pas recette. Rincer = pousser les sels dissous hors du pot par de l'eau claire (Colorado State B, Maryland B, MSU B). Utile : une EC du liquide du pot plus haute que celle de l'eau d'arrosage (NC State B, Cornell B), une croûte blanche (Colorado, Maryland). Inutile ou à éviter : pot sans trous (Colorado, Maryland), signes seuls sans mesure (prudence de la page, comme exces-d-engrais). Volumes : Colorado (pot rempli deux fois), Maryland (au moins un à trois volumes), MSU (deux arrosages à la suite) : désaccord dit, aucun volume pour un piment. Maryland conseille un rinçage de routine de plantes d'intérieur tous les quatre à six mois : cité comme tel, non testé sur piment. Wamser (A) : drainage à chaque arrosage en coco, serre. Renvois : rincer-la-coco, accumulation-de-sels, ec-trop-elevee, exces-d-engrais. Sources : sources/guide/09-ph-et-ec/sources.md, lot sondes (2026-12-08)."),
  body: [],
  related: ['rincer-la-coco', 'accumulation-de-sels', 'ec-trop-elevee', 'exces-d-engrais', 'mesurer-le-runoff', 'mesurer-l-ec', 'ec-entree-et-ec-sortie', 'croute-dure-ou-blanche-sur-le-terreau', 'drainage-et-eau-stagnante'],
  tags: ['rinçage', 'lessivage', 'sels', 'EC', 'pot'],
  screens: [
    scr('quoi', 'recycle', "Rincer, c'est quoi ?",
      "Rincer, c'est verser de l'eau claire par le haut du pot, pour pousser les sels dissous vers le trou du fond. Cela ne nourrit pas la plante.",
      info(['Le but : baisser les sels du pot', "Ce n'est pas le drainage normal de chaque arrosage", 'Pour la coco : voir « Rincer la coco »', 'Les sels : voir « Accumulation de sels »']),
      "Colorado State (B, plantes d'intérieur) : les sels de l'eau et des engrais restent dans le terreau quand l'eau s'évapore, et on peut les lessiver (leach) en rinçant le terreau avec de l'eau. MSU Extension (serre, B) : lessiver avec des arrosages d'eau claire pour baisser l'EC. Cornell (B) : un lessivage insuffisant fait partie des causes de sels en excès. Wamser (A, poivron en coco, serre) : laisser sortir 10 à 20 % de l'eau à chaque arrosage est un autre geste, régulier : voir « Rincer la coco ». Aucune de ces fiches ne teste un rinçage sur un piment en pot.",
      ['colo', 'msu', 'cornell', 'wamser']),
    scr('utile', 'search', "Quand c'est utile",
      "Rince quand une mesure d'EC montre des sels en trop. Une croûte blanche est un signe de plus, à confirmer par la mesure.",
      info(["L'EC de l'eau qui sort du pot est plus haute que celle de l'eau d'arrosage", 'Une croûte blanche : à confirmer par une mesure', 'Bords des feuilles bruns, croissance lente : signes possibles, jamais sûrs seuls', 'Mesure : voir « Mesurer le runoff » (l\'eau qui sort du pot)']),
      "NC State (pépinière, B) : l'EC du liquide qui sort du pot, moins celle de l'eau d'irrigation, isole les sels du substrat. Cornell et Maryland (B) : les excès de sels donnent des bords de feuilles jaunes ou bruns, une croissance réduite et parfois une croûte blanche, mais ces signes viennent aussi d'autres causes (eau, air sec, racines, vent, soleil : voir « Excès d'engrais »). Colorado State (B) : la croûte blanche est faite de sels laissés par l'eau et les engrais. Maryland (B) : la croûte peut aussi venir des minéraux de l'eau du robinet. Aucune source lue ne donne d'EC à partir de laquelle rincer un piment en pot : « des sels en trop » se juge sur une mesure comparée.",
      ['ncsu', 'cornell', 'umdtox', 'umdsalt', 'colo']),
    scr('inutile', 'shield', "Quand c'est inutile ou risqué",
      "Sans mesure d'EC, on ne sait pas si rincer aide. Et un pot sans trous ne se rince pas.",
      dd(["Fais d'abord mesurer l'EC par un adulte", "Vérifie que les trous du fond ne sont pas bouchés"], ['Ne rince pas un pot sans trous', 'Ne rince pas un terreau trempé depuis des jours', "Ne laisse pas le pot tremper dans l'eau de la soucoupe"]),
      "Colorado State (B) : poser le pot dans un évier, vérifier que les trous ne sont pas bouchés, attendre que le terreau s'égoutte bien entre deux rinçages ; vider l'eau qui sort et ne pas laisser la plante dedans. Maryland (B) : éviter l'arrosage par le bas et les pots sans trous pour rincer. « Sans mesure d'EC, on ne sait pas si rincer aide » est un constat sur le lecteur, pas sur le monde. « Excès d'engrais » propose de rincer quand l'excès est probable : l'étape de mesure vient ensuite. Une fiche du Maryland, pour des plantes d'intérieur et une eau du robinet riche en minéraux, conseille de rincer toutes les quatre à six mois, avec au moins trois fois le volume du pot, mais ne teste pas ce rythme sur un piment, et aucune autre source lue ne donne de rythme. « Ne rince pas un terreau trempé depuis des jours » est une prudence de la page, reprise d'« EC trop élevée ».",
      ['colo', 'umdsalt', 'umdtox']),
    scr('doucement', 'drop', "Si ça commence : eau claire",
      "Si l'EC monte à peine, arrête l'engrais et arrose quelques fois à l'eau claire. La plante peut alors utiliser les sels du pot.",
      info(["Vérifie que l'eau sort bien par le fond", "Vide la soucoupe après chaque arrosage", "Fais remesurer l'EC ensuite", 'Détails : voir « EC trop élevée »']),
      "MSU Extension (serre, B) : si l'EC commence juste à monter, quelques arrosages à l'eau claire la font baisser, car la plante utilise les sels d'engrais. Colorado State (B) : jeter l'eau qui sort et ne pas laisser la plante dans l'eau. La page « EC trop élevée » donne le même geste. Aucune source ne dit combien d'arrosages ni quelle quantité d'eau pour un piment en pot : la page ne donne aucun nombre.",
      ['msu', 'colo']),
    scr('grand', 'flask', 'Le grand rinçage, pas à pas',
      "Si l'EC est très haute, rince avec un adulte. On ne sait pas quelle quantité d'eau suffit : mesure l'EC ensuite plutôt que de compter.",
      steps(['Mets le pot dans un évier, sans soucoupe, et vérifie les trous du fond.', "Gratte avec précaution la croûte blanche et un peu de terreau de surface, sans abîmer les racines.", "Verse de l'eau tiède par le haut, sans trop de force, en remplissant le pot.", 'Laisse bien égoutter, puis recommence une fois.', "Laisse sécher normalement, puis fais remesurer l'EC."]),
      "Colorado State (B, plantes d'intérieur) : retirer la croûte et un peu de terreau de surface (un demi à un pouce, sans abîmer les racines), enlever la soucoupe, poser le pot dans un évier, vérifier que les trous ne sont pas bouchés, rincer à l'eau du robinet tiède en remplissant le pot deux fois, en laissant bien s'égoutter entre les rinçages. MSU (serre, B) : lessiver deux fois à la suite avec de l'eau claire, laisser sécher normalement, remesurer, refaire si l'EC reste haute. Maryland (B) : au moins un volume du pot par rinçage, ou au moins trois fois le volume selon une autre fiche. « EC trop élevée » donne deux arrosages à la suite : même ordre de grandeur que deux remplissages. Les volumes diffèrent et la page n'en choisit pas : elle renvoie à la mesure. Les gestes « avec un adulte » et « sans trop de force » sont des prudences de la page, car un rinçage brutal peut abîmer les racines.",
      ['colo', 'msu', 'umdsalt', 'umdtox']),
    scr('apres', 'timer', 'Après le rinçage',
      "Fais remesurer l'EC. Quand tu redonneras de l'engrais, donne-en moins ou moins souvent, par prudence.",
      info(["Si l'EC reste haute, recommence après avoir laissé sécher", 'Terreau très chargé en sels dans un petit pot : le remplacer par du neuf, avec un adulte', 'Pour un pot de coco : voir « Rincer la coco »', 'Si les feuilles ne reviennent pas : voir « Excès d\'engrais »']),
      "MSU (serre, B) : remesurer l'EC, refaire le double lessivage si elle reste haute, puis reprendre un engrais équilibré une fois l'EC revenue dans la normale (la dose en ppm d'azote de serre n'est pas reprise). Maryland (B) : dans un petit pot très chargé, remplacer le terreau ; Colorado State (B) : dans les cas extrêmes, changer le terreau et rempoter. Wamser (A, poivron en coco, serre) : les auteurs notent qu'on peut contrôler l'EC avec moins d'engrais dans la solution ou plus de drainage. « Donne-en moins ou moins souvent » est une prudence de la page, comme dans « EC trop élevée » ; aucune source lue ne donne la dose de reprise pour un piment en pot.",
      ['msu', 'umdtox', 'colo', 'wamser']),
  ],
});

for (const p of pages) {
  fs.writeFileSync(`C:/code/capsicum/packages/content/pages/${p.id}.json`, JSON.stringify(p, null, 2) + '\n');
  // contrôles de rédaction
  for (const s of p.screens) {
    const t = s.text.fr;
    const sents = t.split(/(?<=[.!?])\s+/).filter(Boolean);
    if (sents.length > 2) console.log('>2 phrases', p.id, s.id, sents.length);
    for (const x of sents) if (x.split(/\s+/).length > 24) console.log('>24 mots', p.id, s.id, x.split(/\s+/).length, x);
    if (/;/.test(t)) console.log('point-virgule', p.id, s.id);
    const blk = s.block;
    const list = blk ? (blk.items ?? [...blk.do, ...blk.dont]) : [];
    for (const it of list) for (const x of it.fr.split(/(?<=[.!?])\s+/)) if (x.split(/\s+/).length > 24) console.log('item >24', p.id, s.id, x);
  }
}
