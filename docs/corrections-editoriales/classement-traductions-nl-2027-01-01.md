# Classement des traductions néerlandaises, 1er janvier 2027

## Méthode et niveau de preuve

Les 152 fichiers de `src/content/blog-translations/nl/` ont chacun été rapprochés de leur source française par `frSlug` ; aucune source ne manque. Trois niveaux de lecture, à ne pas confondre :

1. **Lecture intégrale des deux versions** : les six articles du groupe A seulement. Leurs écarts de fond sont confirmés.
2. **Comparaison des titres, intertitres, nombres et noms propres** : les 112 autres articles publiés au 1er janvier 2027 (groupes B, C et E). Un écart y est un indice à vérifier à la lecture, pas une preuve d'erreur.
3. **Mesures seules** (volume, nombre de sections, adresses citées) : les 34 articles programmés après cette date (groupe D). Aucun jugement de fond n'est porté.

Un plan différent n'est pas une faute : une traduction peut avoir une section propre valable. Les colonnes d'adresses comptent les URL externes présentes d'un seul côté, liens encyclopédiques compris ; elles ne disent pas qu'une source est fausse. Les mots sont comptés sur le corps, hors adresses et balises, par un script de travail ; ils diffèrent légèrement des autres audits du dépôt.

| Groupe | Contenu | Fichiers |
| --- | --- | ---: |
| A | Priorité traitée : santé et cognition, écarts confirmés | 6 |
| B | Priorité 1 restante : santé, cognition ou psychologie, indices d'effets non démontrés ou de plan ancien | 31 |
| C | Priorité 2 : autres écarts possibles de sources, de chiffres ou de plan | 65 |
| D | Programmés, mesures seules | 34 |
| E | Plan proche, ou réécrit récemment sur un plan propre : pas de priorité | 16 |

## A. Écarts confirmés, traités dans ce lot

État **avant** reprise. Le détail est dans `traductions-nl-lot-1-2027-01-01.md`.

| Traduction nl | Source fr | Publication | Mots fr / nl | H2 fr / nl | URL fr absentes | URL nl seules |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| schaken-en-geheugen | echecs-et-memoire | 2026-05-18 | 2738 / 2463 | 9 / 28 | 5 | 10 |
| schaken-en-adhd | echecs-et-tdah | 2026-06-11 | 2311 / 1953 | 14 / 7 | 5 | 5 |
| schaken-en-autisme | echecs-et-autisme | 2026-04-02 | 2442 / 2253 | 10 / 8 | 10 | 20 |
| schaken-alzheimer-preventie-cognitieve-achteruitgang | echecs-alzheimer-prevention-declin-cognitif | 2026-05-10 | 1709 / 1853 | 10 / 11 | 3 | 14 |
| schaken-als-therapie | echecs-et-therapie | 2026-08-03 | 1757 / 1711 | 11 / 8 | 7 | 6 |
| verslaving-aan-schaken | les-echecs-et-l-addiction | 2026-04-03 | 2263 / 1929 | 9 / 9 | 6 | 14 |

## B. Priorité 1 restante

Ordre proposé de reprise. Indices les plus nets, relevés dans les titres, intertitres et nombres absents du français :

