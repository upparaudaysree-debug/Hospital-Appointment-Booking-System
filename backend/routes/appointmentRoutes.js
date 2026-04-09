const express = require("express");
const router = express.Router();
const {
  createAppointment,
  getAppointmentsByPatient,
  getAllAppointments,
  cancelAppointment,
  updateAppointmentStatus
} = require("../controllers/appointmentController");

router.post("/book", createAppointment);
router.get("/", getAllAppointments);
router.get("/:email", getAppointmentsByPatient);
router.put("/cancel/:id", cancelAppointment);
router.put("/status/:id", updateAppointmentStatus);

module.exports = router;