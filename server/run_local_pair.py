#!/usr/bin/env python3
import os
import secrets
import signal
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PY = sys.executable

def main():
    env = os.environ.copy()
    env.setdefault("SITE_HOST", "127.0.0.1")
    token = env.get("SITE_ADMIN_TOKEN") or secrets.token_urlsafe(32)
    env["SITE_ADMIN_TOKEN"] = token

    public = subprocess.Popen([PY, str(ROOT / "server" / "site_server.py")], cwd=str(ROOT), env=env)
    admin = subprocess.Popen([PY, str(ROOT / "server" / "local_admin_server.py")], cwd=str(ROOT), env=env)

    print("\nLocal mode started")
    print("Public site: http://127.0.0.1:8000")
    print("Admin site : http://127.0.0.1:3001")
    print(f"Admin token for this local session: {token}")
    print("Leave Site URL empty in admin settings for local shared-file mode.")
    print("Press Ctrl+C to stop both servers.\n")

    def stop(*_):
        for proc in (admin, public):
            if proc.poll() is None:
                proc.terminate()
        time.sleep(0.4)
        for proc in (admin, public):
            if proc.poll() is None:
                proc.kill()
        raise SystemExit(0)

    signal.signal(signal.SIGINT, stop)
    signal.signal(signal.SIGTERM, stop)

    while True:
        if public.poll() is not None or admin.poll() is not None:
            stop()
        time.sleep(0.5)

if __name__ == "__main__":
    main()