- `schaken-en-slaap` : le titre fait de la nuit un entraînement invisible ; protocole de sommeil pour tournoi et équivalences d'alcoolémie (0,05 %, 0,10 %) absents du français.
- `schaken-en-ruimtelijk-inzicht` : « het brein dat in 3D ziet », lien avec les mathématiques et méta-analyse de 2021 absents du plan français.
- `voordelen-van-pauzes-bij-schaken` : « waarom stoppen je beter maakt », alors que le français parle d'organiser le repos et la reprise.
- `burnout-schaken` : « het enige uittredingsprotocol dat werkt », seuil de 15 heures par semaine, profils « dans le rouge ».
- `default-mode-netwerk-schaken` : blunders attribués au DMN et protocoles pour le « piloter ».
- `hyperfocus-schaken`, `concentratie-schaken`, `dopamine-en-schaken` : profils TDAH et autisme, attention entraînée « comme un muscle », neurochimie utilisée pour progresser.
- `schaken-en-kinderen`, `schaken-op-school` : âge idéal, bénéfices « documentés », fonctions exécutives comme « bénéfice le plus solide ».
- `schaken-in-de-gevangenis` : effets mesurables et moyen de réinsertion, là où le français parle d'effets à évaluer.
- `schaken-en-handicap` : échiquier comme espace sûr pour l'autisme, compensation cérébrale. À aligner sur la reprise de `schaken-en-autisme`.
- `woede-ragequit-schaken`, `stress-toernooi-schaken`, `lichaam-en-schaken` : « fenêtre de 90 secondes » et amygdale, cohérence cardiaque, anecdotes physiologiques.
- `genetica-schaaktalent`, `schaken-vs-videogames-brein`, `placebo-effect-schaken`, `werkgeheugen-en-schaken` : pourcentages isolés à contrôler dans le français et les sources.

| Traduction nl | Source fr | Publication | Mots fr / nl | H2 fr / nl | URL fr absentes | URL nl seules |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| schaken-en-slaap | echecs-et-sommeil | 2026-06-15 | 1658 / 1803 | 12 / 7 | 4 | 6 |
| schaken-en-ruimtelijk-inzicht | echecs-et-vision-spatiale | 2026-07-13 | 2148 / 1718 | 13 / 9 | 4 | 9 |
| voordelen-van-pauzes-bij-schaken | bienfaits-des-pauses-aux-echecs | 2026-05-14 | 1655 / 1869 | 12 / 10 | 2 | 17 |
| burnout-schaken | burnout-chess | 2026-08-06 | 1748 / 1697 | 12 / 6 | 2 | 0 |
| default-mode-netwerk-schaken | reseau-mode-defaut-aux-echecs | 2026-10-15 | 1677 / 2716 | 11 / 14 | 3 | 10 |
| hyperfocus-schaken | hyperfocus-attention-soutenue-aux-echecs | 2026-10-26 | 1659 / 2306 | 12 / 13 | 1 | 8 |
| concentratie-schaken | echecs-et-concentration | 2026-09-28 | 2164 / 1649 | 12 / 9 | 1 | 6 |
| dopamine-en-schaken | echecs-et-dopamine | 2026-06-29 | 1666 / 1734 | 11 / 8 | 3 | 2 |
| schaken-en-kinderen | echecs-et-enfants | 2026-08-17 | 1880 / 1618 | 9 / 9 | 8 | 4 |
| schaken-op-school | echecs-et-ecole | 2026-07-06 | 1908 / 1754 | 9 / 9 | 9 | 10 |
| schaken-in-de-gevangenis | echecs-en-prison | 2026-06-22 | 2316 / 1738 | 12 / 6 | 7 | 5 |
| schaken-en-handicap | echecs-et-handicap | 2026-10-05 | 1694 / 1626 | 9 / 9 | 5 | 0 |
| woede-ragequit-schaken | echecs-et-colere-ragequit | 2026-06-08 | 1689 / 1630 | 10 / 8 | 2 | 6 |
| stress-toernooi-schaken | echecs-stress-tournoi | 2026-10-08 | 1724 / 1642 | 12 / 9 | 3 | 0 |
| lichaam-en-schaken | echecs-et-le-corps | 2026-09-24 | 1659 / 1645 | 12 / 10 | 2 | 0 |
| genetica-schaaktalent | echecs-et-genetique | 2026-07-30 | 1680 / 1658 | 11 / 8 | 4 | 5 |
| schaken-vs-videogames-brein | echecs-vs-jeux-video-cerveau | 2026-12-21 | 1650 / 1629 | 11 / 7 | 3 | 0 |
| placebo-effect-schaken | effet-placebo-aux-echecs | 2026-10-06 | 1741 / 2024 | 11 / 9 | 4 | 0 |
| werkgeheugen-en-schaken | echecs-memoire-de-travail | 2026-09-14 | 1680 / 1650 | 8 / 7 | 3 | 0 |
| perfectionisme-schaken | echecs-et-perfectionnisme-toxique | 2026-07-02 | 1685 / 1632 | 12 / 9 | 2 | 9 |
| zelfvertrouwen-schaken | echecs-et-confiance-en-soi | 2026-08-20 | 1746 / 1848 | 12 / 9 | 1 | 7 |
| veerkracht-schaken | echecs-et-resilience | 2026-09-21 | 1683 / 1620 | 8 / 8 | 5 | 4 |
| angst-om-te-winnen-schaken | echecs-peur-de-gagner | 2026-07-09 | 1661 / 1633 | 11 / 8 | 1 | 6 |
| angst-om-te-verliezen-schaken | echecs-peur-de-perdre | 2026-07-20 | 1656 / 1626 | 11 / 8 | 1 | 1 |
| impostersyndroom-bij-schaken | syndrome-imposteur-aux-echecs | 2026-06-18 | 1685 / 1633 | 8 / 7 | 3 | 1 |
| syndrome-imposteur-2000-elo | syndrome-imposteur-2000-elo | 2026-06-25 | 1913 / 1634 | 13 / 11 | 4 | 3 |
| hechtingstheorie-bij-schaken | theorie-de-l-attachement-aux-echecs | 2026-09-29 | 1741 / 2141 | 12 / 9 | 2 | 2 |
| aangeleerde-hulpeloosheid-bij-schaken | impuissance-apprise-aux-echecs | 2026-12-15 | 1688 / 2377 | 11 / 10 | 2 | 1 |
| emotionele-intelligentie-bij-schaken | intelligence-emotionnelle-aux-echecs | 2026-11-10 | 1683 / 1818 | 11 / 8 | 3 | 2 |
| visualisatie-schaken | echecs-et-visualisation | 2026-10-12 | 1650 / 1684 | 11 / 9 | 3 | 0 |
| schaakpartijen-memoriseren | memoriser-parties-aux-echecs | 2026-12-10 | 1660 / 1681 | 11 / 10 | 3 | 4 |

