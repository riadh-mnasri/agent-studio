const byId = id => document.getElementById(id);
const copyEN = {
  'Aller aux exécutions': 'Skip to runs', 'Console d’exécution': 'Operations console', 'Activité': 'Activity',
  'Toute l’équipe': 'Entire team', 'Filtrer par assistant': 'Filter by assistant',
  'Agents': 'Agents', 'Missions': 'Missions', 'Guide': 'Guide', 'Environnements': 'Environments',
  'Connexion…': 'Connecting…', 'Équipe': 'Team', 'Langue': 'Language', 'Exécution': 'Execution',
  'Environnement': 'Environment', 'Poste local': 'Local machine', 'Équipe d’agents': 'Agent team',
  'Assigne des missions et suis le travail de ton équipe en direct.': 'Assign missions and follow your team’s work live.',
  'Nouvelle exécution': 'New run', 'Salle de contrôle': 'Control room', 'En cours': 'In progress',
  'À lancer': 'Ready to launch', 'À revoir': 'In review', 'Terminées': 'Completed', 'Terminé': 'Completed',
  'Sélectionne une mission pour voir ses détails.': 'Select a mission to see its details.',
  'Ouvrir le suivi': 'Open live view', 'Valider le résultat': 'Approve result', 'Arrêter': 'Stop',
  'En direct': 'Live', 'Postes de travail': 'Workstations', 'Collaborateur virtuel': 'Virtual teammate',
  'Ingénierie logicielle': 'Software engineering', 'Développement et revue de code': 'Development and code review',
  'Mission': 'Mission', 'Aucune mission assignée.': 'No mission assigned.', 'Suivre en direct': 'Follow live',
  'Dernière sortie': 'Latest output', 'Assigner une mission': 'Assign a mission', 'Poste de commande': 'Command desk',
  'Réussies': 'Successful', 'Échecs': 'Failed', 'Échec': 'Failed', 'Historique': 'History', 'Tous les états': 'All states',
  'Arrêtées': 'Stopped', 'Arrêté': 'Stopped', 'Arrêt en cours': 'Stopping', 'Interrompues': 'Interrupted', 'Interrompu': 'Interrupted',
  'Missions prêtes à assigner': 'Mission library', 'Choisis une mission, puis adapte le dossier et la consigne.': 'Pick a mission, then adapt its folder and instructions.',
  'Catégorie': 'Category', 'Toutes les catégories': 'All categories', 'Développement': 'Development',
  'Contenu': 'Content', 'Produit': 'Product', 'Guide illustré': 'Illustrated guide',
  'De la première mission à la validation de son résultat.': 'From your first mission to reviewing its result.',
  'Connecter un poste': 'Connect a machine',
  'Ouvre Environnements. Le poste local doit être connecté pour lancer un agent. Depuis la version web, démarre aussi le connecteur sur le Mac.': 'Open Environments. Your local machine must be connected to launch an agent. When using the hosted console, start the connector on your Mac as well.',
  'Voir les environnements': 'View environments', 'Préparer et assigner une mission': 'Prepare and assign a mission',
  'Choisis une idée dans Missions ou crée une exécution. Indique le dossier, l’agent et le résultat attendu. Enregistre la mission dans À lancer pour y revenir plus tard.': 'Choose a template in Missions or create a run. Enter the folder, agent and expected result. Save it under Ready to launch to come back later.',
  'Parcourir les missions': 'Browse missions', 'Suivre le travail': 'Follow the work',
  'Dans En cours, sélectionne une mission. Ouvre son suivi pour lire les messages et les actions observées, ou demande l’arrêt si nécessaire.': 'Select a mission under In progress. Open its live view to read messages and observed actions or request a stop.',
  'Vérifier le résultat': 'Review the result',
  'Dans À revoir, ouvre le journal et vérifie que le résultat répond à ta consigne. Clique sur Valider le résultat pour le classer dans Terminées.': 'Under In review, open the log and check the result against your instructions. Select Approve result to move it to Completed.',
  'Non configuré': 'Not configured', 'Un exécuteur cloud doit être connecté pour lancer des tâches à distance.': 'Connect a cloud runner to launch missions remotely.',
  'Missions en cours': 'Active missions', 'Résultats récents': 'Recent results', 'Tout l’historique': 'All history',
  'Relancer avec cette consigne': 'Rerun with these instructions', 'Voir la consigne': 'View instructions',
  'Activité observée': 'Observed activity', 'Journal récent': 'Recent log', 'Télécharger': 'Download',
  'Exécution sur ce poste': 'Execution on this machine', 'Nom': 'Name', 'Assistant': 'Assistant',
  'Dossier du projet': 'Project folder', 'Consigne': 'Instructions', 'Annuler': 'Cancel',
  'Enregistrer à lancer': 'Save for later', 'Lancer l’agent': 'Launch agent',
  'Arrêter cette exécution ?': 'Stop this run?',
  'Le processus de l’agent sera interrompu. Les sorties déjà enregistrées resteront dans le journal.': 'The agent process will be stopped. Existing output will remain in the log.',
  'Arrêter l’agent': 'Stop agent', 'Sélectionne une mission': 'Select a mission', 'État des missions': 'Mission status',
  'Navigation principale': 'Main navigation', 'Vue d’ensemble': 'Overview', 'Bilan de l’agent': 'Agent summary',
  'Rechercher une exécution': 'Search runs', 'Rechercher…': 'Search…', 'Filtrer par état': 'Filter by status',
  'Fermer': 'Close', 'Fermer le suivi': 'Close live view', 'Fermer le poste de commande': 'Close command desk',
  'Ex. Revue du projet': 'e.g. Project review', 'Ex. mon-projet': 'e.g. my-project',
  'Décris la tâche, le résultat attendu et les contraintes.': 'Describe the task, expected result and constraints.',
  'Aperçu du journal': 'Log preview', 'Journal de l’agent': 'Agent log',
  'Deux missions Codex en cours dans Agent Studio': 'Two Codex missions running in Agent Studio',
  'Vue de suivi avec chronologie et journal': 'Live view with timeline and log', 'Se déconnecter': 'Sign out',
  'Préparer la mission': 'Prepare mission', 'Poste connecté': 'Machine connected', 'Poste indisponible': 'Machine unavailable',
  'Connecté': 'Connected', 'Indisponible': 'Unavailable', 'Hors ligne': 'Offline', 'Introuvable': 'Not found',
  'En mission': 'On a mission', 'Disponible': 'Available', 'Mission en cours': 'Current mission', 'Dernière mission': 'Last mission',
  'En attente de la première sortie…': 'Waiting for the first output…',
  'Connexion au poste…': 'Connecting to machine…', 'Poste hors ligne': 'Machine offline',
  'Aucune mission en cours': 'No active missions', 'Aucune mission en cours.': 'No active missions.',
  'Aucun résultat disponible.': 'No results available.', 'Aucune mission dans cette colonne.': 'No missions in this view.',
  'Voir le journal': 'View log', 'Chargement de l’historique…': 'Loading history…',
  'Aucun résultat': 'No results', 'Aucune exécution': 'No runs yet',
  'Démarre le serveur local pour accéder à tes tâches.': 'Start the local server to see your tasks.',
  'Modifie la recherche ou le filtre.': 'Change the search or filter.',
  'Lance un agent pour suivre son activité ici.': 'Launch an agent to follow its activity here.',
  'Mission lancée': 'Mission started', 'Commande': 'Command', 'Analyse': 'Analysis', 'Sortie du CLI': 'CLI output',
  'En attente de la première activité lisible.': 'Waiting for the first readable activity.',
  'Aucune sortie pour le moment.': 'No output yet.', 'Chargement…': 'Loading…',
  'Ce résultat ne peut pas être validé.': 'This result cannot be approved.',
  'Cette mission n’est plus à lancer.': 'This mission is no longer waiting to launch.',
  'Le connecteur sélectionné est hors ligne.': 'The selected connector is offline.',
  'Choisis un dossier existant dans ton espace de travail.': 'Choose an existing folder within your workspace.'
};
const language = new URLSearchParams(location.search).get('lang') ??
  document.cookie.split('; ').find(item => item.startsWith('studio_language='))?.split('=')[1] ?? 'fr';
