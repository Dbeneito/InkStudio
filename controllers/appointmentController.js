const Appointment = require("../models/Appointment");


// Obtener todas las citas
const getAppointments = async (req, res) => {
    try {
        const appointments = await Appointment
            .find()
            .populate("artist");

        res.status(200).json(appointments);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Obtener una cita por ID
const getAppointmentById = async (req, res) => {
    try {
        const appointment = await Appointment
            .findById(req.params.id)
            .populate("artist");

        if (!appointment) {
            return res.status(404).json({
                message: "Cita no encontrada"
            });
        }

        res.status(200).json(appointment);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Crear cita
const createAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.create(req.body);

        res.status(201).json(appointment);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// Actualizar cita
const updateAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!appointment) {
            return res.status(404).json({
                message: "Cita no encontrada"
            });
        }

        res.status(200).json(appointment);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// Eliminar cita
const deleteAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findByIdAndDelete(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                message: "Cita no encontrada"
            });
        }

        res.status(200).json({
            message: "Cita eliminada correctamente"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    getAppointments,
    getAppointmentById,
    createAppointment,
    updateAppointment,
    deleteAppointment
};