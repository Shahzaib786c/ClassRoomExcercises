// let hostels =
//     [
//         {
//             id: 1,
//             name: "Icra Hostel",
//             apartment: 20,
//             rent: 20000
//         },
//         {
//             id: 2,
//             name: "Valencia Hostel",
//             apartment: 10,
//             rent: 30000
//         },
//         {
//             id: 3,
//             name: "Shadman Hostel",
//             apartment: 50,
//             rent: 40000
//         },
//     ];


// let students =
//     [
//         {
//             id: 1,
//             name: "Muhammad Shahzaib",
//             status: "postgraduate",
//             department: "Software Engineering",
//             lastdegree: "Bachelor"
//         },
//         {
//             id: 2,
//             name: "Muhammad Mouiz",
//             status: "postgraduate",
//             department: "Computer Science",
//             lastdegree: "Master"
//         },
//         {
//             id: 3,
//             name: "Muhammad Bilal",
//             status: "undergraduate",
//             department: "Business Managemnet",
//             lastdegree: "Bachelor"
//         }
//     ];

// export function findAll() {
//     return students;
// }

// export function findById(id) {
//     return students.find((s) => s.id === id);
// }

// export function create(student) {
//     students.push(student);
//     return student;
// }

// export function update(id, data) {
//     const student = students.find((s) => s.id === id);
//     if (!student) return null;
//     if (data.name) student.name = data.name;
//     if (data.course) student.course = data.course;
//     return student;
// }

// export function remove(id) {
//     const student = students.find((s) => s.id === id);
//     if (!student) return null;
//     students = students.filter((s) => s.id !== id);
//     return student;
// }



import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true

    },
    status: {
        type: String,
        required: true
    },
    department: {
        type: String,
        required: true
    },
    lastdegree: {
        type: String,
        required: true
    }

});


export default mongoose.model("Student", studentSchema)