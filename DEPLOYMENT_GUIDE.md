# 🚀 Backend Cloud Deployment Guide

## ✅ Your Setup
- **Database**: MongoDB Atlas (Already Cloud ✅)
- **Backend**: Node.js Express (Need to deploy 🚀)

---

## 🌐 Option 1: Railway.app (RECOMMENDED - FREE)

### Step 1: Create Railway Account
1. Go to: https://railway.app/
2. Click "Start a New Project"
3. Sign up with GitHub

### Step 2: Deploy Backend

#### Method A: From GitHub (Easiest)
1. **Push backend to GitHub:**
   ```bash
   cd backend
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. **Deploy on Railway:**
   - Railway dashboard → "New Project"
   - "Deploy from GitHub repo"
   - Select your repository
   - Railway will auto-detect Node.js

#### Method B: Railway CLI
1. **Install Railway CLI:**
   ```bash
   npm install -g @railway/cli
   ```

2. **Deploy:**
   ```bash
   cd backend
   railway login
   railway init
   railway up
   ```

### Step 3: Set Environment Variables
1. Railway dashboard → Your project
2. Click "Variables" tab
3. Add these variables:
   ```
   MONGODB_URI=mongodb+srv://attendme:<password>@cluster0.xxxxx.mongodb.net/attendme
   PORT=3000
   NODE_ENV=production
   ```

### Step 4: Get Your URL
- Railway will give you a URL like:
  ```
  https://your-app-name.railway.app
  ```

---

## 🌐 Option 2: Render.com (FREE Alternative)

### Step 1: Create Render Account
1. Go to: https://render.com/
2. Sign up with GitHub

### Step 2: Deploy
1. Dashboard → "New +" → "Web Service"
2. Connect GitHub repository
3. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node

### Step 3: Environment Variables
Add in Render dashboard:
```
MONGODB_URI=your_mongodb_connection_string
PORT=3000
```

### Step 4: Get URL
Render gives: `https://your-app.onrender.com`

---

## 📱 Update Flutter App

After deployment, update the backend URL in your app:

**File**: `lib/services/mongodb_service.dart`

```dart
static String get baseUrl {
  if (kDebugMode) {
    // For testing
    return 'https://your-app.railway.app/api';
  } else {
    // Production
    return 'https://your-app.railway.app/api';
  }
}
```

---

## ✅ Testing

1. **Test backend health:**
   ```
   https://your-app.railway.app/
   ```

2. **Test API:**
   ```
   https://your-app.railway.app/api/students
   ```

3. **Login from app on ANY device with internet**

---

## 🌍 Now Your App Works:
- ✅ From anywhere (not just WiFi)
- ✅ On multiple devices
- ✅ Database online (MongoDB Atlas)
- ✅ Backend online (Railway/Render)

---

## 💰 Cost:
- **MongoDB Atlas**: Free (512MB)
- **Railway.app**: Free ($5 credit/month)
- **Render.com**: Free tier available

---

## 📞 Need Help?
- Railway Docs: https://docs.railway.app/
- Render Docs: https://render.com/docs
