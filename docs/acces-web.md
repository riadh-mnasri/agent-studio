# Accès web à Agent Studio

La console hébergée réutilise l’interface locale. La connexion est gérée par Sites avec le compte ChatGPT du propriétaire. Le compte autorisé est défini dans `OWNER_EMAIL`. Le mot de passe reste géré par le service de connexion.

## Architecture

Le navigateur adresse les commandes à la console HTTPS. Un connecteur Python interroge le relais depuis le Mac et adresse les requêtes autorisées au serveur local sur `127.0.0.1`. Le relais utilise D1 pour les demandes et réponses temporaires. Les demandes expirées sont supprimées à la prochaine interrogation du connecteur. L’historique et les journaux complets restent sur le Mac.

Le serveur local doit rester ouvert pour lancer ou arrêter les missions à distance. Les missions tournent sur le Mac avec les comptes Codex et Claude Code déjà configurés. Le mode d’exécution isolé dans le cloud reste distinct de cet accès web.

## Préparation

1. Publier le Worker Sites avec la migration D1 dans `drizzle/`. La commande `node web/build.mjs` génère `dist/server/index.js`.
2. Dans Sites, conserver l’accès réservé au propriétaire. Configurer les secrets `OWNER_EMAIL` et `CONNECTOR_KEY`. Le connecteur utilise aussi un jeton d’accès aux services Sites.
3. Sur le Mac, démarrer `python3 server.py` depuis le dossier du projet.
4. Dans un second terminal, démarrer `python3 web/connector.py` et saisir les deux identifiants du connecteur aux invites masquées.
5. Ouvrir la console HTTPS, se connecter et démarrer une mission de test. Vérifier le journal puis l’arrêt depuis l’interface.

Si la console affiche « Poste hors ligne », vérifier les deux terminaux. Si une requête de lancement expire, consulter l’historique avant de relancer. Une demande déjà reçue par le Mac peut avoir démarré une mission.

## Vérification locale du code

```bash
node web/build.mjs
node --input-type=module --check < dist/server/index.js
python3 -m py_compile web/connector.py
python3 -m unittest discover -s tests -v
```
