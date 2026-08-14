@echo off
title Napominaniya - English Exam Trainer
cd /d "%~dp0"

echo.
echo   ==========================================
echo    Ezhednevnoe napominanie o zanyatii
echo   ==========================================
echo.
echo   Windows budet napominat kazhdyy den,
echo   dazhe esli prilozhenie zakryto.
echo.

set "TIME_STR="
set /p TIME_STR=  Vo skolko napominat? (format 18:00, Enter = 18:00):
if "%TIME_STR%"=="" set "TIME_STR=18:00"

schtasks /Create /TN "EnglishExamReminder" /F /SC DAILY /ST %TIME_STR% ^
 /TR "powershell.exe -WindowStyle Hidden -ExecutionPolicy Bypass -File \"%~dp0reminder.ps1\"" >nul 2>nul

if errorlevel 1 (
  echo.
  echo   Ne udalos sozdat zadachu.
  echo   Poprobuy zapustit etot fayl ot imeni administratora
  echo   ili proveri format vremeni - dolzhno byt naprimer 18:00
  echo.
  pause
  exit /b 1
)

echo.
echo   Gotovo! Napominanie sozdano na %TIME_STR% kazhdyy den.
echo.
echo   Proverit seychas mozhno komandoy:
echo     schtasks /Run /TN "EnglishExamReminder"
echo.
echo   Udalit napominanie: zapusti reminder-remove.bat
echo.
pause
