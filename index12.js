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
      { name: "Rahul Sharma", branch: "IT", marks: 70 },
      { name: "Anjali Verma", branch: "CSE", marks: 85 },
      { name: "Kiran Reddy", branch: "IT", marks: 60 },
      { name: "Sundar Rajan", branch: "ECE", marks: 90 }
    ]);
    console.log('📥 Students inserted');

    // Multiply marks of all IT students by 1.1 (10% increase)
    const updateResult = await students.updateMany(
      { branch: "IT" },
      { $mul: { marks: 1.1 } }
    );

    console.log(`✅ Updated ${updateResult.modifiedCount} IT student(s)`);

    // Show updated IT students
    const updatedStudents = await students.find({ branch: "IT" }).toArray();
    console.log('🔍 Updated IT Students:', updatedStudents);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

run();
