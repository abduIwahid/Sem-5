@echo off
REM One-time setup for the Sem-5 repo.
REM Run this ONCE after cloning: double-click install-all.bat (or run it from cmd).
REM It runs `npm install` in every project folder that has a package.json.
REM It never enters node_modules, and projects that are already installed
REM (node_modules present) are skipped.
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
set SKIPPED=0
set FAILED=0
for /r %%F in (package.json) do (
  set "DIRPATH=%%~dpF"
  if "!DIRPATH:node_modules=!"=="!DIRPATH!" (
    if exist "%%~dpFnode_modules\" (
      set /a SKIPPED+=1
      echo SKIP already installed: %%~dpF
    ) else (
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
)

echo ------------------------------------------------------------
if "%FAILED%"=="0" (
  echo DONE. %COUNT% projects installed, %SKIPPED% already installed and skipped.
  echo From now on, just run:  node server.js   inside any project folder.
) else (
  echo DONE WITH ERRORS: %FAILED% of %COUNT% projects failed to install.
  echo Check the messages above, fix the issue, and run this file again.
)
pause
endlocal
