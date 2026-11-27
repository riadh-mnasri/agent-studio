# Accès web à Agent Studio

La console hébergée réutilise l’interface locale. La page **Connexion** accepte l’identifiant et le mot de passe choisis par le propriétaire. Lors de la première configuration, le code d’activation permet de créer le compte. Les commandes et les journaux nécessitent une session HTTPS authentifiée.

## Architecture

Le navigateur adresse les commandes à la console HTTPS. Un connecteur Python interroge le relais depuis le Mac et adresse les requêtes autorisées au serveur local sur `127.0.0.1`. Le relais utilise D1 pour les demandes et réponses temporaires. Les demandes expirées sont supprimées à la prochaine interrogation du connecteur. L’historique et les journaux complets restent sur le Mac.

Le serveur local doit rester ouvert pour lancer ou arrêter les missions à distance. Les missions tournent sur le Mac avec les comptes Codex et Claude Code déjà configurés. Le mode d’exécution isolé dans le cloud reste distinct de cet accès web.

## Préparation

1. Publier le Worker Sites avec la migration D1 dans `drizzle/`. La commande `node web/build.mjs` génère `dist/server/index.js`.
2. Configurer les secrets `SETUP_HASH`, `SETUP_EXPIRES_AT`, `PASSWORD_PEPPER` et `CONNECTOR_KEY`. Rendre la page de connexion accessible publiquement dans Sites après avoir publié le Worker qui protège la console.
3. Sur le Mac, démarrer `python3 server.py` depuis le dossier du projet.
4. Dans un second terminal, démarrer `python3 web/connector.py` avec une clé locale dans `.data/web-connector.key` (droits `0600`), ou saisir la clé à l’invite masquée.
5. Ouvrir la console HTTPS. Pour la première connexion, ouvrir **Première configuration**, saisir le code d’activation et choisir l’identifiant et le mot de passe. Se connecter et démarrer une mission de test. Vérifier le journal puis l’arrêt depuis l’interface.

Si la console affiche « Poste hors ligne », vérifier les deux terminaux. Si une requête de lancement expire, consulter l’historique avant de relancer. Une demande déjà reçue par le Mac peut avoir démarré une mission.

## Vérification locale du code

```bash
node web/build.mjs
node --input-type=module --check < dist/server/index.js
python3 -m py_compile web/connector.py
python3 -m unittest discover -s tests -v
```
