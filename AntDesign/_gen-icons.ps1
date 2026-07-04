$iconsJs = Get-Content -Path "e:\ADV\Code\AntDesign\icons.js" -Raw
$outDir = "e:\ADV\Code\AntDesign\assets\icons"

$pattern = '"([a-z0-9\-]+)":\s*''([^'']+)'''
$regex = New-Object System.Text.RegularExpressions.Regex($pattern)
$matches = $regex.Matches($iconsJs)

$count = 0
foreach ($m in $matches) {
    $name = $m.Groups[1].Value
    $inner = $m.Groups[2].Value
    $svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="24" height="24" fill="currentColor" focusable="false" aria-hidden="true">' + $inner + '</svg>'
    $path = Join-Path $outDir ($name + ".svg")
    Set-Content -Path $path -Value $svg -Encoding UTF8
    $count++
}

Write-Host "Generated $count SVG icons in $outDir"