const english = language === 'en';
const t = message => english ? copyEN[message] ?? message : message;
const plural = (count, fr, en) => count + ' ' + (english ? en : fr)[count === 1 ? 0 : 1];
const formatLanguage = english ? 'en-GB' : 'fr-FR';

function localizePage() {
  document.documentElement.lang = english ? 'en' : 'fr';
  byId('language').value = document.documentElement.lang;
  if (!english) return;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const original = node.nodeValue.trim();
    if (copyEN[original]) node.nodeValue = node.nodeValue.replace(original, copyEN[original]);
  }
  for (const element of document.querySelectorAll('[aria-label], [alt], [placeholder]')) {
    for (const key of ['aria-label', 'alt', 'placeholder']) {
      const value = element.getAttribute(key);
      if (value && copyEN[value]) element.setAttribute(key, copyEN[value]);
      else if (key === 'aria-label' && value?.startsWith('Assigner une mission à ')) {
        element.setAttribute(key, value.replace('Assigner une mission à ', 'Assign a mission to '));
      } else if (key === 'aria-label' && value?.startsWith('Ouvrir le poste de commande de ')) {
        element.setAttribute(key, value.replace('Ouvrir le poste de commande de ', 'Open command desk for '));
      }
    }
  }
}
const form = byId('launch');
const submit = byId('submit');
const launchDialog = byId('launch-dialog');
const stopDialog = byId('stop-dialog');
const newRun = byId('new-run');
const stop = byId('stop');
const list = byId('runs');
const log = byId('log');
const liveBoard = byId('live-board');
const liveRows = byId('live-board-runs');
const detail = byId('detail');
const commandDesk = byId('command-desk');
let deskEngine;
const download = byId('download');
const filter = byId('filter');
const search = byId('search');
const engines = form.elements.engine;
const agentCards = [...document.querySelectorAll('.agent-card')];
const missionCategory = byId('mission-category');
const missionLibrary = byId('mission-library');
const missionTemplates = [
  {category: 'Développement', name: 'Revoir mes changements Git', directory: '', engine: 'Codex',
    description: 'Identifier les régressions possibles avant un commit.',
    prompt: 'Examine le diff et les changements locaux. Classe les risques de régression par gravité, donne les références fichier et ligne et propose les vérifications à effectuer. Ne modifie aucun fichier.'},
  {category: 'Développement', name: 'Passer un projet Kotlin au crible', directory: 'kotlin-training', engine: 'Codex',
    description: 'Repérer les points fragiles dans le code et les tests.',
    prompt: 'Inspecte le projet Kotlin. Cherche les cas limites de nullabilité, les erreurs métier mal traitées et les tests manquants. Donne trois améliorations prioritaires, étayées par des exemples du dépôt. Ne modifie aucun fichier.'},
  {category: 'Développement', name: 'Préparer une release', directory: '', engine: 'Claude Code',
    description: 'Préparer les notes de version et une liste de vérification.',
    prompt: 'Lis l’historique Git récent et la documentation. Prépare un brouillon de notes de version, une checklist avant publication et les points à vérifier manuellement. Décris les informations manquantes. Ne publie rien et ne modifie aucun fichier.'},
  {category: 'Développement', name: 'Vérifier le guide de démarrage', directory: 'agent-studio', engine: 'Claude Code',
    description: 'Repérer les étapes ambiguës pour un nouvel utilisateur.',
    prompt: 'Compare le README et la documentation avec le code actuel. Liste les prérequis manquants, les commandes à corriger et les différences entre les fonctionnalités annoncées et disponibles. Propose le texte des corrections dans le rapport. Ne modifie aucun fichier.'},
  {category: 'Échecs', name: 'Vérifier une leçon RiaChess', directory: 'riachess', engine: 'Codex',
    description: 'Contrôler les positions, la notation et les explications.',
    prompt: 'Choisis la leçon d’échecs modifiée le plus récemment dans le dépôt. Vérifie la cohérence des FEN, de la notation et des explications. Utilise les outils locaux déjà disponibles pour vérifier la légalité des coups. Signale ce que tu ne peux pas confirmer. Ne modifie aucun fichier.'},
  {category: 'Échecs', name: 'Préparer trois exercices progressifs', directory: 'theory-master', engine: 'Codex',
    description: 'Trouver des exercices adaptés à un même thème.',
    prompt: 'Choisis un thème présent dans le catalogue local. Sélectionne trois exercices existants de difficulté croissante. Pour chacun, donne la référence, une consigne courte, un indice et la solution issue des sources locales. Ne modifie aucun fichier.'},
  {category: 'Contenu', name: 'Préparer trois Shorts d’échecs', directory: 'riachess', engine: 'Claude Code',
    description: 'Transformer les leçons existantes en scripts courts.',
    prompt: 'Repère trois leçons locales pouvant devenir des Shorts de 30 à 45 secondes. Pour chacune, propose un titre, une accroche, le déroulé, la voix off et une description. Appuie-toi sur les positions et solutions du dépôt. Ne publie rien et ne modifie aucun fichier.'},
  {category: 'Contenu', name: 'Écrire un post LinkedIn technique', directory: 'agentic-academy', engine: 'Claude Code',
    description: 'Partir d’un exemple concret sur les agents IA.',
    prompt: 'Identifie un exemple concret lié aux agents IA dans le dépôt. Rédige un brouillon LinkedIn en français avec une accroche, une explication courte, un exemple et une question finale. Cite la source locale de l’exemple. Ne publie rien et ne modifie aucun fichier.'},
  {category: 'Contenu', name: 'Préparer une démo de cinq minutes', directory: 'agent-studio', engine: 'Claude Code',
    description: 'Préparer un déroulé, les manipulations et un plan de secours.',
    prompt: 'Lis les fonctionnalités et la documentation. Prépare une démo de cinq minutes avec le fil conducteur, les actions à montrer et un plan de secours si un assistant est indisponible. Indique les éléments à préparer avant la démo. Ne lance aucune exécution et ne modifie aucun fichier.'},
  {category: 'Produit', name: 'Auditer une interface mobile', directory: 'agent-studio', engine: 'Codex',
    description: 'Trouver les difficultés de navigation sur petit écran.',
    prompt: 'Examine le HTML, le CSS et le JavaScript côté mobile. Analyse les zones tactiles, la navigation clavier, la lisibilité, les débordements et les états vides. Classe les problèmes avec leurs références et propose une vérification pour chacun. Ne modifie aucun fichier.'},
  {category: 'Produit', name: 'Préparer le point projet de la semaine', directory: 'agent-studio', engine: 'Claude Code',
    description: 'Résumer le travail récent et proposer les trois priorités.',
    prompt: 'Analyse les commits et la documentation locale des sept derniers jours. Rédige un point projet avec les changements livrés, les sujets en attente et trois priorités. Appuie chaque point sur un commit ou un fichier. Ne publie rien et ne modifie aucun fichier.'},
];
const templateEnglish = [
  ['Review my Git changes', 'Identify possible regressions before committing.', 'Review the diff and local changes. Rank regression risks by severity, include file and line references, and suggest checks. Do not modify files.'],
  ['Review a Kotlin project', 'Find fragile spots in code and tests.', 'Inspect the Kotlin project for nullability edge cases, weak error handling and missing tests. Report three improvements with examples. Do not modify files.'],
  ['Prepare a release', 'Draft release notes and a checklist.', 'Read the recent Git history and documentation. Draft release notes, a pre-release checklist and manual checks. State what is missing. Do not publish or change files.'],
  ['Check the getting started guide', 'Find gaps for new users.', 'Compare the README and documentation with the current code. Identify missing prerequisites, incorrect commands and discrepancies. Provide suggested edits in your report. Do not change files.'],
  ['Check a RiaChess lesson', 'Review the positions, notation and explanations.', 'Choose the most recently changed chess lesson and check its FENs, notation and explanations. Use available local tools to verify legal moves. Flag anything you cannot verify. Do not modify files.'],
  ['Prepare three progressive exercises', 'Find exercises on one theme at increasing difficulty.', 'Choose a theme in the local catalogue. Select three existing exercises of increasing difficulty and give their references, instructions, hints and sourced solutions. Do not modify files.'],
  ['Prepare three chess Shorts', 'Turn existing lessons into short scripts.', 'Choose three local lessons that could become 30–45 second Shorts. Propose a title, hook, outline, voiceover and description for each. Use positions and solutions from the repository. Do not publish or change files.'],
  ['Draft a technical LinkedIn post', 'Use a concrete example about AI agents.', 'Find an example about AI agents in the repository. Draft an English LinkedIn post with a hook, short explanation, example and closing question. Cite the local source. Do not publish or change files.'],
  ['Prepare a five-minute demo', 'Plan the sequence, examples and fallback.', 'Read the features and documentation. Plan a five-minute demo with a narrative, actions and a fallback if an assistant is unavailable. List preparations. Do not start runs or change files.'],
  ['Audit a mobile interface', 'Identify usability issues on small screens.', 'Review the HTML, CSS and JavaScript for mobile. Check touch targets, keyboard navigation, readability, overflow and empty states. Rank findings and suggest a check for each. Do not change files.'],
  ['Prepare a weekly project update', 'Summarize recent work and propose three priorities.', 'Read the past seven days of commits and local documentation. Summarize delivered changes, open items and three priorities, each backed by a commit or file. Do not publish or change files.']
];
for (const [index, mission] of missionTemplates.entries()) {
  if (english) [mission.name, mission.description, mission.prompt] = templateEnglish[index];
}
const clearAgent = byId('clear-agent');
const avatarByEngine = Object.fromEntries(agentCards.map(card => [card.dataset.engine, card.dataset.avatar]));
let agentFilter;
const formatDate = new Intl.DateTimeFormat(formatLanguage, {dateStyle: 'medium', timeStyle: 'short'});
const targetSelect = byId('target');
const draftSave = byId('draft-save');
const lanes = [...document.querySelectorAll('[data-lane]')];
const boardPeople = [...document.querySelectorAll('[data-board-engine]')];
let boardEngine = '';
let target = 'local';
let missionWorkflow = false;
let draftEditing;
let lane = 'active';
let boardId;
let boardSnapshot;
let token;
let runs = [];
let selected;
let stopping;
let online = null;
let installed = {};
let busy = false;
let listSnapshot;
let logSnapshot = '';
let logRequest = 0;
const missionOutput = new Map();

