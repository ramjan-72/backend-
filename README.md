# AttendMe Backend API - MongoDB Setup

## ✅ Configuration Complete!

Aapka MongoDB Atlas URL successfully configure ho gaya hai!

### MongoDB Connection Details:
- **Database**: `attendme`
- **Cluster**: Cluster0
- **Provider**: MongoDB Atlas
- **Status**: ✅ Ready to use

---

## 🚀 Quick Start Guide

### Step 1: Install Dependencies

Backend folder mein jaayein aur dependencies install karein:

```bash
cd backend
npm install
```

### Step 2: Start the Server

```bash
npm start
```

**Development mode (with auto-restart):**
```bash
npm run dev
```

### Step 3: Verify Server is Running

Browser mein open karein:
```
http://localhost:3000
```

Aapko yeh response milega:
```json
{
  "status": "running",
  "message": "AttendMe Backend API",
  "version": "1.0.0",
  "database": "connected"
}
```

---

## 📚 API Endpoints

### Students

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get student by ID |
| POST | `/api/students` | Create new student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

**Example - Create Student:**
```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "studentId": "STU001",
    "name": "John Doe",
    "email": "john@example.com",
    "enrollmentNumber": "EN2024001",
    "course": "Computer Science",
    "semester": 5
  }'
```

### Attendance

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/attendance` | Mark attendance |
| GET | `/api/attendance/:studentId` | Get student attendance history |
| GET | `/api/attendance` | Get all attendance records |
| GET | `/api/attendance/stats/:studentId` | Get attendance statistics |

**Example - Mark Attendance:**
```bash
curl -X POST http://localhost:3000/api/attendance \
  -H "Content-Type: application/json" \
  -d '{
    "studentId": "STU001",
    "studentName": "John Doe",
    "deviceId": "DEV123",
    "deviceName": "Classroom A",
    "subject": "Mathematics",
    "status": "present"
  }'
```

### Devices

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/devices` | Get all devices |
| GET | `/api/devices/:deviceId` | Get device by ID |
| POST | `/api/devices` | Register new device |
| PUT | `/api/devices/:deviceId` | Update device |
| DELETE | `/api/devices/:deviceId` | Delete device |

### Announcements

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/announcements` | Get all announcements |
| POST | `/api/announcements` | Create announcement |
| PUT | `/api/announcements/:id` | Update announcement |
| DELETE | `/api/announcements/:id` | Delete announcement |

---

## 🔧 Flutter App Integration

### Step 1: Update MongoDB Service

Flutter app mein `lib/services/mongodb_service.dart` already create ho gaya hai.

### Step 2: Configure Base URL

**For Android Emulator:**
```dart
// Already set in mongodb_service.dart
static const String baseUrl = 'http://10.0.2.2:3000/api';
```

**For Real Device (same WiFi network):**
1. Apne computer ka local IP address find karein:
   ```bash
   # Windows
   ipconfig
   
   # Look for IPv4 Address (e.g., 192.168.1.100)
   ```

2. Update `mongodb_service.dart`:
   ```dart
   static const String baseUrl = 'http://192.168.1.100:3000/api';
   ```

### Step 3: Usage Examples in Flutter

```dart
import 'package:attendme/services/mongodb_service.dart';

// Mark Attendance
try {
  await MongoDBService.markAttendance({
    'studentId': 'STU001',
    'studentName': 'John Doe',
    'deviceId': 'DEV123',
    'deviceName': 'Classroom A',
    'subject': 'Mathematics',
    'status': 'present',
  });
  print('Attendance marked successfully');
} catch (e) {
  print('Error: $e');
}

// Get Attendance History
try {
  List<dynamic> history = await MongoDBService.getAttendanceHistory('STU001');
  print('Total records: ${history.length}');
} catch (e) {
  print('Error: $e');
}

