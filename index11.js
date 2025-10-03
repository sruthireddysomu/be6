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
      { name: "Kiran Reddy", branch: "CSE", marks: 68 },
      { name: "Sundar Rajan", branch: "MECH", marks: 90 }
    ]);
    console.log('📥 Students inserted');

    // Increment marks of all CSE students by +10
    const updateResult = await students.updateMany(
      { branch: "CSE" },
      { $inc: { marks: 10 } }
    );

    console.log(`✅ Updated ${updateResult.modifiedCount} CSE student(s)`);

    // Show updated CSE students
    const updatedStudents = await students.find({ branch: "CSE" }).toArray();
    console.log('🔍 Updated CSE Students:', updatedStudents);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

run();
