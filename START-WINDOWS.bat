@echo off
cd /d "%~dp0"
if not exist "index.html" (
  echo Could not find index.html.
  echo Extract the complete repository ZIP, then run this file from the app folder.
  pause
  exit /b 1
)
start "" "http://localhost:8000/"
python -m http.server 8000 --bind 127.0.0.1
pause
