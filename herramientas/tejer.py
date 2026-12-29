"""Render the knitted images with headless Chrome and save them as PNG.
Usage: python3 herramientas/tejer.py [output folder]   (default: docs/assets)"""
import base64, functools, http.server, json, os, re, shutil, subprocess, sys, tempfile, threading
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.join(ROOT, "docs", "assets")
CHROME = os.environ.get("CHROME", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args): pass

server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=server.serve_forever, daemon=True).start()
profile = tempfile.mkdtemp()
try:
    for name in ("titular", "partido", "tabla", "menu"):
        url = f"http://127.0.0.1:{server.server_port}/herramientas/telar/{name}.html"
        html = subprocess.run([CHROME, "--headless=new", "--disable-gpu", f"--user-data-dir={profile}", "--virtual-time-budget=6000", "--dump-dom", url], capture_output=True, text=True).stdout
        found = re.search(r"JSON(\{.*?\})END", html)
        if not found: sys.exit(f"{name}: Chrome returned no images")
        for image, data in json.loads(found[1]).items():
            with open(os.path.join(OUT, image + ".png"), "wb") as f: f.write(base64.b64decode(data.split(",")[1]))
            print(image + ".png")
finally:
    shutil.rmtree(profile, ignore_errors=True)
