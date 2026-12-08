@echo off
rem Sobe o servidor e abre o site no navegador padrão.
cd /d "%~dp0"
start "" http://127.0.0.1:4400
node src\server.js
pause
