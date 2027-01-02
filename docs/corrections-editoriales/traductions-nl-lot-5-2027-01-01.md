# Traductions néerlandaises, lot 5, 1er janvier 2027

## Périmètre

Les cinq traductions du groupe D programmées en janvier 2027, comparées au français après lecture intégrale des deux versions. Quatre sont retraduites ; la cinquième, sur le conformisme, suivait déjà le français et n'a reçu que des corrections ciblées.

| Article | Parution | Traitement |
| --- | --- | --- |
| schaken-versus-muziek | 4 janvier | retraduit |
| ankervooroordeel-schaken | 5 janvier | retraduit, lien mort supprimé |
| conformisme-schaken | 12 janvier | corrections ciblées |
| keuzeparadox-schaken | 19 janvier | retraduit, liens morts supprimés |
| operante-conditionering-schaken | 26 janvier | retraduit |

## Liens morts qui auraient bloqué le build

- `ankervooroordeel-schaken` pointait vers `gehoorzaamheid-aan-autoriteit-schaken`, qui n'existe pas (l'adresse réelle est `gehoorzaamheid-aan-autoriteit-bij-schaken`).
- `keuzeparadox-schaken` pointait vers quatre adresses inexistantes : `survivorship-bias-schaken`, `psychologie-overtuiging-schaken`, `40-40-20-regel-schaken` et `moet-je-openingen-studeren`.
- Les articles conformisme et conditionnement renvoyaient vers les pages françaises ; ils visent désormais les traductions néerlandaises.

`scripts/check-dead-links.mjs` arrête le build dès qu'une page publiée contient un tel lien. Tant que cette branche n'est pas intégrée, la version de `main` garde ces liens.

## Affirmations retirées

- **schaken-versus-muziek** : classement anatomique des deux activités, corps calleux et cortex auditif, hémisphères droit et gauche chez les joueurs, « économie » neuronale, âge de début, effet Mozart, compétences psychologiques réservées à l'une des activités, anecdotes sur Smyslov, Taimanov et Tal.
- **ankervooroordeel-schaken** : médianes de 25 et 45 présentées comme des moyennes ; moteur décrit comme toujours exact et donc plus « contaminant » ; souvenir réécrit automatiquement ; probabilité de gain confondue avec le score attendu.
- **keuzeparadox-schaken** : « l'effet n'existe pas », conditions de la surcharge « presque parfaitement réunies » aux échecs, expérience « remise à zéro » à chaque changement, règle des 100 parties.
- **operante-conditionering-schaken** : blitz comme ratio variable « presque parfait », défaite qui « rapproche statistiquement » de la victoire, joueur façonné vers les pièges, seuil de dix secondes, comparaison avec les machines à sous.

## Éléments conservés ou propres au néerlandais

- Adresses, `frSlug`, visibilité et textes alternatifs de couverture inchangés.
- Musique : exercice de reprise à l'oreille et sur l'échiquier. La sous-section du deuxième jour est fondue avec le passage français équivalent, pour éviter la répétition.
- Ancrage : réplication de l'effet (Klein et al., 2014), limitée à ce que dit le résumé. Score attendu de 0,24 pour 200 points d'écart, recalculé avec la formule Elo.
- Choix : expérience des confitures (Iyengar et Lepper, 2000) et facteurs de Chernev et al. (2015), limités aux résumés. Les pourcentages d'achat de l'ancien texte, absents du résumé, ne sont pas repris.
- Conditionnement : exemple de l'entraîneur et des jetons, désormais signalé comme fictif ; calcul fictif sur une série de quatre parties sans victoire.
- Conformisme : le passage isolé après la conclusion devient une section sur le second vote, complétée par le français.

## Niveau d'accès aux sources

- Iyengar et Lepper (2000) : notice et résumé sur Europe PMC. Klein et al. (2014) et Chernev et al. (2015) : notices et résumés sur Crossref. Consultés le 1er janvier 2027, textes intégraux non lus.
- Toutes les autres références sont reprises du français sans nouvelle lecture.

## Images

Les cinq articles français n'utilisent aucun schéma. Aucune image créée ou remplacée.

## Volumes du corps

