# Python program to find students who scored above average marks using MongoDB

from pymongo import MongoClient

# Connect to MongoDB
client = MongoClient("mongodb://localhost:27017/")
db = client["school"]
collection = db["students"]

# Aggregation pipeline to find students with marks above average
pipeline = [
    {
        "$group": {
            "_id": None,
            "averageMarks": { "$avg": "$marks" }
        }
    },
    {
        "$lookup": {
            "from": "students",
            "let": { "avg": "$averageMarks" },
            "pipeline": [
                {
                    "$match": {
                        "$expr": { "$gt": ["$marks", "$$avg"] }
                    }
                },
                {
                    "$project": {
                        "_id": 0,
                        "name": 1,
                        "marks": 1
                    }
                }
            ],
            "as": "aboveAverageStudents"
        }
    },
    {
        "$unwind": "$aboveAverageStudents"
    },
    {
        "$replaceRoot": { "newRoot": "$aboveAverageStudents" }
    }
]

# Execute pipeline and print results
results = collection.aggregate(pipeline)
print("Students who scored above average marks:")
for student in results:
    print(student)