## C. Priorité 2

Classés par nombre total d'adresses externes divergentes. Les textes Grand oral et profielwerkstuk sont à reprendre ensemble : beaucoup gardent l'ancien plan. `grand-oral-wiskunde-zermelo-complexiteit` annonce encore dans son titre une preuve mathématique que les échecs ne seront jamais résolus par force brute ; ce titre est à contrôler en premier.

| Traduction nl | Source fr | Publication | Mots fr / nl | H2 fr / nl | URL fr absentes | URL nl seules |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| schaken-en-vrouwen | echecs-et-femmes | 2026-04-03 | 3972 / 3936 | 14 / 10 | 24 | 36 |
| schaken-onoplosbaar-wiskunde-ai | pourquoi-echecs-probleme-mathematique-impossible-et-ia | 2026-04-09 | 3349 / 1990 | 17 / 12 | 29 | 27 |
| eindexamenpresentatie-wiskunde-informatica-schaken | grand-oral-mathematiques-echecs | 2026-04-28 | 5563 / 2424 | 14 / 10 | 19 | 8 |
| stelling-van-zermelo | paradoxe-de-zermelo | 2026-05-07 | 2419 / 1659 | 10 / 11 | 13 | 11 |
| minimax-schaken | minimax-aux-echecs | 2026-05-13 | 2431 / 1737 | 12 / 8 | 8 | 12 |
| psychologie-schaker | psychologie-du-joueur-d-echecs | 2026-04-05 | 1830 / 2305 | 12 / 9 | 4 | 16 |
| modale-logica-schaken | logique-modale-aux-echecs | 2026-05-25 | 2231 / 1662 | 14 / 9 | 8 | 11 |
| chaostheorie-schaken | theorie-du-chaos-aux-echecs | 2026-05-21 | 1645 / 2429 | 9 / 10 | 2 | 15 |
| gids-grand-oral-nsi-schaken | guide-grand-oral-echecs-nsi | 2026-05-08 | 6149 / 5130 | 13 / 11 | 12 | 5 |
| schaken-en-geld | echecs-et-argent | 2026-05-12 | 3362 / 2283 | 11 / 5 | 7 | 10 |
| schaken-nsi-grand-oral | grand-oral-nsi-echecs | 2026-04-28 | 1724 / 4921 | 12 / 14 | 6 | 11 |
| gids-eindexamenpresentatie-schaken-alle-profielen | guide-grand-oral-echecs-toutes-specialites | 2026-05-15 | 4433 / 2702 | 10 / 8 | 14 | 2 |
| schaken-en-wiskunde | les-echecs-et-les-mathematiques | 2026-04-02 | 1724 / 2005 | 7 / 6 | 5 | 11 |
| nash-evenwicht-schaakopeningen | graphes-de-nash-equilibre-ouvertures | 2026-05-11 | 1709 / 2169 | 12 / 10 | 3 | 12 |
| 5-cognitieve-denkfouten-blunder | 5-biais-cognitifs-blunder | 2026-07-27 | 1701 / 1632 | 11 / 6 | 4 | 10 |
| bayesiaanse-netwerken-blunders | reseaux-bayesiens-predire-blunder | 2026-06-04 | 1707 / 1656 | 9 / 9 | 6 | 8 |
| beslissen-onder-onzekerheid-schaken | decision-sous-incertitude-aux-echecs | 2026-11-05 | 1609 / 2451 | 11 / 12 | 2 | 11 |
| gids-grand-oral-ses-hggsp-schaken | guide-grand-oral-echecs-ses-hggsp | 2026-05-12 | 1912 / 5194 | 7 / 11 | 9 | 4 |
| profielwerkstuk-wiskunde-schaken | grand-oral-maths-spe-echecs | 2026-04-28 | 1668 / 1806 | 11 / 9 | 6 | 5 |
| de-40-40-20-regel-schaken | regle-40-40-20-echecs | 2026-05-05 | 1804 / 1995 | 13 / 7 | 2 | 8 |
| omgaan-met-verlies-schaken | echecs-et-l-echec | 2026-11-23 | 1704 / 1772 | 12 / 9 | 4 | 5 |
| schaken-en-diplomatie | echecs-et-diplomatie | 2026-09-03 | 2291 / 1707 | 13 / 9 | 7 | 2 |
| algoritmische-complexiteit-schaken | echecs-et-complexite-algorithmique | 2026-08-24 | 1686 / 2647 | 8 / 13 | 6 | 1 |
| speltheorie-schaken | theorie-des-jeux-aux-echecs | 2026-05-05 | 1988 / 2261 | 10 / 10 | 4 | 3 |
| tijdbeheer-schaakklok | echecs-gestion-du-temps | 2026-09-10 | 1724 / 1657 | 12 / 9 | 2 | 5 |
| alphazero-versus-stockfish-revolutie-ai | echecs-alphazero-stockfish | 2026-10-01 | 2368 / 1639 | 7 / 7 | 6 | 0 |
| grand-oral-hggsp-mondialisering-platformen | sujet-grand-oral-hggsp-mondialisation-plateformes | 2026-05-12 | 1731 / 1625 | 12 / 5 | 6 | 0 |
| is-schaken-echt-een-sport | les-echecs-sont-ils-vraiment-un-sport | 2026-11-30 | 1635 / 1617 | 5 / 9 | 4 | 2 |
| maken-schaken-echt-slimmer | les-echecs-rendent-ils-plus-intelligent | 2026-11-26 | 1862 / 1682 | 7 / 10 | 3 | 3 |
| eindexamenonderwerp-nsi-alphazero | sujet-grand-oral-nsi-alphazero | 2026-05-08 | 1701 / 1677 | 12 / 5 | 5 | 0 |
| grand-oral-wiskunde-zermelo-complexiteit | sujet-grand-oral-maths-zermelo-complexite | 2026-05-05 | 1640 / 1611 | 12 / 5 | 5 | 0 |
| schaken-en-armoede | echecs-et-precarite | 2026-11-12 | 1710 / 1621 | 8 / 10 | 2 | 3 |
| schaken-en-flow | echecs-et-flow | 2026-08-31 | 2238 / 1810 | 13 / 9 | 3 | 2 |
| valsspelen-schaken | echecs-et-la-triche | 2026-10-19 | 1666 / 1717 | 9 / 8 | 5 | 0 |
| wet-van-murphy-schaken | loi-de-murphy-aux-echecs | 2026-08-10 | 1710 / 1626 | 11 / 9 | 1 | 4 |
| dunning-kruger-effect-schaken | effet-dunning-kruger-aux-echecs | 2026-08-18 | 1671 / 3852 | 8 / 10 | 2 | 2 |
| eindexamenonderwerp-ses-bourdieu-reproductie | sujet-grand-oral-ses-bourdieu-reproduction | 2026-05-12 | 1726 / 1669 | 13 / 4 | 4 | 0 |
| eindexamenonderwerp-ses-markt-superstars | sujet-grand-oral-ses-marche-superstars | 2026-05-12 | 2006 / 1682 | 10 / 5 | 4 | 0 |
| schaken-en-migratie | echecs-et-immigration | 2026-10-29 | 1702 / 1631 | 7 / 9 | 4 | 0 |
| schaken-versus-go | echecs-vs-go-complexite-intelligence | 2026-12-17 | 1630 / 1607 | 12 / 8 | 4 | 0 |
| schaken-versus-scrabble | echecs-vs-scrabble-cognition | 2026-12-31 | 1649 / 1624 | 11 / 8 | 4 | 0 |
| verdedigingsmechanismen-schaken | mecanismes-de-defense-aux-echecs | 2026-09-22 | 1697 / 3025 | 9 / 10 | 1 | 3 |
| dissonantie-schaken | dissonance-cognitive-aux-echecs | 2026-09-01 | 1704 / 2376 | 9 / 9 | 2 | 1 |
| eindexamenonderwerp-hggsp-fischer-spassky | sujet-grand-oral-hggsp-fischer-spassky | 2026-05-12 | 1691 / 1659 | 11 / 4 | 3 | 0 |
| emotionele-manipulatie-schaken | manipulation-emotionnelle-aux-echecs | 2026-10-13 | 1646 / 2924 | 8 / 11 | 1 | 2 |
| gewoontevorming-schaken | formation-des-habitudes-aux-echecs | 2026-10-27 | 2155 / 2970 | 12 / 12 | 3 | 0 |
| grand-oral-hggsp-herinnering-erfgoed-fischer-spassky | sujet-grand-oral-hggsp-memoire-patrimoine | 2026-05-12 | 1712 / 1619 | 12 / 4 | 3 | 0 |
| grand-oral-wiskunde-elo-kansrekening | sujet-grand-oral-maths-elo-probabilites | 2026-05-05 | 1729 / 1647 | 12 / 4 | 3 | 0 |
| grand-oral-wiskunde-modellen-en-grenzen | sujet-grand-oral-maths-modeles-limites | 2026-05-05 | 373 / 1448 | 5 / 4 | 3 | 0 |
| overlevendenvooroordeel-schaken | biais-du-survivant-aux-echecs | 2026-09-08 | 1692 / 2329 | 8 / 6 | 1 | 2 |
| schaken-en-eenzaamheid | echecs-et-la-solitude | 2026-11-16 | 1635 / 1657 | 11 / 8 | 2 | 1 |
| bevestigingsvooroordeel-schaken | biais-de-confirmation-aux-echecs | 2026-10-20 | 1716 / 1832 | 11 / 6 | 1 | 1 |
| eindexamenonderwerp-nsi-minimax | sujet-grand-oral-nsi-minimax | 2026-05-08 | 320 / 1510 | 5 / 4 | 2 | 0 |
| elo-zelfbeeld-schaken | echecs-estime-de-soi-elo | 2026-11-09 | 1673 / 1644 | 11 / 8 | 2 | 0 |
| grand-oral-nsi-alpha-beta-snoeien | sujet-grand-oral-nsi-alpha-beta | 2026-05-08 | 398 / 1245 | 5 / 4 | 2 | 0 |
| grand-oral-wiskunde-combinatoriek-schaken | sujet-grand-oral-maths-combinatoire | 2026-05-05 | 290 / 1375 | 4 / 4 | 2 | 0 |
| halo-effect-schaken | effet-de-halo-aux-echecs | 2026-11-24 | 1698 / 2378 | 11 / 9 | 1 | 1 |
| openingstheorie-studeren-schaken | faut-il-vraiment-etudier-les-ouvertures | 2026-12-07 | 1633 / 1664 | 12 / 10 | 1 | 1 |
| schaakpartijen-analyseren | analyser-ses-parties | 2026-11-02 | 2282 / 1642 | 13 / 8 | 2 | 0 |
| schaken-versus-poker | echecs-vs-poker-strategie | 2026-12-24 | 1661 / 1614 | 11 / 8 | 2 | 0 |
| schaken-versus-wiskunde | echecs-vs-mathematiques-logique | 2026-12-28 | 1646 / 1636 | 11 / 6 | 2 | 0 |
| waarom-topspelers-verliezen-van-kinderen | pourquoi-grands-joueurs-perdent-contre-enfants | 2026-12-03 | 1667 / 1728 | 12 / 11 | 2 | 0 |
| barnum-effect-schaken | effet-barnum-aux-echecs | 2026-12-22 | 1695 / 2369 | 11 / 9 | 1 | 0 |
| is-blitzen-slecht-om-te-verbeteren | jouer-en-blitz-est-il-mauvais-pour-progresser | 2026-12-14 | 1656 / 1670 | 11 / 10 | 1 | 0 |
| uitstelgedrag-schaken | echecs-et-procrastination | 2026-10-22 | 1671 / 1645 | 12 / 9 | 1 | 0 |

