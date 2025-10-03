const { MongoClient } = require('mongodb');

// MongoDB connection URI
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
          pincode: "500001"
        }
      }
    ]);
    console.log('📥 Students inserted');

    // Remove the 'city' field from all documents
    const updateResult = await students.updateMany(
      { "address.city": { $exists: true } },
      { $unset: { "address.city": "" } }
    );

    console.log(`✅ Removed 'city' field from ${updateResult.modifiedCount} document(s)`);

    // Show updated documents
    const updatedStudents = await students.find({}).toArray();
    console.log('🔍 Updated Students:', updatedStudents);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

run();
