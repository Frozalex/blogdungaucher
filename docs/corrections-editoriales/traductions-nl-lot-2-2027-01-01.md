# Traductions néerlandaises, lot 2, 1er janvier 2027

## Périmètre

Cinq articles publiés, les premiers du groupe B de `classement-traductions-nl-2027-01-01.md`, retraduits à partir du français corrigé après lecture intégrale des deux versions. Les écarts annoncés par le classement sont confirmés.

## Affirmations retirées

- **schaken-en-slaap** : « 10 % moins bon dès la deuxième heure », partie de cinq heures égale à vingt heures de veille, équivalences d'alcoolémie, stades de sommeil attribués à la théorie ou aux motifs, sieste à +34 %, courbe d'erreurs par ronde, protocole de tournoi avec dose de mélatonine, habitudes prêtées à Carlsen, Anand et Kasparov. Ajout du français : l'étude de Moen et al. (2020) menée chez 14 joueurs, avec ses limites.
- **schaken-en-ruimtelijk-inzicht** : effet de 0,54 attribué à une méta-analyse « Tejada-Gallardo 2021 », alors que la référence citée porte sur des interventions de psychologie positive chez des adolescents ; étude « Cattaneo 2009 » absente de la bibliographie ; transfert vers la géométrie, seuil de 1600-1700 Elo, recommandation ciblée sur les filles. Ajouts : synthèse de Sala et Gobet (2017), exercices corrigés, limites des conclusions.
- **voordelen-van-pauzes-bij-schaken** : titre « waarom stoppen je beter maakt », seuil de 90 à 120 minutes, rythme 50/10, minimum de récupération attribué à la FIDE, dopamine « restaurée », routines prêtées à Carlsen, Caruana, Giri et Timman. Ajouts : méta-analyse d'Albulescu et al. (2022), règles FIDE sur les déplacements pendant une partie.
- **burnout-schaken** : « seul protocole qui marche » avec arrêt de trois semaines à six mois, diagnostic par addition de signes, seuil de 15 heures, quatre profils à risque, burnout supposé de Fischer. Ajouts : périmètre de la CIM-11, revue de Gustafsson et al. (2017), bilan de la charge, négociation avec le club.
- **default-mode-netwerk-schaken** : DMN occupant la moitié de la vie consciente, gaffes attribuées au DMN, protocoles pour le « piloter », profils cérébraux, dose quotidienne de méditation. Ajouts : lecture correcte des 46,9 %, trois scènes de tournoi, exemple 4.Pxe5 Dg5.

## Éléments conservés ou propres au néerlandais

- Adresses, `frSlug`, visibilité, dates et textes alternatifs de couverture existants inchangés. Textes alternatifs traduits du français ajoutés à trois articles qui n'en avaient pas : vision spatiale, pauses, DMN.
- Sommeil : conseils pour relire sa propre journée de tournoi. Points essentiels placés dans le corps, comme pour la vision spatiale.
- Vision spatiale : « Een route uit het hoofd nalopen », gardée mais corrigée. L'ancien texte annonçait une route courte de b1 à e5 par c3 sans la donner. Calcul refait : e5 demande trois sauts, par exemple b1-d2-f3-e5, et aucun trajet en trois sauts ne commence par c3.
- DMN : deux développements absents du français, réécrits. L'origine de l'expression (Raichle et al., 2001) et ce que disent les études sur la rumination (Hamilton et al., 2015) et la méditation (Brewer et al., 2011). Ces références figuraient déjà dans l'article, mais leur portée était déformée : Hamilton porte sur la dépression, Brewer compare des groupes pendant la méditation. La FAQ est réduite de six à trois questions et corrigée ; le français n'en a pas.

## Niveau d'accès aux sources

- Raichle, Hamilton et Brewer : notices et résumés consultés sur Europe PMC le 1er janvier 2027. Textes intégraux non lus.
- Toutes les autres références sont reprises du français sans nouvelle lecture.

## Images et liens

Cinq schémas créés dans `public/images/nl/` (trois pour la vision spatiale, deux pour le burnout), dérivés des SVG anglais. Ils n'ont pas de filigrane, comme leurs versions française, anglaise et portugaise. Aucune vignette créée ou remplacée.

L'ancre de `verslaving-aan-schaken.md` vers l'article sommeil suit le nouveau titre de section.

## Volumes du corps

| Article | NL avant / après | Évolution | FR |
| --- | ---: | ---: | ---: |
| schaken-en-slaap | 1623 / 1769 | +9 % | 1620 |
| schaken-en-ruimtelijk-inzicht | 1634 / 2450 | +50 % | 2082 |
| voordelen-van-pauzes-bij-schaken | 1864 / 1626 | -13 % | 1610 |
| burnout-schaken | 1661 / 1682 | +1 % | 1651 |
| default-mode-netwerk-schaken | 2702 / 2123 | -21 % | 1626 |

Hors métadonnées, adresses et descriptions d'images.

**Justification de la baisse du DMN.** Une traduction stricte donnait 1670 mots, soit -38 %. La relecture a montré que l'historique du réseau et les travaux sur la rumination méritaient d'être gardés : ils ont été réécrits à partir des résumés. Le reste de la baisse correspond aux protocoles, profils et explications cérébrales des gaffes, que les sources ne soutiennent pas. L'article reste plus développé que le français.

## Contrôles

- Adresses externes identiques à celles du français, plus les trois références propres à l'article DMN ; nombres comparés un à un, écarts dus à l'écriture (2.335), aux points essentiels et aux sections néerlandaises.
- Trajets de cavalier recalculés par script ; position après 3.Pc3 Da5 et réplique 4...Dg5 relues à la main.
- Cinq schémas relus visuellement, sans débordement ; langue déclarée `nl`.
- `npm run build` : réussi, aucun lien interne mort (676 pages).
- `astro check` : aucune erreur, aucun avertissement.
- `npm test` sous Windows : les 12 échecs déjà connus, plus `pinterest-campaign.test.mjs`, qui passe quand il est relancé seul.
- `npm run check:languages` : passe avec les séparateurs de chemin normalisés ; la version du dépôt échoue sous Windows.

## Reste à faire

- 26 articles du groupe B, en commençant par `hyperfocus-schaken`, puis le groupe C.
- Comparer les articles du groupe D avant parution ; le premier, `schaken-versus-muziek`, est programmé le 4 janvier 2027.
- Le slug fautif `aangeleerde-hulpeloosheid-schaken` reste présent dans `zelfvervullende-profetie-schaken` (2 février 2027) et `sociale-vergelijking-schaken` (16 février 2027).
- Relecture par un locuteur néerlandais non faite.
