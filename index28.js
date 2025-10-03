const { MongoClient } = require('mongodb');

// MongoDB connection URI and database name
const uri = 'mongodb://localhost:27017';
const dbName = 'school';

async function run() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db(dbName);
    const students = db.collection('students');

    // Step 1: Create compound index
    await students.createIndex({ department: 1, marks: -1 });
    console.log('Compound index created on { department: 1, marks: -1 }');

    // Step 2: Insert sample data
    await students.insertMany([
      { name: 'Alice', department: 'CSE', marks: 85 },
      { name: 'Bob', department: 'ECE', marks: 78 },
      { name: 'Charlie', department: 'CSE', marks: 92 },
      { name: 'David', department: 'ECE', marks: 65 },
      { name: 'Eva', department: 'CSE', marks: 70 }
    ]);
    console.log('Sample student data inserted.');

    // Step 3: Query using the compound index
    const results = await students
      .find({ department: 'CSE' })
      .sort({ marks: -1 }) // Uses the compound index
      .toArray();

    console.log('Top CSE students by marks:');
    console.table(results);
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
