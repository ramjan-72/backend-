# 🚀 Quick Setup Steps - AttendMe MongoDB

## Step-by-Step Instructions

### ⚠️ IMPORTANT: Set Your MongoDB Password First!

Your `.env` file currently has `<db_password>` placeholder. You MUST replace it with your actual password.

---

## 📝 Step 1: Update .env File

1. Open file: `backend\.env`

2. Find this line:
```
MONGODB_URI=mongodb+srv://ramjankhalyani0925_db_user:<db_password>@cluster0.vbwwaw0.mongodb.net/attendme?retryWrites=true&w=majority&appName=Cluster0
```

3. Replace `<db_password>` with your actual MongoDB Atlas password

4. **If your password has special characters**, URL encode them:
   - `@` becomes `%40`
   - `#` becomes `%23`
   - `$` becomes `%24`
   - `%` becomes `%25`
   - `&` becomes `%26`

**Example**:
- Password: `MyPass@123#`
- Encoded: `MyPass%40123%23`

---

## ✅ Step 2: Test Connection

```powershell
cd "c:\Users\RAMJA\OneDrive\Desktop\application hact\attendance\backend"
node test_connection.js
```

**Expected Output**:
```
✅ MongoDB Connected Successfully!
📦 Database Name: attendme
```

**If it fails**, check:
- Password is correct in `.env`
- MongoDB Atlas Network Access allows 0.0.0.0/0
- Cluster is not paused

---

## 📦 Step 3: Initialize Database

```powershell
node init_db.js
```

This will:
- Create database collections
- Add demo student account
- Add sample announcement
- Create indexes

**Demo Account Created**:
- Enrollment: `DEMO2024`
- Password: `123456`

---

## 🚀 Step 4: Start Backend Server

```powershell
npm start
```

Server will run on: `http://localhost:3000`

---

## 🧪 Step 5: Test API

Open browser and visit: `http://localhost:3000`

You should see:
```json
{
  "status": "running",
  "database": "connected"
}
```

---

## 📱 Step 6: Connect Flutter App

Your Flutter app is already configured! Just make sure:

**For Android Emulator**: Uses `http://10.0.2.2:3000/api` ✅ (already set)

**For Real Device**:
1. Find your computer's IP:
   ```powershell
   ipconfig
   ```
2. Look for `IPv4 Address` (e.g., 192.168.1.100)
3. Update `lib/services/mongodb_service.dart` line 18:
   ```dart
   return 'http://YOUR_IP:3000/api';
   ```

---

## 🎯 Step 7: Test Signup in App

1. Start Flutter app
2. Go to Signup screen
3. Create new student account
4. Test login with your account

---

## ⚡ Quick Commands

```powershell
# Navigate to backend
cd "c:\Users\RAMJA\OneDrive\Desktop\application hact\attendance\backend"

# Test connection
node test_connection.js

# Initialize database
node init_db.js

# Start server
npm start

# In new terminal - test API
curl http://localhost:3000

# Test demo login
curl -X POST http://localhost:3000/api/auth/login -H "Content-Type: application/json" -d "{\"enrollmentNumber\":\"DEMO2024\",\"password\":\"123456\"}"
```

---

## 🆘 Common Issues

### Issue 1: "Cannot find module"
```powershell
npm install
```

### Issue 2: "Port 3000 already in use"
```powershell
# Kill process on port 3000
Get-NetTCPConnection -LocalPort 3000
Stop-Process -Id <PID> -Force
```

Or change port in `.env`:
```
PORT=3001
```

### Issue 3: "MONGODB_URI not defined"
Make sure `.env` file exists in `backend` folder

### Issue 4: "Network error" from Flutter app
- Make sure backend server is running
- Check IP address is correct
- Check firewall allows port 3000

---

## ✅ Complete Checklist

- [ ] Set MongoDB password in `.env` file
- [ ] Run `node test_connection.js` - Success ✅
- [ ] Run `node init_db.js` - Demo data created ✅
- [ ] Run `npm start` - Server running ✅
- [ ] Visit `http://localhost:3000` - Shows "connected" ✅
- [ ] Flutter app signup works ✅
- [ ] Flutter app login works ✅

---

## 🎉 You're Done!

Your MongoDB database is now fully set up and working!

**What you can do now**:
- ✅ Create student accounts via signup
- ✅ Login with student credentials
- ✅ Mark attendance
- ✅ View announcements
- ✅ Manage devices

**Need help?** Check `MONGODB_COMPLETE_SETUP_FINAL.md` for detailed documentation.
