const { MongoClient } = require('mongodb');

// Connection URI and database name
const uri = 'mongodb://localhost:27017';
const dbName = 'school';

async function run() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db(dbName);
    const studentsCollection = db.collection('students');

    // Start a session
    const session = client.startSession();

    // Begin transaction
    session.startTransaction();

    try {
      // Insert two students
      await studentsCollection.insertMany([
        { name: 'Alice', marks: 85, branch: 'CSE' },
        { name: 'Bob', marks: 78, branch: 'ECE' }
      ], { session });

      // Commit transaction
      await session.commitTransaction();
      console.log('Transaction committed. Students inserted.');
    } catch (err) {
      // Abort transaction on error
      await session.abortTransaction();
      console.error('Transaction aborted due to error:', err);
    } finally {
      session.endSession();
    }
  } catch (err) {
    console.error('Connection error:', err);
  } finally {
    await client.close();
  }
}

run();
