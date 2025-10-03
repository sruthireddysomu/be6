db.students.insertMany([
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
  }
])
