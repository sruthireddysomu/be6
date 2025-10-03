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
      { name: "Rahul Sharma", branch: "CSE", marks: 75 },
      { name: "Anjali Verma", branch: "ECE", marks: 82 },
      { name: "Kiran Reddy", branch: "CSE", marks: 60 },
      { name: "Sundar Rajan", branch: "ECE", marks: 90 },
      { name: "Meera Iyer", branch: "IT", marks: 40 },
      { name: "Vikram Das", branch: "IT", marks: 55 }
    ]);
    console.log('📥 Students inserted');

    // Aggregation: group by branch and calculate stats
    const stats = await students.aggregate([
      {
        $group: {
          _id: "$branch",
          highest: { $max: "$marks" },
          lowest: { $min: "$marks" },
          average: { $avg: "$marks" },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 } // Sort by branch name
      }
    ]).toArray();

    console.log('📊 Branch-wise Marks Statistics:');
    stats.forEach(stat => {
      console.log(`\nBranch: ${stat._id}`);
      console.log(`  Students: ${stat.count}`);
      console.log(`  Highest Marks: ${stat.highest}`);
      console.log(`  Lowest Marks: ${stat.lowest}`);
      console.log(`  Average Marks: ${stat.average.toFixed(2)}`);
    });

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

run();
