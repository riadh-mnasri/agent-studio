const byId = id => document.getElementById(id);
const form = byId('launch');
const submit = byId('submit');
const launchDialog = byId('launch-dialog');
const stopDialog = byId('stop-dialog');
const newRun = byId('new-run');
const stop = byId('stop');
const list = byId('runs');
const log = byId('log');
const download = byId('download');
const filter = byId('filter');
const search = byId('search');
const engines = form.elements.engine;
const agentCards = [...document.querySelectorAll('.agent-card')];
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
  element.className = 'badge';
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
    card.querySelector('.agent-runs').textContent = active.length + (active.length > 1 ? ' tâches actives' : ' tâche active');
    card.querySelector('.mission-heading h4').textContent = active.length ? 'Mission en cours' : 'Dernière mission';
    card.querySelector('.mission-empty').hidden = Boolean(mission);
    link.hidden = !mission;
    link.dataset.runId = mission?.id ?? '';
    link.textContent = mission?.name ?? '';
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

function render() {
  byId('active').textContent = runs.filter(isActive).length;
  byId('completed').textContent = runs.filter(run => run.status === 'Terminé').length;
  byId('failed').textContent = runs.filter(run => run.status === 'Échec').length;
  byId('total').textContent = runs.length;
  renderTeam();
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
  byId('detail').hidden = !run;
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

async function loadLog(id) {
  if (!id) return;
  const request = ++logRequest;
  const {log: content} = await api('/api/log/' + id);
  if (selected !== id || request !== logRequest) return;
  logSnapshot = content;
  download.disabled = !content;
  const updated = cleanLog(content) || 'Aucune sortie pour le moment.';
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
  byId('run-name').focus();
  if (online) loadLog(id).catch(showError);
}

async function refresh() {
  if (busy) return;
  const state = await api('/api');
  if (busy) return;
  token = state.token;
  runs = state.runs;
  online = true;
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
  const current = new Set(activeIds);
  for (const id of missionOutput.keys()) {
    if (!current.has(id)) missionOutput.delete(id);
  }
  const outputs = activeIds.map(async id => {
    const {log: content} = await api('/api/log/' + id + '?limit=2400');
    missionOutput.set(id, latestOutput(content));
  });
  if (selected) outputs.push(loadLog(selected));
  await Promise.allSettled(outputs);
  renderTeam();
}

async function poll() {
  try {
    await refresh();
  } catch {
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
for (const card of agentCards) {
  const portrait = card.querySelector('img');
  const hideUnavailablePortrait = () => { portrait.hidden = true; };
  portrait.addEventListener('error', hideUnavailablePortrait);
  if (portrait.complete && !portrait.naturalWidth) hideUnavailablePortrait();
  card.querySelector('.agent-launch').addEventListener('click', () => openLaunch(null, card.dataset.engine));
  card.querySelector('.mission-link').addEventListener('click', event => select(event.currentTarget.dataset.runId));
  card.querySelector('.agent-runs').addEventListener('click', () => {
    agentFilter = card.dataset.engine;
    search.value = '';
    filter.value = 'active';
    render();
    byId('history-title').focus();
  });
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

stop.addEventListener('click', () => {
  stopping = selected;
  stopDialog.returnValue = '';
  stopDialog.showModal();
});

stopDialog.addEventListener('close', async () => {
  if (stopDialog.returnValue !== 'stop' || busy || !online) return;
  busy = true;
  render();
  showError();
  try {
    updateRun(await api('/api/stop/' + stopping, {}));
  } catch (error) {
    showError(error);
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

render();
poll();
