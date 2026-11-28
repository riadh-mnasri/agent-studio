import io
import json
import os
from pathlib import Path
import stat
import tempfile
import time
import unittest
from unittest.mock import patch

import server


class MemoryConnection:
    """Serve an HTTP request through the production handler without opening a port."""

    def __init__(self, request):
        self.incoming = io.BytesIO(request)
        self.outgoing = bytearray()

    def makefile(self, *_):
        return self.incoming

    def settimeout(self, _):
        pass

    def sendall(self, data):
        self.outgoing.extend(data)


class SupervisorTest(unittest.TestCase):
    def setUp(self):
        temporary = tempfile.TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        self.workspace = Path(temporary.name).resolve()
        data = self.workspace / "data"
        data.mkdir()
        project = self.workspace / "project"
        project.mkdir()
        for name in ("codex", "claude"):
            cli = self.workspace / name
            cli.write_text(
                '#!/bin/sh\nread -r prompt || true\nprintf "%s\\n" "$prompt"\n'
                'if [ "$prompt" = wait ]; then exec sleep 30; fi\n'
            )
            cli.chmod(stat.S_IRWXU)
        settings = patch.multiple(server, WORKSPACE=self.workspace, DATA=data, runs={}, processes={})
        settings.start()
        self.addCleanup(settings.stop)
        environment = patch.dict(os.environ, PATH=str(self.workspace) + ":" + os.environ["PATH"])
        environment.start()
        self.addCleanup(environment.stop)
        self.addCleanup(self.stop_children)

    def stop_children(self):
        for process, _ in server.processes.values():
            server.send_signal(process, server.signal.SIGKILL)
            process.wait(timeout=5)

    def request(self, path, payload=None, trusted=True):
        host = f"127.0.0.1:{server.PORT}"
        body = b"" if payload is None else json.dumps(payload).encode()
        method = "GET" if payload is None else "POST"
        headers = [f"{method} {path} HTTP/1.1", f"Host: {host}", f"Content-Length: {len(body)}"]
        if trusted:
            headers.extend([f"Origin: http://{host}", f"X-Local-Token: {server.TOKEN}"])
        request = "\r\n".join(headers + ["", ""]).encode() + body
        connection = MemoryConnection(request)
        with patch.object(server.Handler, "log_message"):
            server.Handler(connection, ("127.0.0.1", 0), None)
        header, response = bytes(connection.outgoing).split(b"\r\n\r\n", 1)
        return int(header.split()[1]), response

    def json_request(self, path, payload=None, trusted=True):
        status, response = self.request(path, payload, trusted)
        return status, json.loads(response)

    def wait_for(self, condition):
        deadline = time.monotonic() + 6
        while time.monotonic() < deadline:
            if condition():
                return
            time.sleep(0.03)
        self.fail("Le superviseur n’a pas atteint l’état attendu.")

    def test_dashboard_assets(self):
        for path, expected in [
            ("/", b"Agent Studio"), ("/app.js", b"loadLog"), ("/style.css", b".sidebar"),
            ("/assets/codex.jpg", b"\xff\xd8"), ("/assets/claude.jpg", b"\xff\xd8"),
            ("/assets/guide-live.jpg", b"\xff\xd8"), ("/assets/guide-detail.jpg", b"\xff\xd8"),
        ]:
            status, response = self.request(path)
            self.assertEqual(status, 200)
            self.assertIn(expected, response)

    def test_request_guards(self):
        payload = dict(name="Audit", engine="Codex", directory="project", prompt="analyse")
        self.assertEqual(self.json_request("/api/run", payload, trusted=False)[0], 403)
        self.assertEqual(self.json_request("/api/run", dict(payload, directory=".."))[0], 400)
        self.assertEqual(server.runs, {})

    def test_draft_launch_and_review(self):
        payload = dict(name="Analyse", engine="Codex", directory="project", prompt="bonjour")
        status, draft = self.json_request("/api/draft", payload)
        self.assertEqual((status, draft["status"]), (201, "À lancer"))
        key = draft["id"]
        self.assertEqual(server.processes, {})
        status, edited = self.json_request(f"/api/draft/{key}", dict(payload, name="Analyse relue"))
        self.assertEqual((status, edited["name"]), (200, "Analyse relue"))
        self.assertEqual(self.json_request(f"/api/review/{key}", {})[0], 409)
        status, started = self.json_request(f"/api/start/{key}", dict(payload, name=edited["name"]))
        self.assertEqual((status, started["id"]), (201, key))
        self.assertEqual(self.json_request(f"/api/start/{key}", payload)[0], 409)
        self.wait_for(lambda: self.json_request("/api")[1]["runs"][0]["status"] == "Terminé")
        status, reviewed = self.json_request(f"/api/review/{key}", {})
        self.assertEqual(status, 200)
        self.assertIsInstance(reviewed["reviewed"], float)
        self.assertEqual(self.json_request(f"/api/review/{key}", {})[1]["reviewed"], reviewed["reviewed"])

    def test_launch_logs_stop_and_history(self):
        for engine, prompt in [("Codex", "analyse"), ("Claude Code", "wait")]:
            payload = dict(name="Audit", engine=engine, directory="project", prompt=prompt)
            status, run = self.json_request("/api/run", payload)
            self.assertEqual(status, 201)
            key = run["id"]
            self.wait_for(lambda: self.json_request(f"/api/log/{key}")[1]["log"] == prompt + "\n")

            self.assertEqual(self.json_request(f"/api/log/{key}?limit=3")[1]["log"], (prompt + "\n")[-3:])

            if engine == "Claude Code":
                status, response = self.json_request(f"/api/stop/{key}", {})
                self.assertEqual(status, 200)
                self.assertEqual(response["status"], "Arrêt en cours")
            expected = "Terminé" if engine == "Codex" else "Arrêté"
            self.wait_for(lambda: next(run for run in self.json_request("/api")[1]["runs"]
                                       if run["id"] == key)["status"] == expected)
        stored = json.loads((server.DATA / "runs.json").read_text())
        self.assertEqual([run["status"] for run in stored.values()], ["Terminé", "Arrêté"])


if __name__ == "__main__":
    unittest.main()
