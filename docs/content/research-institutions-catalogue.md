# Catalogue des institutions et des auteurs de la recherche sur Capsicum

Établi le 2026-09-19 par bibliométrie, puis relecture à la main. Complète le
[catalogue de sources](sources-catalogue.md) (sites de référence par sujet, bibliographie maîtresse
de niveau A) et le [catalogue des créateurs](creators-catalogue.md) (vloggers et passionnés) avec la
réponse à une question simple : **qui publie le plus sur le piment**, où, sur quoi, et vers qui
aller quand une page du guide a besoin d'une preuve primaire. Une entrée = une institution ou une
personne.

**Méthode.** Deux comptages indépendants, refaits à volonté par script :

- [OpenAlex](https://openalex.org/) (données CC0, API publique) par
  `scripts/openalex-capsicum-landscape.mjs` → [capsicum-research-landscape.json](capsicum-research-landscape.json).
  Corpus = travaux dont le titre ou le résumé contient *capsicum*, *chili / chile / chilli / hot /
  bell / sweet pepper* ou *capsaicinoid* (jamais *pepper* seul, qui ramène le poivre) :
  **65 600 travaux, dont 39 085 depuis 2016**. Groupements par institution, pays, revue et auteur ;
  pour chaque institution de tête, ses quatre auteurs les plus présents ; pour chaque auteur de tête,
  ORCID, dernière affiliation connue, sujets et travail le plus cité. Un travail compte une fois par
  institution signataire.
- [PubMed](https://pubmed.ncbi.nlm.nih.gov/) (E-utilities) par `scripts/pubmed-capsicum-authors.py`
  → [capsicum-research-pubmed.json](capsicum-research-pubmed.json) : **8 675 notices** (même
  corpus, plus le descripteur MeSH *Capsicum*), auteurs et affiliations comptés localement.
  PubMed couvre la génétique, la pathologie, la physiologie moléculaire et l'alimentaire, pas les
  revues purement horticoles ; ses affiliations ne sont complètes que depuis 2014 ; et il compte
  par « Nom Initiales », ce qui fusionne les homonymes (Wang Y, Li X…) : on ne s'en sert que pour
  confirmer OpenAlex, jamais pour classer.

**Limites à garder en tête.** Le corpus mélange horticulture, génétique, alimentaire, pharmacologie
de la capsaïcine (récepteur TRPV1), zootechnie (oléorésine dans la ration) et robotique de récolte :
les comptes bruts d'une institution disent son *volume*, pas sa *pertinence* pour Capi, d'où la
colonne « ce qu'on en prend ». OpenAlex compte comme « auteurs » des jeux de données (GBIF, Royal
Botanic Garden Edinburgh, CABI, EPPO) : ils sont écartés. La désambiguïsation des auteurs est
imparfaite (un chercheur peut avoir deux identifiants, deux homonymes un seul). Les comptes
« 2016-2026 » ne sont donnés que pour les 60 premières institutions et les 100 premiers auteurs de
chaque classement ; « — » = hors de ce classement, pas zéro. Chaque page d'accueil citée a été
ouverte par `curl` ; celles qui refusent les robots sont en § 6. `openalex.org` renvoie 403 aux
robots mais l'API a confirmé chaque identifiant lié ; les profils ORCID répondent.

**Pour la veille** (qui surveiller, par quel canal, entreprises et congrès compris) : [veille-piment.md](veille-piment.md).

**Règle d'usage.** Ce catalogue est un *annuaire*, pas une bibliographie : rien ici ne se cite
directement dans `sources[]`. Il sert à orienter une recherche (« qui a travaillé la nouaison sous
chaleur ? » → Volcani, WUR, Texas A&M ; « le piquant selon l'eau ? » → NMSU, Khon Kaen, Isfahan)
puis chaque publication suit la règle habituelle : DOI résolu, notice lue, droits notés, placement
page par page dans `sources/guide/**/sources.md`, grade A dans la hiérarchie A-E du
[catalogue de sources](sources-catalogue.md#3-ter-publications-primaires-niveau-a--début-de-la-bibliographie-maîtresse-2026-09-18).
Fiabilité : ★★★ institution de recherche ou université avec programme piment identifié · ★★ groupe
actif dont le piment n'est qu'un modèle parmi d'autres · ★ volume surtout local ou hors sujet Capi.

## 1. Vue d'ensemble

**Pays.** Travaux OpenAlex par pays des signataires (tout / depuis 2016) : États-Unis 4 894 / 2 112 ·
Chine 4 083 / 2 630 · Inde 3 855 / 2 999 · **Indonésie 3 521 / 3 240** · Mexique 1 978 / 1 305 ·
Brésil 1 892 / 1 259 · Corée du Sud 1 810 / 888 · Espagne 1 267 / 643 · Japon 1 111 / 443 · Turquie
880 / 645 · Nigeria 744 / 508 · Royaume-Uni 711 / 316 · Italie 688 / 410 · Allemagne 656 / 344 ·
France 639 / 276 · Égypte 638 / 466 · Pakistan 546 / 456 · Pays-Bas 468 / 235 · Australie 465 / 272
· Iran 396 / 306. Lecture : la production s'est déplacée vers l'Asie tropicale et l'Asie du Sud
(l'Indonésie est aujourd'hui le premier pays, presque entièrement en revues locales sur le *cabai*),
tandis que les pôles historiques (États-Unis, Corée, Israël, Pays-Bas, France) pèsent moins en volume
mais gardent les travaux les plus cités. PubMed confirme la tendance : 216 notices en 2010, 455 en
2020, 623 en 2025.

**Revues.** Là où le piment se publie, hors dépôts de données : HortScience (698), Acta
Horticulturae (576), Plant Disease (482), Scientia Horticulturae (394), Journal of Agricultural and
Food Chemistry (239), Frontiers in Plant Science (203), Food Chemistry (202), Plants (190), Journal
of the ASHS (162), Scientific Reports (155), Horticulturae (154), Agronomy (151), Horticultura
Brasileira (136), Plant Physiology (129), PLoS ONE (118), International Journal of Molecular
Sciences (111), Journal of Plant Nutrition (110). Côté PubMed : Plant Disease 275, J. Agric. Food
Chem. 254, Food Chem. 217, Plants 198, Front. Plant Sci. 197, Sci. Rep. 183, PLoS ONE 153, IJMS
126, Molecules 112, BMC Plant Biol. 104, Plant Physiol. 103, Theor. Appl. Genet. 99, Foods 87,
J. Sci. Food Agric. 80, Pest Manag. Sci. 79. Pour Capi, les revues « en accès libre par défaut »
(Frontiers, Plants, Horticulturae, Agronomy, Sci. Rep., PLoS ONE, IJMS, BMC) sont celles dont on
peut relire le texte intégral ; HortScience et JASHS sont libres après embargo ; Scientia
Horticulturae, Food Chemistry et TAG restent sous © Elsevier / Springer (notice seulement).

## 2. Les trente institutions les plus prolifiques (OpenAlex, toutes périodes)

| # | Institution | Pays | Travaux (tout / 2016+) | Auteurs les plus présents (travaux Capsicum signés là) | Fiab. |
| --- | --- | --- | --- | --- | --- |
| 1 | [Seoul National University](https://www.snu.ac.kr) | KR | 432 / 182 | Byoung-Cheorl Kang (115), Doil Choi (65), Jin-Kyung Kwon (57), Jung Eek Son (42) | ★★★ |
| 2 | [IPB University](https://www.ipb.ac.id) (Bogor) | ID | 331 / **261** | Muhamad Syukur (85), Awang Maharijaya (40), Sri Hendrastuti Hidayat (34), Sobir (24) | ★★ |
| 3 | [University of Florida](https://hort.ifas.ufl.edu/) (IFAS) | US | 326 / 104 | Daniel Cantliffe (19), Dakshina Seal (18), Philip Stansly (16), Jeffrey Jones (14) | ★★★ |
| 4 | [New Mexico State University](https://cpi.nmsu.edu/) (Chile Pepper Institute) | US | 306 / 125 | Paul Bosland (111), Soum Sanogo (30), Dennis Lozada (25), Stephanie Walker (24) | ★★★ |
| 5 | [Agricultural Research Organization — Volcani](https://www.agri.gov.il/en/) | IL | 254 / — | Ilan Paran (50), Elazar Fallik (27), Benjamin Aloni (24), Yelena Borovsky (21) | ★★★ |
| 6 | [Embrapa](https://www.embrapa.br/en/hortalicas) (Hortaliças, Brasília) | BR | 250 / 135 | Francisco Reifschneider (45), Leonardo Boiteux (26), Sabrina Carvalho (20), Cláudia Ribeiro (19) | ★★★ |
| 7 | [Colegio de Postgraduados](https://www.colpos.mx/) (Montecillo) | MX | 248 / 161 | Tarsicio Corona-Torres (20), Emma Zavaleta-Mejía (16), Víctor Aguilar-Rincón (15) | ★★★ |
| 8 | [Wageningen University & Research](https://www.wur.nl/) | NL | 245 / 134 | Ep Heuvelink (22), Roeland Voorrips (18), Leo Marcelis (18), Arnaud Bovy (16) | ★★★ |
| 9 | [Rural Development Administration](https://www.rda.go.kr) ([NIHHS](https://www.nihhs.go.kr/)) | KR | 244 / 155 | Na-Young Ro (20), Byoung-Cheorl Kang (18), Myeong-Cheoul Cho (17), Ho-Cheol Ko (14) | ★★★ |
| 10 | [Instituto Politécnico Nacional](https://www.ipn.mx/) | MX | 240 / 157 | Neftalí Ochoa-Alejo (27), Lidia Dorantes-Álvarez (16), Rafael Rivera-Bustamante (12) | ★★ |
| 11 | [USDA Agricultural Research Service](https://www.ars.usda.gov/) | US | 238 / 84 | John Stommel (20), Robert Jarret (16), Richard Fery (14), Judy Thies (12) | ★★★ |
| 12 | [INIFAP](https://www.gob.mx/inifap) | MX | 236 / 128 | Moisés Ramírez-Meráz (22), Mario González-Chavira (17), Rodolfo Velásquez-Valle (17) | ★★★ |
| 13 | [China Agricultural University](https://www.cau.edu.cn/) | CN | 196 / 140 | Huolin Shen (32), Qing Cheng (16), Liang Sun (14) | ★★ |
| 14 | [Northwest A&F University](https://nwafu.edu.cn/) (Yangling) | CN | 184 / 120 | Zhen-Hui Gong (75), Abid Khan (23), Rugang Chen (21), Saeed Ul Haq (18) | ★★★ |
| 15 | [Universidade Federal de Viçosa](https://www.ufv.br) | BR | 183 / 114 | Fernando Luiz Finger (41), E. et M. do Rêgo (16 chacun), Madelaine Venzon (14) | ★★★ |
| 16 | [Chinese Academy of Agricultural Sciences](https://ivf.caas.cn/) (IVF) | CN | 180 / 119 | Lihao Wang (17), Zhenghai Zhang (16), Yacong Cao (15) | ★★★ |
| 17 | [Dr Y. S. Parmar Univ. of Horticulture and Forestry](https://openalex.org/I211055903) (Solan) | IN | 173 / **157** | Gitika Bhardwaj (16), Rajesh Kaushal (15), Perminder Brar (13) | ★★ |
| 18 | [Hunan Agricultural University](https://www.hunau.edu.cn/) | CN | 171 / 137 | Xuexiao Zou (42), Zhoubin Liu (33), Lijun Ou (29), Sha Yang (20) | ★★★ |
| 19 | [University of Georgia](https://www.uga.edu) | US | 163 / 71 | Juan Carlos Díaz-Pérez (21), Pingsheng Ji (10), Timothy Coolong (8) | ★★★ |
| 20 | [Indian Agricultural Research Institute](https://www.iari.res.in/) (Pusa) | IN | 163 / 133 | Manisha Mangal (22), Bikash Mandal (21), Arpita Srivastava (21) | ★★★ |
| 21 | [Unesp](https://www.unesp.br/) (Botucatu, Jaboticabal) | BR | 163 / 114 | Renate Krause-Sakate (19), Marcelo Pavan (13) | ★★ |
| 22 | [Cornell University](https://cals.cornell.edu/school-integrative-plant-science) | US | 162 / — | Molly Jahn (37), Michael Mazourek (19), Ilan Paran (14), B.-C. Kang (12) | ★★★ |
| 23 | Agricultural Research Center (Égypte) | EG | 160 / 108 | dispersé (pas d'auteur au-dessus de 5) | ★ |
| 24 | [UC Davis](https://www.ucdavis.edu/) | US | 158 / — | Allen Van Deynze (21), Theresa Hill (20), Kevin Stoffel (13), Hamid Ashrafi (9) | ★★★ |
| 25 | [Punjab Agricultural University](https://www.pau.edu/) (Ludhiana) | IN | 156 / 119 | S. K. Jindal (45), M. S. Dhaliwal (17), Abhishek Sharma (14) | ★★★ |
| 26 | [UENF](https://www.uenf.br/) (Campos dos Goytacazes) | BR | 153 / 107 | Rosana Rodrigues (118), Cláudia Sudré (48), Valdirene Gomes (48), André Carvalho (46) | ★★★ |
| 27 | [Indian Institute of Horticultural Research](https://iihr.res.in/) (Bengaluru) | IN | 152 / 117 | Naresh Ponnam (31), K. Madhavi Reddy (27), M. Krishna Reddy (14) | ★★★ |
| 28 | [Korea University](https://korea.ac.kr/) | KR | 150 / — | Byung Kook Hwang (63), Kyung-Hee Paek (35), Sung Chul Lee (19) | ★★★ |
| 29 | [Kyoto University](https://www.kyoto-u.ac.jp/) | JP | 147 / — | Kazuo Iwai (27), Yoshiyuki Tanaka (24), Tetsuya Suzuki (21), Munetaka Hosokawa (20) | ★★ |
| 30 | Ministry of Agriculture and Rural Affairs (laboratoires clés) | CN | 142 / 142 | Zhangsheng Zhu (9), Jianjun Lei (7) | ★★ |

Suite du classement (31-60, travaux tout / 2016+) : Universitat Politècnica de València 142 / 77
· Chinese Academy of Sciences 140 / 91 · Tecnológico Nacional de México 138 / 136 · USDA (hors
ARS) 133 / — · SIIES Yucatán (CICY) 132 / 76 · Tamil Nadu Agricultural University 131 / 108 ·
Universitas Syiah Kuala 131 / 119 · Texas A&M 131 / — · Guizhou University 130 / 95 · University of
Brawijaya 128 / 117 · Universidade de São Paulo 128 / 68 · CSIC 125 / — · Kyungpook National
University 123 / 71 · Universitas Gadjah Mada 122 / 116 · UNAM 122 / 81 · CINVESTAV 121 / 72 ·
South China Agricultural University 117 / 80 · Southwest University 117 / 84 · King Saud University
111 / 98 · **INRAE GAFL 111 / —** · North Carolina State 109 / — · UAS Bangalore 107 / 92 · Yunnan
Agricultural University 106 / 77 · UAAAN Saltillo 106 / 85 · Lampung University 105 / 79 · CABI
104 / — · **World Vegetable Center 103 / 72** · Chapingo 103 / — · Padjadjaran University 103 / 98 ·
CNRS 102 / —. Entrées seulement dans le classement 2016-2026 : Mataram 90, Udayana 85, Hainan
University 84, Hasanuddin 80, Andalas 79, University of Agriculture Faisalabad 76, Chung-Ang
University 74, Zhejiang University 73, Universidade Federal da Paraíba 72, CSK HPKV Palampur 72,
Fujian Agriculture and Forestry University 72, ICAR 69, Jember 69.

## 2 bis. Les pays dispersés — premier repérage par PubMed (2026-09-19, à confirmer par OpenAlex)

Aucune institution de Turquie, d'Iran, de Hongrie, d'Australie, d'Allemagne ou du Royaume-Uni
n'entre dans le top 60 OpenAlex : leur production est éclatée. En attendant le second passage
OpenAlex par pays, voici ce que donnent les **affiliations des 8 675 notices PubMed** (depuis 2014
surtout ; biais biomédical : la pharmacologie de la capsaïcine et la chimie alimentaire y pèsent
lourd, d'où la colonne « bruit »). Les noms sont ceux de PubMed (« Nom Initiales ») ; les
institutions sont à ouvrir avant citation.

| Pays | Notices | Groupes horticoles repérés (institution — auteur — sujet) | Bruit à ignorer |
| --- | --- | --- | --- |
| Japon | 318 | [Kindai](https://www.kindai.ac.jp/) (Koeda S — bégomovirus *pepy-1*, *Pepy-2*, *Ey-1* ; Yamazaki A — nouaison sous chaleur) · [Kyoto](https://www.kyoto-u.ac.jp/) (Tanaka Y — capsaïcinoïdes, fruits sans graines) · [Shinshu](https://www.shinshu-u.ac.jp/) (Kondo F, Matsushima K — p-AMT, Dalle Khursani) · Nagano AJ (Nagoya, RAD-seq) · Iwate Biotechnology Research Center (7) · [NARO](https://www.naro.go.jp/) | Kochi, Josai, Shizuoka, écoles de pharmacie : capsinoïdes et capsaïcine en pharmacologie (Kobata K) |
| Italie | 283 | [Naples Federico II](https://www.unina.it/) (16 ; D'Agostino N, Cardi T) · [Turin DISAFA](https://www.disafa.unito.it/) (Barchi L, Portis E, Acquadro A, Comino C) · [CREA](https://www.crea.gov.it/) Pontecagnano et Montanaso (Tripodi P, Toppino L, Rotino GL) · Calabria (10) · Florence (9) · Bologne (8) | Messine (Mondello L, Dugo P, Giuffrida D) : chromatographie des caroténoïdes ; Piva A : zootechnie |
| Allemagne | 278 | [Forschungszentrum Jülich IBG-2](https://www.fz-juelich.de/) (Wiese-Klinkenberg A, Genzel F — métabolites du piment sous LED / UV, Usadel B — bio-informatique) · Tübingen (Lahaye T — gène *Bs3* contre *Xanthomonas*) · [Hohenheim](https://www.uni-hohenheim.de/) (9) · [Bonn](https://www.uni-bonn.de/) (10 ; McCool C — robotique) · TU Munich (10) · MPI Golm (Fernie AR — métabolomique) · Jena / iDiv (van Dam NM — plante-insecte) · Halle (6) | Wuppertal (Vetter W) : chimie alimentaire |
| Pakistan | 191 | [Haripur](https://www.uoh.edu.pk/) (Khan A — familles de gènes de stress, avec NWAFU) · [UAF Faisalabad](https://www.uaf.edu.pk/) (13) · Islamia Univ. Bahawalpur (17) · Bahauddin Zakariya (15) · Univ. of the Punjab (16) | Ashraf M, Hussain A : revues de stress générales |
| Turquie | 169 | [Harran](https://www.harran.edu.tr/) (25 ; Kaya C — stress salin et hydrique, nutrition) · [Atatürk](https://www.atauni.edu.tr/) / Erzurum (Yildirim E, Turan M, Ekinci M — biostimulants, froid, PGPR) · [Akdeniz](https://www.akdeniz.edu.tr/) (7) · Erciyes, Fırat · Kahramanmaraş (Korkmaz A — priming, § 4 bis) · AARI İzmir (poster EUCARPIA 2026, gènes de résistance aux virus) | Yeditepe (9) : pharmacologie ; Sahin K : zootechnie |
| Australie | 158 | [Western Sydney — National Vegetable Protected Cropping Centre](https://www.westernsydney.edu.au/) (Chen ZH, Ghannoum O, Tissue DT, Cazzonelli CI — **physiologie du poivron de serre**, lumière, CO₂) · [Queensland](https://www.uq.edu.au/) (13 ; Dietzgen RG — virus) · Melbourne (Taylor PWJ — anthracnose) · Agriculture Victoria (Constable FE — virus) · Tasmanie (7) | — |
| Arabie saoudite | 157 | [King Saud](https://ksu.edu.sa) (63 ; Ahmad P, Alyemeni MN — stress salin, biostimulants ; Al-Babili S, KAUST — caroténoïdes) | beaucoup de collaborations de complaisance : vérifier le laboratoire d'origine |
| Royaume-Uni | 152 | Natural History Museum (Knapp S — taxonomie des Solanacées) · Royal Holloway (Fraser PD, Enfissi EMA — caroténoïdes) · Rothamsted (7) · Nottingham (6) · Reading (Pickersgill, § 4 bis) · Lancaster (Dodd, § 4 bis) | Harper Adams (Pirgozliev V — volaille) ; médecine |
| Égypte | 125 | Alexandria (16), Zagazig (15), Cairo (14), Al-Azhar (11), Ain Shams (8) — agronomie, biostimulants, ravageurs ; Hassanien 2022 (Heliyon, ombrage) déjà cité | zootechnie (Abd El-Hack ME, El-Saadony MT) |
| Iran | 111 | [Isfahan University of Technology](https://iut.ac.ir/) (Haghighi M — charge en fruits, lumière, § 4 bis) · [Tehran](https://ut.ac.ir/) (8) · Tarbiat Modares (7) · Mohaghegh Ardabili (6) · Islamic Azad (12, dispersé) | médecine (Tehran UMS), nanoparticules (Iranbakhsh A) |
| Thaïlande | 106 | [Kasetsart](https://www.ku.ac.th/) (17 ; Mongkolporn O — anthracnose, Havananda T, Luengwilai K) · [Khon Kaen](https://www.kku.ac.th/) (11 ; Techawongstien S — piquant et eau) · Chiang Mai (17) · KMUTT (Photchanachai S — post-récolte) · BIOTEC (5) | Mahidol (10) : pharmacologie |
| Pologne | 98 | SGGW Varsovie (11 ; Sobczak 2021 déjà cité — LED) · Lublin (Materska M — capsaïcinoïdes et antioxydants) · Bydgoszcz (Nowaczyk, Olszewska — § 4) · Institut national d'horticulture Skierniewice (4) | transformation alimentaire (Rybak K, Nowacka M) |
| Canada | 97 | AAFC Harrow (4 ; Hao X, Lanoue J — § 4 bis) · Guelph (9) · McGill (10) · Alberta (7) | Laval (Tremblay A — nutrition, capsaïcine et satiété) |
| Hongrie | 81 | [MATE](https://www.mate.hu/) (14 ; Csilléry G, Szamosi C — mutants, kapia, oïdium *pmr1*) · Plant Protection Institute HUN-REN (11 ; Salánki K — virus ; Kolozsváriné Nagy J — *Xanthomonas* résistant au cuivre) · ABC Gödöllő (Kaló P) · [Szeged](https://www.u-szeged.hu/) (Gyalai — pollinisation manuelle, déjà cité) · obtenteurs (Zatykó L, Taller D) | Pécs (Mózsik G) : gastro-entérologie |
| Belgique | 79 | [Ghent](https://www.ugent.be/) (28) · ILVO (5) · [KU Leuven](https://www.kuleuven.be/) (Lievens B, Jacquemyn H — microbes du nectar et pollinisation ; Holsteens — § 4 bis) · Biobest (Wäckers F — auxiliaires) | — |
| Malaisie | 62 | [Universiti Putra Malaysia](https://upm.edu.my/) (17 ; Rafii MY — sélection de *cili*, Ismail MR) | — |
| Afrique du Sud | 58 | ARC (Maboko MM — **hydroponie du poivron**, Soundy P) · North-West (Mamphogoro TP — microbiome) · KwaZulu-Natal (7) | — |
| Argentine | 57 | [IMBIV, CONICET-UNC](https://imbiv.conicet.unc.edu.ar/) (Barboza GE, Carrizo García C, Scaldaferro MA — taxonomie, cytogénétique, § 4 bis) · Buenos Aires (5) · La Plata (3) · INTA (2) | — |
| Bangladesh | 53 | Sher-e-Bangla AU (7), Gazipur AU (5), BSMRAU (4) — agronomie tropicale humide | — |
| Nigeria | 49 | Ibadan (9), Ilorin (7), FUTA (6), OAU (5) — 744 travaux OpenAlex mais 49 notices PubMed : presque tout est en revues locales | Oboh G : biochimie nutritionnelle |
| Tchéquie | 48 | Mendel Brno (6) · Haná / Olomouc (Novák O — hormones) · Charles (6) | Datta R : sol |
| Éthiopie | 42 | Jimma (4), Addis Ababa (4), Bahir Dar, Haramaya, Hawassa (3 chacune) ; EIAR injoignable (§ 6) | — |
| Grèce | 38 | [Agricultural University of Athens](https://www2.aua.gr/en) (10 ; Ntatsi G, Savvas D — hydroponie, § 4 bis) · Thessalie (9) · Benaki (3) | — |
| Chili | 30 | La Frontera (8 ; Cornejo P — mycorhizes) · PUCV (4) · Talca, Concepción | (« Chile Pepper Institute » retiré du compte) |
| Bulgarie | 24 | [Maritsa](https://izk-maritsa.org/) (7 ; Todorova V, Tringovska I, Pasev G) · CPSBB Plovdiv (Gechev T, Alseekh S — métabolomique) | — |
| Colombie, Serbie, Pérou, Costa Rica, Vietnam | 23, 19, 17, 15, 10 | UN Colombia · Belgrade, Novi Sad · INIA Pérou (3) · UCR (Madrigal-Valverde M) · VAST | trop peu pour classer |

Lecture : les pôles **utiles au guide** que le top 60 ne montrait pas sont Western Sydney
(physiologie du poivron sous serre), Jülich (métabolites sous LED / UV), Kindai-Kyoto-Shinshu
(génétique japonaise), Harran et Erzurum (stress et biostimulants), Kasetsart-Khon Kaen, MATE et
l'institut de protection des plantes hongrois, l'ARC sud-africain (hydroponie), l'IMBIV argentin ;
le reste est soit biomédical, soit en revues locales hors PubMed (Nigeria, Égypte, Éthiopie).

## 3. Où aller selon le sujet

Les mêmes institutions, regroupées par ce qu'elles savent faire, avec les auteurs à chercher
(`Nom[au] AND capsicum` dans PubMed, ou le profil OpenAlex / ORCID du § 4).

### 3.1 Génétique, génomique, sélection ★★★

| Institution | Ce qu'elle couvre | Auteurs | Ce qu'on en prend pour Capi | Prudence |
| --- | --- | --- | --- | --- |
| [Seoul National University](https://www.snu.ac.kr) — Plant Genomics and Breeding Institute | génome de référence CM334 (2014), résistances, capsaïcinoïdes (QTL, GWAS), tolérance au froid, *speed breeding* | Byoung-Cheorl Kang, Doil Choi, Jin-Kyung Kwon, Joung-Ho Lee, Koeun Han | gènes du piquant (Pun1, MYB31), bases de la tolérance au froid, temps de génération | génétique moléculaire : à traduire en règles de culture |
| [NMSU — Chile Pepper Institute](https://cpi.nmsu.edu/) et [programme de sélection](https://chilebreeding.nmsu.edu/) | 130 ans de sélection (NuMex), Phytophthora, mesure du piquant, cultivars, multi-omique | Paul Bosland, Dennis Lozada, Stephanie Walker, Soum Sanogo, Danise Coon | Scoville par cultivar, G × E du piquant, fiches H-240/H-230/H-235/H-237 ; déjà pilier du catalogue | — |
| [INRAE GAFL](https://gafl.paca.hub.inrae.fr/) (Avignon) et [Pathologie végétale](https://pathologie-vegetale.paca.hub.inrae.fr/) | résistances polygéniques (Phytophthora, virus), durabilité des résistances, collection de plus de 10 000 accessions | Alain Palloix (†), Véronique Lefebvre, Benoît Moury, Carole Caranta, Anne-Marie Sage-Palloix | la seule grande équipe francophone : vocabulaire, résistances des variétés européennes | site du CRB en français ; publications en anglais |
| [World Vegetable Center](https://www.worldveg.org/) (Taïwan) | plus grande collection publique de Capsicum, sélection tropicale, virus (bégomovirus), anthracnose, [International Pepper Conference](https://www.worldveg.org/pepper-conference/) | Derek Barchenger, Sanjeet Kumar, Shih-wen Lin | variétés pour climats chauds et humides, résistances, tolérance à la chaleur | © WorldVeg |
| [RDA — NIHHS](https://www.nihhs.go.kr/) | ressources génétiques coréennes, cultivars, résistances | Na-Young Ro, Myeong-Cheoul Cho, Ho-Cheol Ko, Koeun Han | descripteurs d'accessions | coréen d'abord |
| [Universitat Politècnica de València — COMAV](https://www.upv.es/entidades/COMAV/) | variétés traditionnelles espagnoles, qualité, hybridation interspécifique | Adrián Rodríguez-Burruezo, Ana Fita, Jaime Prohens, Ángeles Calatayud | variétés méditerranéennes (ñora, guindilla, padrón), diversité GBS | — |
| [University of Turin (DISAFA)](https://www.disafa.unito.it/) et [CREA](https://www.crea.gov.it/) | génome, diversité italienne, résistances | Sergio Lanteri, Lorenzo Barchi, Pasquale Tripodi | collections italiennes, revue des stress biotiques (Tripodi 2020, CC BY) | — |
| [UC Davis](https://www.ucdavis.edu/) | génome, marqueurs, sélection (Seed Biotechnology Center) | Allen Van Deynze, Theresa Hill, Kevin Stoffel, Hamid Ashrafi | outils génomiques ; post-récolte (Cantwell) | — |
| [Cornell](https://cals.cornell.edu/school-integrative-plant-science) et [Wisconsin](https://www.wisc.edu/) | gène Pun1 (2005), résistances aux virus, sélection biologique | Molly Jahn, Michael Mazourek | « pourquoi un piment n'est pas piquant », génétique du piquant | Cornell est sorti du classement 2016-2026 ; Jahn est aujourd'hui à Wisconsin |
| [USDA-ARS](https://www.ars.usda.gov/) — [Charleston](https://www.ars.usda.gov/southeast-area/charleston-sc/vegetable-research/), [Beltsville](https://www.ars.usda.gov/northeast-area/beltsville-md-barc/), [Griffin](https://www.ars.usda.gov/southeast-area/griffin-ga/pgrcu/) | nématodes, piments d'ornement (anthocyanes, feuillage), collection GRIN | Richard Fery, Judy Thies, John Stommel, Robert Jarret | ornementaux et couleurs, résistance aux nématodes, passeports GRIN (domaine public) | — |
| [Hunan Agricultural University](https://www.hunau.edu.cn/) et [Hunan AAS](https://www.hnaas.org.cn/) | génome Zunla-1 (2014), couleur du fruit, sélection chinoise | Xuexiao Zou, Zhoubin Liu, Lijun Ou, Feng Liu | couleur et maturation (métabolome), stérilité mâle | chinois d'abord |
| [CAAS — Institute of Vegetables and Flowers](https://ivf.caas.cn/) | ressources génétiques chinoises, résistances | Lihao Wang, Zhenghai Zhang, Yacong Cao | accessions, cartes génétiques | — |
| [South China Agricultural University](https://scau.edu.cn) | MYB31 et piments extrêmement piquants, biologie de la reproduction | Changming Chen, Bihao Cao, Zhangsheng Zhu, Jianjun Lei | pourquoi *C. chinense* est plus fort (2019, New Phytologist) | — |
| [Embrapa Hortaliças](https://www.embrapa.br/web/hortalicas/pimenta) | sélection brésilienne (BRS), *C. frutescens* sauvage vs cultivé, caroténoïdes | Francisco Reifschneider, Sabrina Carvalho, Cláudia Ribeiro, Leonardo Boiteux | page « pimenta » en portugais avec fiches de culture | — |
| [UENF](https://www.uenf.br/) et [UFPB](https://www.ufpb.br/) | diversité de *C. baccatum* et *C. chinense*, diallèles, piments d'ornement en pot, peptides antimicrobiens des graines | Rosana Rodrigues, Cláudia Sudré, Elizanilda et Maílson do Rêgo, Valdirene Gomes | piments d'ornement en pot (taille, port, compacité), variabilité des *baccatum* | portugais d'abord ; les peptides sont hors sujet |
| [IARI](https://www.iari.res.in/), [IIHR](https://iihr.res.in/), [PAU](https://www.pau.edu/), [UAS Bangalore](https://openalex.org/I199921877), [CSK HPKV](https://openalex.org/I377099284), [Dr YSP UHF](https://openalex.org/I211055903) | sélection indienne, hybrides, leaf curl (bégomovirus), ressources génétiques | Manisha Mangal, Arpita Srivastava, Bikash Mandal, Naresh Ponnam, K. Madhavi Reddy, S. K. Jindal, Sonia Sood | *Genetic Resources of Capsicum* (Ponnam 2019), résistances au leaf curl, chaleur | beaucoup de revues locales ; vérifier l'accès |
| [Maritsa Vegetable Crops Research Institute](https://izk-maritsa.org/) (Plovdiv) | collection balkanique, résistances aux virus | Velichka Todorova | core collection balkanique (2020, PLoS ONE, CC BY) | — |
| [Bydgoszcz University of Science and Technology](https://pbs.edu.pl/) | androgenèse, culture d'anthères, lignées | Paweł Nowaczyk, Dorota Olszewska, Lubosława Nowaczyk | haploïdes doublés (hors guide, utile pour « F1 / lignée ») | — |
| [Shinshu University](https://www.shinshu-u.ac.jp/) et [NARO](https://www.naro.go.jp/) | gène p-AMT et piments doux dérivés de *C. frutescens* / *chinense*, marqueurs L4 (PMMoV) | Kenichi Matsushima, Hiroshi Matsunaga | « piments doux à goût de chinense » (parcours ✿), résistance PMMoV | japonais d'abord |

### 3.2 Physiologie, serre, lumière, nutrition, eau ★★★

| Institution | Ce qu'elle couvre | Auteurs | Ce qu'on en prend pour Capi | Prudence |
| --- | --- | --- | --- | --- |
| [Wageningen](https://www.wur.nl/en/research-results/research-institutes/plant-research.htm) — Horticulture & Product Physiology | avortement des fleurs (source/puits), parthénocarpie et BER, modèles 3D de lumière, serre | Ep Heuvelink, Leo Marcelis, Arnaud Bovy, Roeland Voorrips | chute des fleurs, charge en fruits, lumière interceptée ; déjà cités (Marcelis 1997, 2004) | poivron de serre, transposer aux piments |
| [Seoul National University](https://www.snu.ac.kr) — Jung Eek Son | environnement contrôlé, LED, modèles de croissance, hydroponie | Jung Eek Son | PPFD/DLI, spectre, modèles pour la culture intérieure | — |
| [ARO Volcani](https://www.agri.gov.il/en/) | nouaison sous chaleur, éthylène, post-récolte, désert | Benjamin Aloni, Elazar Fallik, Ilan Paran, Yelena Borovsky | chaleur et pollen (Aloni 2001 déjà cité), conservation après récolte | site refuse les robots (§ 6) |
| [University of Georgia](https://www.uga.edu) | paillage, irrigation, ombrage, post-récolte en plein champ | Juan Carlos Díaz-Pérez, Timothy Coolong | paillis plastiques et température du sol, ombrage sur poivron | — |
| [Texas A&M](https://www.tamu.edu/) (Uvalde, Weslaco) | plants, stress hydrique, porte-greffes, cultivars | Daniel Leskovar, Kevin Crosby, John Jifon | volume racinaire des plants, déficit hydrique | sites AgriLife refusent les robots |
| [University of Florida](https://hort.ifas.ufl.edu/) | germination à basse température (Cantliffe 1983, déjà cité), fertigation, plein champ | Daniel Cantliffe | germination et tégument, calendrier subtropical | — |
| [CSIC — Estación Experimental del Zaidín](https://www.eez.csic.es/) | maturation du fruit, NO et ROS, froid | José M. Palma, Francisco J. Corpas, Salvador González-Gordo | ce qui change dans le fruit qui mûrit ; stress dû au froid | biochimie fine |
| [IMIDA](https://www.imida.es/) (Murcie) | salinité, CO₂, bactéries PGPR, hors-sol | Francisco M. del Amor | EC et sel, tolérance | — |
| [Northwest A&F University](https://nwafu.edu.cn/) | stress thermique et froid, HSF, gènes de stress | Zhen-Hui Gong, Abid Khan, Rugang Chen | froid et chaleur (mécanismes) | moléculaire |
| [Chung-Ang University](https://www.cau.ac.kr/) | ABA, sécheresse, ubiquitination | Sung Chul Lee, Chae Woo Lim | sécheresse (mécanismes) | moléculaire |
| [Hainan University](https://www.hainanu.edu.cn/) | mélatonine, froid, photosynthèse | Shanhan Cheng, Huangying Shu, Zhiwei Wang | froid tropical d'altitude | moléculaire |
| [Colegio de Postgraduados](https://www.colpos.mx/), [UAAAN](https://www.uaaan.mx/), [Chapingo](https://www.chapingo.mx/), [UAQ](https://www.uaq.mx/) | agronomie mexicaine (jalapeño, serrano, habanero), fertigation, substrats, biostimulants, éliciteurs | Tarsicio Corona-Torres, Luis Valdez-Aguilar, Pablo Preciado-Rangel, Mario Pérez-Grajales, Ramón Guevara-González, Irineo Torres-Pacheco | déjà exploitées dans l'[étude Amérique latine](latin-america-notes.md) | espagnol |
| [King Saud University](https://ksu.edu.sa) | stress salin et hydrique, biostimulants | Parvaiz Ahmad, Cengiz Kaya | tolérance au sel | volume > spécificité |

### 3.3 Maladies, virus, ravageurs ★★★

| Institution | Ce qu'elle couvre | Auteurs | Ce qu'on en prend pour Capi | Prudence |
| --- | --- | --- | --- | --- |
| [University of Florida](https://hort.ifas.ufl.edu/) | tache bactérienne (*Xanthomonas*), thrips, aleurodes, lutte biologique | Jeffrey Jones, Dakshina Seal, Philip Stansly, David Schuster | fiches diagnostic, thrips *Scirtothrips dorsalis* | — |
| [NMSU](https://cpi.nmsu.edu/) | *Phytophthora capsici*, flétrissements | Soum Sanogo, Paul Bosland | Phytophthora (Barchenger 2018, CC BY) | — |
| [INRAE Pathologie végétale](https://pathologie-vegetale.paca.hub.inrae.fr/) | PVY, TSWV, durabilité des résistances | Benoît Moury, Carole Caranta | virus du piment, contournement | — |
| [Korea University](https://korea.ac.kr/) | immunité (PAL, peroxydases, mort cellulaire) | Byung Kook Hwang, Kyung-Hee Paek | mécanismes de défense | moléculaire |
| [Fujian Agriculture and Forestry University](https://www.fafu.edu.cn/) | *Ralstonia* et chaleur-humidité, WRKY | Shuilin He, Deyi Guan, Sheng Yang | flétrissement bactérien tropical | moléculaire |
| [IARI](https://www.iari.res.in/) et [IIHR](https://iihr.res.in/) | chilli leaf curl (bégomovirus), thrips, anthracnose | Bikash Mandal, Manisha Mangal, M. Krishna Reddy, V. Venkataravanappa | maladies tropicales | — |
| [Unesp Botucatu](https://www.unesp.br/) | virologie (PepYMV, tospovirus) | Renate Krause-Sakate, Marcelo Pavan | virus sud-américains | portugais |
| [CABI](https://www.cabi.org/) et EPPO | fiches d'organismes nuisibles, cartes de distribution | (fiches institutionnelles) | distribution des ravageurs par pays | © CABI ; Bugwood bloqué |
| [USDA-ARS Charleston](https://www.ars.usda.gov/southeast-area/charleston-sc/vegetable-research/) | nématodes, résistance | Judy Thies, Richard Fery | *Meloidogyne* | — |
| [Kasetsart](https://www.ku.ac.th/) et [Khon Kaen](https://www.kku.ac.th/) | anthracnose, hybridation *annuum × baccatum*, piquant et eau | Orarat Mongkolporn, Suchila Techawongstien | anthracnose, capsaïcinoïdes sous déficit hydrique (Jeeatid 2018 déjà cité) | — |
| [Universitas Syiah Kuala](https://usk.ac.id) | bégomovirus indonésiens, gène *pepy-1* | Elly Kesumawati | résistance récessive aux bégomovirus | — |

### 3.4 Ressources génétiques, taxonomie, domestication ★★★

| Institution | Ce qu'elle couvre | Auteurs | Ce qu'on en prend pour Capi | Prudence |
| --- | --- | --- | --- | --- |
| [USDA-ARS Griffin](https://www.ars.usda.gov/southeast-area/griffin-ga/pgrcu/) (GRIN) | collection américaine de Capsicum | Robert Jarret | passeports PI, données d'évaluation (domaine public) | — |
| [INRAE GAFL — CRB](https://gafl.paca.hub.inrae.fr/) | collection française | Anne-Marie Sage-Palloix | accessions, expositions grand public | — |
| [World Vegetable Center](https://www.worldveg.org/) | plus grande collection publique | Derek Barchenger | diversité tropicale | — |
| [IPK Gatersleben](https://www.ipk-gatersleben.de/) | banque allemande (GBIS) | — | accessions européennes | — |
| [UNAM — Instituto de Biología](https://www.ib.unam.mx/) et Ohio State | chiltepin sauvage, domestication, diversité mexicaine | Kristin Mercer, Lev Jardón-Barbolla, Leah McHale, Vivian Bernau | piments sauvages, adaptation locale | — |
| [CICY](https://www.cicy.mx/) (Yucatán) | habanero : culture in vitro, régénération, piquant | Nancy Santana-Buzzy, Adriana Canto-Flick, Felipe Vázquez-Flota | habanero (*C. chinense*) | — |
| [CINVESTAV Irapuato](https://cinvestav.mx/irapuato) | biosynthèse des capsaïcinoïdes, transcriptomique du fruit | Neftalí Ochoa-Alejo, Octavio Martínez, Rafael Rivera-Bustamante | « science du piquant » (revue 2010, Plant Cell Rep.) | — |
| [Universidad Nacional de Córdoba — IMBIV](https://www.unc.edu.ar/) | monographie du genre (Barboza 2022), *C. flexuosum* | Gloria Barboza, Carolina Carrizo García | déjà pilier de la botanique | hors des 60 premières en volume, mais la référence |
| [JNU](https://www.jnu.ac.in/) (New Delhi) | Bhut Jolokia et piments du Nord-Est indien | Nirala Ramchiary | métabolites des super-hots | — |

### 3.5 Récolte, qualité, piquant, alimentaire ★★

| Institution | Ce qu'elle couvre | Auteurs | Ce qu'on en prend pour Capi | Prudence |
| --- | --- | --- | --- | --- |
| [Kyoto University](https://www.kyoto-u.ac.jp/) | capsaïcine et métabolisme (Iwai), capsinoïdes (CH-19 Sweet), sélection | Kazuo Iwai, Yoshiyuki Tanaka, Munetaka Hosokawa | capsinoïdes et piments doux, effets physiologiques | pharmacologie surtout |
| [Universidade Federal de Viçosa](https://www.ufv.br) | post-récolte, qualité des *C. chinense* | Fernando Luiz Finger | conservation et maturation | — |
| [Universidad de Cádiz](https://www.uca.es/) | extraction et dosage des capsaïcinoïdes (HPLC, ultrasons) | Gerardo Barbero | méthodes de mesure du piquant | analytique |
| [CIATEJ](https://ciatej.mx/) et Instituto Tecnológico de Mérida | polyphénols et capsaïcinoïdes du habanero selon le sol | Ingrid Rodríguez-Buenfil, Manuel Ramírez-Sucre | sol × goût | — |
| [IPN](https://www.ipn.mx/) (ENCB) | technologie alimentaire, séchage | Lidia Dorantes-Álvarez | séchage, poudres | — |
| [Tecnológico Nacional de México — Conkal](https://www.tecnm.mx) | habanero au Yucatán, ravageurs, biofertilisants | Esaú Ruiz-Sánchez | habanero en climat tropical | — |

### 3.6 Asie du Sud-Est tropicale ★★

L'Indonésie est le premier pays producteur de publications depuis 2016 : [IPB University](https://www.ipb.ac.id)
(Muhamad Syukur, Awang Maharijaya, Sri Hendrastuti Hidayat, Sobir), [Universitas Syiah Kuala](https://usk.ac.id),
[Brawijaya](https://openalex.org/I177055848) (Estri Laras Arumingtyas), [Gadjah Mada](https://ugm.ac.id),
[Padjadjaran](https://openalex.org/I91819753), [Lampung](https://unila.ac.id), [Mataram](https://unram.ac.id),
[Udayana](https://www.unud.ac.id), [Hasanuddin](https://www.unhas.ac.id), [Andalas](https://www.unand.ac.id),
[Jember](https://unej.ac.id), [Bengkulu](https://www.unib.ac.id) (Catur Herison). Sujets : sélection de
*cabai rawit* et *cabai merah*, hybrides, essais de saison des pluies, bégomovirus, ombrage. Ce qu'on
en prend : la culture du piment en climat équatorial humide (zones tropicales de la
[typologie climatique](climate-zones.md)), avec prudence — revues locales en indonésien, peu relues,
rarement en accès libre lisible.

### 3.7 Réseaux, congrès et bases de données — là où la communauté se retrouve ★★★

Aucune institution ne « possède » le piment : la communauté se voit dans deux congrès et publie ses
génomes dans deux bases. Pages ouvertes le 2026-09-19.

| Réseau | Ce que c'est | Ce qu'on en prend pour Capi | Prudence |
| --- | --- | --- | --- |
| [EUCARPIA — groupe de travail Capsicum & Eggplant](https://www.eucarpia.eu/vegetables) (section Légumes, présidée par Yuling Bai, Wageningen) | la réunion européenne des sélectionneurs de piment, tous les trois ans ; les **actes de 2000 à 2023** sont téléchargeables sur la page publications (XIe réunion 2000 → XVIIIe 2023) ; **19e réunion à Wageningen du 20 au 23 septembre 2026** ([site WUR](https://event.wur.nl/eucarpia2026/home), organisée par Suzan Gabriëls, livre des résumés en ligne : ressources génétiques, édition du génome, stress abiotiques, qualité et métabolomique, phénotypage, résistances) | qui travaille sur quoi *en ce moment* en Europe ; le livre des résumés 2026 est la photographie la plus fraîche du domaine | actes © EUCARPIA ; résumés non relus par les pairs |
| [International Pepper Conference](https://www.worldveg.org/pepper-conference/) | le congrès mondial, historiquement nord-américain (NMSU, Texas, Floride…), 27e édition à **Bangkok du 19 au 22 janvier 2026**, portée par WorldVeg | réseau américain + asiatique ; programmes des éditions passées pour repérer les équipes | site de l'édition seulement, pas d'archive centrale ouverte |
| *Capsicum and Eggplant Newsletter* (Turin) | le bulletin historique du groupe EUCARPIA, archivé sur la [page publications](https://www.eucarpia.eu/vegetables) (numéros 1999-2004 en ligne) | descriptions de variétés et d'accessions d'avant l'ère génomique | ancien, à recouper |
| [Sol Genomics Network — Capsicum](https://solgenomics.net/organism/Capsicum_annuum/genome) (Boyce Thompson Institute) | génomes de référence CM334, Zunla-1, *C. chinense*, *C. baccatum* ; outils BLAST, cartes | vérifier un gène cité (Pun1, MYB31, p-AMT) avant de l'écrire | outil de biologiste |
| [PepperHub](http://pepperhub.hzau.edu.cn/) (Huazhong Agricultural University) | expression des gènes du piment par tissu et stade | idem, côté expression | http seulement |
| [ISHS — Acta Horticulturae](https://ishs.org/symposium/) | symposia horticoles ; 576 travaux du corpus y sont publiés | cultures sous abri, post-récolte, pratiques | © ISHS, résumés libres |
| [Chile Pepper Institute (NMSU)](https://cpi.nmsu.edu/) — New Mexico Chile Conference | congrès annuel de la filière du Nouveau-Mexique | déjà au catalogue | site de la conférence injoignable (§ 6) |

### 3.8 EUCARPIA 2026 — ce que dit le livre des résumés (dépouillé le 2026-09-19)

Le [livre des résumés](https://cdn.aanmelderusercontent.nl/i/doc/98be6383222141c8434ab8eb5b380f8a)
de la 19e réunion (Wageningen, 20-23 septembre 2026 ; 113 pages, PDF hors git dans
`sources/guide/31-a-propos-de-ce-guide/d-ou-viennent-nos-donnees/`) donne la photographie la plus
fraîche de la recherche européenne : 7 thèmes, 8 conférences invitées, 27 communications orales,
45 posters, plus de 150 participants annoncés.

- **Qui pèse** (pages de résumés où l'institution signe) : Wageningen 17, UPV-COMAV Valence 17,
  Turin 13, CREA 9, Hongrie (Budapest, obtenteurs) 7, INRAE 6, Kindai 4, Maritsa (Bulgarie) 4,
  WorldVeg 4, IMIDA Murcie 4, Inde 4, Kyoto 3, Kasetsart 3 ; puis Cornell, Volcani, Seoul (Kang en
  keynote), Radboud, Nara, UC Davis, IPK, Portugal, Serbie, Tchéquie, Roumanie, Turquie, Bénin.
  Les **obtenteurs privés** financent (Enza Zaden or ; Rijk Zwaan, Limagrain, Syngenta argent ;
  Bayer, Takii bronze), siègent au comité scientifique (Limagrain, Rijk Zwaan, Enza) et présentent
  peu (BASF | Nunhems, Fytagoras). Comité scientifique : Lefebvre (INRAE), Barchi (Turin), Tripodi
  (CREA), Barchenger (WorldVeg), Prohens (UPV), Tringovska (Maritsa) + l'équipe WUR.
- **Thèmes** : ressources génétiques (pangénome Capsicum, core collection reséquencée, projet
  **EuroPepLand** — collection trans-européenne de variétés paysannes portée par un large consortium, Tripodi et Lefebvre en tête), édition du
  génome, **stress abiotiques** (nouaison sous chaleur : deux loci, chr. 3 WorldVeg et chr. 6 Kindai ;
  sécheresse : variétés espagnoles et bulgares), qualité et métabolomique (arôme, capsaïcinoïdes,
  craquellement de la peau, UV-B), phénotypage et GWAS, résistances aux maladies (Phytophthora,
  bégomovirus *pepy-1* / *Pepy-2*, *Leveillula*, nématodes *Me1* contourné, *Xanthomonas* résistant
  au cuivre en Hongrie), résistances aux insectes (pucerons, aleurodes, thrips ; espèces à corolle
  violette).
- **Ce qui est passé dans les `sources.md`** (grade B, résumés non relus par les pairs) : chaleur
  et nouaison (07), déficit hydrique modéré vs sévère sur cinq variétés espagnoles (08), plusieurs
  fleurs par nœud (18), craquellement de la peau (19), dégâts du froid à 4 °C (20), pucerons et
  corolles violettes, *Leveillula* (24), Dalle Khursani allotétraploïde, Espelette, erreurs
  d'étiquetage des collections (29).
- **Ce qu'il confirme pour ce catalogue** : Wageningen, Valence, Turin, INRAE Avignon et WorldVeg
  sont bien le noyau européen ; la Hongrie et la Bulgarie, invisibles dans les classements OpenAlex,
  y sont très présentes (paprika, kapia) ; le Japon (Kindai, Kyoto, Shinshu) est le pôle non
  européen le plus actif après Taïwan.

## 4. Les auteurs les plus prolifiques (OpenAlex, jeux de données exclus)

Travaux Capsicum = travaux du corpus signés (tout / depuis 2016) ; « total » = tous sujets. Le
travail le plus cité sert de porte d'entrée : ce n'est pas forcément le plus utile au guide.

| # | Auteur | Institution | Capsicum (tout / 2016+) | Domaine | Travail le plus cité | Profil |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Byoung-Cheorl Kang | Seoul National University | 177 / 95 | génomique, résistances, piquant, froid | [Génome du piment CM334, *Nat. Genet.* 2014](https://doi.org/10.1038/ng.2877) (1 090 cit.) | [ORCID](https://orcid.org/0000-0002-7606-7258) |
| 2 | Rosana Rodrigues | UENF | 163 / 89 | diversité, sélection, ornementaux | Variabilité de *Capsicum* domestiqué, *Genet. Mol. Res.* 2010 (DOI 10.4238/vol9-1gmr698 enregistré chez Crossref mais la revue a disparu : page morte) | [ORCID](https://orcid.org/0000-0002-8180-7265) |
| 3 | Paul W. Bosland | NMSU | 150 / 49 | sélection, piquant, Phytophthora | génome CM334 (co-auteur) ; [Zewdie & Bosland 2000, G × E du piquant](https://doi.org/10.1023/a:1003837314929) | [ORCID](https://orcid.org/0000-0002-1921-2690) |
| 4 | Muhamad Syukur | IPB University | 120 / 80 | sélection indonésienne | [Héritabilité et sélection de *cabai* F5, 2012](https://doi.org/10.29244/jhi.1.2.74-80) | [ORCID](https://orcid.org/0000-0003-0442-7688) |
| 5 | Alain Palloix ([† 2016](https://hal.inrae.fr/hal-02632608)) | INRAE GAFL | 111 / — | résistances, génome | [Génome et domestication, *PNAS* 2014](https://doi.org/10.1073/pnas.1400975111) (837 cit.) | [OpenAlex](https://openalex.org/A5015044409) |
| 6 | Doil Choi | Seoul National University | 102 / 29 | génome, immunité | génome CM334 | [ORCID](https://orcid.org/0000-0002-4366-3627) |
| 7 | Elizanilda R. do Rêgo | UFPB | 92 / 48 | ornementaux, diallèles | [Diallèle *C. baccatum*, *Euphytica* 2009](https://doi.org/10.1007/s10681-009-9947-y) | [ORCID](https://orcid.org/0000-0001-7376-7569) |
| 8 | Maílson M. do Rêgo | UFPB | 88 / 49 | ornementaux, in vitro | idem | [ORCID](https://orcid.org/0000-0003-3096-6992) |
| 9 | Zhen-Hui Gong | Northwest A&F | 84 / 50 | stress thermique et froid | [Famille CaHsf et chaleur, *BMC Plant Biol.* 2015](https://doi.org/10.1186/s12870-015-0512-7) | [ORCID](https://orcid.org/0000-0001-6112-7943) |
| 10 | Kenichi Matsushima | Shinshu University | 82 / 74 | piments doux (p-AMT), qualité | [Génotype peu piquant de *C. frutescens*, 2015](https://doi.org/10.1007/s00438-015-1071-1) | [ORCID](https://orcid.org/0000-0003-3826-7475) |
| 11 | Véronique Lefebvre | INRAE GAFL | 79 / 26 | résistances polygéniques | [QTL Phytophthora, *TAG* 1996](https://doi.org/10.1007/bf00417941) | [ORCID](https://orcid.org/0000-0001-9916-8433) |
| 12 | Jin-Kyung Kwon | Seoul National University | 79 / 53 | génomique | génome CM334 | [ORCID](https://orcid.org/0009-0006-3138-589X) |
| 13 | Paweł Nowaczyk | Bydgoszcz | 77 / — | androgenèse | [Culture d'anthères, 2013](https://doi.org/10.3906/biy-1307-50) | [OpenAlex](https://openalex.org/A5022080212) |
| 14 | Francisco Reifschneider | Embrapa | 73 / 33 | sélection brésilienne | [Caroténoïdes et vitamine C des cultivars brésiliens, 2016](https://doi.org/10.1016/j.jfca.2016.12.020) | [ORCID](https://orcid.org/0000-0002-7291-0156) |
| 15 | Xuexiao Zou | Hunan Agricultural Univ. / Hunan AAS | 72 / 50 | couleur, maturation, sélection | [Couleur du fruit, métabolome, *Food Chem.* 2019](https://doi.org/10.1016/j.foodchem.2019.125629) | [ORCID](https://orcid.org/0000-0002-7045-8047) |
| 16 | Cláudia Pombo Sudré | UENF | 70 / 36 | diversité | [Divergence génétique pimenta / pimentão, 2005](https://doi.org/10.1590/s0102-05362005000100005) | [ORCID](https://orcid.org/0000-0001-6743-7205) |
| 17 | Byung Kook Hwang | Korea University | 69 / — | immunité | [PAL1 et défense, *J. Exp. Bot.* 2014](https://doi.org/10.1093/jxb/eru109) | [ORCID](https://orcid.org/0000-0003-1782-8990) |
| 18 | Won-Hee Kang | Gyeongsang National Univ. | 68 / 42 | génome, gènes R | [Nouveaux génomes de référence, *Genome Biol.* 2017](https://doi.org/10.1186/s13059-017-1341-9) | [ORCID](https://orcid.org/0000-0002-8029-9158) |
| 19 | Fernando Luiz Finger | UFV | 67 / 29 | post-récolte | [Accessions brésiliennes de *C. chinense*, *Sci. Hortic.* 2007](https://doi.org/10.1016/j.scienta.2006.12.029) | [ORCID](https://orcid.org/0000-0002-4046-9634) |
| 20 | Sung Chul Lee | Chung-Ang University | 64 / 42 | ABA, sécheresse | [Bases de la sécheresse (Lim 2018, UV-B)](https://doi.org/10.1016/j.plaphy.2018.06.025) | [ORCID](https://orcid.org/0000-0003-2725-0854) |
| 21 | Ilan Paran | ARO Volcani | 60 / — | génétique (Pun1, fruit) | [*Pun1* code une acyltransférase, *Plant J.* 2005](https://doi.org/10.1111/j.1365-313x.2005.02410.x) | [ORCID](https://orcid.org/0000-0003-2742-3049) |
| 22 | Jung Eek Son | Seoul National University | 59 / 37 | environnement contrôlé, LED | [Modèles 3D et interception lumineuse, 2020](https://doi.org/10.1016/j.compag.2020.105689) | [ORCID](https://orcid.org/0000-0002-0080-0417) |
| 23 | José M. Palma | CSIC EEZ | 58 / 44 | fruit, ROS/NO, froid | [ROS et RNS sous froid, *Plant Cell Environ.* 2011](https://doi.org/10.1111/j.1365-3040.2011.02310.x) | [ORCID](https://orcid.org/0000-0001-6673-3571) |
| 24 | Ramón Guevara-González | UAQ | 58 / 33 | éliciteurs, stress | [UV-B et sécheresse, 2018](https://doi.org/10.1016/j.plaphy.2018.06.025) | [ORCID](https://orcid.org/0000-0002-5748-7097) |
| 25 | Francisco J. Corpas | CSIC EEZ | 57 / 44 | fruit, NO | idem Palma | [ORCID](https://orcid.org/0000-0002-1814-9212) |
| 26 | S. K. Jindal | PAU Ludhiana | 56 / 50 | sélection, leaf curl | [Chilli leaf curl, 2018](https://doi.org/10.1007/s41348-018-0146-8) | [ORCID](https://orcid.org/0000-0002-0319-0327) |
| 27 | Byung-Dong Kim | Seoul National University | 56 / — | marqueurs SSR | [EST-SSR et carte, *TAG* 2006](https://doi.org/10.1007/s00122-006-0415-y) | [OpenAlex](https://openalex.org/A5110099181) |
| 28 | Sriani Sujiprihati | IPB University | 55 / — | sélection indonésienne | avec Syukur | [OpenAlex](https://openalex.org/A5088541676) |
| 29 | Valdirene Moreira Gomes | UENF | 54 / 37 | peptides des graines | [Peptides antimicrobiens des graines, 2006](https://doi.org/10.1016/j.bbagen.2006.04.010) | [ORCID](https://orcid.org/0000-0003-4145-428X) |
| 30 | Neftalí Ochoa-Alejo | CINVESTAV Irapuato | 53 / 25 | biosynthèse des capsaïcinoïdes | [Revue capsaïcinoïdes, *Plant Cell Rep.* 2010](https://doi.org/10.1007/s00299-010-0968-8) | [ORCID](https://orcid.org/0000-0001-9940-5945) |
| 31 | Derek W. Barchenger | World Vegetable Center | 53 / 52 | sélection tropicale, Phytophthora | [Résistance à *P. capsici*, *Front. Plant Sci.* 2018](https://doi.org/10.3389/fpls.2018.00628) (CC BY) | [ORCID](https://orcid.org/0000-0002-5948-3372) |
| 32 | Shuilin He | FAFU | 52 / 37 | *Ralstonia*, chaleur-humidité | [CaWRKY6/40, *J. Exp. Bot.* 2015](https://doi.org/10.1093/jxb/erv125) | [ORCID](https://orcid.org/0000-0001-5032-7560) |
| 33 | Irineo Torres-Pacheco | UAQ | 51 / 25 | éliciteurs, virus | idem Guevara-González | [ORCID](https://orcid.org/0000-0002-9816-6599) |
| 34 | André de Oliveira Carvalho | UENF | 51 / 36 | peptides | idem Gomes | [ORCID](https://orcid.org/0000-0002-0031-1357) |
| 35 | Seon-In Yeom | Gyeongsang National Univ. | 50 / 33 | génome, immunité | génomes 2017 | [ORCID](https://orcid.org/0000-0002-8385-0179) |
| 36 | Francisco M. del Amor | IMIDA Murcie | 50 / — | sel, PGPR, CO₂ | [PGPR et salinité, *Funct. Plant Biol.* 2011](https://doi.org/10.1071/fp11173) | [ORCID](https://orcid.org/0000-0002-2459-2472) |
| 37 | David J. Schuster | University of Florida | 50 / — | entomologie (charançon, aleurodes) | *Anthonomus eugenii* et température, *Environ. Entomol.* 2005 (DOI 10.1603/0046-225x(2005)034[0999:dalhoa]2.0.co;2) | [OpenAlex](https://openalex.org/A5109040289) |
| 38 | Jundae Lee | Jeonbuk National Univ. | 48 / 29 | résistances, marqueurs | génomes 2017 | [ORCID](https://orcid.org/0000-0002-2029-5702) |
| 39 | Awang Maharijaya | IPB University | 47 / 40 | sélection, métabolomique | [Métabolomique de la diversité, 2012](https://doi.org/10.1007/s11306-012-0432-6) | [ORCID](https://orcid.org/0000-0002-7408-5890) |
| 40 | Sri Hendrastuti Hidayat | IPB University | 47 / — | virologie | [PepYLCIV transmis par la graine, 2020](https://doi.org/10.1016/j.micpath.2020.104132) | [ORCID](https://orcid.org/0000-0003-4750-142X) |
| 41 | Adrián Rodríguez-Burruezo | UPV COMAV | 46 / 25 | variétés espagnoles, qualité | [Landraces espagnoles par GBS, *Hortic. Res.* 2019](https://doi.org/10.1038/s41438-019-0132-8) | [ORCID](https://orcid.org/0000-0002-4530-8071) |
| 42 | Pasquale Tripodi | CREA | 46 / 43 | diversité, stress biotiques | [Revue des stress biotiques, *IJMS* 2020](https://doi.org/10.3390/ijms21072587) (CC BY) | [ORCID](https://orcid.org/0000-0001-5429-3847) |
| 43 | Chae Woo Lim | Chung-Ang University | 46 / 41 | sécheresse | avec S. C. Lee | [ORCID](https://orcid.org/0000-0002-7319-7639) |
| 44 | Molly Jahn | Cornell → Wisconsin | 45 / — | Pun1, résistances | [*Pun1*, *Plant J.* 2005](https://doi.org/10.1111/j.1365-313x.2005.02410.x) (344 cit.) | [ORCID](https://orcid.org/0000-0003-0181-0374) |
| 45 | Sergio Lanteri | University of Turin | 45 / — | génome, diversité | [Génome de l'aubergine, 2019](https://doi.org/10.1038/s41598-019-47985-w) (Solanacées) | [ORCID](https://orcid.org/0000-0003-3012-8710) |
| 46 | Esaú Ruiz-Sánchez | TecNM Conkal | 45 / — | habanero, ravageurs | [Biofertilisation du habanero, 2019](https://doi.org/10.1016/j.scienta.2019.108950) | [ORCID](https://orcid.org/0000-0003-0245-3305) |
| 47 | Dorota Olszewska | Bydgoszcz | 43 / — | androgenèse | avec Nowaczyk | [ORCID](https://orcid.org/0000-0002-1381-6178) |
| 48 | Sanjeet Kumar | ex-World Vegetable Center | 43 / — | virus, sélection tropicale | [Virus du piment et leur contrôle, 2014](https://doi.org/10.1016/b978-0-12-801246-8.00006-8) | [ORCID](https://orcid.org/0000-0001-7424-8867) |
| 49 | K. Madhavi Reddy | IIHR | 43 / 27 | sélection, virus | [ChiVMV en Asie, 2008](https://doi.org/10.1111/j.1365-3059.2007.01780.x) | [OpenAlex](https://openalex.org/A5113027318) |
| 50 | Suchila Techawongstien | Khon Kaen University | 42 / — | piquant, eau, qualité | [Oléorésines et phénols, 2016](https://doi.org/10.1016/j.ultsonch.2016.08.018) | [ORCID](https://orcid.org/0000-0003-3741-1981) |
| 51 | Velichka Todorova | Maritsa Institute | 42 / 32 | collection balkanique | [Core collection balkanique, *PLoS ONE* 2020](https://doi.org/10.1371/journal.pone.0237741) | [ORCID](https://orcid.org/0000-0003-0424-0565) |
| 52 | Ep Heuvelink | Wageningen | 42 / — | serre, charge en fruits | [Parthénocarpie, rendement et BER, *Ann. Bot.* 2001](https://doi.org/10.1006/anbo.2001.1427) | [ORCID](https://orcid.org/0000-0002-8731-7195) |
| 53 | Jae Bok Yoon | Corée | 42 / — | hybridation interspécifique | [Barrières *annuum × baccatum*, 2006](https://doi.org/10.1270/jsbbs.56.31) | [OpenAlex](https://openalex.org/A5103347491) |
| 54 | Leo Marcelis | Wageningen | 41 / — | source/puits, avortement | [Avortement fleurs et fruits, *J. Exp. Bot.* 2004](https://doi.org/10.1093/jxb/erh245) (256 cit.) | [ORCID](https://orcid.org/0000-0002-8088-7232) |
| 55 | Sonia Sood | CSK HPKV Palampur | 41 / 29 | diversité du poivron | [Accessions de poivron, *Sci. Hortic.* 2023](https://doi.org/10.1016/j.scienta.2023.112308) | [ORCID](https://orcid.org/0000-0002-4201-7156) |
| 56 | Lorenzo Barchi | University of Turin | 40 / 25 | génome, cartes | avec Lanteri | [ORCID](https://orcid.org/0000-0001-6414-4239) |
| 57 | Richard L. Fery | USDA-ARS Charleston | 40 / — | thrips, nématodes | [Résistance aux thrips, *HortScience* 1991](https://doi.org/10.21273/hortsci.26.8.1073) | [OpenAlex](https://openalex.org/A5073101157) |
| 58 | Gerardo F. Barbero | Universidad de Cádiz | 39 / — | dosage des capsaïcinoïdes | [Extraction par ultrasons, *Talanta* 2008](https://doi.org/10.1016/j.talanta.2008.01.046) | [ORCID](https://orcid.org/0000-0001-7302-6605) |
| 59 | Hiroshi Matsunaga | NARO | 39 / 31 | marqueurs PMMoV | [Marqueurs L4, 2003](https://doi.org/10.2503/jjshs.72.218) | [OpenAlex](https://openalex.org/A5112686269) |
| 60 | Catur Herison | University of Bengkulu | 38 / 30 | hybrides en saison des pluies | [Six hybrides en saison des pluies, 2017](https://doi.org/10.18517/ijaseit.7.5.2515) | [ORCID](https://orcid.org/0000-0002-8326-5105) |

Montent vite (classement 2016-2026 seulement) : Zhoubin Liu (Hunan, 37), Shanhan Cheng (Hainan,
35), Joung-Ho Lee (SNU, 34 — [QTL et GWAS des capsaïcinoïdes, 2018](https://doi.org/10.1111/pbi.12894)),
Junheng Lv (Yunnan, 34), Manisha Mangal (IARI, 34), Nirala Ramchiary (JNU, 33), Dennis Lozada (NMSU,
33 — [sélection du piment à l'ère multi-omique, 2022](https://doi.org/10.3389/fpls.2022.879182), CC
BY), Huangying Shu (Hainan, 33), Koeun Han (SNU/RDA, 29), Salvador González-Gordo (CSIC, 28), Ingrid
Rodríguez-Buenfil (CIATEJ, 28), Zhangsheng Zhu (SCAU, 27 — [MYB31 et piments extrêmes, *New Phytol.*
2019](https://doi.org/10.1111/nph.15853)), Elly Kesumawati (Syiah Kuala, 27 — [*pepy-1*, *TAG* 2021](https://doi.org/10.1007/s00122-021-03870-7)),
Deyi Guan (FAFU, 26), Estri Laras Arumingtyas (Brawijaya, 25), Abid Khan (Haripur, 25). Hors sujet
malgré le volume : Chris McCool (CSIRO / Bonn, 30 — robotique de récolte du poivron), E. H. Wall
(Nutreco, 28 — oléorésine dans la ration des vaches), et la part pharmacologique de Kyoto.

**Ce que PubMed ajoute.** Avec ses affiliations, PubMed place en tête Korea University (111
notices), Seoul National University (101), Northwest A&F (90), Chung-Ang (70), King Saud (64), China
Agricultural University (63), University of Florida (59), Cornell (54), NMSU (51), Fujian A&F (47),
INRA/INRAE (44 + 23), Hunan Agricultural University (42), CSIC (39), Gansu Agricultural University
(35), UENF (29 + 17), Wageningen (32), Zhejiang (30), Nanjing Agricultural University (30), Harran
University (25, Turquie), Ghent (26), Auburn (25). Auteurs non ambigus confirmés : Choi D 87, Kang
BC 80, Hwang BK 74, Lee SC 71, Rodrigues R 56, Palma JM 48, Palloix A 47, Corpas FJ 45, Zou X 44,
Paran I 39, Moury B 38, Gomes VM 38, Lim CW 49, Gong ZH 60. Les Chinois « Wang Y, Li X, Zhang Y »
en tête du comptage PubMed sont des agrégats d'homonymes, sans valeur.

## 4 bis. Les spécialistes à faible volume mais décisifs pour une page

Le classement par volume rate ceux qui n'ont écrit *que* le papier qui compte. Ceux-ci sont les
auteurs des publications de niveau A déjà retenues au [catalogue de sources](sources-catalogue.md)
(§ 3 ter), plus quelques références de domaine ; l'institution est celle de leur dernière notice
PubMed ou de leur page vérifiée. « PubMed » = notices Capsicum/pepper à leur nom (0 = revues
horticoles non indexées, pas absence de travaux).

| Auteur | Institution | La référence pour | Publication | PubMed |
| --- | --- | --- | --- | --- |
| Ep Heuvelink, Leo Marcelis, Arnaud Bovy | [Wageningen — Horticulture & Product Physiology](https://www.wur.nl/en/chair-groups/horticulture-and-product-physiology-group) | chute des fleurs, source/puits, BER, lumière en serre | Marcelis 1997, 2004 ; Heuvelink 2001 (§ 4) | 8 / 6 / 7 |
| Suzan Gabriëls, Yuling Bai, Roeland Voorrips | [Wageningen — Plant Breeding](https://www.plantbreeding.wur.nl/) | résistances, EUCARPIA 2026 | actes EUCARPIA | 1 / — / 9 |
| Benjamin Aloni, Elazar Fallik | ARO Volcani | nouaison sous chaleur, éthylène ; post-récolte | Aloni 2001, Physiol. Plant. (§ 3 ter) | 2 / 5 |
| Asher Bar-Tal | ARO Volcani | azote, magnésium, BER en hors-sol | Bar-Tal 2001 I et II, HortScience (§ 3 ter) | 0 |
| Alvin Markhart (Erickson & Markhart) | University of Minnesota | 33 °C → pollen et nouaison | Erickson & Markhart 2002 (§ 3 ter) | 0 |
| H. Chris Wien | Cornell | ombrage → chute des fleurs, éthylène | Wien, Turner & Yang 1989 (§ 3 ter) | 0 |
| Ian Dodd | [Lancaster Environment Centre](https://www.lancaster.ac.uk/lec/) | racines chaudes, conductivité hydraulique, ABA | Dodd 2000 (§ 3 ter) | 2 |
| Dimitrios Savvas (avec Ropokis) | [Agricultural University of Athens](https://www2.aua.gr/en) | concentrations d'absorption en hydroponie fermée | Ropokis 2018, 2021 (§ 3 ter) | 3 |
| Xiuming Hao, Jason Lanoue | Agriculture et Agroalimentaire Canada, Harrow (Ontario) | LED, lumière verte, éclairage continu du poivron de serre | Lanoue 2022 ×2 (§ 3 ter) | 15 / 2 |
| Bruce Bugbee | [Utah State University](https://www.usu.edu/) — Crop Physiology Lab | PPFD, DLI, efficacité des lampes (pas piment-spécifique) | déjà au catalogue (§ 1) | 2 |
| Marita Cantwell | UC Davis Postharvest Center | conservation après récolte, fiches produit | fiche « bell pepper » (site refuse les robots) | 0 |
| Maryam Haghighi | [Isfahan University of Technology](https://iut.ac.ir/) | charge en fruits et lumière, chute des fleurs | Parniani & Haghighi 2022 ; Moosavi & Haghighi 2024 (§ 3 ter) | 4 |
| Ahmet Korkmaz | [Kahramanmaraş Sütçü İmam University](https://www.ksu.edu.tr/) | priming des graines à basse température | Korkmaz & Korkmaz 2009 (§ 3 ter) | 4 |
| Ángeles Calatayud, Consuelo Penella | [IVIA](https://ivia.gva.es/es/) (Valence) | porte-greffes, sel, stress | Penella 2016 (§ 3 ter) | 13 / 5 |
| Oreto Fayos, Ana Garcés-Claver | [CITA Aragón](https://cita-aragon.es/) | capsaïcinoïdes au fil de la maturation | Fayos 2017, Molecules (§ 3 ter) | 5 / 10 |
| K. Raja Reddy, Vijaya Gopal Kakani | [Mississippi State University](https://www.msstate.edu/) | sensibilité du pollen à la chaleur | Reddy & Kakani 2007 (§ 3 ter) | 0 |
| Katherine Chiou | [University of Alabama](https://www.ua.edu/) (anthropologie) | domestication en basses terres | Chiou 2024, PNAS (§ 3 ter) | 2 |
| Kraig Kraft, Paul Gepts | UC Davis | origine de la domestication (Mexique) | [Kraft 2014, PNAS](https://doi.org/10.1073/pnas.1308933111) | 2 |
| Joshua Tewksbury, Gary Nabhan | [Future Earth](https://futureearth.org/) (Boulder) ; Arizona | écologie du piquant : chiltepin, oiseaux, champignons | [Tewksbury & Nabhan 2001, Nature](https://doi.org/10.1038/35086653) ; [Tewksbury 2008, PNAS](https://doi.org/10.1073/pnas.0802691105) | 9 / 2 |
| Barbara Pickersgill | [University of Reading](https://www.reading.ac.uk/) (émérite) | croisements entre espèces, complexes | Onus & Pickersgill 2004 (§ 3 ter) | 2 |
| Gloria Barboza, Carolina Carrizo García | [IMBIV, CONICET-UNC](https://imbiv.conicet.unc.edu.ar/) (Córdoba) | monographie des 43 espèces, *C. flexuosum* | Barboza 2022 ; Carrizo García 2011 (§ 3 ter) | 8 / 5 |
| Paul Taylor, Orarat Mongkolporn | University of Melbourne ; [Kasetsart](https://www.ku.ac.th/) | anthracnose, *C. baccatum* résistant | [Mongkolporn & Taylor 2018, Plant Pathol.](https://doi.org/10.1111/ppa.12850) | 10 / 7 |
| Sherzod Rajametov | RDA NIHHS | 39 accessions sous nuits fraîches | Rajametov 2021 (§ 3 ter) | 1 |
| Tilen Zamljen | [Université de Ljubljana, Biotechnique](https://www.bf.uni-lj.si/) | déficit hydrique × capsaïcinoïdes | Zamljen 2020 (§ 3 ter) | 6 |
| Kristof Holsteens | [KU Leuven](https://www.kuleuven.be/) | verre diffusant, serre | Holsteens 2020 (§ 3 ter) | 1 |
| Rosa Raudales (McGehee & Raudales) | [UConn](https://uconn.edu/) | coco, substrats, irrigation | McGehee & Raudales 2021 (§ 3 ter) | 0 |
| Robert Jarret | USDA-ARS Griffin | curateur de la collection Capsicum de GRIN | GRIN (§ 3.4) | 8 |
| Lawrence Kenyon | World Vegetable Center | virus des piments tropicaux | § 3.1 | 8 |
| Michael Mazourek | Cornell | Habanada (habanero sans piquant), sélection biologique | § 3.1 ; fiche variété Habanada | 16 |
| Allen Van Deynze | UC Davis | génome, marqueurs | § 3.1 | 18 |

Absents de PubMed et d'OpenAlex mais présents dans nos sources : les auteurs des fiches
d'extension (NMSU H-240, UC IPM, OSU, Cornell), des catalogues de semenciers (Fatalii, Tummelsta)
et des chaînes du [catalogue des créateurs](creators-catalogue.md) — leur grade est celui de leur
support, pas de leur nom.

## 5. Ce que ce catalogue change pour le guide

- **Pages de physiologie et de conduite** (lumière, température, nouaison, chute des fleurs,
  charge en fruits, hors-sol) : la matière primaire est concentrée chez **Wageningen** (Heuvelink,
  Marcelis, Bovy), **Volcani** (Aloni, Fallik), **SNU** (Son) et **Texas A&M / UGA** ; ce sont les
  quatre premiers noms à interroger avant d'écrire une règle chiffrée du moteur (spec § 11).
- **Science du piquant** : SNU (Kang, J.-H. Lee), Cornell/Volcani (Jahn, Paran, *Pun1*), SCAU (Zhu,
  MYB31), CINVESTAV (Ochoa-Alejo), NMSU (Bosland, G × E), Khon Kaen (eau × capsaïcinoïdes), Cádiz
  (mesure). Le piment doux « à goût de chinense » (parcours ✿) a ses spécialistes à Shinshu et Kyoto.
- **Diagnostic et maladies** : UF (Jones, Seal), NMSU (Sanogo), INRAE (Moury), IARI/IIHR (leaf
  curl), Charleston (nématodes) ; CABI pour les cartes de distribution.
- **Variétés et ressources génétiques** : GRIN (Jarret), INRAE CRB, WorldVeg, IPK ; les variétés
  méditerranéennes chez COMAV, brésiliennes chez Embrapa/UENF/UFPB, mexicaines chez UNAM/CICY/INIFAP,
  balkaniques à Plovdiv, japonaises à Shinshu/NARO, indiennes à IARI/IIHR.
- **Climats** : l'axe tropical humide de la [typologie](climate-zones.md) a désormais des sources
  académiques (IPB, Syiah Kuala, Hainan, WorldVeg, IIHR) ; le tropical d'altitude et les Andes
  restent portés par l'[étude Amérique latine](latin-america-notes.md).
- **Trous** : pas de grande équipe francophone hors INRAE (rien en Belgique, Suisse, Québec au-dessus
  du bruit) ; l'Afrique publie beaucoup (Nigeria 744, Égypte 638, Éthiopie) mais en revues
  difficiles d'accès ; aucune institution ne travaille spécifiquement la culture en appartement ou
  en fenêtre — l'axe [fenêtre sans LED](window-production-notes.md) reste documentaire.

## 6. Non ouvert, à ouvrir à la main

Refusent `curl` (403 / pas de réponse) : Volcani (`agri.gov.il` répond, `volcani.agri.gov.il` non),
UNAM (`unam.mx`, l'Instituto de Biología répond), University of Turin (`unito.it`, le DISAFA répond),
Texas A&M AgriLife (`aggie-horticulture`, `vfic`), UC Davis Plant Sciences, UAS Bangalore (406),
Dr YSP UHF (`https` muet, `http` redirige), CSK HPKV (`hillagric.ac.in`), ARC Égypte, EIAR
Éthiopie, IIVR Varanasi, COMAV (`comav.upv.es` muet, la page UPV répond), Brawijaya et Padjadjaran
(403), Instituto Tecnológico de Mérida, `openalex.org` (403 aux robots, API ouverte), Agriculture et Agroalimentaire Canada (pages de centres introuvables), Utah State Crop Physiology Lab (`cpl.usu.edu` muet), UC Davis Postharvest Center (403), New Mexico Chile Conference, University of Melbourne (403). Pour ceux-là
le lien va vers la page OpenAlex de l'institution ou vers l'entité mère. Les auteurs sans ORCID
(Palloix, Nowaczyk, B.-D. Kim, Sujiprihati, Schuster, Yoon, Fery, Matsunaga, Madhavi Reddy) sont
liés à leur page OpenAlex.

**Relancer les comptages.** `node scripts/openalex-capsicum-landscape.mjs` (cache dans
`tmp/research/openalex-cache/`, hors git ; OpenAlex limite les appels anonymes à un budget
quotidien remis à zéro à minuit UTC et à une requête par seconde pour les recherches booléennes
larges — le script s'arrête proprement et reprend là où il en était) et
`python scripts/pubmed-capsicum-authors.py` (cache `tmp/research/pubmed-cache/`).
