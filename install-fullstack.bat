@echo off
setlocal
cd /d "%~dp0"

if exist ".tools\node-v24.18.0-win-x64\node.exe" (
  set "PATH=%CD%\.tools\node-v24.18.0-win-x64;%PATH%"
)

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required but was not found on PATH.
  echo Install Node.js LTS, then run this file again.
  echo https://nodejs.org/
  pause
  exit /b 1
)

echo Installing root launcher dependencies...
call npm install
if errorlevel 1 exit /b 1

echo Installing backend dependencies...
call npm install --prefix backend
if errorlevel 1 exit /b 1

echo Installing frontend dependencies...
call npm install --prefix frontend
if errorlevel 1 exit /b 1

if not exist backend\.env copy backend\.env.example backend\.env
if not exist frontend\.env copy frontend\.env.example frontend\.env

echo.
echo Install complete. Run run-fullstack.bat to start UberNova.
pause
