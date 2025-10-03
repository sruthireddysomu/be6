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
    await students.insertOne({
      name: "Meera Iyer",
      age: 24,
      address: {
        city: "Coimbatore",
        state: "Kerala",
        pincode: "641001"
      }
    });
    console.log('📥 Student inserted');

    // Update address.state to "Tamil Nadu"
    const updateResult = await students.updateOne(
      { name: "Meera Iyer" }, // Filter
      { $set: { "address.state": "Tamil Nadu" } } // Update
    );

    if (updateResult.modifiedCount > 0) {
      console.log('✅ Student address.state updated to "Tamil Nadu"');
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
