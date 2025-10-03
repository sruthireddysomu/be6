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

    // Create a partial index on marks > 80
    await students.createIndex(
      { marks: 1 }, // Index key
      {
        partialFilterExpression: { marks: { $gt: 80 } }
      }
    );

    console.log('Partial index created on students with marks > 80');
  } catch (err) {
    console.error('Error creating index:', err.message);
  } finally {
    await client.close();
  }
}

run();
