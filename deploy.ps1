# ========================================
# Backend Cloud Deployment Helper Script
# ========================================

Write-Host "`n╔════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║                                                            ║" -ForegroundColor Cyan
Write-Host "║        🚀 ATTENDME BACKEND DEPLOYMENT HELPER 🚀            ║" -ForegroundColor Cyan
Write-Host "║                                                            ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan

Write-Host "`n📋 Choose Deployment Method:`n" -ForegroundColor Yellow

Write-Host "1. Railway.app (Recommended - Free)" -ForegroundColor Green
Write-Host "2. Render.com (Alternative - Free)" -ForegroundColor Green
Write-Host "3. Manual GitHub Setup" -ForegroundColor Cyan
Write-Host "4. Show Deployment Guide" -ForegroundColor White
Write-Host "5. Exit`n" -ForegroundColor Gray

$choice = Read-Host "Enter your choice (1-5)"

switch ($choice) {
    "1" {
        Write-Host "`n🚀 RAILWAY.APP DEPLOYMENT`n" -ForegroundColor Cyan
        
        # Check if Railway CLI is installed
        try {
            railway --version | Out-Null
            Write-Host "✅ Railway CLI is installed`n" -ForegroundColor Green
        }
        catch {
            Write-Host "❌ Railway CLI not installed`n" -ForegroundColor Red
            Write-Host "Installing Railway CLI..." -ForegroundColor Yellow
            npm install -g @railway/cli
        }
        
        Write-Host "Step 1: Login to Railway" -ForegroundColor Yellow
        railway login
        
        Write-Host "`nStep 2: Initialize project" -ForegroundColor Yellow
        railway init
        
        Write-Host "`nStep 3: Deploy" -ForegroundColor Yellow
        railway up
        
        Write-Host "`n✅ Deployment started!" -ForegroundColor Green
        Write-Host "Check Railway dashboard for your app URL`n" -ForegroundColor White
    }
    
    "2" {
        Write-Host "`n🌐 RENDER.COM DEPLOYMENT`n" -ForegroundColor Cyan
        Write-Host "Follow these steps:" -ForegroundColor Yellow
        Write-Host "1. Go to: https://render.com/" -ForegroundColor White
        Write-Host "2. Sign up with GitHub" -ForegroundColor White
        Write-Host "3. Create new Web Service" -ForegroundColor White
        Write-Host "4. Connect this GitHub repository" -ForegroundColor White
        Write-Host "5. Set environment variables (MONGODB_URI, PORT)" -ForegroundColor White
        Write-Host "`nPress any key to continue..." -ForegroundColor Gray
        $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    }
    
    "3" {
        Write-Host "`n📦 GITHUB SETUP`n" -ForegroundColor Cyan
        
        # Check if .git exists
        if (Test-Path ".git") {
            Write-Host "✅ Git repository already initialized" -ForegroundColor Green
        }
        else {
            Write-Host "Initializing Git repository..." -ForegroundColor Yellow
            git init
            git add .
            git commit -m "Initial commit - AttendMe Backend"
            Write-Host "✅ Git repository initialized" -ForegroundColor Green
        }
        
        Write-Host "`nNext steps:" -ForegroundColor Yellow
        Write-Host "1. Create new repository on GitHub" -ForegroundColor White
        Write-Host "2. Run these commands:" -ForegroundColor White
        Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git" -ForegroundColor Cyan
        Write-Host "   git branch -M main" -ForegroundColor Cyan
        Write-Host "   git push -u origin main" -ForegroundColor Cyan
        Write-Host "`nPress any key to continue..." -ForegroundColor Gray
        $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    }
    
    "4" {
        Write-Host "`n📖 Opening Deployment Guide...`n" -ForegroundColor Cyan
        Start-Process "DEPLOYMENT_GUIDE.md"
    }
    
    "5" {
        Write-Host "`n👋 Goodbye!`n" -ForegroundColor Green
        exit
    }
    
    default {
        Write-Host "`n❌ Invalid choice. Please run the script again.`n" -ForegroundColor Red
    }
}

Write-Host "`n✅ Done! Check the DEPLOYMENT_GUIDE.md for more details.`n" -ForegroundColor Green
