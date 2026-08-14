@echo off
title Udalit napominanie
schtasks /Delete /TN "EnglishExamReminder" /F >nul 2>nul
if errorlevel 1 (
  echo   Napominanie i tak ne bylo ustanovleno.
) else (
  echo   Napominanie udaleno.
)
echo.
pause
