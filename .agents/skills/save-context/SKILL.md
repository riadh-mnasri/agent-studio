---
name: save-context
description: Enregistre une note de reprise locale avant un compactage, un clear ou un changement de session. À utiliser quand l’utilisateur demande de sauvegarder le contexte, tape /save-context ou invoque $save-context.
---

# Sauvegarder le contexte

Quand l’utilisateur demande une sauvegarde, écris une note Markdown dans `.data/context/` à la racine du dépôt Agent Studio. Utilise un nom unique comme `2026-11-28-181530-salle-de-controle.md`. Vérifie que ce dossier est ignoré par Git avant d’y écrire. En cas d’impossibilité, signale le blocage ou utilise un emplacement local autorisé que l’utilisateur a précisé.

La note doit permettre à une nouvelle session de reprendre le travail. Résume seulement ce qui est pertinent pour la reprise.

- **Objectif et contraintes** · demande en cours, décisions confirmées et limites d’autorisation.
- **État vérifié** · dépôt, branche, commit et changements locaux pertinents. Si un déploiement compte pour la reprise, indique l’environnement, la version et le dernier résultat observé.
- **Vérifications** · commandes utiles, résultats et éléments restant à confirmer. Distingue les tests réels des simulations.
- **Suite** · première action concrète, fichiers à relire et éventuels blocages. Indique les tâches ou processus actifs dont l’utilisateur doit pouvoir retrouver la trace.

Vérifie l’état du dépôt avec des commandes en lecture seule si c’est utile. Laisse les mots de passe, codes d’activation, jetons, cookies, clés et données privées hors de la note. Pour une dépendance à un secret, indique uniquement son nom ou le mécanisme qui le fournit.

Relis le fichier écrit. Donne son chemin et une phrase de reprise que l’utilisateur pourra envoyer après avoir compacté ou lancé une nouvelle session, par exemple `Lis .data/context/<fichier>.md et reprends la première action en attente.` Laisse l’utilisateur déclencher lui-même le compactage ou le clear. Une demande de sauvegarde autorise l’écriture de cette note locale.
