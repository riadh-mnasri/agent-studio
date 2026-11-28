# Agent Studio

**Pilotez Codex et Claude Code depuis une console web locale.**

Agent Studio centralise le lancement des assistants, le suivi des tâches et l’historique d’exécution. Sélectionnez un projet, donnez une consigne à l’assistant et suivez ses sorties dans le navigateur.

`Python` · `JavaScript` · `Codex` · `Claude Code` · `macOS / Linux`

## Aperçu

![Deux missions Codex actives, avec leur durée et un accès au suivi, dans Agent Studio](docs/images/equipe-en-direct.jpg)

La section **En direct** affiche chaque mission active, y compris quand un même assistant en exécute plusieurs. **Ouvrir le suivi** donne accès à la chronologie des actions observées et au journal récent.

## Démarrage

**Prérequis** · Python 3.9+, un navigateur récent et au moins une commande authentifiée (`codex` ou `claude`) disponible dans le `PATH`.

Clonez le dépôt dans le dossier qui contient vos projets. Par défaut, Agent Studio utilise le dossier parent de son installation comme espace de travail.

```bash
cd agent-studio
python3 server.py
```

Ouvrez [http://127.0.0.1:8765](http://127.0.0.1:8765). Le panneau **Environnements** affiche le dossier de base et les assistants détectés.

## Parcours

| Action | Dans la console |
| --- | --- |
| Choisir une idée | **Missions** propose des consignes prêtes à adapter pour le code, les échecs, les contenus et le produit |
| Lancer | **Nouvelle exécution** → nom, assistant, dossier et consigne |
| Organiser le travail | **Salle de contrôle** permet de préparer un brouillon, suivre une mission et valider son résultat |
| Apprendre | **Guide** présente le parcours en français et en anglais avec des captures du suivi |
| Piloter un agent | **Poste de commande** regroupe ses missions actives, ses résultats récents et les actions de suivi et d’arrêt |
| Superviser | Sélectionnez une tâche pour voir son état, son code de sortie et son journal récent |
| Retrouver | Recherchez par nom, assistant ou dossier et filtrez par état |
| Arrêter | Sélectionnez une tâche active et confirmez **Arrêter** |
| Relancer | **Relancer avec cette consigne** ouvre un formulaire prérempli |
| Exporter | **Télécharger** enregistre la portion du journal affichée par la console |

## Environnements

| Mode | Disponibilité |
| --- | --- |
| Poste local | Le serveur lance les commandes avec la configuration du compte local |
| Cloud | L’interface signale que l’exécuteur reste à connecter |
| Windows | Le superviseur actuel utilise les groupes de processus POSIX. Sous Windows, lancez-le depuis WSL avec les assistants installés dans WSL |

L’historique et les journaux sont enregistrés dans `.data/`. Fermer le navigateur laisse tourner les tâches. Arrêter le serveur interrompt les tâches qu’il supervise.

## Documentation

- [Guide d’utilisation et dépannage](docs/utilisation.md)
- [Architecture, API et production](docs/architecture.md)
- [Configuration de la console HTTPS et du connecteur Mac](docs/acces-web.md)

## À propos du dépôt

**Description GitHub** · Console web de supervision pour Codex et Claude Code. Lancez, suivez, arrêtez et relancez vos agents IA.

**Tags GitHub** · `ai-agents`, `agent-orchestration`, `codex`, `claude-code`, `python`, `javascript`, `local-first`, `process-supervision`
