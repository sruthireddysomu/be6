db.students.aggregate([
  {
    $facet: {
      averageMarksPerBranch: [
        {
          $group: {
            _id: "$branch",
            averageMarks: { $avg: "$marks" }
          }
        }
      ],
      studentCountPerBranch: [
        {
          $group: {
            _id: "$branch",
            studentCount: { $sum: 1 }
          }
        }
      ]
    }
  }
])
