# Скрипт добавления переменных окружения в Vercel
# Запуск: .\scripts\add-vercel-env.ps1
# Требуется: быть залогиненным в Vercel (npx vercel login)

$ErrorActionPreference = "Stop"
$projectDir = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
Set-Location $projectDir

Write-Host "Добавление переменных в Vercel..." -ForegroundColor Cyan
Write-Host ""

# Спрашиваем значения
$siteUrl = Read-Host "NEXT_PUBLIC_SITE_URL (Enter = https://ritualny-servis.ru)"
if ([string]::IsNullOrWhiteSpace($siteUrl)) { $siteUrl = "https://ritualny-servis.ru" }

$formspreeId = Read-Host "NEXT_PUBLIC_FORMSPREE_FORM_ID (ID с formspree.io, Enter = пропустить)"
$metrikaId = Read-Host "NEXT_PUBLIC_YANDEX_METRIKA_ID (ID счётчика, Enter = пропустить)"
$reviewsUrl = Read-Host "NEXT_PUBLIC_YANDEX_REVIEWS_URL (ссылка на отзывы, Enter = пропустить)"

# Добавляем SITE_URL
Write-Host "`nДобавляю NEXT_PUBLIC_SITE_URL..." -ForegroundColor Yellow
$siteUrl | npx vercel env add NEXT_PUBLIC_SITE_URL production

if (-not [string]::IsNullOrWhiteSpace($formspreeId)) {
    Write-Host "Добавляю NEXT_PUBLIC_FORMSPREE_FORM_ID..." -ForegroundColor Yellow
    $formspreeId | npx vercel env add NEXT_PUBLIC_FORMSPREE_FORM_ID production
}

if (-not [string]::IsNullOrWhiteSpace($metrikaId)) {
    Write-Host "Добавляю NEXT_PUBLIC_YANDEX_METRIKA_ID..." -ForegroundColor Yellow
    $metrikaId | npx vercel env add NEXT_PUBLIC_YANDEX_METRIKA_ID production
}

if (-not [string]::IsNullOrWhiteSpace($reviewsUrl)) {
    Write-Host "Добавляю NEXT_PUBLIC_YANDEX_REVIEWS_URL..." -ForegroundColor Yellow
    $reviewsUrl | npx vercel env add NEXT_PUBLIC_YANDEX_REVIEWS_URL production
}

Write-Host "`nГотово! Сделайте Redeploy в Vercel, чтобы переменные применились." -ForegroundColor Green
