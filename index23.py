# Function to bucket students based on marks
def bucket_students(marks_list):
    group_0_50 = []
    group_51_75 = []
    group_76_100 = []

    for student, marks in marks_list:
        if 0 <= marks <= 50:
            group_0_50.append(student)
        elif 51 <= marks <= 75:
            group_51_75.append(student)
        elif 76 <= marks <= 100:
            group_76_100.append(student)
        else:
            print(f"Invalid marks for {student}: {marks}")

    return group_0_50, group_51_75, group_76_100

# Sample input: list of (student_name, marks)
students = [
    ("Alice", 45),
    ("Bob", 67),
    ("Charlie", 82),
    ("David", 50),
    ("Eva", 73),
    ("Frank", 90),
    ("Grace", 30),
    ("Helen", 76),
    ("Ian", 55),
    ("Jane", 101)  # Invalid marks
]

# Bucket the students
group_0_50, group_51_75, group_76_100 = bucket_students(students)

# Display results
print("Group 0–50:", group_0_50)
print("Group 51–75:", group_51_75)
print("Group 76–100:", group_76_100)
