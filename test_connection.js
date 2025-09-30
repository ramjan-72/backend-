import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

console.log('🔍 MongoDB Connection Test\n');
console.log('Testing connection to MongoDB Atlas...\n');

async function testConnection() {
  try {
    // Check if MONGODB_URI is set
    if (!MONGODB_URI) {
      console.error('❌ Error: MONGODB_URI is not set in .env file');
      console.log('\n💡 Please create a .env file with:');
      console.log('   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database');
      process.exit(1);
    }

    // Check if password placeholder is still present
    if (MONGODB_URI.includes('<db_password>')) {
      console.error('❌ Error: MongoDB password not set!');
      console.log('\n💡 Please replace <db_password> in .env file with your actual password');
      console.log('   Current value contains: <db_password>');
      console.log('\n🔐 Steps to fix:');
      console.log('   1. Open: backend\\.env');
      console.log('   2. Replace <db_password> with your MongoDB Atlas password');
      console.log('   3. If password has special characters, URL encode them:');
      console.log('      @ → %40, # → %23, $ → %24, % → %25, & → %26');
      process.exit(1);
    }

    console.log('📋 Connection Details:');
    console.log(`   URI: ${MONGODB_URI.replace(/:[^:@]+@/, ':****@')}`);
    
    console.log('\n🔄 Connecting to MongoDB...');
    
    // Connect with timeout option
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 10000
    });
    
    console.log('✅ MongoDB Connected Successfully!');
    console.log(`📦 Database Name: ${mongoose.connection.name}`);
    console.log(`🌐 Host: ${mongoose.connection.host}`);
    console.log(`🔌 Connection State: ${mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'}`);
    
    // Test database operations
    console.log('\n🔄 Testing database operations...');
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log(`📚 Collections found: ${collections.length}`);
    
    if (collections.length > 0) {
      console.log('   Existing collections:');
      collections.forEach(col => {
        console.log(`   - ${col.name}`);
      });
    } else {
      console.log('   No collections yet (will be created when data is added)');
    }
    
    console.log('\n✅ Connection test successful!');
    console.log('\n🎯 Next steps:');
    console.log('   1. Run: node init_db.js (to create demo data)');
    console.log('   2. Run: npm start (to start the server)');
    
  } catch (error) {
    console.error('\n❌ Connection failed!');
    console.error(`Error: ${error.message}\n`);
    
    if (error.name === 'MongooseServerSelectionError') {
      console.log('🔧 Troubleshooting steps:');
      console.log('\n1. Check MongoDB Atlas Network Access:');
      console.log('   - Login to https://cloud.mongodb.com');
      console.log('   - Go to Network Access');
      console.log('   - Add 0.0.0.0/0 to allow all IPs');
      
      console.log('\n2. Verify Database User:');
      console.log('   - Go to Database Access');
      console.log('   - Check user exists: ramjankhalyani0925_db_user');
      console.log('   - Verify password is correct');
      
      console.log('\n3. Check Cluster Status:');
      console.log('   - Go to Clusters');
      console.log('   - Make sure cluster is not paused');
      
      console.log('\n4. Verify Connection String:');
      console.log('   - Check .env file has correct URL');
      console.log('   - Ensure password is URL encoded if it has special characters');
    } else if (error.name === 'MongoParseError') {
      console.log('🔧 Connection string format error:');
      console.log('   - Check for typos in MONGODB_URI');
      console.log('   - Ensure password has no unencoded special characters');
      console.log('   - Example: mongodb+srv://user:password@cluster.mongodb.net/database');
    } else {
      console.log('🔧 Troubleshooting:');
      console.log('   - Check internet connection');
      console.log('   - Verify MongoDB Atlas credentials');
      console.log('   - Check firewall settings');
    }
    
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 Connection closed');
  }
}

// Run test
testConnection();
