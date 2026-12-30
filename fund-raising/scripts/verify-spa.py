"""Local-only static deployment contract and real Chromium regression.
Uses the actual dist and frontend vercel.json, not Vercel's routing engine.
The API is a separately launched disposable local process.
"""
import json
import os
import threading
import urllib.request
import urllib.error
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
CONFIG = json.loads((ROOT / "vercel.json").read_text())
ROUTES = {
    "/donation": "Explore an example campaign",
    "/payment": "Review fictional pledge",
    "/start-here": "Getting Started",
    "/faq": "Frequently Asked Questions",
    "/learning-modules": "Learning Modules",
    "/rewards": "Your Rewards",
    "/feedback": "Feedback preview",
}
rewrites = {r["source"]: r["destination"] for r in CONFIG["rewrites"]}
assert rewrites == dict.fromkeys(ROUTES, "/index.html")
assert DIST.joinpath("index.html").is_file()
assert CONFIG["outputDirectory"] == "dist"


class StaticHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DIST), **kwargs)

    def do_GET(self):
        path = urlsplit(self.path).path
        if path in rewrites:
            self.path = rewrites[path]
        super().do_GET()

    def log_message(self, *_args):
        pass


def status(url):
    try:
        with urllib.request.urlopen(url, timeout=5) as response:
            return response.status
    except urllib.error.HTTPError as error:
        return error.code


def run():
    # Fixed loopback origins are also the explicit API CORS/build configuration.
    origin = "http://127.0.0.1:4173"
    api = "http://127.0.0.1:5000"
    assert status(api) == 200, "Start the disposable local API before testing"
    with ThreadingHTTPServer(("127.0.0.1", 4173), StaticHandler) as server:
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            for route in ROUTES:
                assert status(origin + route) == 200, route
            for path in ("/api/unknown", "/assets/missing.js", "/unknown-page"):
                assert status(origin + path) == 404, path
            with sync_playwright() as p:
                opts = {}
                if os.getenv("QA_CHROMIUM_PATH"):
                    opts["executable_path"] = os.environ["QA_CHROMIUM_PATH"]
                    opts["args"] = ["--no-sandbox"]
                browser = p.chromium.launch(**opts)
                try:
                    for width, height in ((390, 844), (1440, 900)):
                        ctx = browser.new_context(viewport={"width": width, "height": height})
                        page = ctx.new_page()
                        errors = []
                        page.on("pageerror", lambda error: errors.append(str(error)))
                        page.route("**/*", lambda route: route.continue_() if urlsplit(route.request.url).netloc in ("127.0.0.1:4173", "127.0.0.1:5000") else route.abort())
                        for route, heading in ROUTES.items():
                            page.goto(origin + route, wait_until="domcontentloaded")
                            expect(page.get_by_role("heading", name=heading, exact=True)).to_be_visible()
                            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), route
                            page.reload(wait_until="domcontentloaded")
                            expect(page.get_by_role("heading", name=heading, exact=True)).to_be_visible()
                        page.goto(origin + "/payment")
                        expect(page.get_by_role("alert")).to_contain_text("Choose a preset amount")
                        page.get_by_role("link", name="Back to example campaigns").click()
                        page.get_by_role("button", name="Simulate ₹ 5,000", exact=True).click()
                        with page.expect_response(lambda response: response.url == api + "/api/demo-pledges" and response.request.method == "POST") as pending:
                            page.get_by_role("button", name="Confirm simulation").click()
                        assert pending.value.status == 200
                        assert pending.value.json() == {"amount": 5000, "currency": "INR", "status": "simulated", "demoOnly": True}
                        expect(page.get_by_role("status")).to_contain_text("No payment made")
                        page.goto(origin + "/feedback")
                        expect(page.get_by_role("button", name="Preview feedback")).to_be_disabled()
                        page.get_by_role("button", name="4 stars").click()
                        page.get_by_role("checkbox", name="Navigation").check()
                        page.get_by_role("button", name="Preview feedback").click()
                        expect(page.get_by_role("status")).to_contain_text("Example rating: 4/5")
                        expect(page.get_by_role("status")).to_contain_text("Nothing was sent or saved")
                        page.reload()
                        expect(page.get_by_role("button", name="Preview feedback")).to_be_disabled()
                        page.get_by_role("link", name="Demo dashboard").click()
                        expect(page.get_by_role("heading", name="Demo visitor", exact=True)).to_be_visible()
                        assert not errors, errors
                        print(f"PASS {width}x{height}: seven deep links + reloads, fictional real API pledge, local feedback reset, dashboard")
                        ctx.close()
                finally:
                    browser.close()
        finally:
            server.shutdown()
            thread.join()


if __name__ == "__main__":
    run()