## D. Programmés après le 1er janvier 2027

À comparer sur le fond avant leur date de parution.

| Traduction nl | Source fr | Publication | Mots fr / nl | H2 fr / nl | URL fr absentes | URL nl seules |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| schaken-versus-muziek | echecs-vs-musique-cerveau | 2027-01-04 | 1643 / 1668 | 11 / 8 | 2 | 2 |
| ankervooroordeel-schaken | biais-d-ancrage-aux-echecs | 2027-01-05 | 1647 / 1727 | 11 / 6 | 2 | 1 |
| conformisme-schaken | conformisme-aux-echecs | 2027-01-12 | 1682 / 1623 | 8 / 7 | 0 | 0 |
| keuzeparadox-schaken | paradoxe-du-choix-aux-echecs | 2027-01-19 | 1687 / 1629 | 11 / 6 | 1 | 0 |
| operante-conditionering-schaken | conditionnement-operant-aux-echecs | 2027-01-26 | 1721 / 1622 | 11 / 7 | 2 | 1 |
| zelfvervullende-profetie-schaken | prophetie-auto-realisatrice-aux-echecs | 2027-02-02 | 1649 / 1885 | 11 / 10 | 1 | 1 |
| klassieke-conditionering-schaken | conditionnement-classique-aux-echecs | 2027-02-09 | 1663 / 1623 | 11 / 8 | 3 | 0 |
| sociale-vergelijking-schaken | comparaison-sociale-aux-echecs | 2027-02-16 | 1646 / 1802 | 11 / 8 | 1 | 1 |
| psychologie-van-de-menigte-bij-schaken | psychologie-des-foules-aux-echecs | 2027-02-23 | 3102 / 2994 | 10 / 10 | 1 | 1 |
| uitgestelde-bevrediging-bij-schaken | gratification-differee-aux-echecs | 2027-03-02 | 1650 / 1661 | 11 / 7 | 1 | 1 |
| chronische-stress-schaken | stress-chronique-aux-echecs | 2027-03-09 | 1637 / 1698 | 11 / 8 | 3 | 0 |
| intrinsieke-motivatie-schaken | motivation-intrinseque-aux-echecs | 2027-03-16 | 1660 / 1620 | 11 / 8 | 3 | 0 |
| theory-of-mind-schaken | theorie-de-l-esprit-aux-echecs | 2027-03-23 | 1643 / 1758 | 12 / 7 | 2 | 0 |
| projectie-schaken | projection-aux-echecs | 2027-03-30 | 1653 / 2552 | 10 / 11 | 1 | 1 |
| reconstructief-geheugen-bij-schaken | memoire-reconstructive-aux-echecs | 2027-04-06 | 1658 / 1633 | 11 / 7 | 2 | 0 |
| psychologie-van-status-bij-schaken | psychologie-du-statut-aux-echecs | 2027-04-13 | 1654 / 1623 | 8 / 8 | 0 | 0 |
| rationalisatie-schaken | rationalisation-aux-echecs | 2027-04-20 | 1652 / 1735 | 11 / 8 | 1 | 0 |
| wederkerigheid-bij-schaken | reciprocite-aux-echecs | 2027-04-27 | 1651 / 1613 | 7 / 6 | 0 | 0 |
| zelfdeterminatietheorie-bij-schaken | theorie-auto-determination-aux-echecs | 2027-05-04 | 1672 / 1623 | 11 / 6 | 2 | 0 |
| sociale-bewijskracht-bij-schaken | preuve-sociale-aux-echecs | 2027-05-11 | 1644 / 1623 | 8 / 8 | 0 | 0 |
| schaarste-bij-schaken | rarete-aux-echecs | 2027-05-18 | 1658 / 1652 | 8 / 8 | 0 | 0 |
| brein-gelijk-hebben-schaken | pourquoi-ton-cerveau-prefere-avoir-raison | 2027-05-25 | 1706 / 2996 | 12 / 9 | 2 | 0 |
| schaakengine-python-waar-beginnen | moteur-echecs-python-par-ou-commencer | 2027-06-01 | 2197 / 2221 | 9 / 8 | 1 | 0 |
| echiquier-python-mailbox | representer-un-echiquier-en-python | 2027-06-08 | 2389 / 2291 | 10 / 9 | 1 | 0 |
| legale-zetten-genereren-in-python | generer-les-coups-legaux-en-python | 2027-06-15 | 1913 / 1762 | 10 / 9 | 2 | 1 |
| perft-zetgenerator-verifieren | perft-verifier-son-generateur-de-coups | 2027-06-22 | 1732 / 1631 | 8 / 7 | 1 | 0 |
| moteur-schaak-toeval | un-moteur-qui-joue-au-hasard | 2027-06-29 | 1725 / 1614 | 10 / 9 | 2 | 0 |
| evaluatiefunctie-materiaal-python | fonction-evaluation-materiel-python | 2027-07-06 | 1668 / 1633 | 7 / 7 | 2 | 1 |
| minimax-in-python-schaakengine | minimax-en-python-moteur-echecs | 2027-07-13 | 1663 / 1624 | 6 / 6 | 1 | 0 |
| negamax-en-alfa-beta-snoeien-python | negamax-et-elagage-alpha-beta-python | 2027-07-20 | 1639 / 1606 | 7 / 6 | 1 | 0 |
| zetordening-schaakengine | ordonnancement-des-coups-moteur-echecs | 2027-07-27 | 1674 / 1616 | 9 / 8 | 2 | 0 |
| iteratieve-verdieping-tijdbeheer-schaakengine | approfondissement-iteratif-gestion-du-temps | 2027-08-03 | 1680 / 1611 | 9 / 9 | 2 | 0 |
| quiescence-tabellen-python | quiescence-et-tables-de-cases-python | 2027-08-10 | 1662 / 1604 | 6 / 6 | 2 | 0 |
| uci-protocol-elo-meten | protocole-uci-python-et-mesurer-son-elo | 2027-08-17 | 1742 / 1655 | 9 / 9 | 3 | 0 |

