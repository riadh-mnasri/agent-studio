"""Local process supervisor for Codex and Claude Code."""
import json
import os
import secrets
import shutil
import signal
import subprocess
import time
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

APP = Path(__file__).resolve().parent
WORKSPACE = Path(os.environ.get("AGENT_STUDIO_WORKSPACE", str(APP.parent))).expanduser().resolve()
DATA = APP / ".data"
PORT = int(os.environ.get("AGENT_STUDIO_PORT", "8765"))
TOKEN = secrets.token_urlsafe(32)
COMMANDS = {"Codex": ("codex", "exec", "--color", "never", "-"),
            "Claude Code": ("claude", "--print")}
STATIC_FILES = {
    "/": ("index.html", "text/html; charset=utf-8"),
    "/style.css": ("style.css", "text/css; charset=utf-8"),
    "/app.js": ("app.js", "text/javascript; charset=utf-8"),
    "/assets/codex.jpg": ("assets/codex.jpg", "image/jpeg"),
    "/assets/claude.jpg": ("assets/claude.jpg", "image/jpeg"),
    "/assets/guide-live.jpg": ("assets/guide-live.jpg", "image/jpeg"),
    "/assets/guide-detail.jpg": ("assets/guide-detail.jpg", "image/jpeg"),
}
ACTIVE = {"En cours", "Arrêt en cours"}
runs = {}
processes = {}


def save():
    temporary = DATA / "runs.tmp"
    temporary.write_text(json.dumps(runs, ensure_ascii=False))
    temporary.replace(DATA / "runs.json")


def send_signal(process, sig):
    try:
        os.killpg(process.pid, sig)
    except ProcessLookupError:
        pass
    except PermissionError:
        process.send_signal(sig)


def refresh():
    for key, (process, deadline) in list(processes.items()):
        if deadline is not None:
            if time.monotonic() < deadline:
                continue
            send_signal(process, signal.SIGKILL)
        code = process.poll()
        if code is None:
            continue
        send_signal(process, signal.SIGKILL)
        run = runs[key]
        run.update(status="Arrêté" if deadline is not None else ("Terminé" if code == 0 else "Échec"),
                   code=code, ended=time.time())
        del processes[key]
        save()


def mission_fields(data):
    if not isinstance(data, dict):
        raise ValueError("Données invalides.")
    fields = {}
    limits = {"name": 100, "engine": 30, "directory": 1024, "prompt": 24000}
    for field, limit in limits.items():
        value = data.get(field)
        if not isinstance(value, str) or not value.strip() or len(value) > limit:
            raise ValueError(f"Champ invalide ({field}).")
        fields[field] = value.strip()
    engine = fields["engine"]
    if engine not in COMMANDS:
        raise ValueError("Assistant inconnu.")
    return fields


def save_draft(data, key=None):
    fields = mission_fields(data)
    key = key or secrets.token_hex(12)
    created = runs.get(key, {}).get("started", time.time())
    draft = dict(fields, id=key, status="À lancer", started=created)
    runs[key] = draft
    save()
    return draft


def launch(data, key=None):
    fields = mission_fields(data)
    engine = fields["engine"]
    directory = (WORKSPACE / Path(fields["directory"]).expanduser()).resolve()
    if not directory.is_relative_to(WORKSPACE) or not directory.is_dir():
        raise ValueError("Choisis un dossier existant dans ton espace de travail.")
    executable = shutil.which(COMMANDS[engine][0])
    if executable is None:
        raise ValueError(f"{engine} est introuvable dans le PATH.")
    key = key or secrets.token_hex(12)
    run = dict(fields, id=key, directory=str(directory), status="En cours", started=time.time())
    runs[key] = run
    save()
    try:
        with (DATA / f"{key}.log").open("wb") as log:
            # Use a file for stdin so large prompts cannot block the HTTP server.
            with (DATA / f"{key}.input").open("w+b") as source:
                (DATA / f"{key}.input").unlink()
                source.write(fields["prompt"].encode())
                source.seek(0)
                process = subprocess.Popen([executable, *COMMANDS[engine][1:]], cwd=directory,
                                           stdin=source, stdout=log, stderr=log,
                                           start_new_session=True)
        processes[key] = (process, None)
    except OSError as error:
        run.update(status="Échec", ended=time.time())
        (DATA / f"{key}.log").write_text(str(error))
        save()
    return run


