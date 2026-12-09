@echo off
REM One-time setup for the Sem-5 repo.
REM Run this ONCE after cloning: double-click install-all.bat (or run it from cmd).
REM It runs `npm install` in every project folder that has a package.json.
REM After that, just run `node server.js` inside any project folder.

setlocal EnableDelayedExpansion
cd /d "%~dp0"

where npm >nul 2>nul
if errorlevel 1 (
  echo ERROR: npm was not found on this computer.
  echo Install Node.js ^(LTS^) first from https://nodejs.org and run this file again.
  pause
  exit /b 1
)

for /f "delims=" %%v in ('node --version') do set NODEVER=%%v
for /f "delims=" %%v in ('npm --version') do set NPMVER=%%v
echo Node %NODEVER% / npm %NPMVER%
echo Installing dependencies for every project (one-time only)...
echo.

set COUNT=0
set FAILED=0
for /r %%F in (package.json) do (
  echo %%F | findstr /i /c:"node_modules" >nul
  if errorlevel 1 (
    set /a COUNT+=1
    echo ------------------------------------------------------------
    echo [!COUNT!] %%~dpF
    pushd "%%~dpF"
    call npm install
    if errorlevel 1 (
      echo FAILED: %%~dpF
      set /a FAILED+=1
    ) else (
      echo OK: %%~dpF
    )
    popd
  )
)

echo ------------------------------------------------------------
if "%FAILED%"=="0" (
  echo DONE. Dependencies installed for all %COUNT% projects.
  echo From now on, just run:  node server.js   inside any project folder.
) else (
  echo DONE WITH ERRORS: %FAILED% of %COUNT% projects failed to install.
  echo Check the messages above, fix the issue, and run this file again.
)
pause
endlocal
