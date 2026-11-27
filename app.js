const byId = id => document.getElementById(id);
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
const clearAgent = byId('clear-agent');
const avatarByEngine = Object.fromEntries(agentCards.map(card => [card.dataset.engine, card.dataset.avatar]));
let agentFilter;
const formatDate = new Intl.DateTimeFormat('fr-FR', {dateStyle: 'medium', timeStyle: 'short'});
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
  const options = {signal: AbortSignal.timeout(6500)};
  if (body !== undefined) {
    options.method = 'POST';
    options.headers = {'Content-Type': 'application/json', 'X-Local-Token': token};
    options.body = JSON.stringify(body);
  }
  const response = await fetch(path, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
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
    badge.textContent = mission.category;
    const name = document.createElement('h3');
    name.textContent = mission.name;
    const description = document.createElement('p');
    description.textContent = mission.description;
    const action = document.createElement('button');
    action.type = 'button';
    action.className = 'secondary';
    action.textContent = 'Préparer la mission';
    action.setAttribute('aria-label', 'Préparer la mission ' + mission.name);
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
  const label = online ? 'Poste connecté' : 'Poste indisponible';
  byId('indicator').dataset.online = String(online);
  if (byId('connection').textContent !== label) byId('connection').textContent = label;
  setBadge(byId('local-state'), online ? 'Connecté' : 'Indisponible', online ? 'good' : 'bad');
  newRun.disabled = !online || !Object.values(installed).some(Boolean);
  submit.disabled = !online || busy || !installed[engines.value];
  byId('close-dialog').disabled = busy;
  byId('cancel-dialog').disabled = busy;
}

function setBadge(element, label, tone = '') {
  element.textContent = label;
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
    const history = runs.filter(run => run.engine === engine);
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
    card.querySelector('.mission-heading h4').textContent = active.length ? 'Mission en cours' : 'Dernière mission';
    card.querySelector('.mission-empty').hidden = Boolean(mission);
    link.hidden = !mission;
    link.dataset.runId = mission?.id ?? '';
    link.querySelector('.mission-title').textContent = mission?.name ?? '';
    link.querySelector('.follow-live').hidden = !(available && active.length);
    link.setAttribute('aria-label', mission ? 'Ouvrir le suivi de ' + mission.name : '');
    note.hidden = !mission;
    note.textContent = mission?.status ?? '';
    const activity = card.querySelector('.mission-activity');
    activity.hidden = !(available && active.length);
    if (!activity.hidden) {
      card.querySelector('.activity-line').textContent =
        missionOutput.get(mission.id) || 'En attente de la première sortie…';
    }
    const end = mission?.ended ?? (mission && isActive(mission) ? Date.now() / 1000 : null);
    card.querySelector('.mission-time').textContent = mission && end !== null ? elapsed(mission.started, end) : '';
  }
  const summary = byId('team-summary');
  summary.dataset.active = String(working > 0);
  summary.textContent = online === null ? 'Connexion au poste…' : !online ? 'Poste hors ligne' : working === 0 ? 'Aucune mission en cours' :
    working + (working === 1 ? ' agent au travail' : ' agents au travail');
}

function renderLiveBoard() {
  const active = online ? runs.filter(isActive) : [];
  liveBoard.hidden = active.length === 0;
  const count = active.length;
  byId('live-count').textContent = count + (count === 1 ? ' mission en cours' : ' missions en cours');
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
      action.textContent = 'Ouvrir le suivi';
      row.append(portrait, content, action);
      row.addEventListener('click', () => select(run.id));
      liveRows.append(row);
    }
  }
  for (const [index, run] of active.entries()) {
    const info = liveRows.children[index].querySelector('small');
    info.textContent = [run.engine, run.status, elapsed(run.started, Date.now() / 1000)].join(' · ');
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
      empty.textContent = emptyMessage;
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
      follow.textContent = isActive(run) ? 'Suivre en direct' : 'Voir le journal';
      follow.addEventListener('click', () => select(run.id));
      actions.append(follow);
      if (run.status === 'En cours') {
        const halt = document.createElement('button');
        halt.type = 'button';
        halt.className = 'danger desk-stop';
        halt.textContent = 'Arrêter';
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
    if (!excerpt.hidden) excerpt.textContent = missionOutput.get(run.id) || 'En attente de la première sortie…';
    const halt = row.querySelector('.desk-stop');
    if (halt) halt.disabled = !online || busy;
  }
}

