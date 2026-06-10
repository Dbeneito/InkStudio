const mongoose = require("mongoose");

const tattooArtistSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "El nombre del tatuador es obligatorio"],
        minlength: [3, "El nombre debe tener al menos 3 caracteres"],
        maxlength: [50, "El nombre no puede superar los 50 caracteres"]
    },

    style: {
        type: String,
        required: [true, "El estilo del tatuador es obligatorio"],
        enum: {
            values: [
                "realism",
                "traditional",
                "blackwork",
                "minimalist",
                "japanese"
            ],
            message: "El estilo seleccionado no es válido"
        }
    },

    experience: {
        type: Number,
        required: [true, "Los años de experiencia son obligatorios"],
        min: [0, "La experiencia no puede ser negativa"],
        max: [50, "La experiencia no puede superar los 50 años"]
    },

    available: {
        type: Boolean,
        default: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});


module.exports = mongoose.model("TattooArtist", tattooArtistSchema);