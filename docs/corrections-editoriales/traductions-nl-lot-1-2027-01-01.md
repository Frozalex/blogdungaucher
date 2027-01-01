# Traductions néerlandaises, lot 1, 1er janvier 2027

## Périmètre

Six articles publiés, retraduits intégralement à partir du français corrigé : l'article mémoire, puis les cinq plus divergents en santé et cognition. Le choix vient de `classement-traductions-nl-2027-01-01.md`.

Aucune étude ajoutée. Les références, chiffres et limites sont ceux du français. Aucun nouvel accès documentaire n'est revendiqué : les sources n'ont pas été relues pour ce travail de traduction.

## Affirmations retirées

- **schaken-en-geheugen** : titre promettant un pouvoir des échecs sur la mémoire, section « Hoe schaken het werkgeheugen verbetert », anecdotes sur Karpov et Carlsen, nombre de pièces retenues présenté comme une loi, calcul à partir de 7±2, prévention du déclin. Le conseil de noter ses analyses pendant une partie, contraire aux Lois de la FIDE citées, est remplacé par la règle. Ajouts du français : limites du transfert, trois positions comparées, séance d'entraînement.
- **schaken-en-adhd** : titre, cas « Luca » présenté comme réel, dopamine « carburant », bénéfices mesurés, supériorité sur le sport, dose de trois séances. Ajouts : étude pilote de 2016 et essai randomisé de 2023 sans effet sur le critère principal.
- **schaken-en-autisme** : titre « toevluchtsoord », prévalences périmées (1/100, 1/36), baisse de l'anxiété, mémoire et hyperfocus supposés, champions sur-représentés, dose de trois séances. Ajouts : Infinite Chess, recommandations NICE, activités adaptées.
- **schaken-alzheimer-preventie-cognitieve-achteruitgang** : titre promettant de prévenir le déclin, HR lus comme des baisses de 11 % et 9 %, dose de deux fois 45 minutes, liste de dix effets attendus, note interne sur un module vidéo. Ajouts : risque relatif et absolu, association et causalité, prévention et accompagnement.
- **schaken-als-therapie** : étude Marín 2017 retirée du français et décrite de façon contradictoire, baisse de 20 à 30 % des incidents en prison, arrêt des ruminations, filiation avec Pinel, Rush et Tuke. Ajouts : Demily et al. 2009 et ses limites, soins recommandés.
- **verslaving-aan-schaken** : titre « drug », boucle dopamine, casino, cortisol, « trois oui », cadences et nombre de parties prescrits. Ajouts : statuts distincts de la CIM-11 et du DSM-5-TR, questions de réflexion non validées comme test.

Les sources propres au néerlandais qui soutenaient ces passages disparaissent avec eux. Elles n'ont pas été jugées fausses pour autant.

## Éléments conservés ou propres au néerlandais

- Adresses, `frSlug`, visibilité et textes alternatifs de couverture existants inchangés. `heroImage` et `ogImage` viennent du français et ne sont pas touchés.
- Textes alternatifs de couverture ajoutés aux trois articles qui n'en avaient pas (TDAH, Alzheimer, thérapie), traduits du français.
- Passages néerlandais valables gardés : introduction sur la soirée de club et renvoi au guide handicap (autisme) ; section « Wat zou een clubproject eigenlijk moeten meten? » (thérapie) ; renvoi vers l'article sommeil (addiction).
- Points essentiels placés dans le corps (Alzheimer, thérapie), car le modèle néerlandais n'affiche pas `keyTakeaways`.
- Addiction : mention du médecin traitant (huisarts) ajoutée comme premier contact ; Addictions France est présentée comme une ressource pour les lecteurs en France.

## Images et liens

Seize schémas créés dans `public/images/nl/`, dérivés des SVG anglais corrigés : seuls les textes et le titre accessible changent. Les articles néerlandais affichaient auparavant des schémas légendés en français. Aucune vignette créée ou remplacée.

Une ancre entrante a été mise à jour dans `schaken-en-migratie.md`, car le titre visé dans l'article thérapie a changé. L'adresse d'un lien mort a été corrigée dans `barnum-effect-schaken.md` (`aangeleerde-hulpeloosheid-bij-schaken`).

Le diagramme interactif de l'article mémoire n'est pas repris : le composant `study-position` n'est chargé que sur les pages françaises et la balise resterait vide. Le texte donne toutes les pièces des trois positions. La balise est déjà présente, sans effet visible, dans des articles anglais et portugais.

## Volumes du corps

| Article | NL avant / après | Évolution | FR |
| --- | ---: | ---: | ---: |
| schaken-en-geheugen | 2222 / 2762 | +24 % | 2647 |
| schaken-en-adhd | 1820 / 2146 | +18 % | 2148 |
| schaken-en-autisme | 2115 / 2362 | +12 % | 2269 |
| schaken-alzheimer-preventie-cognitieve-achteruitgang | 1872 / 1687 | -10 % | 1652 |
| schaken-als-therapie | 1633 / 1967 | +20 % | 1654 |
| verslaving-aan-schaken | 1811 / 2064 | +14 % | 2085 |

Hors métadonnées, adresses et descriptions d'images. Aucune baisse n'atteint 15 %. Celle de l'article Alzheimer vient du retrait des promesses ; le volume dépasse légèrement celui du français.

## Contrôles

- Adresses externes identiques à celles du français dans les six articles ; nombres comparés un à un, écarts limités à l'écriture (10.318, « 1 op de »).
- Même nombre de sous-sections que le français. Sections supplémentaires : Kernpunten (Alzheimer, thérapie) et la section néerlandaise de l'article thérapie.
- Trois positions d'échecs recontrôlées à la main : mat en A, prise de la tour en B, fuite en h7 en C.
- Seize schémas relus visuellement, sans débordement.
- `npm run build` : réussi, aucun lien interne mort. Avant ce lot, la même commande échouait sur `main` avec trois cibles mortes : le slug fautif de `barnum-effect-schaken.md` et deux pages d'archive anglaises inexistantes (11 et 12) visées par le sélecteur de langue néerlandais. Les deux causes sont corrigées, la pagination dans un commit séparé.
- `astro check` : aucune erreur, aucun avertissement.
- `npm test` sous Windows : 12 échecs déjà connus. Un treizième, `pinterest.test.mjs`, est apparu pendant une exécution en parallèle ; relancé seul, il passe.
- `npm run check:languages` échoue sous Windows, car le script attend des chemins avec `/`. Avec les séparateurs normalisés, le contrôle passe.

## Reste à faire

- Groupe B du classement, puis C ; comparer les articles du groupe D avant leur parution.
- Le même slug fautif `aangeleerde-hulpeloosheid-schaken` figure dans deux articles programmés : `zelfvervullende-profetie-schaken` (2 février 2027) et `sociale-vergelijking-schaken` (16 février 2027).
- Écarts anglais et portugais non examinés ici.
- Relecture par un locuteur néerlandais non faite.
