# Full Python code to project name and pass/fail status using MongoDB aggregation

from pymongo import MongoClient

# Connect to MongoDB
client = MongoClient("mongodb+srv://sruthireddy:*****@cluster-1.fscncfn.mongodb.net/")
db = client["school"]
collection = db["students"]

# Aggregation pipeline to project name and pass/fail status
pipeline = [
    {
        "$project": {
            "_id": 0,
            "name": 1,
            "status": {
                "$cond": {
                    "if": {"$gte": ["$marks", 40]},
                    "then": "Pass",
                    "else": "Fail"
                }
            }
        }
    }
]

# Execute pipeline and print results
results = collection.aggregate(pipeline)
for result in results:
    print(result)
