@echo off
chcp 65001 >nul
echo Установка зависимостей проекта...
echo.

REM Проверяем npm в PATH
where npm >nul 2>&1
if %errorlevel% equ 0 (
    echo Найден npm в PATH.
    cd /d "%~dp0"
    call npm install
    if %errorlevel% equ 0 (
        echo.
        echo Готово. Запуск: npm run dev
        exit /b 0
    ) else (
        echo Ошибка при установке.
        exit /b 1
    )
)

REM Пробуем стандартный путь Node.js
if exist "C:\Program Files\nodejs\npm.cmd" (
    echo Используем Node.js из Program Files...
    cd /d "%~dp0"
    call "C:\Program Files\nodejs\npm.cmd" install
    if %errorlevel% equ 0 (
        echo Готово. Запуск: npm run dev
        exit /b 0
    )
)

echo.
echo Node.js не найден. Установите с https://nodejs.org/ и запустите этот файл снова.
echo Либо откройте новый терминал в Cursor и выполните: npm install
pause
exit /b 1
