import argparse
import json
import re
import threading
import time
import webbrowser
from datetime import date
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import quote, unquote, urlsplit
from urllib.request import Request, urlopen


ROOT_DIR = Path(__file__).resolve().parent
HOST = "127.0.0.1"
PORT = 8765
TINTI_BASE_URL = "https://www.tintisuperatacado.com.br"
OVERPASS_ENDPOINTS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.openstreetmap.fr/api/interpreter",
    "https://overpass.osm.ch/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
]
IMAGE_NAME_PATTERN = re.compile(
    r"WhatsApp Image \d{4}-\d{2}-\d{2} at \d{2}\.\d{2}\.\d{2}\.jpeg"
)
DATE_PATTERN = re.compile(r"(\d{4}-\d{2}-\d{2})")
MAX_RESPONSE_BYTES = 12 * 1024 * 1024
MAX_FLYERS = 12


def fetch_url(url, max_bytes=MAX_RESPONSE_BYTES):
    request = Request(url, headers={"User-Agent": "MesaMesLocal/1.0"})
    for attempt in range(2):
        try:
            with urlopen(request, timeout=20) as response:
                content_type = response.headers.get_content_type()
                content = response.read(max_bytes + 1)
            break
        except (HTTPError, URLError, TimeoutError):
            if attempt == 1:
                raise
            time.sleep(0.5)
    if len(content) > max_bytes:
        raise ValueError("A resposta do Tinti excedeu o limite permitido.")
    return content_type, content


class MesaMesHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def do_POST(self):
        path = urlsplit(self.path).path
        if path == "/api/overpass":
            self.send_overpass_query()
            return
        self.send_json(404, {"error": "Endpoint não encontrado."})

    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/api/tinti/offers":
            self.send_tinti_offers()
            return
        if path.startswith("/api/tinti/image/"):
            self.send_tinti_image(path.rsplit("/", 1)[-1])
            return
        super().do_GET()

    def send_json(self, status, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def send_overpass_query(self):
        try:
            content_length = int(self.headers.get("Content-Length", "0"))
            if content_length > 512 * 1024:
                raise ValueError("Consulta Overpass excedeu o limite permitido.")
            payload = json.loads(self.rfile.read(content_length).decode("utf-8"))
            query = payload.get("query") if isinstance(payload, dict) else None
            if not isinstance(query, str) or len(query.strip()) < 20:
                raise ValueError("Consulta Overpass inválida.")
        except (json.JSONDecodeError, UnicodeDecodeError, ValueError) as error:
            self.send_json(400, {"error": str(error)})
            return

        last_error = None
        for endpoint in OVERPASS_ENDPOINTS:
            try:
                request = Request(
                    endpoint,
                    data=f"data={quote(query, safe='')}".encode("ascii", "strict"),
                    headers={
                        "User-Agent": "MesaMesLocal/1.0",
                        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
                        "Accept": "application/json, application/xml",
                    },
                    method="POST",
                )
                with urlopen(request, timeout=20) as response:
                    content_type = response.headers.get_content_type()
                    body = response.read(MAX_RESPONSE_BYTES + 1)
                if len(body) > MAX_RESPONSE_BYTES:
                    raise ValueError("A resposta do Overpass excedeu o limite permitido.")
                body_text = body.decode("utf-8", "replace").strip()
                body_lower = body_text.lower()
                if body_text.startswith("<html") or body_text.startswith("<!DOCTYPE html") or "<html" in body_lower or "runtime error" in body_lower:
                    raise ValueError("O Overpass respondeu com uma página de erro.")
                if not (body_text.startswith("{") or body_text.startswith("<osm") or body_text.startswith("<?xml")):
                    raise ValueError("O Overpass respondeu com formato inesperado.")
                self.send_response(200)
                self.send_header("Content-Type", f"{content_type}; charset=utf-8")
                self.send_header("Content-Length", str(len(body)))
                self.send_header("Cache-Control", "no-store")
                self.end_headers()
                self.wfile.write(body)
                return
            except (HTTPError, URLError, TimeoutError, UnicodeEncodeError, ValueError) as error:
                last_error = error
                time.sleep(0.25)
        self.send_json(502, {"error": f"Nenhuma instância do Overpass respondeu: {last_error}"})

    def send_tinti_offers(self):
        try:
            content_type, body = fetch_url(f"{TINTI_BASE_URL}/ofertas.php", 512 * 1024)
            if content_type != "application/json":
                raise ValueError("O site do Tinti retornou um formato inesperado.")
            filenames = json.loads(body)
            if not isinstance(filenames, list):
                raise ValueError("A lista de encartes do Tinti veio em um formato inesperado.")
        except (HTTPError, URLError, TimeoutError, ValueError, json.JSONDecodeError) as error:
            self.send_json(502, {"error": f"Não foi possível consultar os encartes oficiais do Tinti: {error}"})
            return

        today = date.today()
        offers = []
        for filename in filenames:
            if not isinstance(filename, str) or not IMAGE_NAME_PATTERN.fullmatch(filename):
                continue
            date_match = DATE_PATTERN.search(filename)
            if not date_match:
                continue
            try:
                file_date = date.fromisoformat(date_match.group(1))
            except ValueError:
                continue
            age_days = (today - file_date).days
            if age_days < 0:
                continue
            encoded_name = quote(filename, safe="")
            offers.append({
                "filename": filename,
                "publishedAt": file_date.isoformat(),
                "ageDays": age_days,
                "imageUrl": f"/api/tinti/image/{encoded_name}",
                "sourceUrl": f"{TINTI_BASE_URL}/ofertas/{encoded_name}",
            })

        offers.sort(key=lambda offer: offer["publishedAt"], reverse=True)
        self.send_json(200, {
            "source": f"{TINTI_BASE_URL}/#ofertas",
            "asOfDate": today.isoformat(),
            "dateBasis": "data informada no nome do arquivo do encarte",
            "offers": offers[:MAX_FLYERS],
        })

    def send_tinti_image(self, encoded_filename):
        filename = unquote(encoded_filename)
        if not IMAGE_NAME_PATTERN.fullmatch(filename):
            self.send_json(400, {"error": "Nome de encarte inválido."})
            return

        try:
            content_type, body = fetch_url(
                f"{TINTI_BASE_URL}/ofertas/{quote(filename, safe='')}"
            )
            if content_type != "image/jpeg":
                raise ValueError("O arquivo publicado não é uma imagem JPEG.")
        except (HTTPError, URLError, TimeoutError, ValueError) as error:
            self.send_json(502, {"error": f"Não foi possível carregar o encarte oficial: {error}"})
            return

        self.send_response(200)
        self.send_header("Content-Type", "image/jpeg")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "public, max-age=3600")
        self.end_headers()
        self.wfile.write(body)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--no-browser", action="store_true")
    args = parser.parse_args()
    server = ThreadingHTTPServer((HOST, PORT), MesaMesHandler)
    url = f"http://{HOST}:{PORT}/"
    print(f"Mesa & Mês disponível em {url}")
    if not args.no_browser:
        threading.Timer(1.0, lambda: webbrowser.open(url)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor local encerrado.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
