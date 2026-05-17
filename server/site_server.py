#!/usr/bin/env python3
import hmac
import json
from email.parser import BytesParser
from email.policy import default
import mimetypes
mimetypes.add_type("video/mp4", ".mp4")
import os
import re
from datetime import datetime, timezone
from functools import partial
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

PROJECT_ROOT = Path(__file__).resolve().parent.parent
CONTENT_DIR = PROJECT_ROOT / "content"
MEDIA_DIR = PROJECT_ROOT / "media"
DEFAULT_HOST = os.environ.get("SITE_HOST", "0.0.0.0")
DEFAULT_PORT = int(os.environ.get("SITE_PORT", "8000"))
DEFAULT_TOKEN = os.environ.get("SITE_ADMIN_TOKEN", "")
DEFAULT_ALLOWED_ORIGINS = {
    origin.strip()
    for origin in os.environ.get(
        "SITE_ADMIN_ALLOWED_ORIGINS",
        "http://127.0.0.1:3001,http://localhost:3001",
    ).split(",")
    if origin.strip()
}
MAX_UPLOAD_BYTES = int(os.environ.get("SITE_MAX_UPLOAD_BYTES", str(15 * 1024 * 1024)))
ALLOWED_IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".gif"}
ALLOWED_FILE_EXTENSIONS = {".pdf", ".txt", ".csv", ".json", ".zip"}

def now_iso():
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")

def slugify(value: str) -> str:
    value = value.lower().strip()
    value = re.sub(r"[^a-z0-9а-яё\s._-]", "", value, flags=re.IGNORECASE)
    value = re.sub(r"\s+", "-", value)
    value = re.sub(r"-+", "-", value).strip("-")
    return value or "file"

def ensure_directories():
    CONTENT_DIR.mkdir(parents=True, exist_ok=True)
    MEDIA_DIR.mkdir(parents=True, exist_ok=True)
    (MEDIA_DIR / "images").mkdir(parents=True, exist_ok=True)
    (MEDIA_DIR / "videos").mkdir(parents=True, exist_ok=True)
    (MEDIA_DIR / "files").mkdir(parents=True, exist_ok=True)

def atomic_write_json(path: Path, payload):
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_suffix(path.suffix + ".tmp")
    temp.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    temp.replace(path)

def atomic_write_content_js(path: Path, payload):
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_suffix(path.suffix + ".tmp")
    body = "window.DEFAULT_SITE_CONFIG = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n"
    temp.write_text(body, encoding="utf-8")
    temp.replace(path)

