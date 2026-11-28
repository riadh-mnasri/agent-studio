"""Relay authorized Agent Studio requests to the loopback supervisor."""

import getpass
import json
import os
from pathlib import Path
import stat
import re
import time
from urllib.error import HTTPError, URLError
from urllib.request import HTTPRedirectHandler, Request, build_opener

SITE = "https://agent-studio-riadh.riadh-mnasri.chatgpt.site"
LOCAL = f"http://127.0.0.1:{int(os.environ.get('AGENT_STUDIO_PORT', '8765'))}"
TARGET = os.environ.get("AGENT_STUDIO_TARGET", "local")
RESPONSE_LIMIT = 850_000


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *_args, **_kwargs):
        return None


http = build_opener(NoRedirect())


def request(url, payload=None, headers=None):
    body = None if payload is None else json.dumps(payload, ensure_ascii=False).encode()
    headers = dict(headers or {})
    if body is not None:
        headers["Content-Type"] = "application/json"
    try:
        response = http.open(Request(url, data=body, headers=headers), timeout=4)
    except HTTPError as error:
        response = error
    with response:
        data = response.read(RESPONSE_LIMIT + 1)
        if len(data) > RESPONSE_LIMIT:
            return 502, {"error": "La réponse du superviseur est trop volumineuse."}
        return response.status, json.loads(data)


def local_job(job):
    method, path = job.get("method"), job.get("path", "")
    if method == "GET" and (path == "/api" or re.fullmatch(r"/api/log/[a-f0-9]{24}(?:\?limit=\d{1,6})?", path)):
        status, result = request(LOCAL + path)
        if path == "/api" and status == 200:
            result.update(token="remote", connected=True)
        return status, result
    if method == "POST" and (path in {"/api/run", "/api/draft"} or
                             re.fullmatch(r"/api/(?:stop|draft|start|review)/[a-f0-9]{24}", path)):
        status, state = request(LOCAL + "/api")
        if status != 200:
            return status, state
        return request(LOCAL + path, job.get("body") or {},
                       {"Origin": LOCAL, "X-Local-Token": state["token"]})
    return 400, {"error": "Requête refusée par le connecteur."}


def main():
    if TARGET not in {"local", "cloud"}:
        raise SystemExit("AGENT_STUDIO_TARGET doit valoir local ou cloud.")
    filename = "cloud-connector.key" if TARGET == "cloud" else "web-connector.key"
    key_path = Path(__file__).resolve().parents[1] / ".data" / filename
    if key_path.is_file() and not stat.S_IMODE(key_path.stat().st_mode) & 0o077:
        key = key_path.read_text().strip()
    else:
        key = getpass.getpass("Clé du connecteur : ")
    if not key:
        raise SystemExit("La clé du connecteur est requise.")
    headers = {"Authorization": "Bearer " + key, "X-Agent-Target": TARGET}
    print("Connexion à Agent Studio Web…", flush=True)
    connected = False
    while True:
        try:
            status, payload = request(SITE + "/connector/next", {}, headers)
            if status in (401, 403):
                raise SystemExit("Accès refusé. Vérifie les identifiants du connecteur.")
            if status != 200:
                raise ValueError("Relais indisponible.")
            if not connected:
                print("Connecteur en ligne.", flush=True)
                connected = True
            job = payload.get("job")
            if not job:
                time.sleep(1.4)
                continue
            try:
                code, result = local_job(job)
            except (OSError, ValueError):
                code, result = 503, {"error": "Le superviseur Agent Studio est indisponible sur le Mac."}
            request(SITE + "/connector/result", {"id": job["id"], "status": code, "payload": result}, headers)
        except (URLError, OSError, ValueError):
            if connected:
                print("Connexion interrompue. Nouvelle tentative…", flush=True)
                connected = False
            time.sleep(4)


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        pass
