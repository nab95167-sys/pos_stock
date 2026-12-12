@echo off
title Cambodia Print & Frame Pro POS
cd /d "%~dp0"
echo Starting Cambodia Print & Frame Pro POS...
powershell -ExecutionPolicy Bypass -File "%~dp0server.ps1"
pause
