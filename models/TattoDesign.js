const mongoose = require("mongoose");

const tattooDesignSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "El título del diseño es obligatorio"],
        minlength: [3, "El título debe tener al menos 3 caracteres"],
        maxlength: [60, "El título no puede superar los 60 caracteres"]
    },

    category: {
        type: String,
        enum: {
            values: [
                "animal",
                "nature",
                "portrait",
                "symbol",
                "abstract"
            ],
            message: "La categoría del diseño no es válida"
        },
        required: [true, "La categoría del diseño es obligatoria"]
    },

    sessions: {
        type: Number,
        min: [1, "Debe necesitar al menos una sesión"],
        max: [10, "No puede superar las 10 sesiones"],
        default: 1
    },

    colored: {
        type: Boolean,
        default: false
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});


module.exports = mongoose.model("TattooDesign", tattooDesignSchema);