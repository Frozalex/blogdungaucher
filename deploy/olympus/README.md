Le classement Olympus est servi sur `/olympus/`. Le public l’ouvre sans code. Chaque équipe utilise son propre code d’accès sur la même page. Le jury utilise le sien.

### Préparer une manche sur le VPS

Depuis le dépôt du blog, ouvrir `deploy/olympus`. Créer le dossier de données privé, puis initialiser les deux équipes. La commande refuse de remplacer une fiche existante.

```sh
sudo install -d -o 1000 -g 1000 -m 700 /var/lib/olympus
docker compose run --rm --no-deps olympus node serveur.mjs init Atlas Titan
sudo less /var/lib/olympus/organisation.json
```

La fiche contient le code du jury, les deux accès équipe et quatre valeurs de flag par équipe dans l’ordre des épreuves. Avant de lancer le serveur, placer ces valeurs dans les activités ou remplacer les valeurs générées par les flags déjà préparés. Distribuer uniquement son code d’accès à chaque équipe. Le dossier privé se situe hors du dépôt et du répertoire servi par nginx.

```sh
docker compose up -d olympus
curl -fsS http://127.0.0.1:3084/olympus/api/classement
```

Dans le bloc HTTPS de `blogdungaucher.com`, inclure le fichier `deploy/olympus/nginx.conf` avec son chemin absolu sur le VPS. Tester avec `sudo nginx -t`, puis recharger nginx. Si nginx est lui-même conteneurisé, adapter la destination du proxy à l’adresse privée du service dans son réseau Docker. Vérifier `https://blogdungaucher.com/olympus/` depuis deux navigateurs. Pour une mise à jour des fichiers montés en lecture seule, redémarrer uniquement le service Olympus.

### Pendant le jeu

1. Le jury clique sur **Lancer le parcours** au départ commun. Les temps sont calculés depuis ce départ avec l’horloge du serveur.
2. Chaque équipe choisit l’épreuve, saisit le flag trouvé et clique sur **Envoyer**. Une réponse exacte vaut un point, une seule fois. La page affiche le temps par épreuve et le classement sur tous les écrans.
3. **Lancer le duel de 15 minutes** clôt les quatre premières épreuves. Chaque équipe remet son fichier Packet Tracer avec **Envoyer**. L’heure de remise est enregistrée à la réception complète du fichier.
4. Le jury télécharge le premier fichier en attente. Il valide ou rejette la remise selon la fiche d’arbitrage. Une équipe peut refaire un envoi après un rejet tant que le duel est ouvert. L’arbitrage des fichiers remis à temps peut se poursuivre après le délai. La première remise conforme rapporte deux points.
5. Le classement départage les équipes par total, puis par nombre de flags principaux, puis par ordre de réception du dernier flag principal. Les équipes sans résultat sont ex æquo.

Les scores et les preuves survivent au redémarrage du service. Exécuter une seule instance d’Olympus par dossier de données. Pour une autre manche, arrêter le service et conserver le dossier privé de la manche terminée avant d’initialiser un nouveau dossier vide.