function cleanLog(content) {
  return content.replace(/\x1b\[[0-?]*[ -/]*[@-~]/g, '');
}

function latestOutput(content) {
  return cleanLog(content).trim().split(/\r?\n/).reverse()
    .map(line => line.trim()).find(line => /[\p{L}\p{N}]/u.test(line))?.slice(0, 250) ?? '';
}

const isActive = run => ['En cours', 'Arrêt en cours'].includes(run.status);

async function api(path, body) {
  const options = {signal: AbortSignal.timeout(6500), headers: {'X-Agent-Target': target}};
  if (body !== undefined) {
    options.method = 'POST';
    Object.assign(options.headers, {'Content-Type': 'application/json', 'X-Local-Token': token});
    options.body = JSON.stringify(body);
  }
  const response = await fetch(path, options);
  const data = await response.json();
  if (!response.ok) throw new Error(t(data.error));
  return data;
}

function showError(error, id = 'error') {
  const message = byId(id);
  message.textContent = error?.message ?? '';
  message.hidden = !error;
}

function renderMissionLibrary() {
  const category = missionCategory.value;
  const visible = missionTemplates.filter(mission => category === 'all' || mission.category === category);
  missionLibrary.replaceChildren();
  for (const mission of visible) {
    const card = document.createElement('article');
    card.className = 'library-card';
    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = mission.category === 'Échecs' && english ? 'Chess' : t(mission.category);
    const name = document.createElement('h3');
    name.textContent = mission.name;
    const description = document.createElement('p');
    description.textContent = mission.description;
    const action = document.createElement('button');
    action.type = 'button';
    action.className = 'secondary';
    action.textContent = t('Préparer la mission');
    action.setAttribute('aria-label', t('Préparer la mission') + ' · ' + mission.name);
    action.addEventListener('click', () => {
      const available = Object.keys(installed).filter(engine => installed[engine]);
      const engine = available.includes(mission.engine) ? mission.engine : available[0] ?? mission.engine;
      openLaunch({...mission, engine});
    });
    card.append(badge, name, description, action);
    missionLibrary.append(card);
  }
}

function applyConnection() {
  const label = t(online ? 'Poste connecté' : online === null ? 'Connexion…' : 'Poste indisponible');
  byId('indicator').dataset.online = String(online);
  if (byId('connection').textContent !== label) byId('connection').textContent = label;
  setBadge(byId('local-state'), online ? 'Connecté' : 'Indisponible', online ? 'good' : 'bad');
  newRun.disabled = !online || !Object.values(installed).some(Boolean);
  submit.disabled = !online || busy || !installed[engines.value];
  draftSave.disabled = !online || busy;
  byId('close-dialog').disabled = busy;
  byId('cancel-dialog').disabled = busy;
}

function setBadge(element, label, tone = '') {
  element.textContent = t(label);
  element.classList.add('badge');
  element.dataset.tone = tone;
}

function showStatus(element, run) {
  const tone = isActive(run) ? 'live' : ({Terminé: 'good', Échec: 'bad'}[run.status] ?? '');
  setBadge(element, run.status, tone);
}

function elapsed(start, end) {
  const seconds = Math.max(0, Math.floor(end - start));
  const minutes = Math.floor(seconds / 60);
  if (!minutes) return seconds + ' s';
  const hours = Math.floor(minutes / 60);
  return hours ? hours + ' h ' + minutes % 60 + ' min' : minutes + ' min ' + seconds % 60 + ' s';
}

function renderTeam() {
  let working = 0;
  for (const card of agentCards) {
    const engine = card.dataset.engine;
    const available = online && installed[engine];
    const history = runs.filter(run => run.engine === engine && run.status !== 'À lancer');
    const active = history.filter(isActive);
    const mission = active[0] ?? history[0];
    const state = card.querySelector('.agent-state');
    const link = card.querySelector('.mission-link');
    const note = card.querySelector('.mission-status');
    if (available && active.length) working++;
    const label = online === null ? 'Connexion…' : !online ? 'Hors ligne' : !available ? 'Introuvable' : active.length ? 'En mission' : 'Disponible';
    setBadge(state, label, available ? (active.length ? 'live' : 'good') : '');
    card.dataset.active = String(available && active.length > 0);
    card.querySelector('.agent-launch').disabled = !available || busy;
    card.querySelector('.mission-heading h4').textContent = t(active.length ? 'Mission en cours' : 'Dernière mission');
    card.querySelector('.mission-empty').hidden = Boolean(mission);
    link.hidden = !mission;
    link.dataset.runId = mission?.id ?? '';
    link.querySelector('.mission-title').textContent = mission?.name ?? '';
    link.querySelector('.follow-live').hidden = !(available && active.length);
    link.setAttribute('aria-label', mission ? 'Ouvrir le suivi de ' + mission.name : '');
    note.hidden = !mission;
    note.textContent = t(mission?.status ?? '');
    const activity = card.querySelector('.mission-activity');
    activity.hidden = !(available && active.length);
    if (!activity.hidden) {
      card.querySelector('.activity-line').textContent =
        missionOutput.get(mission.id) || t('En attente de la première sortie…');
    }
    const end = mission?.ended ?? (mission && isActive(mission) ? Date.now() / 1000 : null);
    card.querySelector('.mission-time').textContent = mission && end !== null ? elapsed(mission.started, end) : '';
  }
  const summary = byId('team-summary');
  summary.dataset.active = String(working > 0);
  summary.textContent = online === null ? t('Connexion au poste…') : !online ? t('Poste hors ligne') : working === 0 ? t('Aucune mission en cours') :
    plural(working, ['agent au travail', 'agents au travail'], ['agent at work', 'agents at work']);
}

function renderLiveBoard() {
  const active = online ? runs.filter(isActive) : [];
  liveBoard.hidden = active.length === 0;
  const count = active.length;
  byId('live-count').textContent = plural(count, ['mission en cours', 'missions en cours'], ['active mission', 'active missions']);
  const ids = active.map(run => run.id).join(',');
  if (liveRows.dataset.ids !== ids) {
    liveRows.dataset.ids = ids;
    liveRows.replaceChildren();
    for (const run of active) {
      const row = document.createElement('button');
      row.className = 'live-run';
      row.type = 'button';
      const portrait = document.createElement('span');
      portrait.className = 'live-avatar';
      portrait.dataset.avatar = avatarByEngine[run.engine] ?? '';
      portrait.setAttribute('aria-hidden', 'true');
      const content = document.createElement('span');
      content.className = 'live-content';
      const title = document.createElement('strong');
      title.textContent = run.name;
      const info = document.createElement('small');
      content.append(title, info);
      const action = document.createElement('span');
      action.className = 'live-action';
      action.textContent = t('Ouvrir le suivi');
      row.append(portrait, content, action);
      row.addEventListener('click', () => select(run.id));
      liveRows.append(row);
    }
  }
  for (const [index, run] of active.entries()) {
    const info = liveRows.children[index].querySelector('small');
    info.textContent = [run.engine, t(run.status), elapsed(run.started, Date.now() / 1000)].join(' · ');
  }
}

function renderDeskList(container, items, emptyMessage) {
  const snapshot = JSON.stringify([deskEngine, items.map(run => [run.id, run.status])]);
  if (container.dataset.snapshot !== snapshot) {
    container.dataset.snapshot = snapshot;
    container.replaceChildren();
    if (!items.length) {
      const empty = document.createElement('p');
      empty.className = 'desk-empty';
      empty.textContent = t(emptyMessage);
      container.append(empty);
    }
    for (const run of items) {
      const row = document.createElement('article');
      row.className = 'desk-run';
      const header = document.createElement('div');
      header.className = 'desk-run-head';
      const title = document.createElement('h4');
      title.textContent = run.name;
      const state = document.createElement('span');
      showStatus(state, run);
      header.append(title, state);
      const meta = document.createElement('p');
      meta.className = 'desk-meta muted';
      const excerpt = document.createElement('p');
      excerpt.className = 'desk-excerpt';
      const actions = document.createElement('div');
      actions.className = 'desk-run-actions';
      const follow = document.createElement('button');
      follow.type = 'button';
      follow.className = 'secondary';
      follow.textContent = t(isActive(run) ? 'Suivre en direct' : 'Voir le journal');
      follow.addEventListener('click', () => select(run.id));
      actions.append(follow);
      if (run.status === 'En cours') {
        const halt = document.createElement('button');
        halt.type = 'button';
        halt.className = 'danger desk-stop';
        halt.textContent = t('Arrêter');
        halt.addEventListener('click', () => confirmStop(run.id));
        actions.append(halt);
      }
      row.append(header, meta, excerpt, actions);
      container.append(row);
    }
  }
  for (const [index, run] of items.entries()) {
    const row = container.children[index];
    const end = run.ended ?? (isActive(run) ? Date.now() / 1000 : null);
    row.querySelector('.desk-meta').textContent = formatDate.format(run.started * 1000) +
      (end === null ? '' : ' · ' + elapsed(run.started, end));
    const excerpt = row.querySelector('.desk-excerpt');
    excerpt.hidden = !isActive(run);
    if (!excerpt.hidden) excerpt.textContent = missionOutput.get(run.id) || t('En attente de la première sortie…');
    const halt = row.querySelector('.desk-stop');
    if (halt) halt.disabled = !online || busy;
  }
}

function renderCommandDesk() {
  if (!commandDesk.open) return;
  const history = runs.filter(run => run.engine === deskEngine && run.status !== 'À lancer');
  const active = history.filter(isActive);
  const recent = history.filter(run => !isActive(run)).slice(0, 6);
  byId('desk-active-count').textContent = active.length;
  byId('desk-done-count').textContent = history.filter(run => run.status === 'Terminé').length;
  byId('desk-failed-count').textContent = history.filter(run => run.status === 'Échec').length;
  byId('desk-launch').disabled = !online || !installed[deskEngine] || busy;
  renderDeskList(byId('desk-active-list'), active, 'Aucune mission en cours.');
  renderDeskList(byId('desk-recent-list'), recent, 'Aucun résultat disponible.');
}

function openCommandDesk(card) {
  deskEngine = card.dataset.engine;
  byId('desk-title').textContent = t('Poste de commande') + ' · ' + deskEngine;
  byId('desk-role').textContent = card.querySelector('.agent-role').textContent;
  commandDesk.querySelector('.desk-portrait').dataset.avatar = card.dataset.avatar;
  showError(null, 'desk-error');
  commandDesk.showModal();
  renderCommandDesk();
}

function missionLane(run) {
  if (run.status === 'À lancer') return 'draft';
  if (isActive(run)) return 'active';
  if (missionWorkflow && run.status === 'Terminé' && !run.reviewed) return 'review';
  return 'done';
}

function renderWorkboard() {
  for (const person of boardPeople) person.setAttribute('aria-pressed', String(person.dataset.boardEngine === boardEngine));
  const scoped = boardEngine ? runs.filter(run => run.engine === boardEngine) : runs;
  for (const tab of lanes) {
    tab.setAttribute('aria-pressed', String(tab.dataset.lane === lane));
    tab.querySelector('strong').textContent = scoped.filter(run => missionLane(run) === tab.dataset.lane).length;
  }
  const visible = scoped.filter(run => missionLane(run) === lane);
  const item = visible.find(run => run.id === boardId) ?? visible[0];
  boardId = item?.id;
  const list = byId('workboard-runs');
  const snapshot = JSON.stringify([lane, boardId, visible.map(run => [run.id, run.status])]);
  if (snapshot !== boardSnapshot) {
    boardSnapshot = snapshot;
    const focused = document.activeElement?.dataset.boardId;
    list.replaceChildren();
    if (!visible.length) {
      const empty = document.createElement('p');
      empty.className = 'muted workboard-message';
      empty.textContent = t('Aucune mission dans cette colonne.');
      list.append(empty);
    }
    for (const run of visible) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'workboard-run';
      button.dataset.boardId = run.id;
      button.setAttribute('aria-pressed', String(run.id === boardId));
      const title = document.createElement('strong');
      title.textContent = run.name;
      const meta = document.createElement('small');
      meta.textContent = run.engine + ' · ' + t(run.status);
      button.append(title, meta);
      button.addEventListener('click', () => { boardId = run.id; renderWorkboard(); });
      list.append(button);
      if (focused === run.id) button.focus();
    }
  }
  byId('workboard-selection').hidden = !item;
  byId('workboard-empty').hidden = Boolean(item);
  if (!item) return;
  byId('workboard-name').textContent = item.name;
  const status = byId('workboard-status');
  showStatus(status, item);
  if (lane === 'review') status.textContent = t('À revoir');
  const end = item.ended ?? (isActive(item) ? Date.now() / 1000 : null);
  byId('workboard-engine').textContent = item.engine + ' · ' + t(target === 'cloud' ? 'Cloud' : 'Poste local') +
    (end === null ? '' : ' · ' + elapsed(item.started, end));
  byId('workboard-prompt').textContent = item.prompt;
  byId('workboard-open').textContent = t(lane === 'draft' ? 'Préparer la mission' : 'Ouvrir le suivi');
  byId('workboard-review').hidden = lane !== 'review';
  byId('workboard-review').disabled = !online || busy;
  byId('workboard-stop').hidden = item.status !== 'En cours';
  byId('workboard-stop').disabled = !online || busy;
  const preview = byId('workboard-log');
  preview.hidden = lane === 'draft';
  if (!preview.hidden) preview.textContent = missionOutput.get(boardId) || t('En attente de la première sortie…');
}

