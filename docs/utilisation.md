# Guide d’utilisation

## Préparer les assistants

Ouvrez le terminal qui servira à lancer Agent Studio et vérifiez la disponibilité de la commande de votre choix.

```bash
command -v codex
command -v claude
```

Si une commande est introuvable, installez-la ou adaptez le `PATH` du terminal. Ouvrez l’assistant dans le terminal et authentifiez votre compte avant une première exécution dans la console. Les droits des agents et les règles de leurs CLI continuent de s’appliquer.

## Exécuter une tâche

1. Ouvrez **Nouvelle exécution**.
2. Nommez la tâche et choisissez un assistant.
3. Indiquez le chemin du projet, relatif au dossier affiché sous le champ. Un chemin absolu est aussi accepté s’il se trouve dans cet espace. Avec la configuration Codex par défaut, choisissez un dépôt Git accessible.
4. Décrivez le résultat attendu et les contraintes. Lancez l’exécution.
5. Consultez le journal récent dans le panneau de détails. Le téléchargement contient jusqu’à 120 000 octets récents. Le journal complet reste dans `.data/<id>.log`.

## Lire les états

| État | Signification |
| --- | --- |
| En cours | Le processus a été lancé |
| Arrêt en cours | Le serveur a envoyé une demande d’arrêt |
| Terminé | La CLI a quitté avec le code 0 |
| Échec | Le lancement a échoué ou la CLI a quitté avec un code différent de zéro |
| Arrêté | Le serveur a traité l’arrêt demandé |
| Interrompu | Le serveur a été arrêté ou a retrouvé une exécution active au redémarrage |

La réussite indique le code de sortie de la CLI. Vérifiez le résultat de la tâche dans le projet si nécessaire.

## Dépannage

| Symptôme | Vérification |
| --- | --- |
| Poste indisponible | Vérifiez que `python3 server.py` tourne et ouvrez l’URL affichée au démarrage |
| Port occupé | Lancez `AGENT_STUDIO_PORT=8766 python3 server.py`, puis ouvrez `http://127.0.0.1:8766` |
| Assistant introuvable | Vérifiez son installation dans le terminal qui exécute le serveur |
| Échec immédiat | Consultez le journal et vérifiez le compte CLI, le répertoire Git et les droits du projet |
| Dossier refusé | Vérifiez que le dossier existe et appartient à l’espace affiché dans **Environnements** |
| L’exécution attend un accord | Vérifiez les paramètres et autorisations du CLI. La console lance des commandes non interactives |
