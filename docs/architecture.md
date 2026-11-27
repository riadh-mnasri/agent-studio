# Architecture et exploitation

## Composants

- `index.html` et `style.css` définissent la console responsive.
- `app.js` charge l’état et les journaux via des requêtes locales périodiques. Le formulaire de lancement et la confirmation d’arrêt utilisent des dialogues natifs.
- `server.py` sert les ressources web et lance les commandes Codex et Claude Code sans shell. Il transmet la consigne sur l’entrée standard. Les sorties standard et d’erreur sont regroupées dans un journal par exécution.
- `.data/runs.json` conserve l’historique. L’écriture se fait par remplacement atomique du fichier. Les journaux se trouvent dans `.data/<id>.log`.

## API locale

| Méthode et route | Fonction |
| --- | --- |
| `GET /api` | Retourne le jeton local, l’espace de travail, les assistants détectés et les exécutions |
| `GET /api/log/<id>` | Retourne la portion récente du journal dans `log` |
| `POST /api/run` | Lance une tâche avec `name`, `engine`, `directory` et `prompt` |
| `POST /api/stop/<id>` | Demande l’arrêt d’une tâche existante. Le corps JSON est `{}` |

L’API accepte les requêtes sur `127.0.0.1`. Les mutations vérifient également l’origine HTTP et le jeton de session envoyé dans `X-Local-Token`. Le jeton est renouvelé à chaque démarrage. Les consignes et les journaux sont conservés localement et peuvent contenir des informations de projet.

## Déploiement

La version actuelle est destinée à la boucle locale. Une console hébergée utilisable par plusieurs personnes requiert une authentification, un contrôle d’accès par exécution et un superviseur séparé du serveur web.

Pour le mode cloud, ce superviseur doit attribuer un environnement isolé à chaque tâche et utiliser des accès au dépôt ou aux fichiers propres à l’utilisateur. Pour le mode local, un connecteur associé à l’utilisateur doit établir une connexion sortante authentifiée et limiter les dossiers auxquels il donne accès. Dans les deux modes, le serveur web doit pouvoir identifier l’exécuteur d’une tâche, relayer ses journaux et confirmer l’arrêt.

## Vérifications locales

```bash
python3 -m unittest discover -s tests -v
node --check app.js
```

Les tests appellent le gestionnaire HTTP avec des commandes simulées et couvrent la validation des requêtes, les ressources web, le lancement, les journaux, l’arrêt et l’écriture de l’historique.

Pour vérifier le parcours complet, lancez une tâche courte dans un projet de test, consultez puis téléchargez son journal et relancez la tâche depuis sa fiche. Lancez ensuite une tâche assez longue pour confirmer que l’arrêt change son état et que l’historique reste disponible après redémarrage du serveur.
