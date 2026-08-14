# -*- coding: utf-8 -*-
"""Собирает всё приложение в ОДИН файл english-trainer-offline.html.

Такой файл можно перекинуть на телефон и открыть без интернета,
сервера и установки. Запусти после того, как что-то поправил в текстах:
    python build-offline.py
"""
import os
import re
import base64

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, "english-trainer-offline.html")

JS_FILES = [
    "data-topics.js",
    "data-topics-extra.js",
    "data-short.js",
    "data-improvise.js",
    "data-faq.js",
    "data-pron.js",
    "data-grammar.js",
    "data-generated.js",
    "data-writing.js",
    "app.js",
]


def read(name):
    with open(os.path.join(ROOT, name), encoding="utf-8") as f:
        return f.read()


html = read("index.html")
css = read("styles.css")

# иконку вшиваем прямо в файл, чтобы вкладка выглядела нормально
icon_path = os.path.join(ROOT, "icons", "favicon-32.png")
if os.path.exists(icon_path):
    with open(icon_path, "rb") as f:
        icon_uri = "data:image/png;base64," + base64.b64encode(f.read()).decode()
else:
    icon_uri = ""

# 1. выкидываем всё, что имеет смысл только на сервере
html = re.sub(r'\s*<link rel="manifest"[^>]*>', "", html)
html = re.sub(r'\s*<link rel="apple-touch-icon"[^>]*>', "", html)
html = re.sub(r'\s*<link rel="icon"[^>]*>', "", html)

# 2. вставляем иконку и стили вместо внешних ссылок
head_add = ('<link rel="icon" href="%s">' % icon_uri) if icon_uri else ""
html = html.replace('<link rel="stylesheet" href="styles.css">',
                    head_add + "\n<style>\n" + css + "\n</style>")

# 3. вставляем скрипты
scripts = []
for name in JS_FILES:
    src = read(name)
    src = src.replace("</script>", "<\\/script>")     # на всякий случай
    scripts.append("/* ===== %s ===== */\n%s" % (name, src))
    html = re.sub(r'\s*<script src="%s"></script>' % re.escape(name), "", html)

html = html.replace("</body>",
                    "<script>window.SINGLE_FILE = true;</script>\n<script>\n"
                    + "\n\n".join(scripts) + "\n</script>\n</body>")

# 4. помечаем сборку
html = html.replace("<title>", "<!-- Единый офлайн-файл. Собран build-offline.py -->\n<title>")

with open(OUT, "w", encoding="utf-8") as f:
    f.write(html)

size = os.path.getsize(OUT) / 1024
print("Готово: %s" % OUT)
print("Размер: %.0f КБ" % size)


def desktop_dir():
    """Рабочий стол — в том числе когда он перенесён в OneDrive."""
    import subprocess
    try:
        out = subprocess.check_output(
            ["powershell", "-NoProfile", "-Command",
             "[Console]::OutputEncoding=[Text.Encoding]::UTF8; [Environment]::GetFolderPath('Desktop')"],
            text=True, encoding="utf-8", errors="replace")
        p = out.strip()
        if p and os.path.isdir(p):
            return p
    except Exception:
        pass
    for cand in (os.path.join(os.path.expanduser("~"), "OneDrive", "Desktop"),
                 os.path.join(os.path.expanduser("~"), "Desktop")):
        if os.path.isdir(cand):
            return cand
    return None


# кладём копию на рабочий стол — открывается двойным кликом, без сервера
import sys
if "--no-desktop" not in sys.argv:
    desk = desktop_dir()
    if desk:
        try:
            import shutil
            dst = os.path.join(desk, "English Exam Trainer — 8 класс.html")
            shutil.copyfile(OUT, dst)
            print("Копия на рабочем столе: %s" % dst)
        except OSError as e:
            print("Не удалось положить на рабочий стол: %s" % e)
print("Проверь, что внутри нет внешних ссылок:")
leftovers = re.findall(r'(?:src|href)="(?!data:|#)([^"]+)"', html)
print("  внешние файлы:", sorted(set(leftovers)) or "нет — файл полностью самодостаточен")
