# Traductions néerlandaises, lot 3, 1er janvier 2027

## Périmètre

Cinq articles publiés, les suivants du groupe B de `classement-traductions-nl-2027-01-01.md`, retraduits à partir du français corrigé après lecture intégrale des deux versions. Les écarts annoncés par le classement sont confirmés.

## Affirmations retirées

- **hyperfocus-schaken** : deux « régimes » cérébraux opposés, signatures neuronales, TDAH réduit à la dopamine et meilleur en blitz, mémoire exceptionnelle prêtée aux joueurs autistes, « une heure vaut trois heures », rappel toutes les 25 minutes, tableau attribuant un régime à chaque cadence.
- **concentratie-schaken** : attention entraînée « comme un muscle », seuil de 90 à 120 minutes, moitié du temps de jeu perdue (lecture erronée des 46,9 %), programme de 25 à 50 minutes, pauses toutes les 20 à 30 minutes, dégradation par le blitz. Ajouts : exercice corrigé jusqu'au mat 7...Pf3#, trois types d'erreurs à distinguer.
- **dopamine-en-schaken** : « même circuit qu'une pizza », pics de dopamine par coup, gaffe ou point Elo, classement neurochimique des jeux, sérotonine et statut, cortisol des champions, pause de 24 heures. Ajouts : modèle d'erreur de prédiction expliqué avec un calcul fictif, problèmes sans solution garantie.
- **schaken-en-kinderen** : âge idéal par tranches, théorie de l'esprit comme prérequis, calendrier sur six mois, bénéfices « documentés », dose de 1 à 2 heures. Le programme arménien était dit obligatoire dès la première année ; il couvre les années 2 à 4.
- **schaken-op-school** : effet global de 0,54 attribué à Sala et Gobet (2016), au lieu de 0,338 ; fonctions exécutives comme « bénéfice le plus solide » ; seuil de 25 à 30 heures ; « méthode russe » ; baisse de l'absentéisme en Arménie. Ajouts : essai EEF (100 écoles, 4 009 élèves, aucun gain détecté), expériences avec contrôles actifs.

## Référence erronée

Les articles enfants et école citaient « Dania et al. (2021), *Brain Sciences*, 11(10), 1330 » comme preuve d'un gain de mémoire de travail. Cette adresse bibliographique correspond en réalité à une étude sur la connectivité cérébrale pendant la rééducation de l'aphasie (Truzman et al., notice Europe PMC 34679395). La référence est retirée ; elle ne figure plus dans aucun contenu du dépôt, toutes langues confondues. L'existence d'une étude de Dania publiée ailleurs n'a pas été recherchée.

## Éléments conservés ou propres au néerlandais

- Adresses, `frSlug`, visibilité et textes alternatifs de couverture existants inchangés. Texte alternatif traduit du français ajouté aux quatre articles qui n'en avaient pas (tous sauf enfants).
- Hyperfocus : nouvelle sous-section sur Hupfeld et al. (2019) et Murray et al. (2005). Ces références figuraient déjà dans l'article, mais servaient à attribuer des profils de jeu. Le texte décrit ce que disent leurs résumés et leurs limites.
- Concentration : feuille de suivi des décrochages. La position du diagramme interactif est donnée pièce par pièce, car ce composant n'est chargé que sur les pages françaises.
- Dopamine : comparaison de deux soirées, avec et sans bouton de revanche.
- Enfants : exercice de la tour de a1 à d4, à la place de l'exercice équivalent du français (a1 à c3).
- Points essentiels placés dans le corps quand le français a des `keyTakeaways`.

## Liens affiliés retirés

Deux liens Amazon disparaissent avec les passages qui les portaient : un manuel pour enfants (article enfants) et *Bobby Fischer Teaches Chess* (article école). Le français corrigé n'en contient pas. À rétablir si le propriétaire le souhaite, sans promesse de résultat.

## Niveau d'accès aux sources

- Hupfeld et Murray : notices et résumés consultés sur Europe PMC le 1er janvier 2027. Textes intégraux non lus.
- Toutes les autres références sont reprises du français sans nouvelle lecture.

## Images et liens

Quatre schémas créés dans `public/images/nl/` pour l'article école, dérivés des SVG anglais, filigrane compris. Les quatre schémas de l'article dopamine ne sont plus affichés, comme en français ; les fichiers restent en place. Aucune vignette créée ou remplacée. Aucune ancre entrante ne visait ces cinq articles.

## Volumes du corps

| Article | NL avant / après | Évolution | FR |
| --- | ---: | ---: | ---: |
| hyperfocus-schaken | 2295 / 1899 | -17 % | 1610 |
| concentratie-schaken | 1647 / 2391 | +45 % | 2113 |
| dopamine-en-schaken | 1608 / 1818 | +13 % | 1624 |
| schaken-en-kinderen | 1599 / 1917 | +20 % | 1824 |
| schaken-op-school | 1656 / 1789 | +8 % | 1754 |

Hors métadonnées, adresses et descriptions d'images.

**Justification de la baisse de l'article hyperfocus.** Les passages retirés sont les signatures neuronales, les profils TDAH et autisme et les prescriptions par cadence, que les sources ne soutiennent pas. Les deux études citées à tort ont été gardées et expliquées correctement. L'article reste plus développé que le français.

## Contrôles

- Adresses externes identiques à celles du français, plus les deux références propres à l'article hyperfocus ; nombres comparés un à un, écarts dus à l'écriture (4.009), à la notation, aux points essentiels et aux sections néerlandaises.
- Suite de coups et mat 7...Pf3# vérifiés avec `chess.js` ; la position obtenue est celle du diagramme français.
- Quatre schémas relus visuellement, sans débordement constaté ; le bas des deux derniers était hors de la capture.
- `npm run build` : réussi, aucun lien interne mort (676 pages).
- `astro check` : aucune erreur, aucun avertissement.
- `npm test` sous Windows : les 12 échecs déjà connus, aucun autre.
- `npm run check:languages` : passe avec les séparateurs de chemin normalisés ; la version du dépôt échoue sous Windows.

## Reste à faire

- 21 articles du groupe B, en commençant par `schaken-in-de-gevangenis` et `schaken-en-handicap`, puis le groupe C.
- Comparer les articles du groupe D avant parution ; le premier, `schaken-versus-muziek`, est programmé le 4 janvier 2027.
- Le slug fautif `aangeleerde-hulpeloosheid-schaken` reste présent dans `zelfvervullende-profetie-schaken` (2 février 2027) et `sociale-vergelijking-schaken` (16 février 2027).
- Relecture par un locuteur néerlandais non faite.
