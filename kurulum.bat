@echo off
setlocal
pushd "%~dp0" || exit /b 1

where node.exe >nul 2>&1
if errorlevel 1 goto npm_yok
where npm.cmd >nul 2>&1
if errorlevel 1 goto npm_yok

if /i not "%~1"=="--otomatik" goto kur
if not exist "node_modules\electron\path.txt" goto kur
if not exist "node_modules\electron\dist\electron.exe" goto kur
if not exist "node_modules\.bin\electron.cmd" goto kur
node -e "require('fs-extra')" >nul 2>&1
if not errorlevel 1 goto tamam

:kur
echo Enpai-Analiz paketleri kuruluyor...
call npm.cmd install --no-audit --no-fund
if errorlevel 1 goto hata

:tamam
popd
if /i "%~1"=="--otomatik" exit /b 0
echo Kurulum tamamlandi. Uygulamayi run.bat ile acabilirsiniz.
pause
exit /b 0

:npm_yok
echo [HATA] Node.js ve npm bulunamadi. https://nodejs.org adresinden kurun.
goto cikis_hata

:hata
echo [HATA] npm paketleri kurulamadi.

:cikis_hata
popd
if /i not "%~1"=="--otomatik" pause
exit /b 1
