# PowerShell script to push RAGmind to GitHub
# Usage: .\push-to-github.ps1 -username YOUR_GITHUB_USERNAME

param(
    [Parameter(Mandatory=$true)]
    [string]$username
)

Write-Host "🚀 Pushing RAGmind to GitHub..." -ForegroundColor Green
Write-Host ""

# Check if we're in the right directory
if (!(Test-Path "index.html") -or !(Test-Path "script.js")) {
    Write-Host "❌ Error: Not in the RAGmind project directory!" -ForegroundColor Red
    Write-Host "Please navigate to: C:\Users\hgadd\OneDrive\Desktop\TO-DO List" -ForegroundColor Yellow
    exit 1
}

# Check if repository already exists
$repoExists = git remote get-url origin 2>$null
if ($repoExists) {
    Write-Host "✅ Repository already connected to: $repoExists" -ForegroundColor Green
    Write-Host ""
} else {
    Write-Host "📦 Setting up remote repository..." -ForegroundColor Cyan
    $repoName = "ragmind"
    $remoteUrl = "https://github.com/$username/$repoName.git"
    
    git remote add origin $remoteUrl
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Failed to add remote repository!" -ForegroundColor Red
        Write-Host ""
        Write-Host "Please create the repository on GitHub first:" -ForegroundColor Yellow
        Write-Host "1. Go to: https://github.com/new" -ForegroundColor Yellow
        Write-Host "2. Name it: $repoName" -ForegroundColor Yellow
        Write-Host "3. DON'T initialize with README, .gitignore, or license" -ForegroundColor Yellow
        Write-Host "4. Click 'Create repository'" -ForegroundColor Yellow
        Write-Host "5. Run this script again!" -ForegroundColor Yellow
        exit 1
    }
    
    Write-Host "✅ Connected to: $remoteUrl" -ForegroundColor Green
    Write-Host ""
}

# Ensure we're on main branch
Write-Host "🌿 Setting up main branch..." -ForegroundColor Cyan
git branch -M main 2>$null
Write-Host ""

# Push to GitHub
Write-Host "📤 Pushing code to GitHub..." -ForegroundColor Cyan
Write-Host ""

git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "🎉 SUCCESS! Your RAGmind project is now on GitHub!" -ForegroundColor Green
    Write-Host ""
    Write-Host "View your project at: https://github.com/$username/ragmind" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "💡 Next steps:" -ForegroundColor Yellow
    Write-Host "   - Enable GitHub Pages to host your app online" -ForegroundColor White
    Write-Host "   - Share your awesome project with others! 🚀" -ForegroundColor White
} else {
    Write-Host ""
    Write-Host "❌ Failed to push to GitHub!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Possible issues:" -ForegroundColor Yellow
    Write-Host "1. Create the repository on GitHub first (see error above)" -ForegroundColor White
    Write-Host "2. Check your GitHub username: $username" -ForegroundColor White
    Write-Host "3. Verify you're logged in to Git/GitHub" -ForegroundColor White
    Write-Host "4. Check your internet connection" -ForegroundColor White
}

