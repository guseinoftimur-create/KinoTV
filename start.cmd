@echo off
cd /d "%~dp0"
where node >nul 2>nul
if not errorlevel 1 (
  set "runtime=node"
) else (
  set "runtime=C:\Program Files\WindowsApps\OpenAI.CodexPrimaryRuntime.v26-1221-1159-0_26.1221.1159.0_x64__3k8sg7r9htsxt\dependencies\node\bin\node.exe"
  if not exist "C:\Program Files\WindowsApps\OpenAI.CodexPrimaryRuntime.v26-1221-1159-0_26.1221.1159.0_x64__3k8sg7r9htsxt\dependencies\node\bin\node.exe" (
    echo Install Node.js LTS from https://nodejs.org/
    pause
    exit /b 1
  )
)
start "" /b cmd /c "timeout /t 2 /nobreak >nul & start http://127.0.0.1:3181"
"%runtime%" server.js
pause


