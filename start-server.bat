@echo off
title English Exam Trainer
cd /d "%~dp0"

where python >nul 2>nul
if errorlevel 1 goto nopython

python serve.py
goto end

:nopython
echo.
echo   Python ne nayden.
echo   Otkryvayu prilozhenie napryamuyu iz fayla.
echo   (Mikrofon i ustanovka prilozheniya rabotayut tolko cherez server -
echo    ustanovi Python s python.org i zapusti etot fayl snova.)
echo.
start "" "%~dp0index.html"
timeout /t 6 >nul

:end
