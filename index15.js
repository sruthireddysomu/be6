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
      { name: "Rahul Sharma", age: 20 },
      { name: "Anjali Verma", age: 22 },
      { name: "Kiran Reddy", age: 21 }
    ]);
    console.log('📥 Students inserted');

    // Add status: "active" to all students
    const updateResult = await students.updateMany(
      {}, // Match all documents
      { $set: { status: "active" } }
    );

    console.log(`✅ Added 'status: active' to ${updateResult.modifiedCount} student(s)`);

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
