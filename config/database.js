const mongoose = require("mongoose");

const connectDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("[DATABASE] MongoDB conectado correctamente");
    } catch (error) {
        console.error("[DATABASE] Error de conexión:", error.message);
        process.exit(1);
    }
};

module.exports = connectDatabase;