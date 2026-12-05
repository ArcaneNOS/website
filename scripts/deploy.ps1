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

$repoRoot = Split-Path -Parent $PSScriptRoot
Set-Location $repoRoot

function Invoke-Pnpm {
    & pnpm @args
    if ($LASTEXITCODE -ne 0) { throw "pnpm failed with exit code $LASTEXITCODE" }
}

try {
    Write-Host "==> Switching to hoisted node_modules (Windows symlink workaround)..." -ForegroundColor Cyan
    Invoke-Pnpm install --frozen-lockfile --config.node-linker=hoisted
    Invoke-Pnpm run deploy
}
finally {
    Write-Host "==> Restoring linked node_modules..." -ForegroundColor Cyan
    Invoke-Pnpm install --frozen-lockfile
}

Write-Host "==> Done." -ForegroundColor Green