function render() {
  byId('active').textContent = runs.filter(isActive).length;
  byId('completed').textContent = runs.filter(run => run.status === 'Terminé').length;
  byId('failed').textContent = runs.filter(run => run.status === 'Échec').length;
  byId('total').textContent = runs.filter(run => run.status !== 'À lancer').length;
  renderTeam();
  renderLiveBoard();
  renderCommandDesk();
  renderWorkboard();
  clearAgent.hidden = !agentFilter;
  clearAgent.textContent = agentFilter ? agentFilter + ' ×' : '';
  clearAgent.setAttribute('aria-label', 'Retirer le filtre par assistant');
  const query = search.value.trim().toLocaleLowerCase('fr');
  const visible = runs.filter(run => run.status !== 'À lancer' &&
    (!agentFilter || run.engine === agentFilter) &&
    (filter.value === 'all' || (filter.value === 'active' ? isActive(run) : run.status === filter.value)) &&
    [run.name, run.engine, run.directory].some(value => value.toLocaleLowerCase('fr').includes(query))
  );
  byId('count').textContent = visible.length;
  const snapshot = JSON.stringify([online, selected, visible.map(({id, status}) => [id, status])]);
  if (listSnapshot !== snapshot) {
    listSnapshot = snapshot;
    const focused = list.contains(document.activeElement) ? document.activeElement.dataset.runId : null;
    list.replaceChildren();
    if (!visible.length) {
      const empty = document.createElement('p');
      empty.className = 'empty';
      const title = document.createElement('strong');
      title.textContent = t(online === null ? 'Chargement de l’historique…' : !online ? 'Poste indisponible' : runs.length ? 'Aucun résultat' : 'Aucune exécution');
      empty.append(title, t(online === null ? '' : !online ? 'Démarre le serveur local pour accéder à tes tâches.' :
        runs.length ? 'Modifie la recherche ou le filtre.' : 'Lance un agent pour suivre son activité ici.'));
      list.append(empty);
    }
    for (const run of visible) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'run';
      button.dataset.runId = run.id;
      button.setAttribute('aria-pressed', String(selected === run.id));
      const avatar = document.createElement('span');
      avatar.className = 'run-avatar';
      avatar.dataset.avatar = avatarByEngine[run.engine] ?? '';
      avatar.setAttribute('aria-hidden', 'true');
      avatar.textContent = run.engine === 'Codex' ? '✦' : '✳';
      const description = document.createElement('span');
      const title = document.createElement('strong');
      title.textContent = run.name;
      const meta = document.createElement('small');
      meta.textContent = run.engine + ' · ' + formatDate.format(run.started * 1000);
      description.append(title, meta);
      const status = document.createElement('span');
      showStatus(status, run);
      button.append(avatar, description, status);
      button.addEventListener('click', () => select(run.id));
      list.append(button);
      if (run.id === focused) button.focus();
    }
  }
  const run = runs.find(item => item.id === selected);
  if (!run) return;
  byId('run-name').textContent = run.name;
  showStatus(byId('run-status'), run);
  const meta = [run.engine, formatDate.format(run.started * 1000)];
  if (typeof run.ended === 'number') {
    const seconds = Math.max(0, Math.round(run.ended - run.started));
    meta.push(seconds < 60 ? seconds + ' s' : Math.floor(seconds / 60) + ' min ' + seconds % 60 + ' s');
  }
  if (Number.isInteger(run.code)) meta.push('Code ' + run.code);
  byId('run-meta').textContent = meta.join(' · ');
  byId('run-directory').textContent = run.directory;
  byId('run-prompt').textContent = run.prompt;
  stop.hidden = !isActive(run);
  stop.disabled = !online || busy || run.status !== 'En cours';
  byId('reuse').disabled = !online || !installed[run.engine];
}

