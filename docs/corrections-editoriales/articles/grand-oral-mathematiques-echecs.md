# grand-oral-mathematiques-echecs

## Corrections de la première passe

Corrigé : environ 10^8 suites à six demi-coups ; score attendu Elo ; coefficients K ; ReLU/softmax/tanh et distinction historique Stockfish 8/NNUE actuel. Plan de 22 minutes remplacé par un plan de 10 minutes ; les conseils généraux renvoient aux guides existants sans fusion. Sources ouvertes ajoutées : [Ministère](https://www.education.gouv.fr/reussir-au-lycee/baccalaureat-comment-se-passe-le-grand-oral-100028), [Shannon](https://www.computerhistory.org/chess/doc-431614f453dde/), [FIDE](https://handbook.fide.com/chapter/B022024), [Russell–Norvig](https://aima.cs.berkeley.edu/4th-ed/pdfs/newchap06.pdf), [Silver](https://arxiv.org/html/1712.01815v1), [Stockfish](https://github.com/official-stockfish/Stockfish), [Perft](https://www.chessprogramming.org/Perft_Results). Aucun marqueur ajouté.

## Contradictions finales

Pont Maths/NSI conservé ; statistiques d’ouverture désormais explicitement fictives, Italienne distinguée du début ouvert, aucune convergence des fréquences sans hypothèses. Fausse transitivité Elo, mesure universelle du niveau et soupçon automatique de triche retirés. Dix minutes et support autorisé alignés ; figure Elo à P(victoire) erronée retirée. Référence Russell–Norvig identifiée comme projet de chapitre.

## Contrôle du 29 novembre 2026

Comparaison des deux guides en ligne. Le [guide de mathématiques](https://blogdungaucher.com/fr/blog/grand-oral-maths-spe-echecs/) démontre l’insuffisance de l’espérance pour identifier trois probabilités. Le [guide transversal](https://blogdungaucher.com/fr/blog/grand-oral-mathematiques-echecs/) répète le principe Elo et cite une requête dont le calcul inclut les parties sans résultat. La révision donne une application distincte : le lecteur calcule puis vérifie le taux de victoire et le score moyen à partir du même échantillon.

Les interfaces de [ChessVox](https://chessvox.com/fr/tools/opening-explorer) et d’[AQChess](https://learn.aqchess.com/fr/explore) expliquent comment consulter les résultats par ouverture (texte visible consulté). Le guide complète cette approche avec une requête SQLite reproductible, le traitement des parties sans résultat et une comparaison de prévision et de score observé.

Vérifications de sources, le 29 novembre :

- [Spécification PGN](https://www.saremba.de/chessgml/standards/pgn/pgn-complete.htm), sections Result et marqueur de fin consultées dans le texte intégral. Le marqueur * s’applique aussi quand le résultat est inconnu.
- [SQLite](https://www.sqlite.org/lang_aggfunc.html), documentation des fonctions AVG et COUNT consultée. Test de la requête sur gains, nulles, défaites, marqueur * et valeur NULL. Elle renvoie dix résultats connus, 40 % de gains et 0,55 point par partie.
- [NetworkX](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.simple_paths.all_simple_paths.html), documentation et note sur la recherche en profondeur modifiée consultées. Le guide distingue l’ensemble des cases explorées et les cases du chemin courant.
- [Chess Programming Wiki](https://www.chessprogramming.org/Perft_Results), tableau de la position initiale consulté. Les cinq décomptes remplacent un tracé dont l’ordonnée ne respectait pas l’échelle logarithmique annoncée.
- [FIDE, article 9.6.2](https://rcc.fide.com/wp-content/uploads/2022/12/20230101Laws-of-Chess_final.pdf), extrait du règlement accessible ; tentative infructueuse sur la page du Handbook. La figure sur la détermination n’utilise plus les 50 coups comme règle de terminaison automatique.

La figure du cavalier d’origine répétait le nombre 13 et omettait 15. Le chemin de remplacement utilise exactement 25 cases distinctes. Les 24 sauts répondent tous à la condition (1, 2) sur les coordonnées d’un échiquier 5 × 5. Illustrations et mentions du document imprimable synchronisées avec le texte. Comptage brut hors frontmatter, code et rubriques compris : 5 459 mots séparés par des blancs avant et 5 770 après. Le contrôle sur le plan et le corps du texte n’a demandé aucune coupe de fond.

### Relecture du résumé vidéo

Les six scènes correspondent toujours aux parties du guide sur les liens entre matières, la combinatoire, le score attendu, le graphe du cavalier, les limites des modèles et le choix du plan. Les quatre intertitres nommés dans le storyboard sont conservés à l’identique. La requête et les figures corrigées n’apparaissent pas dans ces scènes.

| Article | Ancienne source | Source relue |
|---|---|---|
| `grand-oral-mathematiques-echecs` | `6fc6555fea1b3aba2b0dace62bbb2323b0814b2c09d289925cafdca4e1f45ebc` | `8b9d5637612dfd2c14f35676f7a791bee993216175f7a18edca1eb7f591c17c9` |