| Article | NL avant / après | Évolution | FR |
| --- | ---: | ---: | ---: |
| schaken-versus-muziek | 1659 / 1778 | +7 % | 1611 |
| ankervooroordeel-schaken | 1722 / 1820 | +6 % | 1607 |
| conformisme-schaken | 1615 / 1666 | +3 % | 1632 |
| keuzeparadox-schaken | 1620 / 1821 | +12 % | 1647 |
| operante-conditionering-schaken | 1611 / 1990 | +24 % | 1669 |

Hors métadonnées, adresses et descriptions d'images. Aucune baisse.

## Contrôles

- `npm run build` : réussi, 676 pages, 38 198 liens internes, aucun lien mort. Les cinq articles n'y figurent pas encore, leur date n'étant pas atteinte.
- Build simulé au 31 janvier 2027, hors du dépôt, avec `finalize-public-navigation.mjs` : 715 pages, 40 635 liens, aucun lien mort ; les cinq pages néerlandaises sont bien produites.
- `astro check` : 0 erreur, 0 avertissement.
- Contrôle des langues : réussi, avec des chemins normalisés pour Windows.
- `npm test` : 114 réussites et 12 échecs, les douze échecs Windows déjà connus. Lancé avant le raccourcissement de deux descriptions SEO ; le build et le contrôle des langues ont été relancés après.

## Liens des onze autres traductions programmées, réparés ensuite

Les lots 1 à 5 ont été publiés sur `main` avec l'accord du propriétaire (fusion `901b998`). Les adresses inexistantes ci-dessous ont ensuite été remplacées par l'adresse réelle de la même traduction, sans autre changement de texte :

| Traduction | Parution | Adresses inexistantes |
| --- | --- | --- |
| zelfvervullende-profetie-schaken | 2 février | aangeleerde-hulpeloosheid-schaken, bevestigingsbias-schaken, survivorship-bias-schaken |
| sociale-vergelijking-schaken | 16 février | aangeleerde-hulpeloosheid-schaken |
| psychologie-van-de-menigte-bij-schaken | 23 février | conformisme-bij-schaken, klassieke-conditionering-bij-schaken, omstandereffect-bij-schaken |
| intrinsieke-motivatie-schaken | 16 mars | dopamine-schaken, elo-en-zelfbeeld-schaken |
| psychologie-van-status-bij-schaken | 13 avril | chronische-stress-bij-schaken, schaken-zelfvertrouwen-elo, sociale-vergelijking-bij-schaken |
| rationalisatie-schaken | 20 avril | partijen-uit-het-hoofd-leren-schaken |
| wederkerigheid-bij-schaken | 27 avril | emotionele-manipulatie-bij-schaken, je-partijen-analyseren |
| schaarste-bij-schaken | 18 mai | emotionele-manipulatie-bij-schaken, schaken-tijdbeheer, verliesaversie-bij-schaken |
| brein-gelijk-hebben-schaken | 25 mai | gehoorzaamheid-aan-autoriteit-schaken, maken-schaken-je-intelligenter, psychologie-overtuiging-schaken, reconstructief-geheugen-schaken, zelfvervullende-voorspelling-schaken |
| schaakengine-python-waar-beginnen | 1er juin | minimax-in-het-schaken |
| minimax-in-python-schaakengine | 13 juillet | minimax-in-het-schaken |

Deux liens visaient aussi des pages de série absentes en néerlandais. Dans `psychologie-van-de-menigte-bij-schaken`, la phrase de renvoi est retirée ; dans `schaakengine-python-waar-beginnen`, le lien mène à la page française, signalée comme telle.

Contrôles : build réel réussi ; build simulé au 31 décembre 2027, après la dernière parution prévue : 922 pages, 54 028 liens internes, aucun lien mort, toutes langues confondues. Le fond de ces onze textes n'a pas été comparé au français.

## Reste à faire

- Les autres traductions du groupe D restent à comparer sur le fond avant parution, et 16 articles publiés du groupe B restent à reprendre.
- Le français de `conformisme-aux-echecs` affirme que les moteurs « ne se trompent pas ». À nuancer à la source, puis dans les traductions.
- Relecture par un locuteur néerlandais non faite.
