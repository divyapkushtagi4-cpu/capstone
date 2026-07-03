@echo off
setlocal
cd /d "%~dp0"

if exist ".tools\node-v24.18.0-win-x64\node.exe" (
  set "PATH=%CD%\.tools\node-v24.18.0-win-x64;%PATH%"
)

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required but was not found on PATH.
  echo Install Node.js LTS, then run install-fullstack.bat.
  echo https://nodejs.org/
  pause
  exit /b 1
)

if not exist frontend\node_modules (
  echo Dependencies are missing. Running installer first...
  call install-fullstack.bat
  if errorlevel 1 exit /b 1
)

if not exist backend\.env copy backend\.env.example backend\.env
if not exist frontend\.env copy frontend\.env.example frontend\.env

echo Starting UberNova fullstack project...
echo Frontend output: http://localhost:5173
echo Backend health:  http://localhost:5000/health
echo.
call npm run dev
