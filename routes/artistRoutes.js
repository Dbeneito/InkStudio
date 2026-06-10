const express = require("express");

const {
    getArtists,
    getArtistById,
    createArtist,
    updateArtist,
    deleteArtist,
    artistView,
    createArtistView,
    createArtistForm
} = require("../controllers/artistController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();


// Vistas Pug
router.get("/view", artistView);

router.get("/create", createArtistView);

router.post("/create", createArtistForm);


// API pública
router.get("/", getArtists);

router.get("/:id", getArtistById);


// API protegida para administradores
router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    createArtist
);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    updateArtist
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteArtist
);


module.exports = router;