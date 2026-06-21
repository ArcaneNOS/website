# Local deploy helper for Windows.
#
# OpenNext bundles the standalone server using symlinks, which pnpm's default
# linked node_modules can't create on Windows without Developer Mode/admin. This
# script works around that by temporarily switching to a hoisted (flat) install,
# building + deploying, then restoring the normal linked install.
#
# Prerequisites: set these env vars before running (do NOT commit them):
#   $env:CLOUDFLARE_API_TOKEN  = "<token>"
#   $env:CLOUDFLARE_ACCOUNT_ID = "<account id>"
#
# Usage:  pwsh -File scripts/deploy.ps1     (or)     ./scripts/deploy.ps1

$ErrorActionPreference = "Stop"

if (-not $env:CLOUDFLARE_API_TOKEN -or -not $env:CLOUDFLARE_ACCOUNT_ID) {
    Write-Error "Set CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID env vars first."
    exit 1
}

$restoreApiUrl = $false
if (-not $env:API_URL) {
    $env:API_URL = "https://api.arcanegn.com"
    $restoreApiUrl = $true
}

$repoRoot = Split-Path -Parent $PSScriptRoot
Set-Location $repoRoot

try {
    Write-Host "==> Switching to hoisted node_modules (Windows symlink workaround)..." -ForegroundColor Cyan
    pnpm install --config.node-linker=hoisted

    Write-Host "==> Building (next --webpack, then OpenNext bundle)..." -ForegroundColor Cyan
    # Turbopack server chunks are not compatible with the Workers runtime, so
    # build with webpack and let OpenNext bundle the existing output.
    pnpm exec next build --webpack
    pnpm exec opennextjs-cloudflare build --skipBuild

    Write-Host "==> Deploying to Cloudflare..." -ForegroundColor Cyan
    pnpm exec opennextjs-cloudflare deploy
}
finally {
    Write-Host "==> Restoring linked node_modules..." -ForegroundColor Cyan
    pnpm install
    if ($restoreApiUrl) {
        Remove-Item Env:API_URL -ErrorAction SilentlyContinue
    }
}

Write-Host "==> Done." -ForegroundColor Green
