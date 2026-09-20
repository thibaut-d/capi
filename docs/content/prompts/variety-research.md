# Prompt de recherche — fiche variété

Prompt utilisé par le propriétaire avec ChatGPT pour produire l'analyse sourcée d'une variété, puis
sa version consolidée. C'est la **source des données** d'une fiche ; le format cible dans l'app est
décrit dans [docs/content/variety-card-structure.md](../variety-card-structure.md). À terme, une
variante de ce prompt produira directement le JSON de la fiche.

Archivé le 2026-09-17, verbatim.

**Remplacé le 2026-09-20 par [variety-research-v2.md](variety-research-v2.md)** (modèle v4 : plus de
notes produites par l'agent, observations par axe, JSON des champs saisis). Conservé verbatim.

---

Effectue une recherche Internet approfondie sur :

[VARIÉTÉ]

Recoupe plusieurs sources fiables : obtenteur, organismes horticoles, universités, publications scientifiques et producteurs spécialisés sérieux.

Ne transforme pas une affirmation commerciale isolée en fait établi.

Lorsque les sources divergent, indique les valeurs trouvées puis retiens une fourchette raisonnable.

Sépare clairement :

- données documentées ;
- estimations horticoles ;
- évaluations sur 5.

IDENTITÉ

🧬 Espèce
🌍 Origine
👤 Créateur / sélectionneur
📜 Particularité ou histoire notable

ÉVALUATIONS /5

❤️ Goût
🌶️ Force Scoville
⚡ Rapidité / précocité
🌱 Facilité de culture
🧺 Productivité

Justifie brièvement chaque note.

MODES DE CULTURE /5

☀️ Été court extérieur

Climat tempéré, environ 4–5 mois favorables, sans serre.

La note mesure la probabilité d'obtenir une vraie récolte mûre avant l'automne.

🪟 Baie vitrée

Grande baie bien exposée, lumière naturelle uniquement.

PAS de LED. PAS de serre. PAS de véranda.

La note mesure la capacité à fleurir, nouer et mûrir une récolte derrière le vitrage.

Ne confonds jamais survie/hivernage et production.

✂️ Taillé court

Capacité à rester productif avec pincements, taille et conduite compacte.

💡 LED / tente

Cycle complet sous LED horticole correctement dimensionnée, température maîtrisée et espace vertical raisonnable.

Échelle :

⭐ 1/5 — très mauvais
⭐⭐ 2/5 — possible mais très limité
⭐⭐⭐ 3/5 — viable avec contraintes
⭐⭐⭐⭐ 4/5 — bien adapté
⭐⭐⭐⭐⭐ 5/5 — excellent

INFORMATIONS

🌿 Hauteur naturelle
⏱️ Maturation
🔥 Scoville
🌼 Autofertile / allogamie possible / auto-incompatible
🪴 Pot minimum pour produire correctement
🪴 Pot recommandé

Distingue bien pot MINIMUM et pot RECOMMANDÉ.

Signale lorsqu'un volume de pot est une estimation plutôt qu'une donnée publiée.

FRUIT

🎨 Couleur
📏 Taille
🔵 Forme
👃 Arômes
🔥 Type de brûlure
🍴 Usages

FORCES

4 à 6 maximum.

FAIBLESSES

4 à 6 maximum.

SORTIE FINALE POUR LA FICHE VISUELLE

Après l'analyse détaillée et sourcée, crée une seconde version intitulée :

DONNÉES VISUELLES CONSOLIDÉES

Cette version est destinée à une fiche mobile pour lecteur dyslexique.

Elle doit être EXTRÊMEMENT CONCISE.

Transforme les informations en mots-clés et microphrases.

Exemple :

❌ « Cette variété nécessite une longue saison chaude pour parvenir correctement à maturité. »

✅ « 🐌 Cycle long »

❌ « Elle produit correctement lorsqu'elle est cultivée sous éclairage artificiel. »

✅ « 💡 LED : excellent »

Conserve tous les CHIFFRES importants mais élimine les explications secondaires.

La version visuelle doit contenir seulement ce qu'un lecteur doit retenir en quelques secondes.
