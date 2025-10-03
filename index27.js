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

    // Start a session
    const session = client.startSession();

    // Begin transaction
    session.startTransaction();

    try {
      // First insert (valid)
      await students.insertOne(
        { name: 'Alice', marks: 85, branch: 'CSE' },
        { session }
      );

      // Second insert (simulate failure by inserting invalid document)
      await students.insertOne(
        { name: 'Bob', marks: 'invalid_marks', branch: 'ECE' }, // marks should be a number
        { session }
      );

      // If both inserts succeed, commit the transaction
      await session.commitTransaction();
      console.log('Transaction committed successfully.');
    } catch (err) {
      // If second insert fails, rollback
      await session.abortTransaction();
      console.error('Transaction aborted due to error:', err.message);
    } finally {
      session.endSession();
    }
  } catch (err) {
    console.error('Connection error:', err.message);
  } finally {
    await client.close();
  }
}

run();