class SiteHandler(SimpleHTTPRequestHandler):
    server_version = "PersonalSiteServer/2.1"

    def __init__(self, *args, directory=None, allow_admin=False, default_root="public", **kwargs):
        self.allow_admin = allow_admin
        self.default_root = default_root
        super().__init__(*args, directory=directory, **kwargs)

    def _origin(self):
        return self.headers.get("Origin", "")

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def _cors_allowed(self):
        origin = self._origin()
        return bool(origin) and origin in DEFAULT_ALLOWED_ORIGINS

    def _send_json(self, payload, status=HTTPStatus.OK):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        if self._cors_allowed():
            self.send_header("Access-Control-Allow-Origin", self._origin())
            self.send_header("Vary", "Origin")
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _admin_token_valid(self):
        supplied = self.headers.get("X-Admin-Token", "")
        return bool(DEFAULT_TOKEN) and hmac.compare_digest(supplied, DEFAULT_TOKEN)

    def _require_admin(self):
        if self._admin_token_valid():
            return True
        self._send_json({"error": "Unauthorized"}, status=HTTPStatus.UNAUTHORIZED)
        return False

    def do_OPTIONS(self):
        if not self._cors_allowed():
            self.send_response(HTTPStatus.NO_CONTENT)
            self.end_headers()
            return
        self.send_response(HTTPStatus.NO_CONTENT)
        self.send_header("Access-Control-Allow-Origin", self._origin())
        self.send_header("Vary", "Origin")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, X-Admin-Token")
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/__admin/status":
            self._send_json({"ok": True, "time": now_iso(), "allowAdmin": self.allow_admin})
            return
        if self.allow_admin:
            admin_redirects = {
                "/": "/admin/index.html",
                "/index.html": "/admin/index.html",
                "/research/index.html": "/admin/research/index.html",
                "/research/thread/index.html": "/admin/research/thread/index.html",
                "/projects/index.html": "/admin/projects/index.html",
                "/projects/thread/index.html": "/admin/projects/thread/index.html",
                "/bio/index.html": "/admin/bio/index.html",
            }
            redirect_target = admin_redirects.get(parsed.path)
            if redirect_target:
                self.send_response(HTTPStatus.FOUND)
                self.send_header("Location", redirect_target)
                self.end_headers()
                return
        if parsed.path == "/":
            self.path = "/admin/index.html" if self.default_root == "admin" else "/index.html"
        if (parsed.path.startswith("/admin") and not self.allow_admin) or parsed.path.startswith("/server"):
            self.send_error(HTTPStatus.NOT_FOUND)
            return
        return super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path == "/__admin/publish":
            if not self._require_admin():
                return
            self.handle_publish()
            return
        if parsed.path == "/__admin/upload":
            if not self._require_admin():
                return
            self.handle_upload()
            return
        self._send_json({"error": "Not found"}, status=HTTPStatus.NOT_FOUND)

    def handle_publish(self):
        try:
            length = int(self.headers.get("Content-Length", "0") or 0)
            raw = self.rfile.read(length) if length else b"{}"
            payload = json.loads(raw.decode("utf-8"))
            if not isinstance(payload, dict):
                raise ValueError("Site payload must be a JSON object")
            version = now_iso()
            ensure_directories()
            atomic_write_json(CONTENT_DIR / "site.json", payload)
            atomic_write_content_js(PROJECT_ROOT / "content.js", payload)
            atomic_write_json(CONTENT_DIR / "version.json", {"version": version})
            self._send_json({"ok": True, "version": version})
        except json.JSONDecodeError:
            self._send_json({"error": "Invalid JSON"}, status=HTTPStatus.BAD_REQUEST)
        except ValueError as error:
            self._send_json({"error": str(error)}, status=HTTPStatus.BAD_REQUEST)
        except Exception:
            self._send_json({"error": "Publish failed"}, status=HTTPStatus.INTERNAL_SERVER_ERROR)

    def _parse_multipart(self):
        content_type = self.headers.get("Content-Type", "")
        if "multipart/form-data" not in content_type:
            raise ValueError("Expected multipart form data")
        length = int(self.headers.get("Content-Length", "0") or 0)
        if length > MAX_UPLOAD_BYTES:
            raise ValueError("Uploaded file is too large")
        raw = self.rfile.read(length)
        payload = f"Content-Type: {content_type}\r\nMIME-Version: 1.0\r\n\r\n".encode("utf-8") + raw
        message = BytesParser(policy=default).parsebytes(payload)
        form = {}
        for part in message.iter_parts():
            name = part.get_param("name", header="content-disposition")
            if not name:
                continue
            filename = part.get_filename()
            if filename is not None:
                form[name] = {
                    "filename": filename,
                    "content_type": part.get_content_type(),
                    "data": part.get_payload(decode=True),
                }
            else:
                form[name] = part.get_content().strip()
        return form

    def _classify_upload(self, filename, declared_kind, mime_type):
        extension = Path(filename).suffix.lower()
        kind = declared_kind if declared_kind in {"image", "video", "file"} else "file"
        if mime_type.startswith("image/"):
            kind = "image"
        elif mime_type.startswith("video/"):
            kind = "video"

        if kind == "image":
            if extension not in ALLOWED_IMAGE_EXTENSIONS:
                raise ValueError("Only JPG, PNG, WEBP, or GIF images are supported")
            return kind, extension, mime_type
        if kind == "video":
            if extension != ".mp4":
                raise ValueError("Only MP4 video uploads are supported")
            return kind, extension, "video/mp4"
        if extension not in ALLOWED_FILE_EXTENSIONS:
            raise ValueError("Unsupported file extension")
        return kind, extension, mime_type or "application/octet-stream"

    def handle_upload(self):
        try:
            form = self._parse_multipart()
            file_item = form.get("file")
            declared_kind = str(form.get("kind", "file")).strip().lower()
            if not file_item or not isinstance(file_item, dict) or not file_item.get("data"):
                raise ValueError("No file uploaded")
            filename = Path(file_item.get("filename") or "upload.bin").name
            stem = slugify(Path(filename).stem)
            mime_type = file_item.get("content_type") or mimetypes.guess_type(filename)[0] or "application/octet-stream"
            kind, extension, mime_type = self._classify_upload(filename, declared_kind, mime_type)
            timestamp = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S")
            target_dir = MEDIA_DIR / ("images" if kind == "image" else "videos" if kind == "video" else "files")
            target_dir.mkdir(parents=True, exist_ok=True)
            target_path = target_dir / f"{timestamp}-{stem}{extension}"
            target_path.write_bytes(file_item["data"])
            relative_url = f"/{target_path.relative_to(PROJECT_ROOT).as_posix()}"
            scheme = self.headers.get("X-Forwarded-Proto") or "http"
            absolute_url = f"{scheme}://{self.headers.get('Host')}{relative_url}"
            self._send_json({"ok": True, "url": absolute_url, "path": relative_url, "kind": kind})
        except ValueError as error:
            self._send_json({"error": str(error)}, status=HTTPStatus.BAD_REQUEST)
        except Exception:
            self._send_json({"error": "Upload failed"}, status=HTTPStatus.INTERNAL_SERVER_ERROR)

def run_server(host=DEFAULT_HOST, port=DEFAULT_PORT, allow_admin=False, default_root="public"):
    ensure_directories()
    handler = partial(SiteHandler, directory=str(PROJECT_ROOT), allow_admin=allow_admin, default_root=default_root)
    httpd = ThreadingHTTPServer((host, port), handler)
    print(f"{'Admin' if allow_admin else 'Public'} server running at http://{host}:{port}")
    if allow_admin and not DEFAULT_TOKEN:
        print("Warning: SITE_ADMIN_TOKEN is empty. Publish and upload endpoints will reject all admin requests.")
    httpd.serve_forever()

if __name__ == "__main__":
    run_server()
