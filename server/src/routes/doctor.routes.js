import express from "express";
import {
  addDoctorController,
  updateDoctorController,
  getAllDoctorsController,
  getDoctorCommissionReportController,
  getDoctorByIdController,
  deleteDoctorController,
} from "../controllers/doctor.controller.js";
import {
  authMiddleware
} from "../middleware/user.middleware.js";

const router = express.Router();

// All routes are protected
router.use(authMiddleware);

router.post("/add", addDoctorController);
router.put("/update/:doctorId", updateDoctorController);
router.get("/all", getAllDoctorsController);
router.get("/reports/:doctorId", getDoctorCommissionReportController);
router.get("/:doctorId", getDoctorByIdController);
router.delete("/:doctorId", deleteDoctorController);

export default router;