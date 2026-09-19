# Veille piment — qui surveiller, où, et comment

Établi le 2026-09-19. Le guide se construit une fois ; l'application devra vivre. Ce document dit
**chez qui regarder** pour qu'une règle du moteur, une fiche variété ou une page du guide ne
vieillisse pas sans qu'on le sache : les requêtes à sauvegarder, les laboratoires et les personnes,
les entreprises, les congrès, les créateurs — chacun avec son canal (flux, API, page, alerte).
Il s'appuie sur trois inventaires déjà faits : les [institutions et auteurs](research-institutions-catalogue.md)
(bibliométrie), le [catalogue de sources](sources-catalogue.md) (sites de référence) et le
[catalogue des créateurs](creators-catalogue.md) (chaînes, blogs, forums).

**Outil.** `node scripts/veille-piment.mjs [jours]` imprime un digest markdown de ce qui est paru
depuis N jours : PubMed (requête ci-dessous), Crossref (revues non indexées par PubMed), bioRxiv
(prépublications, catégorie *plant biology*), puis les flux RSS des revues, blogs et chaînes YouTube
listés plus bas. Sans clé ni dépendance ; ≈ 2 minutes pour 30 jours. Testé le 2026-09-19 : 50
notices PubMed, 59 articles Crossref, 1 prépublication (un spray d'ARN double brin qui éteint VAMT
et pousse le habanero vers les capsinoïdes), 50 vidéos et billets.

**Rythme proposé.** Mensuel pour les publications (le digest), trimestriel pour les entreprises et
les congrès, annuel pour refaire la bibliométrie (`scripts/openalex-capsicum-landscape.mjs`).
Chaque trouvaille suit ensuite la règle habituelle : URL ouverte, droits notés, placement dans
`sources/guide/**/sources.md`.

Chaque URL ci-dessous a été ouverte par `curl` le 2026-09-19 ; celles qui refusent les robots sont
marquées « à la main ».

## 1. Requêtes à sauvegarder (publications)