// Get Attendance Statistics
try {
  Map<String, dynamic> stats = await MongoDBService.getAttendanceStats('STU001');
  print('Attendance: ${stats['percentage']}%');
} catch (e) {
  print('Error: $e');
}

// Check Backend Health
try {
  bool isHealthy = await MongoDBService.checkBackendHealth();
  print('Backend status: ${isHealthy ? 'Running' : 'Down'}');
} catch (e) {
  print('Error: $e');
}
```

---

## 🔍 Common Issues & Solutions

### Issue 1: Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Solution:**
```bash
# Change PORT in .env file
PORT=3001
```

### Issue 2: MongoDB Connection Failed
```
MongoDB Connection Error: ...
```
**Solution:**
1. Check internet connection
2. Verify MongoDB Atlas URL in `.env` file
3. Check IP whitelist in MongoDB Atlas (Network Access)
4. Ensure password doesn't have special characters that need URL encoding

### Issue 3: CORS Error from Flutter
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:** Already configured in `server.js`:
```javascript
app.use(cors({
  origin: '*', // Allows all origins
  credentials: true
}));
```

### Issue 4: Cannot Connect from Real Device
**Solution:**
1. Ensure device and computer are on same WiFi
2. Disable Windows Firewall temporarily or add exception for port 3000
3. Use computer's local IP (not localhost) in Flutter app

---

## 📊 Testing the API

### Using Postman or Thunder Client

1. **Test Connection:**
   - GET `http://localhost:3000`

2. **Create Student:**
   - POST `http://localhost:3000/api/students`
   - Body (JSON):
     ```json
     {
       "studentId": "STU001",
       "name": "Test Student",
       "email": "test@example.com",
       "enrollmentNumber": "EN2024001",
       "course": "Computer Science",
       "semester": 5
     }
     ```

3. **Mark Attendance:**
   - POST `http://localhost:3000/api/attendance`
   - Body (JSON):
     ```json
     {
       "studentId": "STU001",
       "studentName": "Test Student",
       "subject": "Mathematics",
       "status": "present"
     }
     ```

---

## 🔐 Security Recommendations

### For Production:

1. **Update CORS Settings:**
   ```javascript
   app.use(cors({
     origin: 'https://your-app-domain.com',
     credentials: true
   }));
   ```

2. **Add Authentication:**
   - Implement JWT tokens
   - Add API key validation
   - Use HTTPS only

3. **Environment Variables:**
   - Never commit `.env` file to git
   - Use secure passwords
   - Rotate credentials regularly

4. **Database Security:**
   - Limit IP whitelist in MongoDB Atlas
   - Use strong passwords
   - Enable database encryption

---

## 📁 Project Structure

```
backend/
├── .env                 # Environment variables (MongoDB URI, etc.)
├── package.json         # Node.js dependencies
├── server.js           # Main server file with all routes
└── README.md           # This file
```

---

## 🚀 Deployment Options

### Option 1: Heroku
```bash
heroku create attendme-backend
git push heroku main
```

### Option 2: Railway.app
1. Connect GitHub repository
2. Deploy automatically

### Option 3: DigitalOcean/AWS/Google Cloud
1. Create a VM instance
2. Install Node.js
3. Clone repository
4. Run with PM2:
   ```bash
   npm install -g pm2
   pm2 start server.js
   pm2 save
   ```

---

## 📞 Support

Agar koi issue aaye to:
1. Check server logs for errors
2. Verify MongoDB connection
3. Test API endpoints with Postman
4. Check Flutter app console for error messages

**Common Commands:**
```bash
# Check if server is running
curl http://localhost:3000

# View server logs (if using PM2)
pm2 logs

# Restart server
pm2 restart server

# Stop server
pm2 stop server
```

---

## ✅ Next Steps

1. ✅ Server setup complete
2. ⏳ Start server: `npm start`
3. ⏳ Test API endpoints
4. ⏳ Integrate with Flutter app
5. ⏳ Deploy to production

Happy Coding! 🎉
