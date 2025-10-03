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
      { name: "Rahul Sharma", branch: "CSE", marks: 75 },
      { name: "Anjali Verma", branch: "ECE", marks: 82 },
      { name: "Kiran Reddy", branch: "IT", marks: 68 }
    ]);
    console.log('📥 Students inserted');

    // Rename field 'branch' to 'department'
    const updateResult = await students.updateMany(
      { branch: { $exists: true } },
      { $rename: { branch: "department" } }
    );

    console.log(`✅ Renamed 'branch' to 'department' in ${updateResult.modifiedCount} document(s)`);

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
