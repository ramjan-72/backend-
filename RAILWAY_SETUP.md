# 🚀 Railway MongoDB Setup Guide

## ✅ You Have Railway MongoDB URL:
```
mongodb://mongo:KsmIUnNhOHmNfWpqBvhunKQfhEWGttuY@caboose.proxy.rlwy.net:41109
```

---

## ⚠️ Authentication Failed - Possible Solutions:

### Option 1: Check Railway Dashboard

1. **Go to Railway Dashboard**: https://railway.app/dashboard
2. **Select your MongoDB service**
3. **Variables tab** - Check these values:
   - `MONGO_INITDB_ROOT_USERNAME`
   - `MONGO_INITDB_ROOT_PASSWORD`
   - `MONGO_URL`

4. **Use the EXACT URL from Railway Variables**

---

### Option 2: Try Different Connection String Formats

#### Format 1: With authSource
```
mongodb://mongo:KsmIUnNhOHmNfWpqBvhunKQfhEWGttuY@caboose.proxy.rlwy.net:41109/attendme?authSource=admin
```

#### Format 2: Without database name (use admin)
```
mongodb://mongo:KsmIUnNhOHmNfWpqBvhunKQfhEWGttuY@caboose.proxy.rlwy.net:41109/admin
```

#### Format 3: With all options
```
mongodb://mongo:KsmIUnNhOHmNfWpqBvhunKQfhEWGttuY@caboose.proxy.rlwy.net:41109/attendme?authSource=admin&directConnection=true
```

---

### Option 3: Get CORRECT URL from Railway

Railway provides a special variable called `MONGO_URL`. Use that instead!

**Steps:**
1. Railway Dashboard → Your MongoDB service
2. **Variables** tab
3. Copy the value of `MONGO_URL` variable
4. That's the correct format to use!

---

## 📝 Update Backend .env File

Once you have the correct URL:

**File**: `backend/.env`

```env
# Railway MongoDB (use the CORRECT format from Railway dashboard)
MONGODB_URI=mongodb://mongo:KsmIUnNhOHmNfWpqBvhunKQfhEWGttuY@caboose.proxy.rlwy.net:41109/attendme?authSource=admin

PORT=3000
NODE_ENV=production
```

---

## 🧪 Test Connection

```bash
cd backend
node test_railway_mongodb.js
```

If successful, you'll see:
```
✅ Successfully connected to Railway MongoDB!
```

---

## 🚀 Deploy Backend to Railway

### Method 1: Via Railway Dashboard

1. **Create New Project** on Railway
2. **Add your backend repository**
3. **Add Environment Variables**:
   ```
   MONGODB_URI = [your Railway MongoDB URL]
   PORT = 3000
   NODE_ENV = production
   ```
4. Railway auto-deploys!

### Method 2: Via CLI

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Link project
railway link

# Deploy
railway up
```

---

## 📱 Update Flutter App

After backend is deployed, update Flutter app:

**File**: `lib/services/mongodb_service.dart`

```dart
static String get baseUrl {
  return 'https://your-backend.railway.app/api';
}
```

---

## ✅ After Setup:

- ✅ Backend on Railway (online)
- ✅ MongoDB on Railway (online)
- ✅ Works from any device with internet
- ✅ No WiFi restriction

---

## 🔍 Still Issues?

**Check Railway Dashboard:**
1. MongoDB service is "Active" (green dot)
2. Backend service is "Active"
3. Check deployment logs for errors

**Common Issues:**
- Wrong MongoDB URL format → Copy from Railway Variables
- Service not running → Restart from dashboard
- Wrong credentials → Regenerate from Railway

---

## 📞 Need Railway MONGO_URL?

1. Railway Dashboard
2. MongoDB service
3. **Variables** tab
4. Copy `MONGO_URL` value
5. Use that in your `.env` file!
