# PowerShell script to convert all remaining UI components from TSX to JSX

$uiPath = "src\components\ui"
$files = Get-ChildItem -Path $uiPath -Filter "*.tsx"

$count = 0
foreach ($file in $files) {
    $tsxPath = $file.FullName
    $jsxPath = $tsxPath -replace '\.tsx$', '.jsx'
    
    # Skip if JSX already exists
    if (Test-Path $jsxPath) {
        Write-Host "✓ $($file.BaseName).jsx already exists" -ForegroundColor Green
        continue
    }
    
    # Read content
    $content = Get-Content $tsxPath -Raw
    
    # Remove TypeScript type annotations
    $content = $content -replace ': React\.ElementRef<typeof [^>]+>', ''
    $content = $content -replace ': React\.ComponentPropsWithoutRef<typeof [^>]+>', ''
    $content = $content -replace ': React\.ComponentProps<typeof [^>]+>', ''
    $content = $content -replace ': React\.ComponentPropsWithRef<typeof [^>]+>', ''
    $content = $content -replace ': React\.HTMLAttributes<[^>]+>', ''
    $content = $content -replace ': React\.ButtonHTMLAttributes<[^>]+>', ''
    $content = $content -replace ': React\.InputHTMLAttributes<[^>]+>', ''
    $content = $content -replace ': React\.TextareaHTMLAttributes<[^>]+>', ''
    $content = $content -replace ': React\.[A-Za-z]+<[^>]+>', ''
    $content = $content -replace 'React\.forwardRef<[^,]+,\s*[^>]+>', 'React.forwardRef'
    $content = $content -replace ', type VariantProps', ''
    $content = $content -replace 'type VariantProps from ', 'from '
    $content = $content -replace 'export interface [^\{]+\{[^\}]+\}\s*', ''
    $content = $content -replace 'interface [^\{]+\{[^\}]+\}\s*', ''
    $content = $content -replace 'type [A-Z][a-zA-Z0-9]+ = [^;]+;\s*', ''
    
    # Save as JSX
    Set-Content -Path $jsxPath -Value $content
    $count++
    Write-Host "✓ Converted $($file.Name) -> $($file.BaseName).jsx" -ForegroundColor Cyan
}

Write-Host "`n========================================" -ForegroundColor Yellow
Write-Host "Conversion Complete!" -ForegroundColor Green
Write-Host "Converted $count files to JSX" -ForegroundColor Green
Write-Host "========================================`n" -ForegroundColor Yellow
