
// =====================================
// STUDENT MANAGEMENT SYSTEM
// =====================================

// 1. Create an array of student objects

const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true,
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false,
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true,
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true,
    },
];


// =====================================
// 2. Display all student records
// =====================================

console.log("1. ALL STUDENT RECORDS");

console.log(students);


// =====================================
// 3. Display name, email and course
// Using map() method
// =====================================

console.log("2. NAME, EMAIL AND COURSE");

const studentDetails = students.map((student) => {
    return {
        name: student.name,
        email: student.email,
        course: student.course
    };
});

console.log(studentDetails);


// =====================================
// 4. Students enrolled in MERN Stack
// Using filter() method
// =====================================

console.log("3. MERN STACK STUDENTS");

const mernStudents = students.filter((student) => {
    return student.course === "MERN Stack";
});

console.log(mernStudents);


// =====================================
// 5. Students scoring more than 75
// Using filter() method
// =====================================

console.log("4. STUDENTS WITH MARKS ABOVE 75");

const highScorers = students.filter((student) => {
    return student.marks > 75;
});

console.log(highScorers);


// =====================================
// 6. Find student with ID 3
// Using find() method
// =====================================

console.log("5. STUDENT WITH ID 3");

const studentById = students.find((student) => {
    return student.id === 3;
});

console.log(studentById);


// =====================================
// 7. Sort students by marks descending
// Using sort() method
// =====================================

console.log("6. STUDENTS SORTED BY MARKS");

const sortedStudents = [...students].sort((a, b) => {
    return b.marks - a.marks;
});

console.log(sortedStudents);


// =====================================
// 8. Display all names in uppercase
// Using map() method
// =====================================

console.log("7. STUDENT NAMES IN UPPERCASE");

const upperCaseNames = students.map((student) => {
    return student.name.toUpperCase();
});

console.log(upperCaseNames);