function renderTimeline(content) {
  const run = runs.find(item => item.id === selected);
  if (!run) return;
  const lines = cleanLog(content).split(/\r?\n/);
  const steps = [];
  for (let i = 0; i < lines.length - 1; i++) {
    const marker = lines[i].trim();
    if (!['codex', 'exec', 'thinking'].includes(marker)) continue;
    const next = lines[i + 1].trim();
    if (!next || next.startsWith('--------')) continue;
    const type = {codex: 'Message', exec: 'Commande', thinking: 'Analyse'}[marker];
    steps.push([type, next.slice(0, 240)]);
  }
  if (content.trim() && !steps.length) steps.push(['Sortie du CLI', latestOutput(content)]);
  const events = [['Mission lancée', formatDate.format(run.started * 1000)], ...steps.slice(-6)];
  if (!isActive(run)) events.push([run.status, Number.isInteger(run.code) ? 'Code de sortie ' + run.code : '']);
  else if (!steps.length) events.push(['En cours', 'En attente de la première activité lisible.']);
  const timeline = byId('timeline');
  const snapshot = JSON.stringify(events);
  if (timeline.dataset.snapshot === snapshot) return;
  timeline.dataset.snapshot = snapshot;
  timeline.replaceChildren();
  for (const [label, description] of events) {
    const event = document.createElement('li');
    const heading = document.createElement('strong');
    heading.textContent = t(label);
    const text = document.createElement('p');
    text.textContent = t(description);
    event.append(heading, text);
    timeline.append(event);
  }
}

