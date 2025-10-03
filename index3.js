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

    // Insert student documents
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
        age: 22,
        address: {
          city: "Delhi",
          state: "Delhi",
          pincode: "110001"
        }
      },
      {
        name: "Kiran Reddy",
        age: 21,
        address: {
          city: "Hyderabad",
          state: "Telangana",
          pincode: "560001"
        }
      },
      {
        name: "Sundar Rajan",
        age: 23,
        address: {
          city: "Chennai",
          state: "Tamil Nadu",
          pincode: "560045"
        }
      }
    ]);
    console.log('📥 Students inserted');

    // Query students where pincode starts with "56"
    const result = await students.find({ "address.pincode": /^56/ }).toArray();
    console.log('🔍 Students with pincode starting with "56":');
    console.log(result);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

run();
