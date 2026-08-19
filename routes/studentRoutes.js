import express from "express";
import verifyToken from "../middleware/verifyToken.js";
import {
    addStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} from "../controllers/studentController.js";

const router = express.Router();
router.post("/", addStudent);
router.get("/", getStudents);
router.get("/:id", getStudentById);
router.put("/:id", updateStudent);
router.delete("/:id", verifyToken, deleteStudent);
export default router;