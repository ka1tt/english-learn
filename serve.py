# -*- coding: utf-8 -*-
"""Локальный сервер для English Exam Trainer.

Показывает адрес и для компьютера, и для телефона в той же сети Wi-Fi.
Запускается двойным кликом по start-server.bat
"""
import http.server
import socketserver
import socket
import os
import sys
import threading
import webbrowser

PORT = 8000
ROOT = os.path.dirname(os.path.abspath(__file__))


def lan_ip():
    """IP компьютера в локальной сети — по нему заходят с телефона."""
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))          # соединение не устанавливается, нужен только адрес
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        try:
            return socket.gethostbyname(socket.gethostname())
        except Exception:
            return None


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = dict(http.server.SimpleHTTPRequestHandler.extensions_map)
    extensions_map.update({
        ".webmanifest": "application/manifest+json",
        ".json": "application/json",
        ".js": "text/javascript",
        ".css": "text/css",
        ".html": "text/html",
        ".png": "image/png",
    })

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        # service worker должен видеть свежую версию файлов
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Service-Worker-Allowed", "/")
        super().end_headers()

    def log_message(self, fmt, *args):
        pass                                 # не засоряем окно


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


def main():
    ip = lan_ip()
    line = "=" * 56
    print()
    print("  " + line)
    print("   English Exam Trainer")
    print("  " + line)
    print()
    print("   На этом компьютере:   http://localhost:%d" % PORT)
    if ip:
        print("   На телефоне (Wi-Fi):  http://%s:%d" % (ip, PORT))
        print()
        print("   Телефон должен быть в той же сети Wi-Fi.")
        print("   Набери адрес в Chrome (Android) или Safari (iPhone).")
    print()
    print("   Не закрывай это окно, пока занимаешься.")
    print("   Выход — Ctrl+C или крестик.")
    print()

    try:
        srv = Server(("0.0.0.0", PORT), Handler)
    except OSError as e:
        print("   Не удалось занять порт %d." % PORT)
        print("   Возможно, приложение уже запущено — просто открой http://localhost:%d" % PORT)
        print("   (%s)" % e)
        input("\n   Нажми Enter, чтобы закрыть окно...")
        return 1

    threading.Timer(1.0, lambda: webbrowser.open("http://localhost:%d/index.html" % PORT)).start()

    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        print("\n   Остановлено. Пока!")
        srv.shutdown()
    return 0


if __name__ == "__main__":
    sys.exit(main())
