#!/usr/bin/env python3
from site_server import run_server
if __name__ == "__main__":
    run_server(host="127.0.0.1", port=3001, allow_admin=True, default_root="admin")
