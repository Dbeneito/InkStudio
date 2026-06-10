const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
    clientName: {
        type: String,
        required: [true, "El nombre del cliente es obligatorio"],
        minlength: [3, "El nombre debe tener al menos 3 caracteres"],
        maxlength: [50, "El nombre no puede superar los 50 caracteres"]
    },

    date: {
        type: Date,
        required: [true, "La fecha de la cita es obligatoria"]
    },

    price: {
        type: Number,
        required: [true, "El precio es obligatorio"],
        min: [50, "El precio mínimo de un tatuaje es 50€"],
        max: [5000, "El precio no puede superar los 5000€"]
    },

    completed: {
        type: Boolean,
        default: false
    },

    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "TattooArtist",
        required: [true, "La cita debe estar asignada a un tatuador"]
    }
});


module.exports = mongoose.model("Appointment", appointmentSchema);