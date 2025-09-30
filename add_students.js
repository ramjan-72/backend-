// Script to add 2 students to MongoDB
// Run this with: node add_students.js

import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

// Student Schema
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

const Student = mongoose.model('Student', StudentSchema);

async function addStudents() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ MongoDB Connected');

    // Student 1
    const student1 = new Student({
      enrollmentNumber: '2404030100925',
      password: '11223344', // Plain text for now
      name: 'Ramjan Khalyani',
      email: '2404030100925@ddu.ac.in',
      phoneNumber: '+91 9876543210',
      course: 'Computer Science',
      semester: 5,
      batch: '2024-2028',
      address: 'DDU Campus'
    });

    // Student 2
    const student2 = new Student({
      enrollmentNumber: '2404030100918',
      password: '123456', // Plain text for now
      name: 'Student Two',
      email: '2404030100918@ddu.ac.in',
      phoneNumber: '+91 9876543211',
      course: 'Computer Science',
      semester: 5,
      batch: '2024-2028',
      address: 'DDU Campus'
    });

    // Save students
    await student1.save();
    console.log('✅ Student 1 added:', student1.enrollmentNumber);

    await student2.save();
    console.log('✅ Student 2 added:', student2.enrollmentNumber);

    console.log('\n🎉 Both students added successfully!\n');
    console.log('📋 Login Credentials:');
    console.log('\nStudent 1:');
    console.log('  Enrollment: 2404030100925');
    console.log('  Password: 11223344');
    console.log('\nStudent 2:');
    console.log('  Enrollment: 2404030100918');
    console.log('  Password: 123456\n');

  } catch (error) {
    if (error.code === 11000) {
      console.log('ℹ️ Students already exist in database');
    } else {
      console.error('❌ Error:', error.message);
    }
  } finally {
    await mongoose.connection.close();
    console.log('📡 MongoDB connection closed');
  }
}

addStudents();
