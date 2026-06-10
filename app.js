const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const mongoose = require("mongoose");

const artistRoutes = require("./routes/artistRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const designRoutes = require("./routes/designRoutes");
const authRoutes = require("./routes/authRoutes");


const app = express();


// Middleware general
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(morgan("dev"));


// Configuración Pug
app.set("view engine", "pug");
app.set("views", "./views");


// Página principal
app.get("/", (req, res) => {
    res.render("index");
});


// Ruta de comprobación de salud
app.get("/health", (req, res) => {

    const databaseStatus =
        mongoose.connection.readyState === 1
            ? "OK"
            : "ERROR";

    res.status(200).json({
        api: "OK",
        database: databaseStatus
    });
});


// Rutas API
app.use("/artists", artistRoutes);

app.use("/appointments", appointmentRoutes);

app.use("/designs", designRoutes);

app.use("/auth", authRoutes);

module.exports = app;