async function loadLog(id) {
  if (!id) return;
  const request = ++logRequest;
  const {log: content} = await api('/api/log/' + id);
  if (selected !== id || request !== logRequest) return;
  logSnapshot = content;
  download.disabled = !content;
  const updated = cleanLog(content) || t('Aucune sortie pour le moment.');
  renderTimeline(content);
  if (log.textContent === updated) return;
  const follow = log.scrollHeight - log.clientHeight - log.scrollTop < 24;
  log.textContent = updated;
  if (follow) log.scrollTop = log.scrollHeight;
}

function select(id) {
  if (selected !== id) {
    selected = id;
    log.textContent = t('Chargement…');
    logSnapshot = '';
    download.disabled = true;
    byId('prompt-details').open = false;
  }
  render();
  renderTimeline('');
  showError(null, 'detail-error');
  if (!detail.open) detail.showModal();
  byId('run-name').focus();
  if (online) loadLog(id).catch(error => showError(error, 'detail-error'));
}

async function refresh() {
  if (busy) return;
  const requestedTarget = target;
  const state = await api('/api');
  if (busy || requestedTarget !== target) return;
  token = state.token;
  runs = state.runs;
  online = state.connected !== false;
  missionWorkflow = state.missionWorkflow === true;
  const devices = state.environments ?? {local: {configured: true, connected: online}, cloud: {configured: false, connected: false}};
  targetSelect.options[1].disabled = !devices.cloud.configured;
  setBadge(byId('cloud-state'), t(devices.cloud.connected ? 'Connecté' : devices.cloud.configured ? 'Hors ligne' : 'Non configuré'), devices.cloud.connected ? 'good' : '');
  const engineList = byId('engine-list');
  if (JSON.stringify(installed) !== JSON.stringify(state.engines)) {
    installed = state.engines;
    engineList.replaceChildren();
    for (const option of engines.options) {
      option.disabled = !installed[option.value];
      const item = document.createElement('li');
      item.textContent = option.value + (option.disabled ? (english ? ' · not found' : ' · introuvable') : (english ? ' · detected' : ' · détecté'));
      engineList.append(item);
    }
  }
  if (engines.selectedOptions[0]?.disabled) {
    engines.selectedIndex = [...engines.options].findIndex(option => !option.disabled);
  }
  byId('workspace').textContent = target === 'local' ? state.workspace : t('Poste local');
  byId('directory-hint').textContent = (english ? 'In ' : 'Dans ') + state.workspace;
  applyConnection();
  setBadge(byId('local-state'), devices.local.connected ? 'Connecté' : 'Hors ligne', devices.local.connected ? 'good' : '');
  render();
  const activeIds = agentCards.map(card => runs.find(run =>
    run.engine === card.dataset.engine && isActive(run))?.id).filter(Boolean);
  if (commandDesk.open) {
    activeIds.push(...runs.filter(run => run.engine === deskEngine && isActive(run)).slice(0, 4).map(run => run.id));
  }
  if (boardId && lane !== 'draft') activeIds.push(boardId);
  const current = new Set(activeIds);
  for (const id of missionOutput.keys()) {
    if (!current.has(id)) missionOutput.delete(id);
  }
  const outputs = [...current].map(async id => {
    const {log: content} = await api('/api/log/' + id + '?limit=2400');
    if (target === requestedTarget) missionOutput.set(id, latestOutput(content));
  });
  if (detail.open && selected) outputs.push(loadLog(selected));
  await Promise.allSettled(outputs);
  if (target === requestedTarget) {
    renderTeam();
    renderCommandDesk();
    renderWorkboard();
  }
}

