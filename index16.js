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
      { name: "Anjali Verma", marks: 38 },
      { name: "Kiran Reddy", marks: 60 },
      { name: "Sundar Rajan", marks: 25 },
      { name: "Meera Iyer", marks: 40 }
    ]);
    console.log('📥 Students inserted');

    // Count pass (marks >= 40)
    const passCount = await students.countDocuments({ marks: { $gte: 40 } });

    // Count fail (marks < 40)
    const failCount = await students.countDocuments({ marks: { $lt: 40 } });

    console.log(`🎓 Pass Count: ${passCount}`);
    console.log(`❌ Fail Count: ${failCount}`);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

run();
