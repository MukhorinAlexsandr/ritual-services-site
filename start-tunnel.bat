@echo off
echo.
echo ============================================
echo   Cloudflare Tunnel - ritual site
echo ============================================
echo.
echo Make sure the site is running: npm run dev
echo Then press any key to start tunnel...
echo.
pause >nul

set "CLOUDFLARED=cloudflared"
if exist "%~dp0cloudflared.exe" set "CLOUDFLARED=%~dp0cloudflared.exe"
if exist "%~dp0cloudflared-windows-amd64.exe" set "CLOUDFLARED=%~dp0cloudflared-windows-amd64.exe"
if exist "C:\Program Files (x86)\cloudflared\cloudflared.exe" set "CLOUDFLARED=C:\Program Files (x86)\cloudflared\cloudflared.exe"
if exist "C:\Program Files\cloudflared\cloudflared.exe" set "CLOUDFLARED=C:\Program Files\cloudflared\cloudflared.exe"

echo Starting tunnel. Do NOT close this window!
echo Copy the https link and send to your client.
echo.
"%CLOUDFLARED%" tunnel --protocol http2 --url http://localhost:3000

if errorlevel 1 (
  echo.
  echo cloudflared not found. Download from:
  echo https://github.com/cloudflare/cloudflared/releases
  echo Save cloudflared-windows-amd64.exe to this folder.
  echo.
  pause
)
