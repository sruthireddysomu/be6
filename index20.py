# Sample data: list of students with their skills
students = [
    {"name": "Alice", "skills": ["Python", "MongoDB", "SQL"]},
    {"name": "Bob", "skills": ["Java", "MongoDB"]},
    {"name": "Charlie", "skills": ["Python", "Django"]},
    {"name": "David", "skills": ["MongoDB", "Node.js"]},
    {"name": "Eve", "skills": ["C++", "MongoDB", "React"]},
    {"name": "Frank", "skills": ["JavaScript", "HTML", "CSS"]},
]

# Function to count students with MongoDB skill
def count_mongodb_students(student_list):
    count = 0
    for student in student_list:
        if "MongoDB" in student.get("skills", []):
            count += 1
    return count

# Calculate and print the result
total_mongodb_students = count_mongodb_students(students)
print(f"Total students with MongoDB skill: {total_mongodb_students}")
