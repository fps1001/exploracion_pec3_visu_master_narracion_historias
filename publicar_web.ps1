# ==============================================================================
# publicar_web.ps1 — Sincroniza web/ con el repositorio público de GitHub Pages
# y publica los cambios.
#
# Uso:  .\publicar_web.ps1 [-Mensaje "descripción del cambio"]
#
# Requisitos: git con credenciales de GitHub configuradas y el clon público en
# C:\repos\cazadores-mitos-viajeros (creado la primera vez según plan.md).
# ==============================================================================
param(
    [string]$Mensaje = "Actualización del reportaje"
)

$ErrorActionPreference = "Stop"

$origen = Join-Path $PSScriptRoot "web"
$destino = "C:\repos\cazadores-mitos-viajeros"

if (-not (Test-Path $origen))  { throw "No se encuentra la carpeta web/ en $PSScriptRoot" }
if (-not (Test-Path $destino)) { throw "No se encuentra el clon público en $destino" }

# 1. Copia espejo de las carpetas del sitio (el README del repo se conserva)
foreach ($carpeta in @("css", "js", "data", "assets")) {
    robocopy (Join-Path $origen $carpeta) (Join-Path $destino $carpeta) `
        /MIR /NFL /NDL /NJH /NJS | Out-Null
    if ($LASTEXITCODE -ge 8) { throw "robocopy ha fallado copiando $carpeta" }
}
Copy-Item (Join-Path $origen "index.html") $destino -Force

# 2. Commit y push (si no hay cambios, seguimos igualmente)
Set-Location $destino
git add -A
git diff --cached --quiet
if ($LASTEXITCODE -ne 0) {
    git commit -m $Mensaje
} else {
    Write-Host "Sin cambios que publicar."
}
git push origin main

Write-Host "Publicado: https://fps1001.github.io/cazadores-mitos-viajeros/"
Write-Host "(GitHub Pages tarda ~1 minuto en reflejar los cambios)"
