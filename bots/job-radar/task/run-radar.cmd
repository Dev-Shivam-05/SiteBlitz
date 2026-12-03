@echo off
rem One SiteBlitz Job Radar pass, log appended to bots\job-radar\out\run.log.
rem Started by the Windows Task Scheduler entry that install-task.ps1 creates. Argument 1 = full path to node.exe.
setlocal
set "NODE=%~1"
if "%NODE%"=="" set "NODE=node"
cd /d "%~dp0..\..\.."
if not exist "bots\job-radar\out" mkdir "bots\job-radar\out"
echo ==== %DATE% %TIME% ==== >> "bots\job-radar\out\run.log"
"%NODE%" bots\job-radar\run.mjs >> "bots\job-radar\out\run.log" 2>&1
exit /b %ERRORLEVEL%
