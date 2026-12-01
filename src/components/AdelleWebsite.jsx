$code = Get-Clipboard -Raw
$code = $code -replace ([char]0x00E2 + [char]0x20AC + [char]0x201C), ([char]0x2013)
$code = $code -replace ([char]0x00E2 + [char]0x20AC + [char]0x201D), ([char]0x2014)
$code = $code -replace ([char]0x00E2 + [char]0x20AC + [char]0x2122), ([char]0x2019)
$code = $code -replace ([char]0x00C2 + [char]0x00A9), ([char]0x00A9)
[System.IO.File]::WriteAllText((Join-Path (Get-Location) "src\components\AdelleWebsite.jsx"), $code, [System.Text.UTF8Encoding]::new($false))
git add src/components/AdelleWebsite.jsx
git commit -m "Update production AdelleWebsite component"
git push