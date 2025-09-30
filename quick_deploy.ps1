# ========================================
# Quick Railway Deployment Script
# ========================================

Write-Host "`n╔════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║                                                            ║" -ForegroundColor Cyan
Write-Host "║        🚀 ATTENDME - QUICK RAILWAY DEPLOY 🚀               ║" -ForegroundColor Cyan
Write-Host "║                                                            ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan

Write-Host "`n✅ Prerequisites Check:`n" -ForegroundColor Yellow

# Check Node.js
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js: $nodeVersion" -ForegroundColor Green
}
catch {
    Write-Host "❌ Node.js not found" -ForegroundColor Red
    exit 1
}

# Check npm
try {
    $npmVersion = npm --version
    Write-Host "✅ npm: v$npmVersion" -ForegroundColor Green
}
catch {
    Write-Host "❌ npm not found" -ForegroundColor Red
    exit 1
}

# Check Railway CLI
try {
    railway --version | Out-Null
    Write-Host "✅ Railway CLI installed" -ForegroundColor Green
    $hasRailway = $true
}
catch {
    Write-Host "⚠️  Railway CLI not installed" -ForegroundColor Yellow
    $hasRailway = $false
}

Write-Host "`n📋 Choose Deployment Method:`n" -ForegroundColor Yellow

Write-Host "1. Deploy via Railway CLI (Quick)" -ForegroundColor Green
Write-Host "2. Prepare for GitHub deployment" -ForegroundColor Cyan
Write-Host "3. Open Railway Dashboard in browser" -ForegroundColor White
Write-Host "4. Show deployment guide" -ForegroundColor Gray
Write-Host "5. Exit`n" -ForegroundColor Gray

$choice = Read-Host "Enter your choice (1-5)"

switch ($choice) {
    "1" {
        if (-not $hasRailway) {
            Write-Host "`n⚠️  Railway CLI not installed. Installing...`n" -ForegroundColor Yellow
            npm install -g @railway/cli
        }
        
        Write-Host "`n🚀 DEPLOYING TO RAILWAY...`n" -ForegroundColor Cyan
        
        Write-Host "Step 1: Login to Railway" -ForegroundColor Yellow
        railway login
        
        Write-Host "`nStep 2: Initialize project" -ForegroundColor Yellow
        railway init
        
        Write-Host "`nStep 3: Set environment variables" -ForegroundColor Yellow
        Write-Host "Setting MONGODB_URI..." -ForegroundColor Gray
        railway variables set MONGODB_URI="mongodb://mongo:KsmIUnNhOHmNfWpqBvhunKQfhEWGttuY@caboose.proxy.rlwy.net:41109"
        
        Write-Host "Setting PORT..." -ForegroundColor Gray
        railway variables set PORT=3000
        
        Write-Host "Setting NODE_ENV..." -ForegroundColor Gray
        railway variables set NODE_ENV=production
        
        Write-Host "`nStep 4: Deploy!" -ForegroundColor Yellow
        railway up
        
        Write-Host "`n✅ DEPLOYMENT STARTED!" -ForegroundColor Green
        Write-Host "Check Railway dashboard for deployment status" -ForegroundColor White
        Write-Host "Opening dashboard..." -ForegroundColor Gray
        Start-Sleep -Seconds 2
        railway open
    }
    
    "2" {
        Write-Host "`n📦 PREPARING FOR GITHUB DEPLOYMENT`n" -ForegroundColor Cyan
        
        if (Test-Path ".git") {
            Write-Host "✅ Git repository exists" -ForegroundColor Green
        }
        else {
            Write-Host "Initializing git repository..." -ForegroundColor Yellow
            git init
            git add .
            git commit -m "AttendMe Backend - Initial commit for Railway deployment"
            Write-Host "✅ Git repository initialized" -ForegroundColor Green
        }
        
        Write-Host "`n📋 NEXT STEPS:" -ForegroundColor Yellow
        Write-Host "1. Create new repository on GitHub" -ForegroundColor White
        Write-Host "2. Run these commands:" -ForegroundColor White
        Write-Host "`n   git remote add origin https://github.com/YOUR_USERNAME/attendme-backend.git" -ForegroundColor Cyan
        Write-Host "   git branch -M main" -ForegroundColor Cyan
        Write-Host "   git push -u origin main" -ForegroundColor Cyan
        Write-Host "`n3. Go to Railway Dashboard: https://railway.app/" -ForegroundColor White
        Write-Host "4. Click 'New Project' → 'Deploy from GitHub repo'" -ForegroundColor White
        Write-Host "5. Select your repository" -ForegroundColor White
        Write-Host "6. Add environment variables (see DEPLOY_NOW.md)" -ForegroundColor White
        
        Write-Host "`n🌐 Opening GitHub..." -ForegroundColor Gray
        Start-Process "https://github.com/new"
    }
    
    "3" {
        Write-Host "`n🌐 Opening Railway Dashboard...`n" -ForegroundColor Cyan
        Start-Process "https://railway.app/dashboard"
        Write-Host "✅ Railway dashboard opened in browser" -ForegroundColor Green
        Write-Host "Follow the deployment guide in DEPLOY_NOW.md" -ForegroundColor White
    }
    
    "4" {
        Write-Host "`n📖 Opening deployment guide...`n" -ForegroundColor Cyan
        if (Test-Path "DEPLOY_NOW.md") {
            Start-Process "DEPLOY_NOW.md"
        }
        else {
            Write-Host "❌ DEPLOY_NOW.md not found" -ForegroundColor Red
        }
    }
    
    "5" {
        Write-Host "`nGoodbye!`n" -ForegroundColor Green
        exit
    }
    
    default {
        Write-Host "`n❌ Invalid choice`n" -ForegroundColor Red
    }
}

Write-Host "`n✅ IMPORTANT - AFTER DEPLOYMENT:" -ForegroundColor Green
Write-Host "   1. Get your Railway URL from dashboard" -ForegroundColor White
Write-Host "   2. Update Flutter app (lib/services/mongodb_service.dart)" -ForegroundColor White
Write-Host "   3. Change baseUrl to your Railway URL" -ForegroundColor White
Write-Host "   4. Hot restart Flutter app (R)" -ForegroundColor White
Write-Host "   5. Test login!`n" -ForegroundColor White

Write-Host "📖 Full guide: DEPLOY_NOW.md`n" -ForegroundColor Cyan
