import express from "express";
import { teacherLogin } from "../controllers/authController.js";

const router = express.Router();

router.post("/teacher-login", teacherLogin);

export default router;