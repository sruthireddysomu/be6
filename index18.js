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
      { name: "Rahul Sharma", marks: 75 },
      { name: "Anjali Verma", marks: 82 },
      { name: "Kiran Reddy", marks: 60 },
      { name: "Sundar Rajan", marks: 90 },
      { name: "Meera Iyer", marks: 40 },
      { name: "Vikram Das", marks: 95 },
      { name: "Neha Singh", marks: 88 },
      { name: "Arjun Mehta", marks: 78 }
    ]);
    console.log('📥 Students inserted');

    // Find top 5 students by marks
    const topStudents = await students.aggregate([
      { $sort: { marks: -1 } }, // Sort by marks descending
      { $limit: 5 }             // Limit to top 5
    ]).toArray();

    console.log('🏆 Top 5 Students by Marks:');
    topStudents.forEach((student, index) => {
      console.log(`${index + 1}. ${student.name} — ${student.marks} marks`);
    });

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

run();
