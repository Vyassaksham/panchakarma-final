// backend/routes/scheduleRoutes.js
import express from "express";
import checkRole from "../middleware/roleMiddleware.js";
import {
  bookAppointment,
  requestReschedule,
  cancelAppointment,
  createSlot,
  approveReschedule,
  rejectReschedule,
  markCompleted,
  getAllSchedules,
  deleteSchedule,
} from "../controllers/scheduleController.js";

const router = express.Router();

// Patient
router.post("/book", checkRole(["Patient"]), bookAppointment);
router.post("/reschedule", checkRole(["Patient"]), requestReschedule);
router.post("/cancel", checkRole(["Patient"]), cancelAppointment);

// Practitioner
router.post("/create-slot", checkRole(["Practitioner"]), createSlot);
router.post("/approve-reschedule", checkRole(["Practitioner"]), approveReschedule);
router.post("/reject-reschedule", checkRole(["Practitioner"]), rejectReschedule);
router.post("/mark-completed", checkRole(["Practitioner"]), markCompleted);

// Admin
router.get("/all", checkRole(["Admin"]), getAllSchedules);
router.delete("/:scheduleId", checkRole(["Admin"]), deleteSchedule);

export default router;