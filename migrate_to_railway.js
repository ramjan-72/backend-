import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

// Load .env for MongoDB Atlas
dotenv.config();

const MONGODB_ATLAS_URI = process.env.MONGODB_URI;
// Railway MongoDB - connect without database name, then switch to 'attendme'
const RAILWAY_MONGODB_URI = 'mongodb://mongo:KsmIUnNhOHmNfWpqBvhunKQfhEWGttuY@caboose.proxy.rlwy.net:41109';

// Student Schema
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

async function migrateData() {
  console.log('🚀 Starting Migration: MongoDB Atlas → Railway MongoDB\n');
  
  try {
    // Connect to MongoDB Atlas (source)
    console.log('📡 Connecting to MongoDB Atlas...');
    const atlasConnection = await mongoose.createConnection(MONGODB_ATLAS_URI).asPromise();
    console.log('✅ Connected to MongoDB Atlas\n');
    
    const AtlasStudent = atlasConnection.model('Student', StudentSchema);
    
    // Connect to Railway MongoDB (destination)
    console.log('📡 Connecting to Railway MongoDB...');
    const railwayConnection = await mongoose.createConnection(RAILWAY_MONGODB_URI).asPromise();
    // Switch to 'attendme' database
    const railwayDb = railwayConnection.useDb('attendme');
    console.log('✅ Connected to Railway MongoDB (database: attendme)\n');
    
    const RailwayStudent = railwayDb.model('Student', StudentSchema);
    
    // Get all students from Atlas
    console.log('📊 Fetching students from MongoDB Atlas...');
    const students = await AtlasStudent.find({});
    console.log(`Found ${students.length} students\n`);
    
    if (students.length === 0) {
      console.log('⚠️  No students found in MongoDB Atlas');
      console.log('Creating default students in Railway MongoDB...\n');
      
      // Create default students
      const defaultStudents = [
        {
          enrollmentNumber: '2404030100925',
          name: 'Student 1',
          email: 'student1@example.com',
          password: await bcrypt.hash('11223344', 10),
          course: 'B.Tech',
          semester: 4
        },
        {
          enrollmentNumber: '2404030100918',
          name: 'Student 2',
          email: 'student2@example.com',
          password: await bcrypt.hash('123456', 10),
          course: 'B.Tech',
          semester: 4
        }
      ];
      
      for (const studentData of defaultStudents) {
        const exists = await RailwayStudent.findOne({ enrollmentNumber: studentData.enrollmentNumber });
        if (!exists) {
          await RailwayStudent.create(studentData);
          console.log(`✅ Created: ${studentData.enrollmentNumber} - ${studentData.name}`);
        } else {
          console.log(`⏭️  Skipped: ${studentData.enrollmentNumber} (already exists)`);
        }
      }
    } else {
      // Migrate students from Atlas to Railway
      console.log('📦 Migrating students to Railway MongoDB...\n');
      
      let migrated = 0;
      let skipped = 0;
      
      for (const student of students) {
        try {
          // Check if student already exists in Railway
          const exists = await RailwayStudent.findOne({ 
            enrollmentNumber: student.enrollmentNumber 
          });
          
          if (exists) {
            console.log(`⏭️  Skipped: ${student.enrollmentNumber} - ${student.name} (already exists)`);
            skipped++;
          } else {
            // Create student in Railway
            await RailwayStudent.create({
              enrollmentNumber: student.enrollmentNumber,
              password: student.password,
              name: student.name,
              email: student.email,
              course: student.course || 'B.Tech',
              semester: student.semester || 1,
              phoneNumber: student.phoneNumber || ''
            });
            console.log(`✅ Migrated: ${student.enrollmentNumber} - ${student.name}`);
            migrated++;
          }
        } catch (error) {
          console.error(`❌ Error migrating ${student.enrollmentNumber}:`, error.message);
        }
      }
      
      console.log(`\n📊 Migration Summary:`);
      console.log(`   ✅ Migrated: ${migrated}`);
      console.log(`   ⏭️  Skipped: ${skipped}`);
      console.log(`   📝 Total: ${students.length}`);
    }
    
    // Verify migration
    console.log('\n🔍 Verifying Railway MongoDB data...');
    const railwayStudents = await RailwayStudent.find({});
    console.log(`\n✅ Railway MongoDB has ${railwayStudents.length} students:\n`);
    
    railwayStudents.forEach((student, index) => {
      console.log(`${index + 1}. ${student.enrollmentNumber} - ${student.name}`);
    });
    
    console.log('\n🎉 Migration completed successfully!');
    console.log('\n📋 Next Steps:');
    console.log('   1. Update backend/.env to use Railway MongoDB');
    console.log('   2. Test backend with: npm start');
    console.log('   3. Deploy backend to Railway');
    console.log('   4. Update Flutter app with Railway backend URL\n');
    
    // Close connections
    await atlasConnection.close();
    await railwayConnection.close();
    
  } catch (error) {
    console.error('\n❌ Migration Failed!');
    console.error(`Error: ${error.message}\n`);
  }
  
  process.exit(0);
}

migrateData();
