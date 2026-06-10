const express = require("express");

const {
    getAppointments,
    getAppointmentById,
    createAppointment,
    updateAppointment,
    deleteAppointment
} = require("../controllers/appointmentController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// Cualquier usuario autenticado
router.get("/", authMiddleware, getAppointments);

router.get("/:id", authMiddleware, getAppointmentById);

router.post("/", authMiddleware, createAppointment);

router.put("/:id", authMiddleware, updateAppointment);

router.delete("/:id", authMiddleware, deleteAppointment);


module.exports = router;