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
        skills: ["Python", "JavaScript", "MongoDB"]
      },
      {
        name: "Anjali Verma",
        age: 22,
        skills: ["Java", "Python", "React"]
      },
      {
        name: "Kiran Reddy",
        age: 21,
        skills: ["Python", "C++"]
      },
      {
        name: "Sundar Rajan",
        age: 23,
        skills: ["C#", "Python"]
      }
    ]);
    console.log('📥 Students inserted');

    // Query students where "Python" is the first skill
    const result = await students.find({ skills: { $eq: "Python" } }).toArray();
    console.log('🔍 Students with "Python" as first skill:');
    console.log(result);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

run();
