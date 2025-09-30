import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

// User Schema
const userSchema = new mongoose.Schema({
  enrollmentNumber: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

async function checkUsers() {
  try {
    console.log('📡 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB!\n');

    // Find all users
    const users = await User.find({});
    
    console.log(`📊 Total Users in Database: ${users.length}\n`);
    
    if (users.length === 0) {
      console.log('❌ No users found in database!');
    } else {
      console.log('👥 All Users:');
      console.log('═════════════════════════════════════════════════');
      users.forEach((user, index) => {
        console.log(`\n${index + 1}. Enrollment: ${user.enrollmentNumber}`);
        console.log(`   Name: ${user.name}`);
        console.log(`   Email: ${user.email}`);
        console.log(`   Role: ${user.role}`);
        console.log(`   Created: ${user.createdAt}`);
      });
      console.log('\n═════════════════════════════════════════════════');
    }

    // Check specific enrollments
    console.log('\n🔍 Checking Your Enrollment Numbers:\n');
    
    const enrollment1 = await User.findOne({ enrollmentNumber: '2404030100925' });
    if (enrollment1) {
      console.log('✅ 2404030100925 - FOUND');
    } else {
      console.log('❌ 2404030100925 - NOT FOUND');
    }

    const enrollment2 = await User.findOne({ enrollmentNumber: '2404030100918' });
    if (enrollment2) {
      console.log('✅ 2404030100918 - FOUND');
    } else {
      console.log('❌ 2404030100918 - NOT FOUND');
    }

    const demoUser = await User.findOne({ enrollmentNumber: 'DEMO2024' });
    if (demoUser) {
      console.log('✅ DEMO2024 - FOUND');
    } else {
      console.log('❌ DEMO2024 - NOT FOUND');
    }

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.connection.close();
    console.log('\n👋 Database connection closed.');
    process.exit(0);
  }
}

checkUsers();