class Handler(BaseHTTPRequestHandler):
    timeout = 5

    def reply(self, status, payload, mime="application/json; charset=utf-8"):
        body = payload if isinstance(payload, bytes) else json.dumps(payload, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Content-Security-Policy", "default-src 'self'; frame-ancestors 'none'; form-action 'self'")
        self.end_headers()
        self.wfile.write(body)

    def allowed_host(self):
        if self.headers.get("Host") == f"127.0.0.1:{PORT}":
            return True
        self.reply(403, {"error": "Hôte invalide."})
        return False

    def do_GET(self):
        if not self.allowed_host():
            return
        refresh()
        url = urlsplit(self.path)
        path = url.path
        if path == "/api":
            self.reply(200, {"token": TOKEN, "workspace": str(WORKSPACE), "missionWorkflow": True,
                             "engines": {k: bool(shutil.which(v[0])) for k, v in COMMANDS.items()},
                             "runs": list(reversed(list(runs.values())))})
        elif path.startswith("/api/log/") and (key := path.split("/")[-1]) in runs:
            log_path = DATA / f"{key}.log"
            content = ""
            limit = 120_000
            requested = parse_qs(url.query).get("limit", [""])[0]
            if requested.isascii() and requested.isdecimal() and len(requested) <= 6:
                limit = min(limit, max(1, int(requested)))
            if log_path.exists():
                with log_path.open("rb") as log:
                    log.seek(max(0, log_path.stat().st_size - limit))
                    content = log.read(limit).decode(errors="replace")
            self.reply(200, {"log": content})
        elif path in STATIC_FILES:
            filename, mime = STATIC_FILES[path]
            self.reply(200, (APP / filename).read_bytes(), mime)
        else:
            self.reply(404, {"error": "Page introuvable."})

    def do_POST(self):
        if not self.allowed_host():
            return
        if (self.headers.get("Origin") != f"http://127.0.0.1:{PORT}"
                or self.headers.get("X-Local-Token") != TOKEN):
            self.reply(403, {"error": "Recharge la page pour rétablir la connexion."})
            return
        refresh()
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 200_000:
                raise ValueError("Taille de requête invalide.")
            data = json.loads(self.rfile.read(size))
            if self.path == "/api/run":
                self.reply(201, launch(data))
                return
            if self.path == "/api/draft":
                self.reply(201, save_draft(data))
                return
            key = self.path.rsplit("/", 1)[-1]
            run = runs.get(key)
            if self.path in {f"/api/draft/{key}", f"/api/start/{key}"}:
                if not run or run["status"] != "À lancer":
                    self.reply(409, {"error": "Cette mission n’est plus à lancer."})
                elif self.path.startswith("/api/start/"):
                    self.reply(201, launch(data, key))
                else:
                    self.reply(200, save_draft(data, key))
                return
            if self.path == f"/api/review/{key}":
                if not run or run["status"] != "Terminé":
                    self.reply(409, {"error": "Ce résultat ne peut pas être validé."})
                else:
                    if not run.get("reviewed"):
                        run["reviewed"] = time.time()
                        save()
                    self.reply(200, run)
                return
            if self.path == f"/api/stop/{key}" and key in runs:
                if key in processes and runs[key]["status"] == "En cours":
                    process, _ = processes[key]
                    send_signal(process, signal.SIGTERM)
                    processes[key] = (process, time.monotonic() + 2)
                    runs[key]["status"] = "Arrêt en cours"
                    save()
                self.reply(200, runs[key])
                return
            self.reply(404, {"error": "Exécution introuvable."})
        except ValueError as error:
            self.reply(400, {"error": str(error)})


def stop_server(*_):
    raise KeyboardInterrupt


def main():
    os.umask(0o077)
    with HTTPServer(("127.0.0.1", PORT), Handler) as server:
        DATA.mkdir(exist_ok=True)
        history = DATA / "runs.json"
        if history.exists():
            runs.update(json.loads(history.read_text()))
        for run in runs.values():
            if run["status"] in ACTIVE:
                run.update(status="Interrompu", ended=time.time())
        save()
        signal.signal(signal.SIGTERM, stop_server)
        server.timeout = 0.5
        print(f"Agent Studio · http://127.0.0.1:{PORT}", flush=True)
        try:
            while True:
                server.handle_request()
                refresh()
        except KeyboardInterrupt:
            for process, _ in processes.values():
                send_signal(process, signal.SIGKILL)
            for process, _ in processes.values():
                process.wait()
            for key in processes:
                runs[key].update(status="Interrompu", ended=time.time())
            save()


if __name__ == "__main__":
    main()
