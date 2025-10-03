const { MongoClient } = require('mongodb');

// Connection URI (replace with your own if using MongoDB Atlas)
const uri = 'mongodb://localhost:27017';

// Create a new MongoClient
const client = new MongoClient(uri);

async function run() {
  try {
    // Connect to MongoDB
    await client.connect();
    console.log('Connected to MongoDB');

    // Select database and collection
    const db = client.db('school');
    const students = db.collection('students');

    // Insert student documents
    await students.insertMany([
      {
        name: "Rahul Sharma",
        age: 20,
        address: {
          city: "Mumbai",
          state: "Maharashtra",
          pincode: "400001"
        }
      },
      {
        name: "Anjali Verma",
        age: 22,
        address: {
          city: "Delhi",
          state: "Delhi",
          pincode: "110001"
        }
      },
      {
        name: "Kiran Reddy",
        age: 21,
        address: {
          city: "Hyderabad",
          state: "Telangana",
          pincode: "500001"
        }
      },
      {
        name: "Sundar Rajan",
        age: 23,
        address: {
          city: "Chennai",
          state: "Tamil Nadu",
          pincode: "600001"
        }
      }
    ]);
    console.log('Students inserted');

    // Query students from Chennai
    const chennaiStudents = await students.find({ "address.city": "Chennai" }).toArray();
    console.log('Students from Chennai:', chennaiStudents);

  } catch (err) {
    console.error('Error:', err);
  } finally {
    // Close the connection
    await client.close();
  }
}

run();
