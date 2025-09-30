import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

// Define Mongoose Schemas (same as server.js)
const StudentSchema = new mongoose.Schema({
  enrollmentNumber: { type: String, required: true, unique: true },
  password: { type: String, required: true },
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

async function initializeDatabase() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB successfully!');
    console.log('📦 Database:', mongoose.connection.name);
    
    // Check existing data
    const studentCount = await Student.countDocuments();
    const announcementCount = await Announcement.countDocuments();
    
    console.log('\n📊 Current Database Status:');
    console.log(`   - Students: ${studentCount}`);
    console.log(`   - Announcements: ${announcementCount}`);
    
    // Create test student if none exist
    if (studentCount === 0) {
      console.log('\n🔄 Creating demo student...');
      const hashedPassword = await bcrypt.hash('123456', 10);
      
      const demoStudent = new Student({
        enrollmentNumber: 'DEMO2024',
        password: hashedPassword,
        name: 'Demo Student',
        email: 'demo@attendme.com',
        course: 'Computer Science',
        semester: 1,
        phoneNumber: '1234567890',
        batch: '2024',
        address: 'Demo Address'
      });
      
      await demoStudent.save();
      console.log('✅ Demo student created:');
      console.log('   - Enrollment: DEMO2024');
      console.log('   - Password: 123456');
    }
    
    // Create sample announcement if none exist
    if (announcementCount === 0) {
      console.log('\n🔄 Creating sample announcement...');
      
      const announcement = new Announcement({
        title: 'Welcome to AttendMe!',
        description: 'The attendance management system is now live. Students can mark their attendance using Bluetooth devices.',
        category: 'General',
        date: new Date(),
        isImportant: true
      });
      
      await announcement.save();
      console.log('✅ Sample announcement created');
    }
    
    // Create indexes
    console.log('\n🔄 Creating database indexes...');
    await Student.createIndexes();
    await Attendance.createIndexes();
    await Device.createIndexes();
    await Announcement.createIndexes();
    console.log('✅ Indexes created successfully');
    
    console.log('\n✅ Database initialization complete!');
    console.log('\n📚 Collections created:');
    console.log('   - students');
    console.log('   - attendances');
    console.log('   - devices');
    console.log('   - announcements');
    
    console.log('\n🔐 Demo Login Credentials:');
    console.log('   - Enrollment Number: DEMO2024');
    console.log('   - Password: 123456');
    
  } catch (error) {
    console.error('❌ Database initialization failed:', error.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 Database connection closed');
  }
}

// Run initialization
initializeDatabase();
