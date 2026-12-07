@echo off
title RGU Robotics Lab
cd /d "%~dp0"
if not exist start.mjs goto unzip
where node >nul 2>nul || goto nonode
node start.mjs %*
goto end

:unzip
echo Please unzip the download first: right-click the ZIP file, choose "Extract All", then open the new folder.
goto end

:nonode
echo Node.js is not installed yet.
echo Install the "LTS" version from https://nodejs.org , restart your computer, then double-click start.bat again.

:end
echo.
pause
