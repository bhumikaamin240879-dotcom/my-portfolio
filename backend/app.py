import os
import re
import time
from collections import defaultdict
from pathlib import Path
from typing import Dict, List

from flask import Flask, jsonify, request, send_from_directory
from flask_mail import Mail, Message

BASE_DIR = Path(__file__).resolve().parent
ROOT_DIR = BASE_DIR.parent
DIST_DIR = ROOT_DIR / "dist"


def load_env_file(path: Path) -> None:
    """Load simple KEY=VALUE pairs from a .env file without extra dependencies."""
    if not path.is_file():
        return
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = value


load_env_file(BASE_DIR / ".env")
load_env_file(ROOT_DIR / ".env")

app = Flask(
    __name__,
    static_folder=str(DIST_DIR) if DIST_DIR.is_dir() else None,
    static_url_path="",
)

app.config["MAIL_SERVER"] = os.environ.get("MAIL_SERVER", "smtp.gmail.com")
app.config["MAIL_PORT"] = int(os.environ.get("MAIL_PORT", "587"))
app.config["MAIL_USE_TLS"] = os.environ.get("MAIL_USE_TLS", "true").lower() == "true"
app.config["MAIL_USE_SSL"] = os.environ.get("MAIL_USE_SSL", "false").lower() == "true"
app.config["MAIL_USERNAME"] = os.environ.get("MAIL_USERNAME", "")
app.config["MAIL_PASSWORD"] = os.environ.get("MAIL_PASSWORD", "")
app.config["MAIL_DEFAULT_SENDER"] = os.environ.get(
    "MAIL_DEFAULT_SENDER",
    app.config["MAIL_USERNAME"] or "bhumikaamin240879@acropolis.in",
)

MAIL_RECIPIENT = os.environ.get("MAIL_RECIPIENT", "bhumikaamin240879@acropolis.in")
ALLOWED_ORIGIN = os.environ.get("ALLOWED_ORIGIN", "*")

mail = Mail(app)

EMAIL_REGEX = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
RATE_LIMIT_WINDOW_SECONDS = 600
RATE_LIMIT_MAX_REQUESTS = 5
_request_log: Dict[str, List[float]] = defaultdict(list)


def is_mail_configured() -> bool:
    return bool(app.config.get("MAIL_USERNAME") and app.config.get("MAIL_PASSWORD"))


def sanitize_header_text(value: str) -> str:
    """Strip CR/LF characters to prevent SMTP header injection."""
    return value.replace("\r", " ").replace("\n", " ").strip()


def is_rate_limited(client_ip: str) -> bool:
    now = time.time()
    recent = [ts for ts in _request_log[client_ip] if now - ts < RATE_LIMIT_WINDOW_SECONDS]
    _request_log[client_ip] = recent
    if len(recent) >= RATE_LIMIT_MAX_REQUESTS:
        return True
    recent.append(now)
    return False


@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = ALLOWED_ORIGIN
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    return response


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"ok": True, "mailConfigured": is_mail_configured()}), 200


@app.route("/api/contact", methods=["POST", "OPTIONS"])
def contact():
    if request.method == "OPTIONS":
        return ("", 204)

    client_ip = request.headers.get("X-Forwarded-For", request.remote_addr or "unknown").split(",")[0].strip()
    if is_rate_limited(client_ip):
        return (
            jsonify(
                {
                    "ok": False,
                    "error": "Too many messages sent recently. Please try again in a few minutes.",
                }
            ),
            429,
        )

    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"ok": False, "error": "Invalid JSON request body."}), 400

    name = sanitize_header_text(str(data.get("name", "")))
    email = sanitize_header_text(str(data.get("email", "")))
    subject = sanitize_header_text(str(data.get("subject", "")))
    message_body = str(data.get("message", "")).strip()

    if not name or len(name) > 120:
        return jsonify({"ok": False, "error": "Please provide a valid name (1-120 characters)."}), 400
    if not email or len(email) > 160 or not EMAIL_REGEX.match(email):
        return jsonify({"ok": False, "error": "Please provide a valid email address."}), 400
    if not subject or len(subject) > 180:
        return jsonify({"ok": False, "error": "Please provide a valid subject (1-180 characters)."}), 400
    if len(message_body) < 10 or len(message_body) > 5000:
        return (
            jsonify(
                {"ok": False, "error": "Message must be between 10 and 5000 characters."}
            ),
            400,
        )

    if not is_mail_configured():
        return (
            jsonify(
                {
                    "ok": False,
                    "configured": False,
                    "error": "Mail credentials (MAIL_USERNAME and MAIL_PASSWORD) are not configured on the backend.",
                }
            ),
            503,
        )

    try:
        msg = Message(
            subject=f"[Portfolio Contact] {subject}",
            sender=app.config["MAIL_DEFAULT_SENDER"],
            recipients=[MAIL_RECIPIENT],
            reply_to=email,
        )
        msg.body = (
            f"New message from your portfolio contact form:\n\n"
            f"Name: {name}\n"
            f"Email: {email}\n"
            f"Subject: {subject}\n\n"
            f"Message:\n{message_body}\n"
        )
        mail.send(msg)
        return jsonify({"ok": True, "message": "Email sent successfully."}), 200
    except Exception as exc:
        app.logger.exception("Failed to send contact email: %s", exc)
        return (
            jsonify(
                {
                    "ok": False,
                    "error": "Failed to send email through SMTP server. Please check mail credentials or try again later.",
                }
            ),
            500,
        )


@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def serve_frontend(path: str):
    if not DIST_DIR.is_dir():
        return jsonify({"ok": True, "message": "Portfolio mail backend is running."}), 200
    target = DIST_DIR / path
    if path and target.is_file():
        return send_from_directory(str(DIST_DIR), path)
    return send_from_directory(str(DIST_DIR), "index.html")


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5000"))
    debug = os.environ.get("FLASK_DEBUG", "false").lower() == "true"
    app.run(host="127.0.0.1", port=port, debug=debug)
