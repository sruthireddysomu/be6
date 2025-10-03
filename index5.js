const { MongoClient } = require('mongodb');

// MongoDB connection URI (use your own if using Atlas)
const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log('✅ Connected to MongoDB');

    const db = client.db('school');
    const students = db.collection('students');

    // Insert sample student data
    await students.insertMany([
      {
        name: "Rahul Sharma",
        age: 20,
        address: {
          city: "Mumbai",
          state: "Maharashtra",
          pincode: "400001"
        }
      },
      {
        name: "Anjali Verma",
        age: 22
        // No address field
      },
      {
        name: "Kiran Reddy",
        age: 21,
        address: {
          city: "Hyderabad",
          state: "Telangana",
          pincode: "500001"
        }
      },
      {
        name: "Sundar Rajan",
        age: 23
        // No address field
      }
    ]);
    console.log('📥 Students inserted');

    // Query students without an address field
    const result = await students.find({ address: { $exists: false } }).toArray();
    console.log('🔍 Students without address field:');
    console.log(result);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

run();

