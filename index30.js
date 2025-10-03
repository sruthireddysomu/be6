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

    // Step 1: Insert sample documents with skills array
    await students.insertMany([
      { name: 'Alice', skills: ['JavaScript', 'Node.js', 'MongoDB'] },
      { name: 'Bob', skills: ['Python', 'Django', 'MongoDB'] },
      { name: 'Charlie', skills: ['Java', 'Spring', 'SQL'] },
      { name: 'David', skills: ['C++', 'Algorithms', 'Data Structures'] }
    ]);
    console.log('Sample student data inserted.');

    // Step 2: Create a text index on the skills field
    await students.createIndex({ skills: 'text' });
    console.log('Text index created on skills field.');

    // Step 3: Perform a $text search
    const results = await students
      .find({ $text: { $search: 'MongoDB' } })
      .toArray();

    console.log('Students with MongoDB skill:');
    console.table(results);
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.close();
  }
}

run();