function renderCommandDesk() {
  if (!commandDesk.open) return;
  const history = runs.filter(run => run.engine === deskEngine);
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
  byId('desk-title').textContent = 'Poste de commande · ' + deskEngine;
  byId('desk-role').textContent = card.querySelector('.agent-role').textContent;
  commandDesk.querySelector('.desk-portrait').dataset.avatar = card.dataset.avatar;
  showError(null, 'desk-error');
  commandDesk.showModal();
  renderCommandDesk();
}

function render() {
  byId('active').textContent = runs.filter(isActive).length;
  byId('completed').textContent = runs.filter(run => run.status === 'Terminé').length;
  byId('failed').textContent = runs.filter(run => run.status === 'Échec').length;
  byId('total').textContent = runs.length;
  renderTeam();
  renderLiveBoard();
  renderCommandDesk();
  clearAgent.hidden = !agentFilter;
  clearAgent.textContent = agentFilter ? agentFilter + ' ×' : '';
  clearAgent.setAttribute('aria-label', 'Retirer le filtre par assistant');
  const query = search.value.trim().toLocaleLowerCase('fr');
  const visible = runs.filter(run =>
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
      title.textContent = online === null ? 'Chargement de l’historique…' : !online ? 'Poste indisponible' : runs.length ? 'Aucun résultat' : 'Aucune exécution';
      empty.append(title, online === null ? '' : !online ? 'Démarre le serveur local pour accéder à tes tâches.' :
        runs.length ? 'Modifie la recherche ou le filtre.' : 'Lance un agent pour suivre son activité ici.');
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
    heading.textContent = label;
    const text = document.createElement('p');
    text.textContent = description;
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
  const updated = cleanLog(content) || 'Aucune sortie pour le moment.';
  renderTimeline(content);
  if (log.textContent === updated) return;
  const follow = log.scrollHeight - log.clientHeight - log.scrollTop < 24;
  log.textContent = updated;
  if (follow) log.scrollTop = log.scrollHeight;
}

function select(id) {
  if (selected !== id) {
    selected = id;
    log.textContent = 'Chargement…';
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
  const state = await api('/api');
  if (busy) return;
  token = state.token;
  runs = state.runs;
  online = state.connected !== false;
  const engineList = byId('engine-list');
  if (JSON.stringify(installed) !== JSON.stringify(state.engines)) {
    installed = state.engines;
    engineList.replaceChildren();
    for (const option of engines.options) {
      option.disabled = !installed[option.value];
      const item = document.createElement('li');
      item.textContent = option.value + (option.disabled ? ' · introuvable' : ' · détecté');
      engineList.append(item);
    }
  }
  if (engines.selectedOptions[0]?.disabled) {
    engines.selectedIndex = [...engines.options].findIndex(option => !option.disabled);
  }
  byId('workspace').textContent = state.workspace;
  byId('directory-hint').textContent = 'Dans ' + state.workspace;
  applyConnection();
  render();
  const activeIds = agentCards.map(card => runs.find(run =>
    run.engine === card.dataset.engine && isActive(run))?.id).filter(Boolean);
  if (commandDesk.open) {
    activeIds.push(...runs.filter(run => run.engine === deskEngine && isActive(run)).slice(0, 4).map(run => run.id));
  }
  const current = new Set(activeIds);
  for (const id of missionOutput.keys()) {
    if (!current.has(id)) missionOutput.delete(id);
  }
  const outputs = [...current].map(async id => {
    const {log: content} = await api('/api/log/' + id + '?limit=2400');
    missionOutput.set(id, latestOutput(content));
  });
  if (detail.open && selected) outputs.push(loadLog(selected));
  await Promise.allSettled(outputs);
  renderTeam();
  renderCommandDesk();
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
    const run = await api('/api/run', Object.fromEntries(new FormData(form)));
    updateRun(run);
    search.value = '';
    agentFilter = undefined;
    filter.value = 'all';
    launchDialog.close();
    select(run.id);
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
  const errorTarget = detail.open ? 'detail-error' : 'desk-error';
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
for (const category of new Set(missionTemplates.map(mission => mission.category))) {
  missionCategory.add(new Option(category, category));
}
missionCategory.addEventListener('change', renderMissionLibrary);
renderMissionLibrary();
window.addEventListener('hashchange', markNavigation);
markNavigation();
render();
poll();
