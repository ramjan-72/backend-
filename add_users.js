import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

// Student Schema (same as in server.js)
const StudentSchema = new mongoose.Schema({
  enrollmentNumber: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  course: { type: String, default: 'B.Tech' },
  semester: { type: Number, default: 1 },
  phoneNumber: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

const Student = mongoose.model('Student', StudentSchema);

// Users to add
const usersToAdd = [
  {
    enrollmentNumber: '2404030100925',
    name: 'Student 1',
    email: 'student1@example.com',
    password: '11223344',
    role: 'student'
  },
  {
    enrollmentNumber: '2404030100918',
    name: 'Student 2',
    email: 'student2@example.com',
    password: '123456',
    role: 'student'
  }
];

async function addUsers() {
  try {
    // Connect to MongoDB
    console.log('📡 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB!\n');

    // Add each student
    for (const userData of usersToAdd) {
      try {
        // Check if student already exists
        const existingStudent = await Student.findOne({ 
          enrollmentNumber: userData.enrollmentNumber 
        });

        if (existingStudent) {
          console.log(`⚠️  Student ${userData.enrollmentNumber} already exists. Updating...`);
          
          // Update password
          const hashedPassword = await bcrypt.hash(userData.password, 10);
          existingStudent.password = hashedPassword;
          existingStudent.name = userData.name;
          existingStudent.email = userData.email;
          await existingStudent.save();
          
          console.log(`✅ Updated: ${userData.enrollmentNumber} - ${userData.name}`);
        } else {
          // Hash password
          const hashedPassword = await bcrypt.hash(userData.password, 10);
          
          // Create new student
          const newStudent = new Student({
            enrollmentNumber: userData.enrollmentNumber,
            name: userData.name,
            email: userData.email,
            password: hashedPassword,
            course: 'B.Tech',
            semester: 4
          });

          await newStudent.save();
          console.log(`✅ Created: ${userData.enrollmentNumber} - ${userData.name}`);
        }
      } catch (error) {
        console.error(`❌ Error with student ${userData.enrollmentNumber}:`, error.message);
      }
    }

    console.log('\n🎉 All users processed successfully!');
    console.log('\n📋 LOGIN CREDENTIALS:');
    console.log('─────────────────────────────────────');
    usersToAdd.forEach(user => {
      console.log(`Enrollment: ${user.enrollmentNumber}`);
      console.log(`Password: ${user.password}`);
      console.log(`Name: ${user.name}`);
      console.log('─────────────────────────────────────');
    });

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.connection.close();
    console.log('\n👋 Database connection closed.');
    process.exit(0);
  }
}

// Run the script
addUsers();