| Où | Requête ou flux | Comment s'abonner |
| --- | --- | --- |
| [PubMed](https://pubmed.ncbi.nlm.nih.gov/?term=capsicum%5Btiab%5D&sort=date) | `(Capsicum[tiab] OR Capsicum[MeSH] OR "chili pepper"[tiab] OR "chile pepper"[tiab] OR "chilli pepper"[tiab] OR "hot pepper"[tiab] OR "bell pepper"[tiab] OR "sweet pepper"[tiab] OR capsaicinoid*[tiab]) NOT (rat[tiab] OR mice[tiab] OR TRPV1[tiab] OR patients[tiab])` — la clause NOT écarte la pharmacologie ; ≈ 50 notices par mois | bouton « Create alert » ou « Create RSS » sur la page de résultats (compte NCBI gratuit) ; ou le script |
| PubMed, par personne | `Kang BC[au] AND capsicum` — même forme pour chaque nom du § 2 | idem |
| [Crossref](https://api.crossref.org/works?query.bibliographic=capsicum&filter=from-pub-date:2026-09-01&rows=1) | `query.bibliographic=capsicum pepper` + `filter=from-pub-date:AAAA-MM-JJ,type:journal-article`, titre filtré ensuite sur les mots-clés | API seulement (le script) ; couvre Scientia Horticulturae, HortScience, Acta Horticulturae, revues locales |
| [OpenAlex](https://openalex.org/) | `filter=title_and_abstract.search:capsicum OR "chili pepper" …,from_publication_date:AAAA-MM-JJ` ; par auteur : `authorships.author.id:A5078391644` | API, budget quotidien anonyme (voir le catalogue des institutions, § 6) ; site web fermé aux robots |
| [Europe PMC](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=capsicum%20AND%20FIRST_PDATE:%5B2026-09-01%20TO%202026-09-19%5D&format=json&pageSize=1) | `capsicum AND FIRST_PDATE:[AAAA-MM-JJ TO AAAA-MM-JJ]` (ajouter `AND SRC:PPR` pour les prépublications seules) | API JSON ; le site refuse les robots |
| [bioRxiv](https://api.biorxiv.org/details/biorxiv/2026-09-01/2026-09-19/0/json?category=plant_biology) | intervalle de dates + `category=plant_biology`, puis mots-clés sur titre et résumé | API (le script) ; pas de recherche par mot-clé côté serveur |
| Google Scholar | alertes sur `capsicum` + chaque nom du § 2 (« Kang BC », « Barchenger », « Lefebvre V pepper ») | à la main, compte Google ; pas d'API |
| [Springer — recherche RSS](https://link.springer.com/search.rss?query=capsicum) | flux de la recherche « capsicum » (Euphytica, TAG, Planta, Plant Cell Rep., BMC) | RSS |
| [Scientia Horticulturae](https://rss.sciencedirect.com/publication/science/03044238) | flux de la revue, filtré sur les mots-clés par le script | RSS |
| [Frontiers in Plant Science](https://www.frontiersin.org/journals/plant-science/rss) · [PhytoKeys](https://phytokeys.pensoft.net/rss/) · [Nature — plant sciences](https://www.nature.com/subjects/plant-sciences.rss) | flux de revue, filtrés sur les mots-clés | RSS |
| HortScience, Plants, Horticulturae, Agronomy, IJMS | pas de flux ouvert aux robots (ASHS renvoie une page HTML, MDPI 403) : passer par PubMed et Crossref, qui les indexent | — |

Mots-clés à ne jamais utiliser seuls : *pepper* (poivre, *Piper*), *chile* (le pays), *capsaicin*
(pharmacologie du récepteur TRPV1 — des milliers de notices sans rapport avec la culture).

## 2. Laboratoires et personnes à suivre

Vingt-cinq noms, choisis pour couvrir chaque famille de pages du guide, avec le canal le plus sûr.
Les détails (travaux, ORCID, institution) sont au [catalogue des institutions](research-institutions-catalogue.md).

| Pour quelles pages | Qui | Canal |
| --- | --- | --- |
| Génome, piquant, tolérance au froid, *speed breeding* | Byoung-Cheorl Kang, Joung-Ho Lee, Koeun Han — Seoul National University | PubMed `Kang BC[au] AND capsicum` ; [ORCID](https://orcid.org/0000-0002-7606-7258) |
| Sélection, Scoville, Phytophthora, fiches de vulgarisation | Paul Bosland, Dennis Lozada, Stephanie Walker, Soum Sanogo — [NMSU Chile Pepper Institute](https://cpi.nmsu.edu/) | page du CPI ; PubMed `Lozada DN[au]` ; [programme de sélection](https://chilebreeding.nmsu.edu/) |
| Sélection tropicale, chaleur, virus, collection mondiale | Derek Barchenger, Lawrence Kenyon — [World Vegetable Center](https://www.worldveg.org/) | [newsroom WorldVeg](https://www.worldveg.org/newsroom/) ; PubMed `Barchenger DW[au]` |
| Chute des fleurs, charge en fruits, lumière et serre | Ep Heuvelink, Leo Marcelis, Arnaud Bovy, Yury Tikunov, Lotte Caarls, Yuling Bai — [Wageningen](https://www.wur.nl/en/chair-groups/horticulture-and-product-physiology-group) | PubMed `Marcelis LFM[au]` ; [Plant Breeding WUR](https://www.plantbreeding.wur.nl/) ; actes EUCARPIA |
| Résistances, virus, Espelette, collection française | Véronique Lefebvre, Benoît Moury — [INRAE GAFL](https://gafl.paca.hub.inrae.fr/) et [Pathologie végétale](https://pathologie-vegetale.paca.hub.inrae.fr/) | [actualités INRAE](https://www.inrae.fr/actualites) (à filtrer) ; PubMed `Lefebvre V[au] AND capsicum` |
| Nouaison sous chaleur, éthylène, post-récolte, craquellement, froid après récolte | Benjamin Aloni, Elazar Fallik, Hagai Cohen, Alexander Goldshmidt, Ilan Paran — [ARO Volcani](https://www.agri.gov.il/en/) | PubMed `Fallik E[au]` ; `Cohen H[au] AND capsicum` |
| LED, lumière verte, éclairage continu du poivron | Xiuming Hao, Jason Lanoue — Agriculture et Agroalimentaire Canada, Harrow | PubMed `Lanoue J[au] AND pepper` (le site AAFC est introuvable) |
| Physiologie du poivron sous serre, CO₂, lumière | Zhong-Hua Chen, Oula Ghannoum, David Tissue, Christopher Cazzonelli — [Western Sydney University](https://www.westernsydney.edu.au/) | PubMed `Chen ZH[au] AND capsicum` |
| Hydroponie, solution nutritive | Dimitrios Savvas, Georgia Ntatsi — [Agricultural University of Athens](https://www2.aua.gr/en) | PubMed `Ntatsi G[au]` |
| Charge en fruits, lumière, chute des fleurs | Maryam Haghighi — [Isfahan University of Technology](https://iut.ac.ir/) | PubMed `Haghighi M[au] AND capsicum` |
| Variétés méditerranéennes, bio, déficit hydrique, population MAGIC | Adrián Rodríguez-Burruezo, Ana Fita, Jaime Prohens — [UPV-COMAV](https://www.upv.es/entidades/COMAV/) | PubMed `Rodriguez-Burruezo A[au]` |
| Diversité, génome, stress thermique | Lorenzo Barchi, Ezio Portis, Alberto Acquadro — [Turin DISAFA](https://www.disafa.unito.it/) ; Pasquale Tripodi, Laura Toppino — [CREA](https://www.crea.gov.it/) | PubMed `Tripodi P[au]` ; `Barchi L[au]` |
| Couleur et maturation du fruit, sélection chinoise | Xuexiao Zou, Zhoubin Liu, Lijun Ou — [Hunan Agricultural University](https://www.hunau.edu.cn/) | PubMed `Zou X[au] AND capsicum` |
| Stress thermique et froid (mécanismes) | Zhen-Hui Gong — [Northwest A&F](https://nwafu.edu.cn/) ; Sung Chul Lee — [Chung-Ang](https://www.cau.ac.kr/) | PubMed `Gong ZH[au]` ; `Lee SC[au] AND pepper` |
| Génétique japonaise : bégomovirus, piments doux, fruits sans graines, nouaison sous chaleur | Sota Koeda, Akira Yamazaki — [Kindai](https://www.kindai.ac.jp/) ; Yoshiyuki Tanaka — [Kyoto](https://www.kyoto-u.ac.jp/) ; Kenichi Matsushima — [Shinshu](https://www.shinshu-u.ac.jp/) | PubMed `Koeda S[au]` ; `Tanaka Y[au] AND capsicum` ; `Matsushima K[au] AND capsicum` |
| Variétés brésiliennes, *baccatum*, ornementaux en pot | Rosana Rodrigues — [UENF](https://www.uenf.br/) ; Francisco Reifschneider — [Embrapa](https://www.embrapa.br/web/hortalicas/pimenta) | [actualités Embrapa Hortaliças](https://www.embrapa.br/web/hortalicas/noticias) ; PubMed `Rodrigues R[au] AND capsicum` |
| Habanero, agronomie mexicaine, biosynthèse des capsaïcinoïdes | Neftalí Ochoa-Alejo — [CINVESTAV Irapuato](https://cinvestav.mx/irapuato) ; Nancy Santana-Buzzy — [CICY](https://www.cicy.mx/) | PubMed `Ochoa-Alejo N[au]` |
| Anthracnose, piquant × eau | Orarat Mongkolporn — [Kasetsart](https://www.ku.ac.th/) ; Suchila Techawongstien — [Khon Kaen](https://www.kku.ac.th/) | PubMed `Mongkolporn O[au]` |
| Leaf curl, chaleur, sélection indienne | Manisha Mangal, Bikash Mandal — [IARI](https://www.iari.res.in/) ; Naresh Ponnam — [IIHR](https://iihr.res.in/) | PubMed `Mangal M[au] AND chilli` |
| Piment en climat équatorial | Muhamad Syukur, Awang Maharijaya — [IPB University](https://www.ipb.ac.id) | PubMed `Syukur M[au]` (peu indexé : Crossref) |
| Taxonomie, espèces sauvages | Gloria Barboza, Carolina Carrizo García — [IMBIV](https://imbiv.conicet.unc.edu.ar/) | [PhytoKeys RSS](https://phytokeys.pensoft.net/rss/) ; PubMed `Barboza GE[au]` |
| Écologie du piquant, domestication | Joshua Tewksbury ; Katherine Chiou ([Alabama](https://www.ua.edu/)) ; Kraig Kraft | PubMed `Tewksbury JJ[au]` ; `Chiou KL[au]` |
| Ressources génétiques | Robert Jarret — [USDA-ARS Griffin](https://www.ars.usda.gov/southeast-area/griffin-ga/pgrcu/) ; [IPK](https://www.ipk-gatersleben.de/) ; projet [G2P-SOL](https://www.g2p-sol.eu/) | GRIN-Global ; PubMed `Jarret RL[au]` |
| Hongrie, Bulgarie (paprika, kapia, résistances) | Gábor Csilléry, Csaba Szamosi — [MATE](https://www.mate.hu/) ; Velichka Todorova — [Maritsa](https://izk-maritsa.org/) | actes EUCARPIA ; PubMed `Todorova V[au]` |
| Métabolites sous LED / UV | Anika Wiese-Klinkenberg, Franziska Genzel — [Forschungszentrum Jülich](https://www.fz-juelich.de/) | PubMed `Wiese-Klinkenberg A[au]` |

## 3. Entreprises

Elles publient peu d'articles mais créent les variétés, financent les congrès et annoncent les
résistances : la veille se fait sur leurs communiqués et leurs catalogues. Beaucoup de sites
refusent les robots (403) — à ouvrir à la main, une fois par trimestre.

### 3.1 Obtenteurs (ceux qui siègent au comité EUCARPIA 2026 en tête)

| Entreprise | Pays | Ce qu'elle publie sur le piment | Canal |
| --- | --- | --- | --- |
| [Enza Zaden](https://www.enzazaden.com/) (sponsor or EUCARPIA 2026) | NL | poivrons et piments pour serre, résistances (Tm, TSWV, oïdium), variétés « snack » | [actualités](https://www.enzazaden.com/news-and-events/news) ; [site fr](https://www.enzazaden.com/fr) |
| Rijk Zwaan (sponsor argent) | NL | poivron de serre, blocky, résistances | `rijkzwaan.com` — à la main (403) |
| Limagrain — [HM Clause](https://www.hmclause.com/), [Vilmorin-Mikado](https://www.vilmorinmikado.com/) (sponsor argent) | FR | piments doux et forts, Espelette-type, poivrons de plein champ | pages d'accueil ; catalogue à la main |
| Syngenta Vegetable Seeds (sponsor argent) | CH | poivrons, piments, porte-greffes | `syngenta.com` — à la main (403) |
| Bayer Vegetable Seeds — Seminis, De Ruiter (sponsor bronze) | US / NL | poivrons blocky de serre, jalapeños industriels | `vegetables.bayer.com` — à la main (403) |
| [BASF \| Nunhems](https://www.nunhems.com/fr/fr) | NL | poivrons, piments ; « plusieurs fleurs par nœud » (EUCARPIA 2026, +15-25 %) | page fr ; catalogue à la main |
| [Takii](https://takii.eu/) (sponsor bronze) | JP | piments doux japonais, poivrons | site européen |
| [Sakata](https://www.sakata.com/) | JP / US | poivrons, piments d'ornement | site ; [sakata-seed.com](https://sakata-seed.com/) |
| [East-West Seed](https://www.eastwestseed.com/) | TH / PH | piments tropicaux (*cabai*, *prik*), petits producteurs d'Asie | site |
| [Namdhari Seeds](https://www.namdhariseeds.com/) | IN | piments indiens, hybrides | site |
| [Semillas Fitó](https://www.fitoseeds.com/es-es/) | ES | poivrons Lamuyo, italiens, padrón | site |
| [Hazera](https://www.hazera.com/crops/) | IL / NL | poivrons blocky, résistances | page cultures |
| [Known-You Seed](https://www.knownyou.com/) | TW | piments et poivrons tropicaux | site |
| [Bejo](https://www.bejo.com/) | NL | peu de piment (à surveiller pour le bio) | site |

### 3.2 Industrie du piquant et de l'extraction

| Entreprise | Ce qu'elle publie | Canal |
| --- | --- | --- |
| [Kalsec](https://www.kalsec.com/) (Michigan) | oléorésines de Capsicum, dosage des capsaïcinoïdes, couleur (extrait de paprika) | site (blog en redirection) |
| [McCormick Science Institute](https://www.mccormickscienceinstitute.com/) | revues sur les épices, dont capsaïcine et santé | [ressources](https://www.mccormickscienceinstitute.com/resources) |
| [Chile Pepper Institute (NMSU)](https://cpi.nmsu.edu/) | à la fois université et interface de la filière du Nouveau-Mexique (New Mexico Chile Conference, sauces, certification) | page (pas de flux) |

### 3.3 Semenciers spécialistes qui publient (catalogues, fiches, vidéos)

Ceux dont le catalogue vaut documentation, déjà dans le [catalogue de sources](sources-catalogue.md)
ou celui des [créateurs](creators-catalogue.md) : [Fatalii Seeds](https://fataliiseeds.net/) et
[fatalii.net](https://fatalii.net/) (Finlande — culture intérieure, bonchi), [Tummelsta Chili](https://tummelstachili.com/)
(Suède), [Pepper Joe](https://pepperjoe.com/) (US), [The Hippy Seed Company](https://thehippyseedcompany.com/)
(Australie), [South Devon Chilli Farm](https://southdevonchillifarm.co.uk/) et [Chillis Galore](https://www.chillisgalore.co.uk/)
(Royaume-Uni), [Pepperseeds.eu](https://www.pepperseeds.eu/), [Pepperworld](https://pepperworld.com/)
et [Chili-Pepper.de](https://chili-pepper.de/) (Allemagne), Semillas La Palma (Espagne — site
muet le 2026-09-19, chaîne YouTube active). Canal : leurs chaînes (§ 5) ou la page « nouveautés »
du catalogue en début d'année.

### 3.4 Presse professionnelle

[HortiDaily — rubrique poivrons](https://www.hortidaily.com/sector/2/peppers/) (quotidien, serre,
variétés, marchés ; pas de flux), [FreshPlaza](https://www.freshplaza.com/europe/),
[Growing Produce](https://www.growingproduce.com/), [Réussir Fruits & Légumes](https://www.reussir.fr/fruits-legumes/)
(France), [agrarheute](https://www.agrarheute.com/) (Allemagne). Greenhouse Canada et Vegetable
Growers News refusent les robots.

## 4. Congrès et calendrier

| Rendez-vous | Rythme | Prochain | Ce qu'on y lit |
| --- | --- | --- | --- |
| [EUCARPIA Capsicum & Eggplant](https://www.eucarpia.eu/vegetables) | tous les 3-4 ans | 19e : Wageningen, 20-23 septembre 2026 ([site](https://event.wur.nl/eucarpia2026/home)) ; le suivant vers 2029-2030 | livre des résumés (dépouillé au catalogue des institutions, § 3.8) ; actes en ligne 2000-2023 |
| [International Pepper Conference](https://www.worldveg.org/pepper-conference/) | ≈ annuel à bisannuel | 27e : Bangkok, 19-22 janvier 2026 ; suivant à guetter sur le site WorldVeg | programme, équipes nord-américaines et asiatiques |
| [ISHS — symposia](https://ishs.org/symposium/) | continu | filtrer « Solanaceae », « protected cultivation », « postharvest » | Acta Horticulturae |
| New Mexico Chile Conference ([CPI](https://cpi.nmsu.edu/)) | annuel, hiver, Las Cruces | site de la conférence injoignable ; passer par le CPI | filière, variétés NuMex |
| Solanaceae / SOL Genomics ([solgenomics.net](https://solgenomics.net/)) | annuel | annonce sur le site | génomes, outils |

## 5. Créateurs et communautés (flux exploitables)

Le [catalogue des créateurs](creators-catalogue.md) classe 45 chaînes et sites ; voici ceux qui ont
un **flux** que le script lit (YouTube : `https://www.youtube.com/feeds/videos.xml?channel_id=…`,
identifiants relevés le 2026-09-19 par `scripts/yt-channel.sh`).

| Qui | Flux |
| --- | --- |
| Pepper Geek — [blog](https://peppergeek.com/feed/) | YouTube `UCG-J2_z3TY01ccmS9bOkW8Q` |
| ChilliChump — [blog](https://chillichump.com/feed/) | YouTube `UC4DkhcEize6uISv9xeTsNaA` |
| Khang Starr | `UCY4xCRgQSOv73U1j1NcAvrA` |
| Peter Stanley (Pepper Info) | `UC1Q982V20QQWVpl7joczn6A` |
| 7 Pot Club | `UCU4vyHQ7cVAmTj-fP1vM0lA` |
| Clifton Chilli Club | `UCLWnwhh5RzXEF36w4354Bsw` |
| The Hippy Seed Company | `UCNeV5BiFJPEYiLci3GuwbvQ` |
| Chilihead77 | `UCdwlN-lbeRFM_1Zzsqa01zg` |
| Chili Pepper Madness | `UC2VP-UJuszHFPnTYa7BsSqA` |
| Refining Fire Chiles | `UC6-6i5XaoFjqVWjYavsJTig` |
| Semillas La Palma | `UCE8oaFp0UlS6FEEhKrPVPQQ` |
| Passion Piment (fr) | `UCmDmFSw0PblQ-9zPMfMm9xw` |
| Chilli Brothers Pimentas (pt) | `UC20waKElAWpoPMYIJA52gEQ` |
| Chili Klaus (dk) | `UCj1lgD9Xs3HBN-KxRnuZ4YQ` |
| South Devon Chilli Farm | `UCk8Q05s9XlEPRpGYJBKQXew` |
| Sea Spring Seeds | `UCfZtoYQwmLpJ3k6BYVH4aFw` |
| Jimmy Pickles Pepper Channel | `UCsVDr1rbs1_c03zh_R_lQgw` |

Forums sans flux, à ouvrir à la main : [thehotpepper.com](https://thehotpepper.com/) (le forum
historique, sélection amateur, super-hots), r/HotPeppers et r/pepperbreeding (Reddit refuse les
robots), Chilifoorumi (Finlande), forums allemands. Les passionnés vont vite mais restent de grade E :
une hypothèse à recouper, jamais une règle.

## 6. Ce qui manque encore

- Les alertes Google Scholar et PubMed sont à créer à la main avec un compte : le script ne les
  remplace que si on le lance.
- Les entreprises fermées aux robots (Rijk Zwaan, Syngenta, Bayer) n'ont pas été lues : un passage
  manuel par trimestre suffit.
- Aucune veille sur les brevets (Espacenet, classe A01H sur Capsicum) : utile si l'application
  décrit des résistances ou des types de fruits protégés — à ajouter si le besoin apparaît.
- La littérature chinoise (CNKI), coréenne (KCI) et indonésienne (Garuda) reste hors de portée
  des requêtes ci-dessus.
