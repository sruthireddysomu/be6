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

    // Insert a sample student
    await students.insertOne({
      name: "Meera Iyer",
      age: 24,
      skills: ["Python", "Java"]
    });
    console.log('📥 Student inserted');

    // Add multiple skills and sort alphabetically
    const updateResult = await students.updateOne(
      { name: "Meera Iyer" },
      {
        $push: {
          skills: {
            $each: ["AI", "MongoDB", "C++"],
            $sort: 1 // 1 for ascending alphabetical order
          }
        }
      }
    );

    if (updateResult.modifiedCount > 0) {
      console.log('✅ Skills added and sorted alphabetically');
    } else {
      console.log('⚠️ No matching student found or already updated');
    }

    // Show updated document
    const updatedStudent = await students.findOne({ name: "Meera Iyer" });
    console.log('🔍 Updated Student:', updatedStudent);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

run();