async function poll() {
  try {
    await refresh();
  } catch (error) {
    console.error('Agent Studio', error);
    online = false;
    applyConnection();
    render();
  } finally {
    setTimeout(poll, 1600);
  }
}

function updateRun(run) {
  runs = [run, ...runs.filter(item => item.id !== run.id)].sort((a, b) => b.started - a.started);
}

function openLaunch(run, preferredEngine) {
  form.reset();
  draftEditing = run?.status === 'À lancer' ? run.id : undefined;
  draftSave.hidden = !missionWorkflow;
  if (run) {
    for (const field of ['name', 'engine', 'directory', 'prompt']) form.elements[field].value = run[field];
  } else if (preferredEngine) {
    engines.value = preferredEngine;
  } else if (!installed[engines.value]) {
    engines.selectedIndex = [...engines.options].findIndex(option => !option.disabled);
  }
  showError(null, 'form-error');
  applyConnection();
  launchDialog.showModal();
}

for (const person of boardPeople) person.addEventListener('click', () => {
  boardEngine = person.dataset.boardEngine;
  renderWorkboard();
});
for (const tab of lanes) tab.addEventListener('click', () => {
  lane = tab.dataset.lane;
  renderWorkboard();
});
targetSelect.addEventListener('change', () => {
  target = targetSelect.value;
  online = null;
  runs = [];
  selected = undefined;
  boardId = undefined;
  missionOutput.clear();
  render();
  applyConnection();
});
byId('workboard-open').addEventListener('click', () => {
  const run = runs.find(item => item.id === boardId);
  if (run?.status === 'À lancer') openLaunch(run);
  else if (run) select(run.id);
});
byId('workboard-stop').addEventListener('click', () => confirmStop(boardId));
byId('workboard-review').addEventListener('click', async () => {
  if (!online || busy || !boardId) return;
  busy = true;
  renderWorkboard();
  showError();
  try {
    updateRun(await api('/api/review/' + boardId, {}));
  } catch (error) {
    showError(error);
  } finally {
    busy = false;
    render();
  }
});
newRun.addEventListener('click', () => openLaunch());
byId('desk-launch').addEventListener('click', () => openLaunch(null, deskEngine));
byId('desk-history').addEventListener('click', () => {
  agentFilter = deskEngine;
  search.value = '';
  filter.value = 'all';
  commandDesk.close();
  render();
  byId('history-title').focus();
});
for (const card of agentCards) {
  const portrait = card.querySelector('img');
  const hideUnavailablePortrait = () => { portrait.hidden = true; };
  portrait.addEventListener('error', hideUnavailablePortrait);
  if (portrait.complete && !portrait.naturalWidth) hideUnavailablePortrait();
  card.querySelector('.agent-launch').addEventListener('click', () => openLaunch(null, card.dataset.engine));
  card.querySelector('.mission-link').addEventListener('click', event => select(event.currentTarget.dataset.runId));
  card.querySelector('.agent-desk').addEventListener('click', () => openCommandDesk(card));
}
clearAgent.addEventListener('click', () => {
  agentFilter = undefined;
  render();
  filter.focus();
});
for (const id of ['close-dialog', 'cancel-dialog']) byId(id).addEventListener('click', () => launchDialog.close());
byId('reuse').addEventListener('click', () => openLaunch(runs.find(run => run.id === selected)));
engines.addEventListener('change', applyConnection);
filter.addEventListener('change', render);
search.addEventListener('input', render);
launchDialog.addEventListener('cancel', event => { if (busy) event.preventDefault(); });

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (busy || !online) return;
  busy = true;
  applyConnection();
  showError(null, 'form-error');
  try {
    const draftRequested = event.submitter === draftSave;
    const route = draftRequested ? '/api/draft' + (draftEditing ? '/' + draftEditing : '') :
      draftEditing ? '/api/start/' + draftEditing : '/api/run';
    const run = await api(route, Object.fromEntries(new FormData(form)));
    updateRun(run);
    search.value = '';
    agentFilter = undefined;
    filter.value = 'all';
    launchDialog.close();
    lane = missionLane(run);
    if (boardEngine && boardEngine !== run.engine) boardEngine = '';
    boardId = run.id;
    if (run.status !== 'À lancer') select(run.id);
  } catch (error) {
    showError(error, 'form-error');
  } finally {
    busy = false;
    applyConnection();
    render();
  }
});

