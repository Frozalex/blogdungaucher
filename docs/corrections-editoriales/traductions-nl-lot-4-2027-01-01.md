# Traductions néerlandaises, lot 4, 1er janvier 2027

## Périmètre

Cinq articles publiés, les suivants du groupe B de `classement-traductions-nl-2027-01-01.md`, retraduits à partir du français corrigé après lecture intégrale des deux versions. Les écarts annoncés par le classement sont confirmés.

## Affirmations retirées

- **schaken-in-de-gevangenis** : scène de prison londonienne présentée comme réelle, profil cognitif des personnes détenues, récidive qui « commence dans la tête », « 43 % de risque en moins » attribué à l'éducation puis rapproché des échecs, 25 à 40 % de TDAH non diagnostiqué en prison, profils « inadaptés » au jeu, absence de programme national aux Pays-Bas et en Belgique affirmée sans source. Les passages sur Change Through Chess, San Quentin et Rikers Island sont retirés : le français ne les reprend pas et les effets annoncés n'y étaient pas sourcés.
- **schaken-en-handicap** : compensation cérébrale, études de 2015 (156 élèves) et de 2019 (mémoire) sans auteur ni titre, échiquier comme refuge pour les personnes autistes, compatibilité complète de Chess.com et Lichess avec les aides techniques, progrès en 3 à 6 mois, témoignage anonyme de Barcelone.
- **woede-ragequit-schaken** : trajets de 12 et 40 ms, « détournement » par l'amygdale, fenêtre de 90 secondes, injustice et douleur physique, profil du joueur à risque, règle des 5 minutes.
- **stress-toernooi-schaken** : seuil optimal de cortisol et courbe en U, liste automatique d'erreurs, étude de 2019 sur 287 joueurs et méta-analyse de 2017 sur 38 études sans auteur ni titre, baisse du cortisol en 3 à 5 minutes, effet de l'expérience « à enjeu égal », anecdotes de champions.
- **lichaam-en-schaken** : 560 calories en deux heures (Antipov), explication des 6 000 calories par le stress, perte de poids de Karpov comme preuve, erreurs concentrées en fin de partie, condition physique convertie en points Elo. Ajout : mesures de Troubat (20 hommes, 138 kcal au total).

## Affirmations sur des personnes réelles

L'article handicap affirmait que Dariusz Świercz jouait avec une paralysie partielle et que Karpov avait perdu contre le champion du monde des joueurs aveugles. L'article stress prêtait à Carlsen, Kasparov et Anand des malaises ou des nuits blanches. Aucune de ces affirmations n'avait de source ; elles sont retirées et n'ont pas fait l'objet d'une recherche.

## Éléments conservés ou propres au néerlandais

- Adresses, `frSlug`, visibilité et textes alternatifs de couverture existants inchangés. Texte alternatif traduit du français ajouté aux trois articles qui n'en avaient pas (prison, handicap, corps).
- Ragequit : titre, extrait et métadonnées conservés, car ils répondent déjà à la question de recherche sans promesse. Les deux premières sections et « ce que l'adversaire remarque » sont gardées.
- Handicap : extrait, métadonnées, introduction pratique et visite de la salle depuis l'entrée conservés ; titre remplacé, car il affirmait que l'échiquier efface les limites.
- Stress : attente de l'appariement. Corps : essai de la chaise de tournoi.
- Prison, ajouts néerlandais : exemple chiffré fictif distinguant rapport de cotes et points de pourcentage ; phrase précisant qu'aucune source n'a été examinée pour les Pays-Bas et la Belgique.
- Corps, ajout néerlandais : une phrase de mise en garde sur les récits du match Karpov-Kasparov de 1984-1985.
- Points essentiels placés dans le corps quand le français a des `keyTakeaways`.

## Niveau d'accès aux sources

Toutes les références sont reprises du français corrigé. Aucune n'a été ajoutée ni relue pour ce lot. Le lien Wikipédia sur le ragequit figurait déjà dans la version néerlandaise.

## Images et liens

Six schémas créés dans `public/images/nl/` à partir des SVG anglais : quatre pour la prison, avec leur filigrane, et deux pour le stress, qui n'en ont pas dans les autres langues. Aucune vignette créée ou remplacée. Les articles stress et corps se renvoyaient l'un à l'autre par des ancres vers des sections supprimées ; les liens visent désormais les articles.

## Volumes du corps

| Article | NL avant / après | Évolution | FR |
| --- | ---: | ---: | ---: |
| schaken-in-de-gevangenis | 1728 / 2302 | +33 % | 2169 |
| schaken-en-handicap | 1621 / 2106 | +30 % | 1634 |
| woede-ragequit-schaken | 1618 / 1911 | +18 % | 1624 |
| stress-toernooi-schaken | 1631 / 1955 | +20 % | 1640 |
| lichaam-en-schaken | 1641 / 1758 | +7 % | 1625 |

Hors métadonnées, adresses et descriptions d'images. Aucune baisse.

## Contrôles

- Adresses externes identiques à celles du français, plus le lien Wikipédia conservé dans l'article ragequit ; nombres comparés un à un, écarts dus à l'écriture (6.000), aux points essentiels et aux ajouts néerlandais signalés ci-dessus.
- Mat 4.Dxf7 de l'article prison vérifié avec `chess.js`.
- Six schémas relus visuellement en entier, sans débordement.
- `npm run build` : réussi, aucun lien interne mort (676 pages).
- `astro check` : aucune erreur, aucun avertissement.
- `npm test` sous Windows : les 12 échecs déjà connus, aucun autre.
- `npm run check:languages` : passe avec les séparateurs de chemin normalisés ; la version du dépôt échoue sous Windows.

## Reste à faire

- 16 articles du groupe B, en commençant par `genetica-schaaktalent` et `schaken-vs-videogames-brein`, puis le groupe C.
- Comparer les articles du groupe D avant parution ; le premier, `schaken-versus-muziek`, est programmé le 4 janvier 2027.
- Le slug fautif `aangeleerde-hulpeloosheid-schaken` reste présent dans `zelfvervullende-profetie-schaken` (2 février 2027) et `sociale-vergelijking-schaken` (16 février 2027).
- Relecture par un locuteur néerlandais non faite.
