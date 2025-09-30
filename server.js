import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import bcrypt from 'bcryptjs';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: '*', // For development - change to specific origins in production
  credentials: true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB Connected Successfully!');
    console.log('📦 Database:', mongoose.connection.name);
  })
  .catch((err) => {
    console.error('❌ MongoDB Connection Error:', err.message);
    process.exit(1);
  });

// Define Mongoose Schemas
const StudentSchema = new mongoose.Schema({
  enrollmentNumber: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Plain text for now
  name: { type: String, required: true },
  email: { type: String, required: true },
  course: { type: String, default: 'Computer Science' },
  semester: { type: Number, default: 1 },
  phoneNumber: String,
  batch: String,
  address: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const AttendanceSchema = new mongoose.Schema({
  studentId: { type: String, required: true, index: true },
  studentName: { type: String, required: true },
  deviceId: String,
  deviceName: String,
  classroomId: String,
  subject: String,
  timestamp: { type: Date, default: Date.now, index: true },
  status: { 
    type: String, 
    enum: ['present', 'absent', 'late'], 
    default: 'present' 
  },
  createdAt: { type: Date, default: Date.now }
});

const DeviceSchema = new mongoose.Schema({
  deviceId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  classroomId: String,
  subject: String,
  registeredAt: { type: Date, default: Date.now },
  registeredBy: String,
  lastSeen: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true }
});

const AnnouncementSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: { 
    type: String, 
    enum: ['General', 'Exams', 'Library', 'Holidays', 'Scholarship'], 
    default: 'General' 
  },
  date: { type: Date, default: Date.now },
  isImportant: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Create Models
const Student = mongoose.model('Student', StudentSchema);
const Attendance = mongoose.model('Attendance', AttendanceSchema);
const Device = mongoose.model('Device', DeviceSchema);
const Announcement = mongoose.model('Announcement', AnnouncementSchema);

// ==================== AUTHENTICATION API ====================

// Login with enrollment number and password
app.post('/api/auth/login', async (req, res) => {
  try {
    const { enrollmentNumber, password } = req.body;
    
    if (!enrollmentNumber || !password) {
      return res.status(400).json({
        success: false,
        error: 'Enrollment number and password are required'
      });
    }
    
    // Find student by enrollment number
    const student = await Student.findOne({ enrollmentNumber: enrollmentNumber });
    
    if (!student) {
      return res.status(401).json({
        success: false,
        error: 'Invalid enrollment number or password'
      });
    }
    
    // Check password using bcrypt
    const isPasswordValid = await bcrypt.compare(password, student.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        error: 'Invalid enrollment number or password'
      });
    }
    
    // Login successful
    res.json({
      success: true,
      message: 'Login successful',
      data: {
        studentId: student._id,
        enrollmentNumber: student.enrollmentNumber,
        name: student.name,
        email: student.email,
        course: student.course,
        semester: student.semester,
        phoneNumber: student.phoneNumber
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Register/Create student with password
app.post('/api/auth/register', async (req, res) => {
  try {
    const studentData = req.body;
    
    // Validate required fields
    if (!studentData.enrollmentNumber || !studentData.password || !studentData.name || !studentData.email) {
      return res.status(400).json({
        success: false,
        error: 'Enrollment number, password, name, and email are required'
      });
    }
    
    // Check if student already exists
    const existingStudent = await Student.findOne({ 
      enrollmentNumber: studentData.enrollmentNumber 
    });
    
    if (existingStudent) {
      return res.status(400).json({
        success: false,
        error: 'Student with this enrollment number already exists'
      });
    }
    
    // Hash password before storing
    const hashedPassword = await bcrypt.hash(studentData.password, 10);
    studentData.password = hashedPassword;
    
    // Create new student
    const student = new Student(studentData);
    await student.save();
    
    res.status(201).json({
      success: true,
      message: 'Student registered successfully',
      data: {
        studentId: student._id,
        enrollmentNumber: student.enrollmentNumber,
        name: student.name,
        email: student.email,
        course: student.course,
        semester: student.semester
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// ==================== API ROUTES ====================

// Health Check
app.get('/', (req, res) => {
  res.json({ 
    status: 'running',
    message: 'AttendMe Backend API',
    version: '1.0.0',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// ==================== STUDENTS API ====================

// Get all students
app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Get student by ID
app.get('/api/students/:id', async (req, res) => {
  try {
    const student = await Student.findOne({ studentId: req.params.id });
    if (!student) {
      return res.status(404).json({ 
        success: false, 
        error: 'Student not found' 
      });
    }
    res.json({
      success: true,
      data: student
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Create new student
app.post('/api/students', async (req, res) => {
  try {
    const studentData = req.body;
    
    // Hash password if provided
    if (studentData.password) {
      studentData.password = await bcrypt.hash(studentData.password, 10);
    }
    
    const student = new Student(studentData);
    await student.save();
    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: student
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ 
        success: false, 
        error: 'Student ID or Email already exists' 
      });
    }
    res.status(400).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Update student
app.put('/api/students/:id', async (req, res) => {
  try {
    const student = await Student.findOneAndUpdate(
      { studentId: req.params.id },
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
    if (!student) {
      return res.status(404).json({ 
        success: false, 
        error: 'Student not found' 
      });
    }
    res.json({
      success: true,
      message: 'Student updated successfully',
      data: student
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Delete student
app.delete('/api/students/:id', async (req, res) => {
  try {
    const student = await Student.findOneAndDelete({ studentId: req.params.id });
    if (!student) {
      return res.status(404).json({ 
        success: false, 
        error: 'Student not found' 
      });
    }
    res.json({
      success: true,
      message: 'Student deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// ==================== ATTENDANCE API ====================

// Mark attendance
app.post('/api/attendance', async (req, res) => {
  try {
    // Check if attendance already marked recently (within 4 hours)
    const fourHoursAgo = new Date(Date.now() - 4 * 60 * 60 * 1000);
    const existingAttendance = await Attendance.findOne({
      studentId: req.body.studentId,
      deviceId: req.body.deviceId,
      timestamp: { $gte: fourHoursAgo }
    });

    if (existingAttendance) {
      return res.status(400).json({
        success: false,
        error: 'Attendance already marked recently',
        lastMarked: existingAttendance.timestamp
      });
    }

    const attendance = new Attendance(req.body);
    await attendance.save();
    
    res.status(201).json({
      success: true,
      message: 'Attendance marked successfully',
      data: attendance
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Get attendance history for a student
app.get('/api/attendance/:studentId', async (req, res) => {
  try {
    const { startDate, endDate, subject } = req.query;
    
    let query = { studentId: req.params.studentId };
    
    if (startDate || endDate) {
      query.timestamp = {};
      if (startDate) query.timestamp.$gte = new Date(startDate);
      if (endDate) query.timestamp.$lte = new Date(endDate);
    }
    
    if (subject) {
      query.subject = subject;
    }
    
    const attendance = await Attendance.find(query)
      .sort({ timestamp: -1 });
      
    res.json({
      success: true,
      count: attendance.length,
      data: attendance
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Get all attendance records
app.get('/api/attendance', async (req, res) => {
  try {
    const { startDate, endDate, subject, status } = req.query;
    
    let query = {};
    
    if (startDate || endDate) {
      query.timestamp = {};
      if (startDate) query.timestamp.$gte = new Date(startDate);
      if (endDate) query.timestamp.$lte = new Date(endDate);
    }
    
    if (subject) query.subject = subject;
    if (status) query.status = status;
    
    const attendance = await Attendance.find(query)
      .sort({ timestamp: -1 })
      .limit(100); // Limit to 100 records
      
    res.json({
      success: true,
      count: attendance.length,
      data: attendance
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Get attendance statistics
app.get('/api/attendance/stats/:studentId', async (req, res) => {
  try {
    const totalAttendance = await Attendance.countDocuments({ 
      studentId: req.params.studentId 
    });
    
    const presentCount = await Attendance.countDocuments({ 
      studentId: req.params.studentId,
      status: 'present' 
    });
    
    const lateCount = await Attendance.countDocuments({ 
      studentId: req.params.studentId,
      status: 'late' 
    });
    
    const attendancePercentage = totalAttendance > 0 
      ? ((presentCount + lateCount) / totalAttendance * 100).toFixed(2)
      : 0;
    
    res.json({
      success: true,
      data: {
        total: totalAttendance,
        present: presentCount,
        late: lateCount,
        absent: totalAttendance - presentCount - lateCount,
        percentage: parseFloat(attendancePercentage)
      }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// ==================== DEVICES API ====================

// Get all devices
app.get('/api/devices', async (req, res) => {
  try {
    const devices = await Device.find().sort({ registeredAt: -1 });
    res.json({
      success: true,
      count: devices.length,
      data: devices
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Get device by ID
app.get('/api/devices/:deviceId', async (req, res) => {
  try {
    const device = await Device.findOne({ deviceId: req.params.deviceId });
    if (!device) {
      return res.status(404).json({ 
        success: false, 
        error: 'Device not found' 
      });
    }
    res.json({
      success: true,
      data: device
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Register new device
app.post('/api/devices', async (req, res) => {
  try {
    const device = new Device(req.body);
    await device.save();
    res.status(201).json({
      success: true,
      message: 'Device registered successfully',
      data: device
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ 
        success: false, 
        error: 'Device ID already exists' 
      });
    }
    res.status(400).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Update device
app.put('/api/devices/:deviceId', async (req, res) => {
  try {
    const device = await Device.findOneAndUpdate(
      { deviceId: req.params.deviceId },
      { ...req.body, lastSeen: Date.now() },
      { new: true, runValidators: true }
    );
    if (!device) {
      return res.status(404).json({ 
        success: false, 
        error: 'Device not found' 
      });
    }
    res.json({
      success: true,
      message: 'Device updated successfully',
      data: device
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Delete device
app.delete('/api/devices/:deviceId', async (req, res) => {
  try {
    const device = await Device.findOneAndDelete({ deviceId: req.params.deviceId });
    if (!device) {
      return res.status(404).json({ 
        success: false, 
        error: 'Device not found' 
      });
    }
    res.json({
      success: true,
      message: 'Device deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// ==================== ANNOUNCEMENTS API ====================

// Get all announcements
app.get('/api/announcements', async (req, res) => {
  try {
    const { category, isImportant } = req.query;
    let query = {};
    
    if (category && category !== 'All') query.category = category;
    if (isImportant !== undefined) query.isImportant = isImportant === 'true';
    
    const announcements = await Announcement.find(query)
      .sort({ date: -1 });
      
    res.json({
      success: true,
      count: announcements.length,
      data: announcements
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Create announcement
app.post('/api/announcements', async (req, res) => {
  try {
    const announcement = new Announcement(req.body);
    await announcement.save();
    res.status(201).json({
      success: true,
      message: 'Announcement created successfully',
      data: announcement
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Update announcement
app.put('/api/announcements/:id', async (req, res) => {
  try {
    const announcement = await Announcement.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
    if (!announcement) {
      return res.status(404).json({ 
        success: false, 
        error: 'Announcement not found' 
      });
    }
    res.json({
      success: true,
      message: 'Announcement updated successfully',
      data: announcement
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Delete announcement
app.delete('/api/announcements/:id', async (req, res) => {
  try {
    const announcement = await Announcement.findByIdAndDelete(req.params.id);
    if (!announcement) {
      return res.status(404).json({ 
        success: false, 
        error: 'Announcement not found' 
      });
    }
    res.json({
      success: true,
      message: 'Announcement deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// ==================== ERROR HANDLING ====================

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal server error'
  });
});

// ==================== START SERVER ====================

app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🚀 Server is running on port ${PORT}`);
  console.log(`📍 Local: http://localhost:${PORT}`);
  console.log(`📱 Network: http://10.138.108.16:${PORT}`);
  console.log(`🏥 Health check: http://localhost:${PORT}/`);
  console.log('\n📚 Available endpoints:');
  console.log('   - GET    /api/students');
  console.log('   - POST   /api/students');
  console.log('   - GET    /api/attendance/:studentId');
  console.log('   - POST   /api/attendance');
  console.log('   - GET    /api/devices');
  console.log('   - POST   /api/devices');
  console.log('   - GET    /api/announcements');
  console.log('   - POST   /api/announcements\n');
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down gracefully...');
  await mongoose.connection.close();
  process.exit(0);
});
