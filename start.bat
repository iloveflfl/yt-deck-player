@echo off
rem Launch YT Deck Player for ControlDeck.
rem 1) dist\win-unpacked - the newest build, already unpacked, so it starts at once.
rem    (The portable exe unpacks ~250 MB into %TEMP% on every single launch.)
rem 2) newest portable build, 3) the dev app.
setlocal
set "UNPACKED=%~dp0dist\win-unpacked\YT Deck Player.exe"
if exist "%UNPACKED%" (
  start "" "%UNPACKED%"
  goto :done
)
set "EXE="
for /f "delims=" %%F in ('dir /b /o-d "%~dp0dist\YTDeckPlayer-*-portable.exe" 2^>nul') do (
  set "EXE=%~dp0dist\%%F"
  goto :run
)
:run
if defined EXE (
  start "" "%EXE%"
) else (
  cd /d "%~dp0"
  call npm.cmd start
)
:done
endlocal
