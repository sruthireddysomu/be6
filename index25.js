db.students.aggregate([
  {
    $lookup: {
      from: "courses",           // The collection to join with
      localField: "courseId",    // Field in students collection
      foreignField: "_id",       // Field in courses collection
      as: "courseDetails"        // Output array field with joined data
    }
  },
  {
    $unwind: "$courseDetails"    // Optional: flatten the joined array
  }
])
