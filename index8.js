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
        skills: ["Python", "JavaScript", "MongoDB", "AI"]
      },
      {
        name: "Anjali Verma",
        age: 22,
        skills: ["Java", "React"]
      },
      {
        name: "Kiran Reddy",
        age: 21,
        skills: ["AI", "C++", "Python", "Node.js", "Express"]
      },
      {
        name: "Sundar Rajan",
        age: 23,
        skills: ["C#", "Python", "SQL"]
      }
    ]);
    console.log('📥 Students inserted');

    // Query students with skills length greater than 3
    const result = await students.find({
      $expr: { $gt: [{ $size: "$skills" }, 3] }
    }).toArray();

    console.log('🔍 Students with more than 3 skills:');
    console.log(result);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

run();