## E. Sans priorité

Plan et sujets proches du français, ou article récemment réécrit avec un plan propre (`schaken-en-het-brein`, `spiegelneuronen-schaken`). Cette comparaison de structure ne vaut pas relecture intégrale.

| Traduction nl | Source fr | Publication | Mots fr / nl | H2 fr / nl | URL fr absentes | URL nl seules |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| schaken-versus-filosofie | echecs-vs-philosophie-pensee-strategique | 2026-06-04 | 1830 / 1658 | 7 / 8 | 6 | 4 |
| gaslighting-bij-schaken | gaslighting-aux-echecs | 2026-08-27 | 1965 / 2029 | 8 / 8 | 6 | 3 |
| neuroplasticiteit-en-schaken | neuroplasticite-aux-echecs | 2026-09-15 | 1905 / 1925 | 10 / 10 | 5 | 1 |
| schaken-religie-verbod | echecs-religion-et-interdit | 2026-07-16 | 2259 / 2170 | 8 / 9 | 2 | 2 |
| valse-herinneringen-schaken | faux-souvenirs-aux-echecs | 2026-12-01 | 2113 / 1815 | 10 / 7 | 3 | 1 |
| verliesaversie-schaken | aversion-a-la-perte-aux-echecs | 2026-12-29 | 1681 / 1733 | 7 / 7 | 3 | 1 |
| gehoorzaamheid-aan-autoriteit-bij-schaken | obeissance-a-l-autorite-aux-echecs | 2026-11-17 | 2102 / 1988 | 8 / 8 | 1 | 1 |
| psychologie-van-overtuiging-bij-schaken | psychologie-de-la-persuasion-aux-echecs | 2026-11-03 | 3111 / 2399 | 9 / 9 | 1 | 1 |
| schaken-en-het-brein | les-echecs-et-le-cerveau | 2026-04-03 | 1853 / 1612 | 11 / 6 | 2 | 0 |
| schaken-in-populaire-cultuur | echecs-et-culture-populaire | 2026-09-07 | 1670 / 1739 | 8 / 10 | 1 | 1 |
| spiegelneuronen-schaken | neurones-miroirs-aux-echecs | 2026-06-01 | 1745 / 1647 | 11 / 6 | 1 | 1 |
| geschiedenis-en-oorsprong-van-het-schaakspel | histoire-et-origines-des-echecs | 2026-11-19 | 1694 / 1661 | 9 / 9 | 0 | 1 |
| meditatie-en-schaken | echecs-et-meditation | 2026-08-13 | 2431 / 2251 | 9 / 10 | 0 | 0 |
| omstandereffect-schaken | effet-spectateur-aux-echecs | 2026-12-08 | 1835 / 1733 | 7 / 7 | 0 | 0 |
| schaken-en-hoogbegaafdheid | echecs-et-hpi | 2026-07-23 | 3424 / 3094 | 12 / 13 | 0 | 0 |
| schaken-en-streaming | echecs-et-streaming | 2026-09-17 | 1655 / 1600 | 9 / 8 | 0 | 0 |
