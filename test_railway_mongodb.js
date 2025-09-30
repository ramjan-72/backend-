import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load Railway environment variables
dotenv.config({ path: '.env.railway' });

// Railway MongoDB connection (exactly as Railway provides - no database specified)
const RAILWAY_MONGODB_URI = 'mongodb://mongo:KsmIUnNhOHmNfWpqBvhunKQfhEWGttuY@caboose.proxy.rlwy.net:41109';

async function testConnection() {
  console.log('🔧 Testing Railway MongoDB Connection...\n');
  
  try {
    console.log('📡 Connecting to Railway MongoDB...');
    console.log(`URL: ${RAILWAY_MONGODB_URI.replace(/:[^:@]+@/, ':****@')}\n`);
    
    await mongoose.connect(RAILWAY_MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    
    console.log('✅ Successfully connected to Railway MongoDB!\n');
    
    // Test database operations
    console.log('📊 Database Information:');
    console.log(`   Database Name: ${mongoose.connection.name}`);
    console.log(`   Host: ${mongoose.connection.host}`);
    console.log(`   Port: ${mongoose.connection.port}`);
    console.log(`   Ready State: ${mongoose.connection.readyState}\n`);
    
    // List collections
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('📂 Collections:');
    if (collections.length === 0) {
      console.log('   No collections yet (database is empty)');
    } else {
      collections.forEach(col => {
        console.log(`   - ${col.name}`);
      });
    }
    
    console.log('\n🎉 Railway MongoDB is ready to use!');
    
  } catch (error) {
    console.error('❌ Connection Failed!');
    console.error(`Error: ${error.message}\n`);
    
    console.log('🔍 Troubleshooting:');
    console.log('   1. Check if Railway MongoDB service is running');
    console.log('   2. Verify the connection URL is correct');
    console.log('   3. Check Railway dashboard for service status');
    console.log('   4. Make sure your IP is not blocked\n');
  } finally {
    await mongoose.connection.close();
    console.log('👋 Connection closed.');
    process.exit(0);
  }
}

testConnection();
