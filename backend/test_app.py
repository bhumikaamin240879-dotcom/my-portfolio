import sys
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parent))
import app as backend_app  # noqa: E402


class ContactBackendTests(unittest.TestCase):
    def setUp(self):
        backend_app._request_log.clear()
        backend_app.app.config["MAIL_USERNAME"] = ""
        backend_app.app.config["MAIL_PASSWORD"] = ""
        self.client = backend_app.app.test_client()

    def test_health_unconfigured(self):
        res = self.client.get("/api/health")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.get_json(), {"ok": True, "mailConfigured": False})

    def test_contact_validation_error(self):
        res = self.client.post(
            "/api/contact",
            json={"name": "A", "email": "bad-email", "subject": "Hi", "message": "short"},
        )
        self.assertEqual(res.status_code, 400)
        self.assertFalse(res.get_json()["ok"])

    def test_contact_returns_503_when_smtp_not_configured(self):
        res = self.client.post(
            "/api/contact",
            json={
                "name": "Recruiter",
                "email": "recruiter@example.com",
                "subject": "Internship Role",
                "message": "Hello Bhumika, we would like to discuss an internship.",
            },
        )
        self.assertEqual(res.status_code, 503)
        data = res.get_json()
        self.assertFalse(data["ok"])
        self.assertFalse(data["configured"])

    def test_contact_sends_mail_when_configured(self):
        backend_app.app.config["MAIL_USERNAME"] = "sender@gmail.com"
        backend_app.app.config["MAIL_PASSWORD"] = "app-password"
        backend_app.app.config["MAIL_DEFAULT_SENDER"] = "sender@gmail.com"

        with patch.object(backend_app.mail, "send") as mock_send:
            res = self.client.post(
                "/api/contact",
                json={
                    "name": "Recruiter\r\nInjected",
                    "email": "recruiter@example.com",
                    "subject": "Interview\nAlert",
                    "message": "Hello Bhumika, please share your availability.",
                },
            )

        self.assertEqual(res.status_code, 200)
        self.assertTrue(res.get_json()["ok"])
        mock_send.assert_called_once()
        sent_msg = mock_send.call_args[0][0]
        self.assertNotIn("\n", sent_msg.subject)
        self.assertNotIn("\r", sent_msg.subject)
        self.assertEqual(sent_msg.reply_to, "recruiter@example.com")

    def test_rate_limit_blocks_excess_requests(self):
        for _ in range(backend_app.RATE_LIMIT_MAX_REQUESTS):
            self.client.post(
                "/api/contact",
                json={
                    "name": "Test User",
                    "email": "test@example.com",
                    "subject": "Test",
                    "message": "This is a valid test message.",
                },
            )
        res = self.client.post(
            "/api/contact",
            json={
                "name": "Test User",
                "email": "test@example.com",
                "subject": "Test",
                "message": "This is a valid test message.",
            },
        )
        self.assertEqual(res.status_code, 429)


if __name__ == "__main__":
    unittest.main()
