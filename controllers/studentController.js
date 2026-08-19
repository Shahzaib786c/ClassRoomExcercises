
// // GET /api/students
// import Student from "../models/studentModel.js"
// export function getStudents(req, res) {
//     res.status(200).json(Student.findAll());
// }

// // GET /api/students/:id
// export function getStudent(req, res) {
//     const student = Student.findById(Number(req.params.id));
//     if (!student) {
//         return res.status(404).json(
//             {
//                 message: "Student not found"
//             }
//         );
//     }
//     res.status(200).json(student);
// }

// // POST /api/students
// export function addStudent(req, res) {
//     const { name, status, department, lastdegree } = req.body;
//     if (!name || !status || !department || !lastdegree) {
//         return res.status(400).json(
//             {
//                 message: "All Fields ae required are required"
//             }
//         );
//     }
//     const newStudent = Student.create(
//         {
//             id: Date.now(), name, status, department, lastdegree
//         }
//     );
//     res.status(201).json(newStudent);
// }

// // PUT /api/students/:id
// export function updateStudent(req, res) {
//     const student = Student.update(Number(req.params.id), req.body);
//     if (!student) {
//         return res.status(404).json(
//             {
//                 message: "Student not found"

//             }
//         );
//     }
//     res.status(200).json(student);
// }

// // DELETE /api/students/:id
// export function deleteStudent(req, res) {
//     const student = Student.remove(Number(req.params.id));
//     if (!student) {
//         return res.status(404).json(
//             {
//                 message: "Student not found"
//             }
//         );
//     }
//     res.status(200).json({ message: "Student deleted" });
// }


import Student from "../models/studentModel.js";

export async function addStudent(req, res, next) {
    try {
        const student = await Student.create(req.body);
        res.status(201).json({
            success: true,
            message: "Student created successfully! 🎉",
            data: student
        });
    } catch (error) {
        next(error);
    }
}

export async function getStudents(req, res, next) {
    try {
        const students = await Student.find();
        res.status(200).json(
            {
                success: true,
                total: students.length,
                data: students
            });
    } catch (error) {
        next(error);
    }
}

export async function getStudentById(req, res, next) {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) {
            const error = new Error("Student not found with this ID! ");
            error.status = 404;
            return next(error);
        }
        res.status(200).json(
            {
                success: true,
                data: student
            });
    }
    catch (error) {
        next(error);
    }
}

export async function updateStudent(req, res, next) {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: 'after', runValidators: true }
        );
        if (!student) {
            const error = new Error("Student not found to update! ");
            error.status = 404;
            return next(error);
        }
        res.status(200).json(
            {
                success: true,
                message: "Student updated successfully! 🔄",
                data: student
            });
    } catch (error) {
        next(error);
    }
}

export async function deleteStudent(req, res, next) {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            const error = new Error("Student not found to delete! ");
            error.status = 404;
            return next(error);
        }
        res.status(200).json({
            success: true,
            message: "Student deleted successfully! 🗑️",
            deletedData: student
        });
    } catch (error) {
        next(error);
    }
}