function confirmStop(id) {
  stopping = id;
  stopDialog.returnValue = '';
  stopDialog.showModal();
}

stop.addEventListener('click', () => confirmStop(selected));

stopDialog.addEventListener('close', async () => {
  if (stopDialog.returnValue !== 'stop' || busy || !online) return;
  busy = true;
  render();
  const errorTarget = detail.open ? 'detail-error' : commandDesk.open ? 'desk-error' : 'error';
  showError(null, errorTarget);
  try {
    updateRun(await api('/api/stop/' + stopping, {}));
  } catch (error) {
    showError(error, errorTarget);
  } finally {
    busy = false;
    render();
  }
});

download.addEventListener('click', () => {
  if (!logSnapshot || !selected) return;
  const url = URL.createObjectURL(new Blob([logSnapshot], {type: 'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'agent-' + selected + '.log';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

function markNavigation() {
  const current = location.hash || '#agents';
  for (const link of document.querySelectorAll('.sidebar nav a')) {
    if (link.hash === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
localizePage();
byId('language').addEventListener('change', event => {
  const url = new URL(location.href);
  url.searchParams.set('lang', event.target.value);
  document.cookie = 'studio_language=' + event.target.value + '; Path=/; Max-Age=31536000; SameSite=Lax' +
    (location.protocol === 'https:' ? '; Secure' : '');
  location.assign(url);
});
for (const category of new Set(missionTemplates.map(mission => mission.category))) {
  missionCategory.add(new Option(category === 'Échecs' && english ? 'Chess' : t(category), category));
}
missionCategory.addEventListener('change', renderMissionLibrary);
renderMissionLibrary();
window.addEventListener('hashchange', markNavigation);
markNavigation();
render();
poll();
