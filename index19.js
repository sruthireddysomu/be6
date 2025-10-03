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

    // Insert sample student data
    await students.insertMany([
      {
        name: "Rahul Sharma",
        branch: "CSE",
        address: { city: "Mumbai", state: "Maharashtra", pincode: "400001" }
      },
      {
        name: "Anjali Verma",
        branch: "ECE",
        address: { city: "Delhi", state: "Delhi", pincode: "110001" }
      },
      {
        name: "Kiran Reddy",
        branch: "CSE",
        address: { city: "Hyderabad", state: "Telangana", pincode: "500001" }
      },
      {
        name: "Sundar Rajan",
        branch: "MECH",
        address: { city: "Delhi", state: "Delhi", pincode: "110002" }
      },
      {
        name: "Meera Iyer",
        branch: "IT",
        address: { city: "Mumbai", state: "Maharashtra", pincode: "400002" }
      },
      {
        name: "Vikram Das",
        branch: "CSE",
        address: { city: "Delhi", state: "Delhi", pincode: "110003" }
      }
    ]);
    console.log('📥 Students inserted');

    // Aggregation: group by city and count unique branches
    const result = await students.aggregate([
      {
        $group: {
          _id: "$address.city",
          branches: { $addToSet: "$branch" }
        }
      },
      {
        $project: {
          _id: 0,
          city: "$_id",
          uniqueBranchCount: { $size: "$branches" },
          branches: 1
        }
      },
      {
        $sort: { city: 1 }
      }
    ]).toArray();

    console.log('🏙️ Unique Branch Count per City:');
    result.forEach(entry => {
      console.log(`\nCity: ${entry.city}`);
      console.log(`  Unique Branches: ${entry.uniqueBranchCount}`);
      console.log(`  Branch List: ${entry.branches.join(", ")}`);
    });

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

run();
