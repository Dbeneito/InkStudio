const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "El nombre de usuario es obligatorio"],
        minlength: [3, "El usuario debe tener al menos 3 caracteres"],
        maxlength: [30, "El usuario no puede superar los 30 caracteres"]
    },

    password: {
        type: String,
        required: [true, "La contraseña es obligatoria"],
        minlength: [6, "La contraseña debe tener mínimo 6 caracteres"]
    },

    role: {
        type: String,
        enum: {
            values: ["admin", "artist", "client"],
            message: "El rol seleccionado no es válido"
        },
        default: "client"
    },

    active: {
        type: Boolean,
        default: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});


// Cifrado de contraseña
userSchema.pre("save", async function(next) {

    if (!this.isModified("password")) {
        return next();
    }

    const salt = await bcrypt.genSalt(10);

    this.password = await bcrypt.hash(this.password, salt);

    next();
});


// Comparación de contraseñas
userSchema.methods.comparePassword = async function(password) {
    return await bcrypt.compare(password, this.password);
};


module.exports = mongoose.model("User", userSchema);